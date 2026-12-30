import { useState } from "react";
import { json } from "@remix-run/node";
import { Page, Card, TextField, Button, BlockStack, Text, Banner, List } from "@shopify/polaris";
import { authenticate } from "../shopify.server.js";
import core from "../lib/core.cjs";
const { FAQS, answerQuestion, TIERS } = core;
export const loader = async ({ request }) => { await authenticate.admin(request); return json({ ok: true }); };
export default function Index() {
  const [q, setQ] = useState(""); const [r, setR] = useState(null);
  return (
    <Page title="Garfield ReceptionDesk — Product Q&A & Lead Capture">
      <BlockStack gap="400">
        <Banner tone="info">Web chat only — not a human, no phone calls. Answers come only from merchant-approved FAQs; unanswered questions capture a lead instead of guessing.</Banner>
        <Card><BlockStack gap="300">
          <Text variant="headingMd" as="h2">Try the receptionist</Text>
          <TextField label="Shopper question" value={q} onChange={setQ} autoComplete="off" placeholder="e.g. Is there a discount code?" />
          <Button variant="primary" onClick={() => setR(answerQuestion(q))}>Answer</Button>
          {r && <Banner tone={r.answered ? "success" : "warning"}>{r.answer}{r.captureLead ? " (Lead capture form would show here.)" : ""}</Banner>}
        </BlockStack></Card>
        <Card><BlockStack gap="300">
          <Text variant="headingMd" as="h2">Approved FAQs</Text>
          <List type="bullet">{FAQS.map(f => <List.Item key={f.id}>{f.q}</List.Item>)}</List>
          <Text as="p">Unanswered shopper questions land in your approval inbox as draft FAQs — approve once, answered forever.</Text>
        </BlockStack></Card>
        <Card><BlockStack gap="300">
          <Text variant="headingMd" as="h2">Plans</Text>
          {TIERS.map(t => <Text as="p" key={t.name}>{t.name} — ${t.price}/month: {t.features.join("; ")}</Text>)}
          <Text as="p">Billed through Shopify App Pricing, 14-day trial. No off-platform billing, no sales guarantee.</Text>
        </BlockStack></Card>
      </BlockStack>
    </Page>
  );
}
