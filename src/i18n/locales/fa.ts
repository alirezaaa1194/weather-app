import type { enLocales } from "./en";

export const faLocales: typeof enLocales = {
  common: {
    retry: "تلاش دوباره",
    loading: "در حال بارگذاری...",
    error: "خطا",
    today: "امروز",
  },
  auth: {
    title: "ورود | برنامه آب و هوا",
    login: "ورود",
    enter_name: "نام خود را وارد کنید",
    language: "زبان",
    usernameError: "وارد کردن نام اجباری است",
  },
  dashboard: {
    title: "داشبورد | برنامه آب و هوا",
    error: {
      title: "خطا",
      description: "دریافت اطلاعات داشبورد با مشکل مواجه شد.",
    },
    chart: {
      title: "میانگین دمای ماهانه",
      temperature: "میانگین دما",
    },
    slider: {
      title: "پیش‌بینی ۲ هفته‌ای",
    },
    weather: {
      error: "خطا در دریافت اطلاعات آب‌وهوا",
      noData: "داده‌ای برای نمایش وجود ندارد",
      feelsLike: "احساس می‌شود",
      high: "بیشینه",
      low: "کمینه",
    },
  },
  layout: {
    header: {
      brandTitle: "داشبورد آب و هوا",
      logoutDialogTitle: "خروج",
      logoutDialogText: "آیا مطمئن هستید که می‌خواهید خارج شوید؟",
      cancel: "انصراف",
      logout: "خروج",
      mode: "حالت",
      light: "روشن",
      dark: "تاریک",
      language: "زبان",
      exit: "خروج",
      search: "جستجو شهر ها",
      loading: "درحال جستجو...",
      noData: "شهری پیدا نشد",
    },
    footer: {
      copyright: "تماس با ما: تمامی حقوق این سایت برای شرکت مهندسی نادین صدر آریا محفوظ است.",
      email: "info@nadin.ir",
      dateTime: "۱۲:۲۵ . دوشنبه ۲۳ دسامبر ۲۰۲۳",
    },
  },
};
