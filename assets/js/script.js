'use strict';

// Adapted from the vCard template by codewithsadee (MIT)

// sidebar toggle (small screens)
const sidebar = document.querySelector('[data-sidebar]');
document.querySelector('[data-sidebar-btn]').addEventListener('click', () => sidebar.classList.toggle('active'));

// page navigation
const navLinks = document.querySelectorAll('[data-nav-link]');
const pages = document.querySelectorAll('[data-page]');

navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.forEach((other) => other.classList.toggle('active', other === link));
    pages.forEach((page) => page.classList.toggle('active', page.dataset.page === link.dataset.navLink));
    window.scrollTo(0, 0);
  });
});

// project filter: buttons on large screens, dropdown on small ones
const select = document.querySelector('[data-select]');
const selectValue = document.querySelector('[data-select-value]');
const filterButtons = document.querySelectorAll('[data-filter-btn]');
const projects = document.querySelectorAll('[data-filter-item]');

const applyFilter = (label) => {
  const category = label.toLowerCase();
  selectValue.textContent = label;
  filterButtons.forEach((button) => button.classList.toggle('active', button.textContent === label));
  projects.forEach((item) => item.classList.toggle('active', category === 'all' || item.dataset.category === category));
};

select.addEventListener('click', () => select.classList.toggle('active'));

document.querySelectorAll('[data-select-item]').forEach((item) => {
  item.addEventListener('click', () => {
    select.classList.remove('active');
    applyFilter(item.textContent);
  });
});

filterButtons.forEach((button) => button.addEventListener('click', () => applyFilter(button.textContent)));