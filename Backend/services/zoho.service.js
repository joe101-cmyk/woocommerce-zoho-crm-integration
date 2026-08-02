const { zohoRequest } = require('../config/axios');

const CONTACT_FIELDS = 'id,First_Name,Last_Name,Email,Phone,Full_Name';

async function findContactByEmail(email) {
  try {
    const response = await zohoRequest(
      'get',
      '/crm/v8/Contacts/search',
      null,
      {
        params: {
          criteria: `(Email:equals:${email})`,
        },
      }
    );

    if (response.data && response.data.length > 0) {
      console.log('Contact found');
      return response.data[0];
    }

    return null;
  } catch (error) {
    // Zoho يرجع 204 إذا لم يجد نتائج
    if (error.response?.status === 204) {
      return null;
    }

    throw error;
  }
}

async function createContact(contactData) {
  const response = await zohoRequest(
    'post',
    '/crm/v8/Contacts',
    {
      data: [contactData],
    }
  );

  console.log('Contact created');

  return response.data[0];
}

async function createDeal(dealData) {
  console.log("===== Deal Payload =====");
  console.log(JSON.stringify(dealData, null, 2));

  const response = await zohoRequest(
    'post',
    '/crm/v8/Deals',
    {
      data: [dealData],
    }
  );

  console.log("===== Deal Response =====");
  console.log(JSON.stringify(response, null, 2));

  return response.data[0];
}

module.exports = {
  findContactByEmail,
  createContact,
  createDeal,
};