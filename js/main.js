/* js/main.js */

/**
 * Mobile menu (burger)
 * WAI-ARIA Disclosure pattern + focus management
 */
const burger = document.querySelector('.header__burger');
const nav = document.querySelector('.header__nav');
const navLinks = nav.querySelectorAll('.header__link');

const MOBILE_MENU_CLASS = 'header__nav--open';
const BURGER_ACTIVE_CLASS = 'header__burger--active';

function openMenu() {
  burger.setAttribute('aria-expanded', 'true');
  nav.setAttribute('aria-hidden', 'false');
  burger.classList.add(BURGER_ACTIVE_CLASS);
  nav.classList.add(MOBILE_MENU_CLASS);
  document.body.style.overflow = 'hidden'; // блокируем скролл сайта под меню
}

function closeMenu() {
  burger.setAttribute('aria-expanded', 'false');
  nav.setAttribute('aria-hidden', 'true');
  burger.classList.remove(BURGER_ACTIVE_CLASS);
  nav.classList.remove(MOBILE_MENU_CLASS);
  document.body.style.overflow = '';
}

function toggleMenu() {
  const isOpen = nav.classList.contains(MOBILE_MENU_CLASS);
  if (isOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

/* Клик по бургеру */
burger.addEventListener('click', toggleMenu);

/* Закрыть меню по клику на ссылку (пользователь перешёл — меню должно уйти) */
navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

/* Закрыть меню по Escape */
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains(MOBILE_MENU_CLASS)) {
    closeMenu();
    burger.focus(); // возврат фокуса на кнопку
  }
});

/* Если окно расширили до планшета — меню закрываем принудительно */
window.addEventListener('resize', () => {
  if (window.innerWidth >= 768 && nav.classList.contains(MOBILE_MENU_CLASS)) {
    closeMenu();
  }
});

/* ==========================================================================
   Header: scrolled state
   ========================================================================== */
const header = document.querySelector('.header');

function handleHeaderScroll() {
  if (window.scrollY > 8) {
    header.classList.add('header--scrolled');
  } else {
    header.classList.remove('header--scrolled');
  }
}

handleHeaderScroll(); // проверка при старте (при перезагрузке скролл может быть сохранён)
window.addEventListener('scroll', handleHeaderScroll, { passive: true });
/* ==========================================================================
   Contact Form Validation & Submission
   ========================================================================== */
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  const nameInput = document.getElementById('user-name');
  const emailInput = document.getElementById('user-email');
  const statusBox = contactForm.querySelector('.form-status');

  // Функция проверки валидности email
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  // Показ ошибки у конкретного поля
  function showError(input, message) {
    input.classList.add('is-invalid');
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.add('is-visible');
    }
  }

  // Очистка ошибки
  function clearError(input) {
    input.classList.remove('is-invalid');
    const errorEl = input.parentElement.querySelector('.form-error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.remove('is-visible');
    }
  }

  // Снятие ошибок «на лету» при вводе текста
  nameInput.addEventListener('input', () => clearError(nameInput));
  emailInput.addEventListener('input', () => clearError(emailInput));

  // Обработка отправки формы
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Останавливаем перезагрузку страницы
    statusBox.textContent = '';
    statusBox.className = 'form-status';

    let hasErrors = false;

    // Валидация имени
    if (!nameInput.value.trim()) {
      showError(nameInput, 'Please enter your name');
      hasErrors = true;
    }

    // Валидация email
    if (!emailInput.value.trim()) {
      showError(emailInput, 'Please enter your email');
      hasErrors = true;
    } else if (!isValidEmail(emailInput.value.trim())) {
      showError(emailInput, 'Please enter a valid email address');
      hasErrors = true;
    }

    if (hasErrors) return;

    // Имитация асинхронной отправки данных (AJAX / Fetch)
    const submitBtn = contactForm.querySelector('.form-submit');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Эмулируем ответ сервера через 1 секунду
    setTimeout(() => {
      submitBtn.disabled = false;
      submitBtn.textContent = 'Submit';
      contactForm.reset();

      statusBox.textContent = 'Thank you! Your message has been sent successfully.';
      statusBox.classList.add('is-success');
    }, 1000);
  });
}
