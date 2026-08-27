// Substitua pela URL final do checkout da Cakto antes de publicar a campanha.
const CHECKOUT_URL = "#oferta";

document.querySelectorAll("[data-checkout]").forEach((link) => {
  link.href = CHECKOUT_URL;
});

// Estrutura pronta para o Meta Pixel. Defina o ID quando estiver disponível.
const META_PIXEL_ID = "";
if (META_PIXEL_ID) {
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
  n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
  n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
  t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
  (window, document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}
