// ----- script.js -----
// just a small creative touch – console greet and any future interactivity

(function() {
  // log event name
  console.log('🚀 Ideathon & Esports · ACEM Kalkanki');
  console.log('✨ designed by Biraj Pandey');

  // optional: add a subtle animation on card entrance? 
  // but we keep it lightweight, all styling is in css.

  // you can add any dynamic behaviour here later.
  // e.g. track clicks on register buttons (just for demo)
  const registerBtns = document.querySelectorAll('.btn-register');
  registerBtns.forEach(btn => {
    btn.addEventListener('click', function(e) {
      // just a playful console note, link still works
      console.log('🔗 redirecting to registration form...');
    });
  });

})();