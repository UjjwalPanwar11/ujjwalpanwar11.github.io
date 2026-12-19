'use strict';

const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const navLinks = document.querySelector('#navlinks');

function setMenu(open) {
  menu.setAttribute('aria-expanded', String(open));
  menu.firstChild.textContent = open ? 'Close ' : 'Menu ';
  menu.querySelector('span').textContent = open ? '×' : '☰';
}

menu.hidden = false;
menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
navLinks.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('.brand')) setMenu(false);
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) setMenu(false);
});
nav.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Each gallery keeps its own selected view. The anchors still open the full image without JS.
const featured = [
  {
    title: 'DiDi Campaign Pulse',
    label: 'RMIT industry capstone',
    summary: 'Which campaigns need attention, and can the team trust the numbers?',
    link: '#didi-project',
    image: 'campaign-control.jpg',
    caption: 'DiDi Campaign Pulse · Control Tower'
  },
  {
    title: 'Catalyst fundraising analytics',
    label: 'Tableau · RMIT coursework',
    summary: 'How much of the charity’s revenue comes from its most generous donors?',
    link: '#catalyst-project',
    image: 'catalyst.jpg',
    caption: 'Catalyst · Fundraising dashboard'
  },
  {
    title: 'Melbourne coffee shops',
    label: 'Independent Power BI project',
    summary: 'Do loyalty members spend more than other customers across ten Melbourne cafés?',
    link: '#coffee-project',
    image: 'coffee-1.png',
    caption: 'Melbourne coffee shops · Overview'
  }
];

const campaigns = [
  ['campaign-control.jpg', 'Control Tower ranks campaigns by urgency and flags unreliable data.'],
  ['campaign-investigation.jpg', 'An investigation checklist helps the team narrow down the cause of a drop in engagement.'],
  ['campaign-360.jpg', 'Campaign 360 compares channel performance and shows when the campaign status changed.'],
  ['campaign-lab.jpg', 'Optimisation Lab compares click-through rates across campaigns and age groups.']
];

const coffee = [
  'The overview compares satisfaction and loyalty membership across 348 customers.',
  'Customers who gave higher ratings tended to spend more.',
  'Customers aged 30–33 had the highest average spend in this sample.',
  'Melbourne Central had the highest average spend. Bourke Street had the lowest.',
  'Members spent $840 on average, compared with $856 for non-members.',
  'Customers in the Legend group spent more than twice as much as those in the Drifting group.'
];

function setImage(link, filename, caption) {
  const image = link.querySelector('img');
  link.href = 'assets/' + filename;
  link.dataset.caption = caption;
  link.setAttribute('aria-label', 'Enlarge ' + caption);
  image.alt = caption;
  image.src = link.href;
}

function choices(selector, show) {
  const group = document.querySelector(selector);
  const buttons = [...group.querySelectorAll('button')];
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(button === item)));
      show(index, button.textContent);
    });
    button.addEventListener('keydown', event => {
      const keys = {
        ArrowRight: (index + 1) % buttons.length,
        ArrowLeft: (index - 1 + buttons.length) % buttons.length,
        Home: 0,
        End: buttons.length - 1
      };
      if (!Object.hasOwn(keys, event.key)) return;
      event.preventDefault();
      const next = buttons[keys[event.key]];
      next.focus();
      next.click();
    });
  });
}

choices('.hero-tabs', index => {
  const project = featured[index];
  setImage(document.querySelector('.hero-shot'), project.image, project.caption);
  document.querySelector('#hero-project-name').textContent = project.title;
  document.querySelector('.hero-project-label').textContent = project.label;
  document.querySelector('#hero-project-desc').textContent = project.summary;
  document.querySelector('#hero-project-link').href = project.link;
  document.querySelector('.showcase-top span:last-child').textContent = '0' + (index + 1) + ' / 03';
});

choices('#didi-tabs', (index, label) => {
  const [filename, description] = campaigns[index];
  setImage(document.querySelector('#didi-main a'), filename, 'Campaign Pulse · ' + label);
  document.querySelector('#didi-project .caption').textContent = description;
});

choices('#coffee-tabs', (index, label) => {
  setImage(document.querySelector('#coffee-zoom'), 'coffee-' + (index + 1) + '.png', 'Melbourne coffee shops · ' + label);
  document.querySelector('#coffee-project .caption').textContent = coffee[index];
});

// Keep the close control in view when a large dashboard is zoomed and scrolled.
const dialog = document.querySelector('#zoom');
const picture = document.querySelector('#zoom-img');
const size = document.querySelector('#size');
const scroller = document.querySelector('.image-scroll');

function setZoom(enlarged) {
  scroller.classList.toggle('enlarged', enlarged);
  size.setAttribute('aria-pressed', String(enlarged));
  size.textContent = enlarged ? 'Fit image' : 'Zoom in';
  scroller.scrollTo(0, 0);
}

if (typeof dialog.showModal === 'function') {
  document.querySelectorAll('.image-button').forEach(link => {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.querySelector('#zoom-caption').textContent = link.dataset.caption;
      picture.src = link.href;
      picture.alt = link.querySelector('img').alt;
      dialog.showModal();
      setZoom(false);
    });
  });
  size.addEventListener('click', () => setZoom(!scroller.classList.contains('enlarged')));
  picture.addEventListener('click', () => size.click());
  document.querySelector('#close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => picture.removeAttribute('src'));
}
