'use strict';
const toggle = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#navigation');
toggle.addEventListener('click', () => {
  const open = toggle.getAttribute('aria-expanded') !== 'true';
  toggle.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('is-open', open);
});
navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', 'false'); navigation.classList.remove('is-open');
}));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#subject').value = link.dataset.service;
}));
const gallery = document.querySelector('#gallery');
document.querySelector('#open-gallery').addEventListener('click', () => gallery.showModal());
document.querySelector('#close-gallery').addEventListener('click', () => gallery.close());
gallery.addEventListener('click', event => {
  if (event.target === gallery) { const b = gallery.getBoundingClientRect(); if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) gallery.close(); }
});
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  document.querySelector('#form-result').textContent = `Vista previa de tu mensaje\n\nTema: ${data.get('tema')}\nDe: ${data.get('nombre')} ${data.get('apellido')}\n\n${data.get('mensaje')}\n\nDemo: el mensaje no fue enviado y no se guardaron tus datos.`;
});
