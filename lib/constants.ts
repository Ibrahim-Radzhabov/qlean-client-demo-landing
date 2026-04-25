const WHATSAPP_DEFAULT_MESSAGE = encodeURIComponent(
  'Здравствуйте! Хочу заказать уборку. Подскажите, пожалуйста, стоимость, ближайшее свободное окно и какой формат уборки лучше выбрать.'
);

export const COMPANY = {
  name: 'Qlean.',
  tagline: 'Чистота как освобождение',
  phone: '+7 (495) 182-34-56',
  phoneRaw: '+74951823456',
  whatsapp: `https://wa.me/74951823456?text=${WHATSAPP_DEFAULT_MESSAGE}`,
  telegram: '',
  city: 'Москва',
  since: '2019',
  totalOrders: '5 000+',
  rating: '4.9',
  reviewCount: '342',
  inn: 'ИНН 7714567890',
  legal: 'ООО «Чисто Сервис»',
} as const;

export const NAV_LINKS = [
  { label: 'Услуги', href: '#services' },
  { label: 'Цены', href: '#pricing' },
  { label: 'Гарантия', href: '#trust' },
  { label: 'Контакты', href: '#contacts' },
] as const;

export const HERO = {
  brand: 'Qlean.',
  slogan: 'Профессионально. Чисто. Вовремя.',
  title: 'Профессиональная уборка квартир, домов и офисов',
  subtitle: 'Приезжаем со своим оборудованием и средствами. Заранее согласуем время и стоимость работ.',
  cta: 'Заказать уборку',
  trustBadge: '4.9 из 5 • 342 отзыва',
} as const;

export const PROBLEM_ITEMS = [
  { id: 'dust', label: 'Протирание пыли', timeHours: 0.5, image: '/images/dusty-shelves.png' },
  { id: 'floors', label: 'Мытьё полов', timeHours: 0.7 },
  { id: 'kitchen', label: 'Уборка кухни', timeHours: 1.2, image: '/images/kitchen-mess.png' },
  { id: 'bathroom', label: 'Чистка ванной', timeHours: 0.8, image: '/images/bathroom-clutter.png' },
  { id: 'mirrors', label: 'Мытьё зеркал', timeHours: 0.3, image: '/images/mirror-streaks.png' },
  { id: 'plumbing', label: 'Уборка сантехники', timeHours: 0.5, image: '/images/dirty-stove.png' },
] as const;

export type ServiceId = 'general' | 'regular' | 'renovation' | 'office';

export interface Service {
  id: ServiceId;
  title: string;
  description: string;
  benefit: string;
  basePrice: number;
  gridClass: string;
  icon: string;
  mediaType?: 'before-after' | 'image';
  mediaAlt?: string;
  mediaSrc?: string;
  mediaBeforeSrc?: string;
  mediaAfterSrc?: string;
}

export const SERVICES: Service[] = [
  {
    id: 'general',
    title: 'Генеральная уборка',
    description: 'Глубокая очистка: от потолка до пола. Моем окна, чистим технику, вымываем каждый стык.',
    benefit: 'Как после ремонта — но без ремонта',
    basePrice: 5000,
    gridClass: '',
    icon: '✨',
    mediaType: 'before-after',
    mediaAlt: 'Генеральная уборка до и после',
    mediaBeforeSrc: '/images/general-cleaning-before.png',
    mediaAfterSrc: '/images/general-cleaning-after.jpeg',
  },
  {
    id: 'regular',
    title: 'Поддерживающая уборка',
    description: 'Регулярная чистота всех комнат, кухни и санузла. Идеально для уборки раз в неделю.',
    benefit: 'Чисто каждую неделю — без единой минуты вашего времени',
    basePrice: 2500,
    gridClass: '',
    icon: '🏠',
    mediaType: 'image',
    mediaAlt: 'Поддерживающая уборка после',
    mediaSrc: '/images/regular-cleaning-after.jpeg',
  },
  {
    id: 'renovation',
    title: 'После ремонта',
    description: 'Удалим строительную пыль, следы цемента, краски и скотча. Полностью подготовим к переезду.',
    benefit: 'Заезжайте в чистоту в тот же день',
    basePrice: 8000,
    gridClass: '',
    icon: '🔧',
    mediaType: 'image',
    mediaAlt: 'После ремонта',
    mediaSrc: '/images/after-renovation.jpeg',
  },
  {
    id: 'office',
    title: 'Уборка офиса',
    description: 'Уборка рабочих мест, переговорных и кухни. Приезжаем до начала или после рабочего дня.',
    benefit: 'Продуктивность растёт в чистом пространстве',
    basePrice: 4000,
    gridClass: '',
    icon: '🏢',
    mediaType: 'image',
    mediaAlt: 'Уборка офиса после',
    mediaSrc: '/images/office-cleaning-after.jpeg',
  },
];

