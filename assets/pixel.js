/* Meta Pixel — dataset 1025399003801184 (Amazonbeclick, business "Dvir Cohen").
   PageView on every page · InitiateCheckout on checkout.html · Lead on the contact form ·
   Contact on any WhatsApp link · AddPaymentInfo on a valid checkout submit.
   Purchase is sent from thanks.html (once per browser). */
!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','1025399003801184');
fbq('track','PageView');
(function(){
  var P=499,page=location.pathname.split('/').pop()||'index.html';
  if(page==='checkout.html')fbq('track','InitiateCheckout',{value:P,currency:'ILS',content_name:'PROMPT course Jan-2027'});
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href*="wa.me"]');
    if(a)fbq('track','Contact');
  },true);
  document.addEventListener('submit',function(e){
    var f=e.target;if(!f||!f.checkValidity||!f.checkValidity())return;
    if(page==='checkout.html')fbq('track','AddPaymentInfo',{value:P,currency:'ILS'});
    /* Lead fires from the contact form only after the e-mail was sent */
  },true);
})();
