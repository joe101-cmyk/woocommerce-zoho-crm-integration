function mapWooCommerceOrderToZoho(order) {
  const billing = order.billing || {};
  const customerName = [billing.first_name, billing.last_name].filter(Boolean).join(' ').trim();
  const products = (order.line_items || []).map((item) => ({
    name: item.name,
    quantity: item.quantity,
    price: item.total,
  }));

  const contact = {
    Last_Name: billing.last_name || 'Unknown',
    First_Name: billing.first_name || 'Unknown',
    Email: billing.email || '',
    Phone: billing.phone || '',
    Account_Name: customerName || `Order ${order.number}`,
  };

  const deal = {
    Deal_Name: `Order ${order.number}`,
    Amount: Number(order.total || 0),
    Stage: 'Qualification',
    Closing_Date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    Contact_Name: customerName || `Order ${order.number}`,
    Description: products.map((item) => `${item.name} x${item.quantity}`).join(', '),
  };

  return {
    contact,
    deal,
    orderSummary: {
      firstName: billing.first_name || '',
      lastName: billing.last_name || '',
      email: billing.email || '',
      phone: billing.phone || '',
      orderNumber: order.number,
      products,
      totalPrice: order.total,
    },
  };
}

module.exports = { mapWooCommerceOrderToZoho };
