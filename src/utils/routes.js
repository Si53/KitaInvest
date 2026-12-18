import { lessons } from '../data/topics/catalog.js';

const slugs = {
  home: '', dashboard: 'dasbor', category: 'profil', form: 'profil/formulir',
  summary: 'profil/ringkasan', learning: 'belajar', simulation: 'simulasi', journey: 'perjalanan',
};

export function pageHref(page, topicId) {
  return '#/' + slugs[page] + (page === 'learning' && topicId ? '/' + topicId : '');
}

export function readRoute(hash = '') {
  const lesson = lessons.find(({id}) => pageHref('learning', id) === hash);
  if (lesson) return { page: 'learning', topicId: lesson.id };
  const page = Object.keys(slugs).find(key => pageHref(key) === hash);
  return { page: page || 'home', topicId: null };
}
