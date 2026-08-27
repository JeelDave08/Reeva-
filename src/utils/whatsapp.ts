export const PHONE_NUMBER = '919326703551';

export const getWhatsAppLink = (message: string) => {
  return `https://wa.me/${PHONE_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const PRODUCT_MESSAGES: Record<string, string> = {
  'green-peas': 'Hello Reeva Foods, I would like to order Green Peas at ₹120/- per kg.',
  'sweet-corn': 'Hello Reeva Foods, I would like to order Sweet Corn at ₹100/- per kg.',
  'mix-vegetables': 'Hello Reeva Foods, I would like to order Mix Vegetables at ₹140/- per kg.',
  'french-fries': 'Hello Reeva Foods, I would like to order French Fries 6MM – 2.5 KG Packet at ₹350/-.',
  'general': 'Hello Reeva Foods, I would like to know more about your frozen food products. Please share the available products and ordering details.',
  'delivery': 'Hello Reeva Foods, I want to place an order and would like to know about Free Home Delivery.',
};
