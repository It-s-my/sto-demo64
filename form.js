const form = document.querySelector('#request');
const fields = form.elements;
const result = document.querySelector('#result');
const submit = form.querySelector('[type=submit]');
const summary = document.querySelector('#summary');

document.querySelector('#example').addEventListener('click', () => {
  fields.car.value = 'Lada Vesta';
  fields.problem.value = document.body.dataset.service ? document.querySelector('[data-work]').dataset.work : 'Стук при торможении';
  fields.phone.value = '+7 (000) 000-00-00';
  result.hidden = true;
  fields.phone.focus();
});

form.addEventListener('input', () => { result.hidden = true; });
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  submit.disabled = true;
  result.hidden = true;
  try {
    const data = Object.fromEntries(new FormData(form));
    summary.textContent = 'Пример заявки: '+data.car+' · '+data.problem+' · '+data.phone;
    form.reset();
  } catch (error) {
    summary.textContent = error.message || 'Ошибка связи. Попробуйте ещё раз.';
  } finally {
    result.hidden = false;
    submit.disabled = false;
  }
});
for (const link of document.querySelectorAll('[data-work]')) {
  link.addEventListener('click', () => {
    const work = link.dataset.work;
    if (!fields.problem.value || fields.problem.value === fields.problem.dataset.suggested) {
      fields.problem.value = work;
      fields.problem.dataset.suggested = work;
    }
    result.hidden = true;
    fields.car.focus({preventScroll:true});
  });
}
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const reveals = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('entered');
        reveals.unobserve(entry.target);
      }
    }
  }, {threshold: 0.08});
  const garage = document.documentElement.classList.contains('g13');
  const selector = garage
    ? '#services > .eyebrow, #services > h2, .service-card, .booking, .route, footer'
    : '.service-card, .booking, .route';
  document.querySelectorAll(selector).forEach(section => {
    if (garage) section.classList.add('reveal-ready');
    reveals.observe(section);
  });
}

