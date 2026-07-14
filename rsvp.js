document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('rsvp-form');
  var envelope = document.getElementById('rsvp-envelope');
  var confirmationHeading = document.getElementById('confirmation-heading');
  var confirmationText = document.getElementById('confirmation-text');
  var attendYes = document.getElementById('attend-yes');
  var attendNo = document.getElementById('attend-no');
  var submitBtn = form.querySelector('.rsvp-submit');

  var prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Letter-by-letter animation for the heading ----
  function splitIntoLetters(el) {
    var text = el.textContent;
    el.textContent = '';
    el.setAttribute('aria-label', text);
    Array.from(text).forEach(function (char, i) {
      var span = document.createElement('span');
      span.className = 'letter-in';
      span.style.animationDelay = (i * 45) + 'ms';
      // Preserve spaces visually
      span.textContent = char === ' ' ? '\u00A0' : char;
      span.setAttribute('aria-hidden', 'true');
      el.appendChild(span);
    });
  }

  if (!prefersReducedMotion) {
    var heading = document.querySelector('.rsvp-heading');
    if (heading) splitIntoLetters(heading);

    var eyebrow = document.querySelector('.rsvp-eyebrow');
    var subheading = document.querySelector('.rsvp-subheading');
    if (eyebrow) eyebrow.classList.add('fade-in-up');
    if (subheading) {
      subheading.classList.add('fade-in-up');
      subheading.style.animationDelay = '0.15s';
    }
  }

  // ---- Staggered entrance animation for form fields ----
  if (!prefersReducedMotion) {
    var animatedEls = form.querySelectorAll('.field-group, .rsvp-submit');
    animatedEls.forEach(function (el, i) {
      el.style.animationDelay = (0.5 + i * 0.07) + 's';
      el.classList.add('field-animate-in');
    });
  }

  function updateDecliningState() {
    if (attendNo.checked) {
      form.classList.add('is-declining');
    } else {
      form.classList.remove('is-declining');
    }
  }

  attendYes.addEventListener('change', updateDecliningState);
  attendNo.addEventListener('change', updateDecliningState);
  updateDecliningState();

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    // Prevent double-submits while the seal animation is playing
    if (submitBtn.classList.contains('is-sealing')) return;

    var name = document.getElementById('full-name').value.trim() || 'there';
    var isAttending = attendYes.checked;
    var firstName = name.split(' ')[0];

    // NOTE: This currently only shows a confirmation message in the browser.
    // To actually collect responses, connect this form to a service like
    // Formspree, Google Forms, or your own backend, then send the form
    // data there before (or instead of) showing the confirmation below.

    function reveal() {
      if (isAttending) {
        confirmationHeading.textContent = 'Thank You, ' + firstName + '!';
        confirmationText.textContent = "Your reply has been received. We can't wait to celebrate with you.";
      } else {
        confirmationHeading.textContent = 'We\'ll Miss You';
        confirmationText.textContent = 'Thank you for letting us know, ' + firstName + '. You\'ll be in our hearts on the day.';
      }
      envelope.classList.add('is-sealed');
    }

    if (prefersReducedMotion) {
      reveal();
      return;
    }

    // Brief "sealing" pulse on the button before the card flips
    submitBtn.classList.add('is-sealing');
    setTimeout(reveal, 450);
  });
});
// Makes any element with id="back-link" go back to the actual previous
// page in the browser's history (e.g. mainpage -> rsvp -> back to mainpage,
// or details -> rsvp -> back to details), instead of always going to one
// fixed page.
//
// The href already set on the link (e.g. href="mainpage.html") is kept as
// a fallback for when there's no real history to go back to — for example
// if someone opens the page directly from a shared link in a new tab.

document.addEventListener('DOMContentLoaded', function () {
  var backLink = document.getElementById('back-link');
  if (!backLink) return;

  backLink.addEventListener('click', function (e) {
    if (window.history.length > 1) {
      e.preventDefault();
      window.history.back();
    }
  });
});