export const PRICING = {
  title: 'Соберите свою уборку за 30 секунд',
  types: [
    { id: 'apartment', label: 'Квартира', icon: '🏠' },
    { id: 'house', label: 'Дом', icon: '🏡' },
    { id: 'office', label: 'Офис', icon: '🏢' },
    { id: 'renovation', label: 'После ремонта', icon: '🔧' },
  ],
  rooms: [
    { id: '1', label: '1-комн', price: 2500 },
    { id: '2', label: '2-комн', price: 3500 },
    { id: '3', label: '3-комн', price: 5000 },
    { id: '4', label: '4-комн', price: 7000 },
  ],
  extras: [
    { id: 'windows', label: 'Мытьё окон', price: 500, icon: '🪟' },
    { id: 'oven', label: 'Духовка', price: 800, icon: '🍳' },
    { id: 'fridge', label: 'Холодильник', price: 600, icon: '🧊' },
    { id: 'balcony', label: 'Балкон', price: 700, icon: '🌿' },
    { id: 'ironing', label: 'Глажка', price: 1000, icon: '👔' },
  ],
  generalMultiplier: 1.8,
  renovationMultiplier: 2.5,
} as const;

export const REVIEWS = [
  {
    id: 1,
    name: 'Алексей',
    age: 34,
    role: 'IT-специалист',
    stat: 'Генеральная уборка',
    text: 'Заказываю уже несколько месяцев. Освобождаю себе два вечера в неделю и не трачу выходные на уборку.',
    rating: 5,
    avatar: '/images/review-avatar-1.svg',
  },
  {
    id: 2,
    name: 'Ольга',
    age: 38,
    role: 'Мама двоих детей',
    stat: 'Поддерживающая уборка',
    text: 'Для меня главное — стабильный результат и спокойствие дома. После уборки чисто, аккуратно и без лишней суеты.',
    rating: 5,
    avatar: '/images/review-avatar-2.svg',
  },
  {
    id: 3,
    name: 'Дмитрий',
    age: 42,
    role: 'Предприниматель',
    stat: 'Уборка офиса',
    text: 'Приезжают вовремя, работают по понятному процессу и не требуют постоянного контроля. Это сильно экономит время.',
    rating: 5,
    avatar: '/images/review-avatar-3.svg',
  },
];

export const STEPS = [
  { number: 1, title: 'Оставляете заявку', description: 'Расчет занимает пару минут и не требует долгих созвонов.' },
  { number: 2, title: 'Согласуем удобное время', description: 'Подбираем формат уборки и подтверждаем детали заранее.' },
  { number: 3, title: 'Клинер приезжает со всем необходимым', description: 'Со своими средствами, инвентарем и понятным чек-листом работ.' },
  { number: 4, title: 'Принимаете результат', description: 'Оплата только после уборки, когда вас все устраивает.' },
];

export const GUARANTEES = [
  {
    icon: '🛡️',
    title: 'Проверка клинеров',
    description: 'Каждый клинер проходит проверку, обучение и внутреннюю аттестацию перед выходом на заказы.',
  },
  {
    icon: '📋',
    title: 'Страховка имущества',
    description: 'Имущество застраховано на время уборки, чтобы вы чувствовали себя спокойно на каждом этапе.',
  },
  {
    icon: '✅',
    title: 'Гарантия результата',
    description: 'Если что-то не устроит, исправим бесплатно. Нам важно, чтобы результат вас действительно устраивал.',
  },
];

export const CTA_TEXTS = [
  'Узнать стоимость',
  'Указать адрес',
  'Введите телефон',
  'Отправить заявку',
] as const;
