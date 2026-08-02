const WooCommerceRestApi = require('@woocommerce/woocommerce-rest-api').default;

const WooCommerce = new WooCommerceRestApi({
  url: process.env.WC_URL,
  consumerKey: process.env.WC_CONSUMER_KEY,
  consumerSecret: process.env.WC_CONSUMER_SECRET,
  version: 'wc/v3',
  queryStringAuth: true,
});

async function fetchWooCommerceOrders() {
  const response = await WooCommerce.get('orders', {
    per_page: 100,
    status: 'processing,completed',
  });

  console.log('WooCommerce order fetched');
  return response.data;
}

async function fetchWooCommerceOrderById(orderId) {
  const response = await WooCommerce.get(`orders/${orderId}`);
  console.log(`WooCommerce order fetched: ${orderId}`);
  return response.data;
}

module.exports = { fetchWooCommerceOrders, fetchWooCommerceOrderById };