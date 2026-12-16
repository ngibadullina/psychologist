/**
 * Образование и профессиональное обучение.
 * Данные предоставлены владельцем сайта. Ничего не добавляем от себя.
 * Английские названия (поле en) — перевод украинских, для /en/about/.
 *
 * Сканы дипломов и сертификатов будут добавлены позже — тогда в записи
 * появится необязательное поле со ссылкой на документ.
 */

export interface EducationEntry {
  year: string;
  title: string;
  institution: string;
  /** То же на английском — для страницы /en/about/ */
  en: { title: string; institution: string };
}

/** Базовое образование */
export const DEGREES: readonly EducationEntry[] = [
  {
    year: '2025',
    title: 'Бакалавр психології',
    institution:
      'Житомирський інститут ПрАТ «ВНЗ „Міжрегіональна Академія управління персоналом“»',
    en: {
      title: 'Bachelor of Psychology',
      institution: 'Zhytomyr Institute of the Interregional Academy of Personnel Management',
    },
  },
];

/** Профессиональное обучение — от свежего к раннему */
export const TRAINING: readonly EducationEntry[] = [
  {
    year: '2026',
    title:
      'Theory and practice of the art therapy in work with the different categories of population',
    institution: 'International Training Company «Osnova»',
    en: {
      title:
        'Theory and practice of the art therapy in work with the different categories of population',
      institution: 'International Training Company «Osnova»',
    },
  },
  {
    year: '2024',
    title: 'Сімейна системна терапія (Family Systemic Psychotherapy)',
    institution: 'Міжрегіональний інститут гештальт-терапії і мистецтва (MIGIS)',
    en: {
      title: 'Family Systemic Psychotherapy',
      institution: 'Interregional Institute of Gestalt Therapy and Art (MIGIS)',
    },
  },
  {
    year: '2023',
    title: 'Основи сучасної психосоматики: психоаналітичний підхід',
    institution: 'Міжнародний інститут психології',
    en: {
      title: 'Fundamentals of Modern Psychosomatics: A Psychoanalytic Approach',
      institution: 'International Institute of Psychology',
    },
  },
  {
    year: '2023',
    title: 'Основи психоаналізу',
    institution: 'Міжнародний інститут психології',
    en: {
      title: 'Fundamentals of Psychoanalysis',
      institution: 'International Institute of Psychology',
    },
  },
  {
    year: '2021',
    title: 'Теорія і практика гештальт-терапії (I ступінь)',
    institution: 'Міжрегіональний інститут гештальт-терапії і мистецтва (MIGIS)',
    en: {
      title: 'Theory and Practice of Gestalt Therapy (Level I)',
      institution: 'Interregional Institute of Gestalt Therapy and Art (MIGIS)',
    },
  },
];
