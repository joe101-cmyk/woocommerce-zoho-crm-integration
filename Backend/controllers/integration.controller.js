const { fetchWooCommerceOrders, fetchWooCommerceOrderById } = require('../services/woocommerce.service');
const { findContactByEmail, createContact, createDeal } = require('../services/zoho.service');
const { mapWooCommerceOrderToZoho } = require('../helpers/mapper');

async function syncOrderToZoho(order) {
  const mapped = mapWooCommerceOrderToZoho(order);
  const { contact, deal } = mapped;

  let existingContact = null;
  if (contact.Email) {
    existingContact = await findContactByEmail(contact.Email);
  }

  let contactRecord = existingContact;
  if (!contactRecord) {
    contactRecord = await createContact(contact);
  }

  const contactId =
    contactRecord?.id ||
    contactRecord?.data?.[0]?.id ||
    contactRecord?.details?.id ||
    contactRecord?.Contact_Name;

  const dealPayload = {
    ...deal,
    Contact_Name: contactId,
  };

  console.log("========== Deal Payload ==========");
  console.log(JSON.stringify(dealPayload, null, 2));

  const dealRecord = await createDeal(dealPayload);

  console.log("========== Deal Response ==========");
  console.log(JSON.stringify(dealRecord, null, 2));

  console.log("Sync completed");

  return {
    contactRecord,
    dealPayload,
    dealRecord,
  };
}

async function syncLatestOrder(req, res) {
  try {
    const orders = await fetchWooCommerceOrders();

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        message: 'No WooCommerce orders found',
      });
    }

    const latestOrder = orders[0];
    const result = await syncOrderToZoho(latestOrder);

    return res.json({
      message: 'Latest order synchronized',
      result,
    });
  } catch (error) {
    return handleError(res, error);
  }
}

async function syncAllOrders(req, res) {
  try {
    const orders = await fetchWooCommerceOrders();

    if (!orders || orders.length === 0) {
      return res.status(404).json({
        message: 'No WooCommerce orders found',
      });
    }

    const results = [];

    for (const order of orders) {
      const result = await syncOrderToZoho(order);
      results.push(result);
    }

    return res.json({
      message: 'All orders synchronized',
      results,
    });
  } catch (error) {
    return handleError(res, error);
  }
}

async function syncSpecificOrder(req, res) {
  try {
    const order = await fetchWooCommerceOrderById(req.params.id);
    const result = await syncOrderToZoho(order);

    return res.json({
      message: 'Specific order synchronized',
      result,
    });
  } catch (error) {
    return handleError(res, error);
  }
}

function handleError(res, error) {
  console.error("========== ERROR ==========");
  console.error("Status:", error.response?.status);
  console.error("Zoho Response:", JSON.stringify(error.response?.data, null, 2));
  console.error("Message:", error.message);
  console.error("===========================");

  return res.status(error.response?.status || 500).json({
    message: error.message,
    zoho: error.response?.data,
  });
}

module.exports = {
  syncLatestOrder,
  syncAllOrders,
  syncSpecificOrder,
};