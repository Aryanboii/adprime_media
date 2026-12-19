/** Rule-based answers used when GEMINI_API_KEY is missing or the API is unavailable. */
export function fallbackReply(text = "") {
  const t = text.toLowerCase();
  if (/price|cost|budget|rate|charge|quote/.test(t))
    return "Every plan is tailored to your goals and budget. The free 30-minute audit gives you a clear scope and quote with no obligation. Share your name and phone number, or use the contact form below, and our team will call you.";
  if (/service|offer|what do you do/.test(t))
    return "We cover Performance Marketing, Content & Social Media, Branding & Design, Websites & E-commerce, and Print, Signage & Promotion. Want a free audit to see where to start?";
  if (/audit|book|start|call|callback|contact|talk|human/.test(t))
    return "Happy to help! The free audit takes 30 minutes with no obligation. Please use the contact form below, or call +91 7982834876 / email business@adprimemedia.in.";
  if (/^(hi|hello|hey|hii|yo)\b/.test(t)) return "Hey there! 👋 I can help with our services, pricing or booking a free marketing audit. What would you like to know?";
  return "Thanks for your message! The quickest way to get a proper answer is a free 30-minute audit with our team. Use the contact form below or call +91 7982834876.";
}
