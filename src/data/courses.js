import phoneShoot from '../assets/images/phone-shoot.webp';
import gradingDesk from '../assets/images/grading-desk.webp';
import colorWheels from '../assets/images/color-wheels.webp';
import lowerThird from '../assets/images/lower-third.webp';
import openingTitle from '../assets/images/opening-title.webp';
import potter from '../assets/images/potter.webp';
import interview from '../assets/images/interview.webp';
import frames from '../assets/images/frames.webp';
import audio from '../assets/images/audio.webp';
import color from '../assets/images/color.webp';
import motion from '../assets/images/motion.webp';

// Список обложек: по названию можно получить нужное изображение.
export const covers = {
  potter,
  frames,
  audio,
  color,
  motion,
  phoneShoot,
  interview,
  gradingDesk,
  colorWheels,
  lowerThird,
  openingTitle,
};

// Контрольные суммы фотографий нужны для проверки повторов.
export const coverHashes = {
  phoneShoot: '99e3a4a11ac3791d47ec57d4715ad9484c27e47c2ba5b94547239f7e725e7eea',
  interview: '871ed61b642c7b6163fd2f44b9d0499e7f3f0c561f783c9a59b2d867b0d8b4e7',
  gradingDesk: '12f5b4f41a0a5d3330dcc5783c4363051a74a9b4c885e098fe718176f09ae7cd',
  colorWheels: '78eb8c243930ab60e0d357f139e240652a1f95efd25053c40a57dc8e6aab2659',
  lowerThird: '00d7e87e699b8412f798d69550bbfb2ae0b351bac1ae0b6a1684128d953d9a41',
  openingTitle: 'aaea2c3c93f349bfa6fb19239840287f158907360aa2ae5f58d441360b007df2',
};

// Возвращает загруженное фото курса или его стандартную обложку.
export function courseImage(course) {
  return course.photo || covers[course.cover];
}
export const defaultCovers = {
  'Кадры и ритм': 'frames',
  Звук: 'audio',
  Цветокоррекция: 'color',
  'Моушн-дизайн': 'motion',
};
export const categories = Object.keys(defaultCovers);
export const programs = ['CapCut', 'DaVinci Resolve', 'Adobe After Effects'];
export const devices = ['Телефон', 'Компьютер'];
export const levels = ['С нуля', 'С опытом'];
// Выбор правильного окончания слова в зависимости от числа часов или курсов.
const plurals = new Intl.PluralRules('ru');
export function counted(n, words) {
  return n + ' ' + (words[plurals.select(n)] || words.many);
}
export const hoursLabel = (n) => counted(n, { one: 'час', few: 'часа', many: 'часов' });
export const money = (n) => (n === 0 ? 'Бесплатно' : n.toLocaleString('ru-RU') + ' ₽');
