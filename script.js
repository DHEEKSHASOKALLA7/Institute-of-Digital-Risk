/* Smooth scrolling for navbar links */

document.querySelectorAll('.nav-links a').forEach(link => {
link.addEventListener('click', function(e) {

```
e.preventDefault();

const targetId = this.getAttribute('href');
const targetSection = document.querySelector(targetId);

targetSection.scrollIntoView({
  behavior: 'smooth'
});
```

});
});

/* Explore Programs button scroll */

const exploreBtn = document.querySelector('.cta');

exploreBtn.addEventListener('click', () => {

const servicesSection = document.querySelector('#services');

servicesSection.scrollIntoView({
behavior: 'smooth'
});

});

/* Simple contact form feedback */

const form = document.querySelector("form");

form.addEventListener("submit", function(e) {

e.preventDefault();

alert("Thank you! Your interest has been registered.");

form.reset();

});
