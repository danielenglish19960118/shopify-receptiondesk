export const meta = () => [{ title: "Garfield ReceptionDesk Privacy Policy" }];
const s = { fontFamily: "system-ui,sans-serif", maxWidth: 760, margin: "40px auto", padding: "0 20px 40px", lineHeight: 1.6 };
export default function Privacy() { return (<main style={s}>
<h1>Garfield ReceptionDesk Privacy Policy</h1><p>Last updated: December 30, 2026</p>
<p>Garfield ReceptionDesk is a Shopify web-chat app that answers product questions only from merchant-approved FAQs and captures leads when no approved answer exists. It is not a human and makes no phone calls. Not affiliated with Garfield the cartoon character or its owners.</p>
<h2>Data we access</h2><ul><li><strong>read_products</strong> — product titles/descriptions to match questions to approved answers.</li></ul>
<p>We do not request orders, customers, payment cards, phone numbers or addresses. Lead emails shoppers voluntarily submit are stored for the merchant and exportable/deletable by the merchant.</p>
<h2>Use, storage, deletion</h2><p>Data is used only to run Q&A, lead capture and billing via Shopify. We do not sell data or use it for advertising. Session data is deleted on uninstall and shop/redact; customers/data_request and customers/redact webhooks are honoured (HMAC-verified).</p>
<h2>Contact</h2><p><a href="mailto:danielenglish19960118@gmail.com">danielenglish19960118@gmail.com</a> · <a href="/terms">Terms</a></p>
</main>); }
