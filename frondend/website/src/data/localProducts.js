// Built-in product list. Used when the backend is offline or returns nothing.
const CATEGORY = "Herbal Powders & Extracts";

const make = (id, slug, name, botanicalName) => ({
  id: `local-${slug}`,
  name,
  botanicalName,
  category: CATEGORY,
  imageUrl: `/images/${slug}.jpg`,
  description: `${name} (${botanicalName}) supplied to wholesalers, brands and manufacturers. Pack sizes and forms to suit your requirement. Send an enquiry for specifications and availability.`,
});

export const LOCAL_PRODUCTS = [
  make(1, "henna", "Henna Powder", "Lawsonia inermis"),
  make(2, "indigo", "Indigo Powder", "Indigofera tinctoria"),
  make(3, "amla", "Amla Powder", "Phyllanthus emblica"),
  make(4, "reetha", "Reetha Powder", "Sapindus mukorossi"),
  make(5, "shikakai", "Shikakai Powder", "Acacia concinna"),
];
