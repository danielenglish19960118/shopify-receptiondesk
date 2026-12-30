import { redirect } from "@remix-run/node";
import { Form, useLoaderData } from "@remix-run/react";
import { login } from "../shopify.server.js";

export const loader = async ({ request }) => {
  const url = new URL(request.url);

  if (url.searchParams.get("shop")) {
    throw redirect(`/app?${url.searchParams.toString()}`);
  }

  return { showForm: Boolean(login) };
};

export default function Index() {
  const { showForm } = useLoaderData();

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 40 }}>
      <h1>Garfield ReceptionDesk — Chargeback &amp; Dunning Copilot</h1>
      <p>
        Guidance and drafts only. You review and submit evidence in Shopify
        admin; the bank decides. No win or recovery guarantee.
      </p>
      <p>Plans (Shopify App Pricing): Starter $29 / Growth $49 / Scale $99 per month, 14-day trial.</p>
      {showForm && (
        <Form method="post" action="/auth/login">
          <label>
            Shop domain{" "}
            <input type="text" name="shop" placeholder="your-store.myshopify.com" />
          </label>{" "}
          <button type="submit">Log in</button>
        </Form>
      )}
    </div>
  );
}
