const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme) root.setAttribute('data-theme', savedTheme);
updateIcon(root.getAttribute('data-theme') || 'light');

const themeToggle = document.getElementById('themeToggle');
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateIcon(next);
  });
}
function updateIcon(theme) {
  const icon = document.querySelector('#themeToggle .icon');
  if (icon) icon.textContent = theme === 'dark' ? '🌙' : '☀️';
}

const nav = document.querySelector('.nav-shadow');
if (nav) window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 10));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.tabs li').forEach(tab => tab.addEventListener('click', () => {
  document.querySelectorAll('.tabs li').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
}));

// Course page search, filter, and details modal
const courseSearch = document.getElementById('courseSearch');
const courseCategory = document.getElementById('courseCategory');
const courseItems = [...document.querySelectorAll('.course-item')];
const courseCount = document.getElementById('courseCount');
function filterCourses() {
  const term = (courseSearch?.value || '').toLowerCase().trim();
  const category = courseCategory?.value || 'all';
  let visible = 0;
  courseItems.forEach(item => {
    const title = item.dataset.title.toLowerCase();
    const categories = item.dataset.category;
    const matchText = !term || title.includes(term) || item.textContent.toLowerCase().includes(term);
    const matchCat = category === 'all' || categories.includes(category);
    const show = matchText && matchCat;
    item.classList.toggle('hide', !show);
    if (show) visible++;
  });
  if (courseCount) courseCount.textContent = `${visible} course${visible === 1 ? '' : 's'}`;
}
courseSearch?.addEventListener('input', filterCourses);
courseCategory?.addEventListener('change', filterCourses);
filterCourses();

document.querySelectorAll('.course-more').forEach(btn => {
  btn.addEventListener('click', () => {
    const title = btn.dataset.course;
    const modalTitle = document.getElementById('courseModalLabel');
    const modalText = document.getElementById('courseModalText');
    if (modalTitle) modalTitle.textContent = title;
    if (modalText) modalText.textContent = `${title} includes short lessons, practical examples, and project-style practice for a smooth learning experience on desktop, tablet, and mobile.`;
    const modalEl = document.getElementById('courseModal');
    if (modalEl && window.bootstrap) new bootstrap.Modal(modalEl).show();
  });
});

// Login page interactions
const showPassword = document.getElementById('showPassword');
const password = document.getElementById('password');
showPassword?.addEventListener('click', () => {
  const visible = password.type === 'text';
  password.type = visible ? 'password' : 'text';
  showPassword.textContent = visible ? 'Show' : 'Hide';
});

const loginForm = document.getElementById('loginForm');
loginForm?.addEventListener('submit', event => {
  event.preventDefault();
  const email = document.getElementById('email');
  const message = document.getElementById('loginMessage');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  emailError.textContent = '';
  passwordError.textContent = '';
  message.textContent = '';
  message.className = 'form-message';

  let valid = true;
  if (!email.value || !email.checkValidity()) { emailError.textContent = 'Enter a valid email address.'; valid = false; }
  if (!password.value || password.value.length < 6) { passwordError.textContent = 'Password must be at least 6 characters.'; valid = false; }
  if (!valid) {
    loginForm.classList.remove('shake');
    void loginForm.offsetWidth;
    loginForm.classList.add('shake');
    message.textContent = 'Please fix the fields above.';
    message.classList.add('error');
    return;
  }
  message.textContent = 'Login form validated successfully. Connect this to your backend when ready.';
  message.classList.add('success');
  loginForm.reset();
});
