// Everything a visitor reads or watches that changes often lives in this file.

export const SITE = {
  name: "Boonifu Studios",
  title: "Boonifu Studios: animated ads and explainer videos",
  description:
    "Animated ads, AI video ads and explainer videos that help your business get noticed, explain what it offers and sell.",
  whatsapp: "254759293030",
  whatsappDisplay: "+254 759 293 030",
  instagram: "https://www.instagram.com/boonifu.ai/",
};

export const whatsappLink = (text) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;

export const DEFAULT_MESSAGE = "Hi Boonifu, I'd like a video for my business.";

// Each film needs three files named after its id:
//   public/clips/<id>.mp4    short silent preview, vertical
//   public/posters/<id>.jpg  still from the preview
//   public/films/<id>.mp4    the full video with sound
export const FILMS = [
  { id: "barberq", client: "barberQ", kind: "Cartoon ad", about: "A queue app for barbershops" },
  { id: "buscar", client: "Buscar", kind: "Animated story ad", about: "A Christmas message from a bus company" },
  { id: "kittens", client: "Nebsam Digital Solutions", kind: "AI video ad", about: "A New Year greeting" },
  { id: "freight-desk", client: "Freight Desk", kind: "3D product ad", about: "Software for freight companies" },
  { id: "nebsam-explainer", client: "Nebsam Digital Solutions", kind: "Explainer video", about: "How to register a speed governor", wide: true },
  { id: "nebsam-christmas", client: "Nebsam Digital Solutions", kind: "Animated campaign", about: "A Christmas message to customers" },
];

export const SERVICES = [
  {
    id: "make-ads",
    title: "Animated ads",
    text: "We bring what you sell to life in 2D, 3D or cartoon. Good for product launches, promotions, brand characters and ads made for social media.",
  },
  {
    id: "make-ai",
    title: "AI video ads",
    text: "Your product in any scene you can describe, without a film crew, actors or a location. Realistic scenes, cinematic product shots and brand ambassadors, made with AI.",
  },
  {
    id: "make-explainers",
    title: "Explainer videos",
    text: "When customers keep asking the same questions, a short video answers them. We explain products, services, processes and technology in plain steps.",
  },
  {
    id: "make-promos",
    title: "Product and brand promos",
    text: "Show how your product works, or get your name known. Made for shops, online stores, hotels, real estate, events and campaigns.",
  },
];

export const STEPS = [
  { title: "Tell us what you sell", text: "Send a WhatsApp message with your product or service, and who buys it. Photos and your logo help." },
  { title: "We turn it into a story", text: "We write the idea and the script, and choose the style that suits your brand." },
  { title: "You get a video to post", text: "We animate it and add voice, music and sound, sized for the places you'll share it." },
];

export const BUSINESSES = [
  "a shop", "an online store", "a restaurant", "a hotel", "a real estate company",
  "a school", "an NGO", "a tech company", "a startup", "another kind of business",
];

export const VIDEO_TYPES = [
  "an animated ad", "an AI video ad", "an explainer video", "a product promo", "help choosing a video",
];
