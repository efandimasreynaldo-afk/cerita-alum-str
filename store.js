const PRODUCTS={
 "member-ai":{name:"Member Animasi AI",price:15000,description:"Akses grup WhatsApp setelah pembayaran diverifikasi."},
 "skill-10":{name:"10 Skill Animasi",price:9000,description:"File ZIP melalui link download setelah pembayaran diverifikasi."}
};
const rupiah=n=>new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(n);
const checkout=document.querySelector("#checkout-modal"),payment=document.querySelector("#payment-modal");
let selected=null, buyer=null;
document.querySelectorAll("[data-product]").forEach(btn=>btn.addEventListener("click",()=>{
 selected=PRODUCTS[btn.dataset.product];document.querySelector("#checkout-title").textContent=selected.name;
 document.querySelector("#checkout-description").textContent=selected.description;
 document.querySelector("#checkout-price").textContent=rupiah(selected.price);
 document.querySelector("#checkout-message").textContent="";checkout.hidden=false;
}));
document.querySelector("#close-modal").addEventListener("click",()=>checkout.hidden=true);
document.querySelector("#close-payment").addEventListener("click",()=>payment.hidden=true);
[checkout,payment].forEach(m=>m.addEventListener("click",e=>{if(e.target===m)m.hidden=true}));
document.querySelector("#checkout-form").addEventListener("submit",e=>{
 e.preventDefault();buyer=Object.fromEntries(new FormData(e.currentTarget).entries());
 document.querySelector("#payment-summary").textContent=`${selected.name} — ${rupiah(selected.price)}. Nama: ${buyer.name}.`;
 checkout.hidden=true;payment.hidden=false;
 // This starter does not mark an order paid. Admin must verify actual incoming funds.
});
document.querySelector("#copy-dana").addEventListener("click",async()=>{
 try{await navigator.clipboard.writeText("083197793219");document.querySelector("#payment-message").textContent="Nomor DANA disalin."}
 catch{document.querySelector("#payment-message").textContent="Nomor DANA: 083197793219"}
});
