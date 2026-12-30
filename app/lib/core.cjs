// Garfield ReceptionDesk core: approved-answer matching only.
// Never invents stock, price, discount, delivery or policy claims.
const FAQS = [
  { id:"shipping", keys:["ship","delivery","arrive","送貨","運送","多久到"], q:"How long is delivery?", a:"Delivery times are shown at checkout for your address. If your order is urgent, leave your email and the merchant will confirm before you pay." },
  { id:"returns", keys:["return","refund","exchange","退貨","退款","換貨"], q:"What is your return policy?", a:"Returns follow the store policy page. Leave your email and the merchant will confirm the exact window for this product." },
  { id:"size", keys:["size","fit","measure","尺寸","大小","合身"], q:"Which size should I choose?", a:"Check the size chart on the product page. Still unsure? Leave your measurements and email for a human reply." },
  { id:"discount", keys:["discount","coupon","code","sale","折扣","優惠"], q:"Is there a discount code?", a:"We only quote discounts the merchant has approved and published. No approved code matches right now — join the lead list and the merchant can send one if available." },
  { id:"stock", keys:["stock","available","sold out","庫存","有貨"], q:"Is this in stock?", a:"Live stock is shown on the product page. We never guess availability in chat; leave your email to be notified." },
  { id:"warranty", keys:["warranty","guarantee","repair","保固","維修"], q:"Is there a warranty?", a:"Warranty terms are on the product page. Leave your email and the merchant will confirm coverage in writing." },
];
function answerQuestion(text){
  const t=String(text||"").toLowerCase();
  const hit=FAQS.find(f=>f.keys.some(k=>t.includes(k)));
  if(hit) return {answered:true,faqId:hit.id,answer:hit.a,captureLead:false};
  return {answered:false,faqId:null,answer:"I don't have a merchant-approved answer for that yet, so I won't guess. Leave your email and the merchant replies personally — your question also becomes a draft FAQ for approval.",captureLead:true};
}
const TIERS=[
 {name:"Starter",price:19,features:["Approved-answer product Q&A widget","100 answered questions/month","Unanswered-question lead capture","FAQ approval inbox"]},
 {name:"Growth",price:39,features:["Everything in Starter","500 answered questions/month","Lead pipeline + CSV export","Objection scripts (price, shipping, returns)"]},
 {name:"Scale",price:79,features:["Everything in Growth","2,000 answered questions/month","Multilingual approved answers (EN/繁中)","Priority support"]},
];
module.exports={FAQS,answerQuestion,TIERS};
