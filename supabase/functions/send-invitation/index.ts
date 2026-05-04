import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

serve(async (req) => {
  // Loqları görmək üçün:
  console.log("Funksiya işə düşdü!");

  try {
    const payload = await req.json();
    console.log("Gələn məlumat:", JSON.stringify(payload));

    // Supabase Webhook məlumatı 'record' içində göndərir
    const email = payload.record?.email || payload.record?.user_email;

    if (!email) {
      console.error("Email tapılmadı!");
      return new Response("Email yoxdur", { status: 400 });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Onboarding <onboarding@resend.dev>",
        to: [email],
        subject: "Corelystic Dəvət",
        html: `<strong>Siz dəvət olundunuz!</strong>`,
      }),
    });

    const result = await res.json();
    console.log("Resend cavabı:", result);

    return new Response(JSON.stringify(result), { status: 200 });
  } catch (err) {
    console.error("Xəta baş verdi:", err.message);
    return new Response(err.message, { status: 500 });
  }
});
