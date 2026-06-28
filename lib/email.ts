import emailjs from "@emailjs/browser";
export const emailConfig = { serviceId: "service_ep8zz9i", templateId: "template_qo1n6m8", publicKey: "Fzuxd6qI-gI77a2EN" };
export function sendBladeMail(payload: Record<string, unknown>){ return emailjs.send(emailConfig.serviceId, emailConfig.templateId, payload, { publicKey: emailConfig.publicKey }); }
