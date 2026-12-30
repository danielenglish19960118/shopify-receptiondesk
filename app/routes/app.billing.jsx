import { json, redirect } from "@remix-run/node";
import { useLoaderData, Form } from "@remix-run/react";
import { Page, Layout, Card, Text, Button, BlockStack } from "@shopify/polaris";
import { authenticate } from "../shopify.server.js";

const PLANS = ["Starter", "Growth", "Scale"];

export const loader = async ({ request }) => {
  const { billing } = await authenticate.admin(request);
  const { hasActivePayment, appSubscriptions } = await billing.check({
    plans: PLANS,
    isTest: process.env.NODE_ENV !== "production",
  });
  return json({ hasActivePayment, plan: appSubscriptions[0]?.name ?? null });
};

export const action = async ({ request }) => {
  const { billing } = await authenticate.admin(request);
  const form = await request.formData();
  const plan = form.get("plan");
  if (!PLANS.includes(plan)) return json({ error: "Unknown plan" }, { status: 400 });
  await billing.request({
    plan,
    isTest: process.env.NODE_ENV !== "production",
    returnUrl: `${process.env.SHOPIFY_APP_URL}/app/billing`,
  });
  return redirect("/app/billing");
};

export default function Billing() {
  const { hasActivePayment, plan } = useLoaderData();
  return (
    <Page title="Billing">
      <Layout>
        <Layout.Section>
          <Card>
            <BlockStack gap="400">
              <Text as="p">
                {hasActivePayment
                  ? `Active plan: ${plan}`
                  : "No active plan. Choose Starter $29, Growth $49, or Scale $99 per month, 14-day free trial."}
              </Text>
              {PLANS.map((p) => (
                <Form method="post" key={p}>
                  <input type="hidden" name="plan" value={p} />
                  <Button submit>{`Choose ${p}`}</Button>
                </Form>
              ))}
            </BlockStack>
          </Card>
        </Layout.Section>
      </Layout>
    </Page>
  );
}
