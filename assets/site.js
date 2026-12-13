'use strict';

document.documentElement.classList.add('enhanced');

function setupNavigation() {
  const toggle = document.querySelector('.menu-toggle');
  const navigation = document.querySelector('#primary-nav');
  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navigation.classList.toggle('is-open', open);
  }
  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 781px)').addEventListener('change', event => {
    if (event.matches) setOpen(false);
  });
}

function setupGalleryFilters() {
  const bar = document.querySelector('[data-gallery-filters]');
  if (!bar) return;
  const photos = Array.from(document.querySelectorAll('.full-gallery .photo-tile'));
  const buttons = Array.from(bar.querySelectorAll('button'));
  const count = document.querySelector('[data-gallery-count]');
  bar.hidden = false;
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      for (const option of buttons) option.setAttribute('aria-pressed', String(option === button));
      for (const photo of photos) {
        photo.hidden = filter !== 'All photos' && photo.dataset.category !== filter;
      }
      count.textContent = photos.filter(photo => !photo.hidden).length + ' photos shown.';
    });
  }
}

function setupPhotoViewer() {
  const dialog = document.querySelector('.viewer');
  if (!dialog || !dialog.showModal) return;
  const links = Array.from(document.querySelectorAll('.lightbox-link'));
  const image = dialog.querySelector('.viewer-photo');
  const title = dialog.querySelector('#viewer-title');
  const description = dialog.querySelector('#viewer-description');
  const counter = dialog.querySelector('#viewer-count');
  const close = dialog.querySelector('.viewer-close');
  let collection = [];
  let position = 0;
  let opener;
  function showAt(next) {
    position = (next + collection.length) % collection.length;
    const item = collection[position];
    image.src = item.href;
    image.alt = item.dataset.description;
    title.textContent = item.dataset.title;
    description.textContent = item.dataset.description;
    counter.textContent = item.dataset.category + '  /  ' + (position + 1) + ' of ' + collection.length;
  }
  for (const link of links) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
      event.preventDefault();
      opener = link;
      collection = links.filter(item => !item.closest('[hidden]'));
      showAt(collection.indexOf(link));
      dialog.showModal();
      document.body.classList.add('has-viewer');
      close.focus();
    });
  }
  close.addEventListener('click', () => dialog.close());
  dialog.querySelectorAll('[data-move]').forEach(button => {
    button.addEventListener('click', () => showAt(position + Number(button.dataset.move)));
  });
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showAt(position + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
  dialog.addEventListener('click', event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('has-viewer');
    if (opener) opener.focus({preventScroll:true});
  });
}

function makeElement(tag, style, text) {
  const element = document.createElement(tag);
  if (style) element.className = style;
  if (text) element.textContent = text;
  return element;
}

function memberCard(member) {
  const article = makeElement('article', 'person-card');
  const destination = member.linkedin || member.institution;
  const body = makeElement(destination ? 'a' : 'div', 'person-body');
  if (destination) {
    body.href = destination;
    body.target = '_blank';
    body.rel = 'noopener noreferrer';
    body.setAttribute('aria-label', member.name + ' – ' +
      (member.linkedin ? 'LinkedIn profile' : 'BVRIT faculty profile') + ' (opens in a new tab)');
  }
  const portrait = makeElement('span', 'portrait');
  const words = member.name.replace(/^Dr\.\s*/i, '').trim().split(/\s+/);
  const initials = words[0][0] + (words.length > 1 ? words[words.length - 1][0] : '');
  const monogram = makeElement('span', 'initials', initials.toUpperCase());
  monogram.setAttribute('aria-hidden','true');
  if (member.photo) {
    const img = makeElement('img');
    img.alt = member.name;
    img.width = 100;
    img.height = 100;
    img.loading = 'lazy';
    img.addEventListener('error', () => img.replaceWith(monogram), {once:true});
    img.src = member.photo;
    portrait.append(img);
  } else {
    portrait.append(monogram);
  }
  const information = makeElement('div', 'person-info');
  information.append(makeElement('h3', '', member.name), makeElement('p', 'team-role', member.role),
    makeElement('p', 'person-dept', member.department));
  if (destination) {
    const label = makeElement('span','person-destination');
    if (member.linkedin) {
      const mark = makeElement('span', 'linkedin-mark', 'in');
      mark.setAttribute('aria-hidden', 'true');
      label.append(mark, document.createTextNode('LinkedIn profile'));
    } else {
      label.textContent = 'BVRIT faculty profile';
    }
    information.append(label);
  }
  body.append(portrait, information);
  article.append(body);
  return article;
}

function setupTeam() {
  const list = document.querySelector('#people-list');
  if (!list || !Array.isArray(window.HACKERFAB_TEAM)) return;
  const members = window.HACKERFAB_TEAM;
  const toolbar = document.querySelector('.team-toolbar');
  const buttons = Array.from(toolbar.querySelectorAll('[data-team-filter]'));
  const search = document.querySelector('#team-search');
  const empty = document.querySelector('[data-team-empty]');
  const count = document.querySelector('[data-team-count]');
  const groups = [['students','Student members'],['faculty','Faculty mentors']];
  function selectedGroup() {
    const group = location.hash.slice(1);
    return groups.some(([id]) => id === group) ? group : 'all';
  }
  function render() {
    const filter = selectedGroup();
    const term = search.value.trim().toLocaleLowerCase();
    const filtered = members.filter(member => {
      const text = [member.name, member.department, member.role].join(' ').toLocaleLowerCase();
      return (filter === 'all' || filter === member.group) && text.includes(term);
    });
    list.replaceChildren();
    for (const [id, name] of groups) {
      const matches = filtered.filter(member => member.group === id);
      if (!matches.length) continue;
      const section = makeElement('section', 'member-group');
      const heading = makeElement('h2', '', name);
      heading.id = id + '-heading';
      section.setAttribute('aria-labelledby', heading.id);
      heading.append(makeElement('span', '', '(' + matches.length + ')'));
      const grid = makeElement('div', 'people-grid');
      matches.forEach(member => grid.append(memberCard(member)));
      section.append(heading, grid);
      list.append(section);
    }
    buttons.forEach(button => button.setAttribute('aria-pressed',String(button.dataset.teamFilter === filter)));
    empty.hidden = filtered.length > 0;
    count.textContent = filtered.length + (filtered.length === 1 ? ' member shown.' : ' members shown.');
  }
  buttons.forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.teamFilter;
    if (selectedGroup() !== filter) location.hash = filter;
  }));
  search.addEventListener('input',render);
  window.addEventListener('hashchange',render);
  toolbar.hidden = false;
  render();
}

setupNavigation();
setupGalleryFilters();
setupPhotoViewer();
setupTeam();
