import { json } from "@remix-run/node";
import { Form, useActionData, useLoaderData } from "@remix-run/react";
import { login } from "../shopify.server.js";

export const loader = async ({ request }) => {
  const errors = loginError(await login(request));

  return json({ errors });
};

export const action = async ({ request }) => {
  const errors = loginError(await login(request));

  return json({ errors });
};

const loginError = (errors) => {
  if (errors?.shop) {
    return errors.shop;
  }

  return {};
};

export default function AuthLogin() {
  const loaderData = useLoaderData();
  const actionData = useActionData();
  const { errors } = actionData || loaderData;

  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 40 }}>
      <h1>Log in to Garfield ReceptionDesk</h1>
      <Form method="post">
        <label>
          Shop domain{" "}
          <input
            type="text"
            name="shop"
            placeholder="your-store.myshopify.com"
            aria-invalid={Boolean(errors.shop)}
          />
        </label>{" "}
        <button type="submit">Log in</button>
        {errors.shop && <p role="alert">{errors.shop}</p>}
      </Form>
    </div>
  );
}
