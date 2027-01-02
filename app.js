import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

// Isi dua nilai ini setelah membuat project Supabase. Jangan pernah taruh service_role key di sini.
const SUPABASE_URL = "https://lwrexyqkxdsehggofvxf.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_wPAkEfkxHzZ_IMGdrhjxjw_kme8df4K";
const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const prices = [500,1000,2000,3000,4000,5000];
const colors = ["#8b5cf6","#31234a","#a855f7","#4c1d75","#c084fc","#5b21b6"];
const canvas=document.querySelector("#wheel"),ctx=canvas.getContext("2d");
const arc=Math.PI*2/prices.length;
function draw(rotation=0){ctx.clearRect(0,0,520,520);prices.forEach((p,i)=>{let a=-Math.PI/2+i*arc+rotation;ctx.beginPath();ctx.moveTo(260,260);ctx.arc(260,260,245,a,a+arc);ctx.closePath();ctx.fillStyle=colors[i];ctx.fill();ctx.strokeStyle="#e7d7ff";ctx.lineWidth=3;ctx.stroke();ctx.save();ctx.translate(260,260);ctx.rotate(a+arc/2);ctx.textAlign="right";ctx.fillStyle="#fff";ctx.font="bold 25px Arial";ctx.fillText("Rp"+p.toLocaleString("id-ID"),215,9);ctx.restore()})}
draw();
const nameEl=document.querySelector("#name"),phoneEl=document.querySelector("#phone"),consentEl=document.querySelector("#consent"),spinBtn=document.querySelector("#spin"),statusEl=document.querySelector("#status"),resultEl=document.querySelector("#result");
function ready(){spinBtn.disabled=!(nameEl.value.trim()&&phoneEl.value.trim()&&consentEl.checked)}
[nameEl,phoneEl,consentEl].forEach(el=>el.addEventListener("input",ready));consentEl.addEventListener("change",ready);
function normalizePhone(v){return v.replace(/[^\d+]/g,"").replace(/^0/,"62")}
function makeCode(){return "CA-"+crypto.randomUUID().replaceAll("-","").slice(0,8).toUpperCase()}
let busy=false;
spinBtn.addEventListener("click",async()=>{
 if(busy)return;
 if(SUPABASE_URL.startsWith("ISI_")){statusEl.textContent="Website belum dikonfigurasi. Admin perlu mengisi URL dan anon key Supabase di app.js.";return}
 const name=nameEl.value.trim(),phone=normalizePhone(phoneEl.value);
 if(name.length<2||phone.replace(/\D/g,"").length<9){statusEl.textContent="Periksa nama dan nomor WhatsApp.";return}
 busy=true;spinBtn.disabled=true;statusEl.textContent="Sedang memproses spin...";
 try{
   // RPC server-side memilih hadiah dan membatasi satu spin per nomor per hari.
   const {data,error}=await supabase.rpc("spin_discount",{p_name:name,p_phone:phone});
   if(error)throw error;
   const row=Array.isArray(data)?data[0]:data;
   if(!row)throw new Error("Tidak ada hasil dari server.");
   const idx=prices.indexOf(Number(row.amount));
   if(idx<0)throw new Error("Hadiah dari server tidak valid.");
   const turns = 7 * 2 * Math.PI + (prices.length - idx) * arc - arc / 2;
   const start=performance.now(),duration=4300;
   function animate(now){let t=Math.min(1,(now-start)/duration),ease=1-Math.pow(1-t,5);draw(turns*ease);if(t<1)requestAnimationFrame(animate);else{
     resultEl.classList.remove("hidden");resultEl.innerHTML=`Hasil spin kamu<strong>Rp${Number(row.amount).toLocaleString("id-ID")}</strong>Kode: <b class="code">${row.code}</b><p>Simpan kode ini dan kirim ke admin melalui saluran resmi CERITA ALUM. Tunggu konfirmasi admin sebelum melakukan pembayaran.</p>`;
     statusEl.textContent="Spin berhasil dicatat. Satu nomor hanya dapat spin sekali per hari.";
   }}requestAnimationFrame(animate);
 }catch(e){statusEl.textContent=e.message?.includes("already_spun")?"Nomor ini sudah melakukan spin hari ini.":`Spin gagal: ${e.message||"Coba lagi nanti."}`;spinBtn.disabled=false;busy=false;return}
 busy=false;
});
