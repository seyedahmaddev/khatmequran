/**
 * تنظیمات سراسری سایت.
 * هر مقدار نامشخص یا تأییدنشده باید خالی بماند تا در رابط کاربری نمایش داده نشود.
 */
export const site = {
  name: 'ختم قرآن کریم',
  shortName: 'ختم قرآن',
  description:
    'سامانه ثبت و مدیریت سفارش ختم قرآن کریم؛ سفارش ختم کامل، جزئی و هدیه ثواب با راهنمایی گام‌به‌گام.',
  url: 'https://quran-khatm.vercel.app',
  locale: 'fa-IR',
  dir: 'rtl',
  /**
   * اطلاعات تماس هنوز تأیید نشده‌اند.
   * پس از دریافت اطلاعات رسمی، مقادیر را تکمیل کنید. تا آن زمان در صفحه تماس
   * پیام «در حال تکمیل» نمایش داده می‌شود.
   */
  contact: {
    email: '',
    phone: '',
    address: '',
    workingHours: '',
  },
  social: {
    instagram: '',
    telegram: '',
    whatsapp: '',
    bale: 'https://ble.ir/qurankhatm',
    eitaa: 'https://eitaa.com/khatmequranekarim',
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
};

export const mainNav: NavItem[] = [
  { label: 'خانه', href: '/' },
  { label: 'مراحل سفارش', href: '/order' },
  { label: 'ثبت سفارش', href: '/order/new' },
  { label: 'وبلاگ', href: '/blog' },
  { label: 'درباره ما', href: '/about' },
  { label: 'تماس با ما', href: '/contact' },
];
