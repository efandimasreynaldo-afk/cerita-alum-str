// Admin-only confirmation endpoint. Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY,
// ADMIN_CONFIRM_TOKEN, RESEND_API_KEY and ADMIN_EMAIL as Edge Function secrets.
import { serve } from "https://deno.land/std@0.224.0/http/server.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";
serve(async(req)=>{
 if(req.method!=="POST")return new Response("Method not allowed",{status:405});
 if(req.headers.get("x-admin-token")!==Deno.env.get("ADMIN_CONFIRM_TOKEN"))return new Response("Unauthorized",{status:401});
 const {code}=await req.json(); if(typeof code!=="string")return new Response("Invalid code",{status:400});
 const db=createClient(Deno.env.get("SUPABASE_URL")!,Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!);
 const {data,error}=await db.from("spin_entries").update({status:"approved",approved_at:new Date().toISOString()}).eq("code",code).eq("status","pending").select().single();
 if(error||!data)return new Response("Kode tidak ditemukan atau sudah diproses",{status:404});
 const html=`<h2>Diskon berhasil dikonfirmasi</h2><p>Nama: ${safe(data.full_name)}</p><p>Kode: ${safe(data.code)}</p><p>Diskon: Rp${Number(data.amount).toLocaleString("id-ID")}</p><p>Admin dapat mengirim poster konfirmasi kepada peserta melalui WhatsApp.</p>`;
 await fetch("https://api.resend.com/emails",{method:"POST",headers:{"Authorization":`Bearer ${Deno.env.get("RESEND_API_KEY")}`,"Content-Type":"application/json"},body:JSON.stringify({from:"CERITA ALUM <onboarding@resend.dev>",to:[Deno.env.get("ADMIN_EMAIL")],subject:"Penukaran disetujui — "+data.code,html})});
 return Response.json({ok:true,entry:{name:data.full_name,phone:data.phone,amount:data.amount,code:data.code,status:data.status}});
});
function safe(s:string){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]!))}
