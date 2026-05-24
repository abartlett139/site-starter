const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

async function sendContactEmail({ name, email, phone, message, source }, env) {
  // Add your Cloudflare Worker email logic here.
  // Keep private API keys, recipient emails, and provider credentials in Worker
  // environment variables, not in the Next.js frontend.
  console.log("Contact form submission", {
    to: env.CONTACT_TO_EMAIL,
    name,
    email,
    phone,
    message,
    source,
  });
}

const contactWorker = {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    if (request.method !== "POST") {
      return Response.json(
        { error: "Method not allowed" },
        { status: 405, headers: corsHeaders },
      );
    }

    const body = await request.json();
    const name = String(body.name ?? "").trim();
    const email = String(body.email ?? "").trim();
    const phone = String(body.phone ?? "").trim();
    const message = String(body.message ?? "").trim();
    const source = String(body.source ?? "").trim();

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required" },
        { status: 400, headers: corsHeaders },
      );
    }

    try {
      await sendContactEmail({ name, email, phone, message, source }, env);
    } catch {
      return Response.json(
        { error: "Email send failed" },
        { status: 502, headers: corsHeaders },
      );
    }

    return Response.json({ ok: true }, { headers: corsHeaders });
  },
};

export default contactWorker;
