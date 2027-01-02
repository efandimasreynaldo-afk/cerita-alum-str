// Supabase Edge Function. Set secrets: RESEND_API_KEY, ADMIN_EMAIL.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
serve(async (req) => {
  if (req.method !== "POST") return new Response("Method not allowed",{status:405});
  // Function dipanggil oleh database webhook; validasi secret header sebelum deploy.
  const secret = Deno.env.get("WEBHOOK_SECRET")!;
  if (req.headers.get("x-webhook-secret") !== secret) return new Response("Unauthorized",{status:401});
  const body = await req.json();
  const entry = body.record;
  const html = `<h2>Spin baru CERITA ALUM</h2><p>Nama: ${escapeHtml(entry.full_name)}</p><p>WhatsApp: ${escapeHtml(entry.phone)}</p><p>Diskon: Rp${Number(entry.amount).toLocaleString("id-ID")}</p><p>Kode: ${escapeHtml(entry.code)}</p><p>Status: ${escapeHtml(entry.status)}</p>`;
  const r = await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${Deno.env.get("RESEND_API_KEY")}`,"Content-Type":"application/json"},body:JSON.stringify({from:"CERITA ALUM <onboarding@resend.dev>",to:[Deno.env.get("ADMIN_EMAIL")],subject:"Spin diskon baru — CERITA ALUM",html})});
  return new Response(await r.text(),{status:r.status});
});
function escapeHtml(s:string){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!))}
