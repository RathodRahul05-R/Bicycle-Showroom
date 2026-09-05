/**
 * Directs the user to WhatsApp (+91 9392472134) with prefilled order text
 * for the selected product(s) or active bike.
 */
export const WHATSAPP_PHONE = '919392472134';

export function directToWhatsAppOrder(itemsOrProduct, options = {}) {
  const { size, color } = options;
  let text = '';

  if (Array.isArray(itemsOrProduct)) {
    if (itemsOrProduct.length === 0) {
      text = `Hi Speactra! 🚴‍♂️ I am interested in buying a bicycle from your store (Phone: 9392472134). Please share details.`;
    } else {
      const itemsList = itemsOrProduct
        .map(
          (item, i) =>
            `${i + 1}. *${item.name}* (Qty: ${item.quantity || 1}) - ₹${((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}`
        )
        .join('\n');

      const total = itemsOrProduct.reduce(
        (sum, item) => sum + (item.price || 0) * (item.quantity || 1),
        0
      );

      text = `Hi Speactra! 🚴‍♂️ I would like to Buy Now the following selected product(s):\n\n${itemsList}\n\n*Total Amount:* ₹${total.toLocaleString('en-IN')}\n\nPlease confirm availability and dispatch details for my order!`;
    }
  } else if (itemsOrProduct && itemsOrProduct.name) {
    const item = itemsOrProduct;
    const priceFormatted = (item.price || 0).toLocaleString('en-IN');
    text = `Hi Speactra! 🚴‍♂️ I want to Buy Now:\n\n*Selected Product:* ${item.name}\n*Price:* ₹${priceFormatted}\n${
      item.category ? `*Category:* ${item.category}\n` : ''
    }${size ? `*Frame Size:* ${size}\n` : ''}${
      color ? `*Color:* ${color}\n` : ''
    }\nPlease assist me with placing this order directly!`;
  } else {
    text = `Hi Speactra! 🚴‍♂️ I am interested in buying a performance bicycle (Contact: 9392472134). Please guide me with selected models.`;
  }

  const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(text)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}
