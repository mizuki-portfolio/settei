'use strict';

{
  const themeRadios = document.querySelectorAll('input[name="theme"]');
  const body = document.body;

  const savedTheme = localStorage.getItem('theme') || 'light';
  body.classList.add(savedTheme);
  document.querySelector(`input[name="theme"][value="${savedTheme}"]`).checked = true;

  themeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      body.classList.remove('light', 'dark');
      body.classList.add(radio.value);

      localStorage.setItem('theme', radio.value);
    });
  });

  const fontSizes = document.querySelectorAll('.font-select');

  const savedFontSize = localStorage.getItem('font') || 'small';
  body.classList.add(savedFontSize);
  fontSizes.forEach((select) => {
    select.value = savedFontSize;
  });

  fontSizes.forEach((select) => {
    select.addEventListener('change', () => {
      body.classList.remove('small', 'medium', 'large');
      body.classList.add(select.value);

      localStorage.setItem('font', select.value);
    })
  });

  const lineHeightSelect = document.querySelectorAll('.line-height-select');

  const savedLineHeight = localStorage.getItem('line') || 'narrow';
  body.classList.add(savedLineHeight);
  lineHeightSelect.forEach((select) => {
    select.value = savedLineHeight;
  });


  lineHeightSelect.forEach((select) => {
    select.addEventListener('change', () => {
      body.classList.remove('narrow', 'normal', 'wide');
      body.classList.add(select.value);

      localStorage.setItem('line', select.value);
    });
  });

  const reset = document.querySelector('.reset');

  reset.addEventListener('click', () => {
    if(!confirm('リセットしますか？')){
      return;
    }
    body.classList.remove(
      'light', 'dark',
      'small', 'medium', 'large',
      'narrow', 'normal', 'wide'
    );
    body.classList.add('light', 'small', 'narrow');
    localStorage.setItem('theme', 'light');
    localStorage.setItem('font', 'small');
    localStorage.setItem('line', 'narrow');
    document.querySelector('input[name="theme"][value="light"]').checked = true;

    fontSizes.forEach((select) => {
      select.value = 'small';
    });

    lineHeightSelect.forEach((select) => {
      select.value = 'narrow';
    });
  });
}