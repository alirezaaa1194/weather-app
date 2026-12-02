import { Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import WeekTempItem from "./WeekTempItem/WeekTempItem";
import { useTranslation } from "react-i18next";
import { useWeatherForecast } from "./useWeekSlider";
import WeekSliderLoading from "./state/WeekSliderLoading";
import ErrorAlert from "@/shared/components/ErrorAlert/ErrorAlert";
import "swiper/css";

export default function WeekSlider() {
  const { i18n, t } = useTranslation();

  const { data = [], isPending, isError, refetch } = useWeatherForecast();

  if (isError) {
    return <ErrorAlert refetch={refetch} title={t("common.error")} description={t("dashboard.weather.error")} />;
  }

  return (
    <Box
      sx={{
        width: "100%",
        flex: "1 1 0",
        minHeight: 0,
        overflow: "hidden",
        borderRadius: 6,
        "& > .swiper": {
          width: "100%",
          height: "100%",
        },
        "& .swiper-wrapper": {
          height: "100%",
        },
        "& .swiper-slide": {
          height: "100%",
          display: "flex",
        },
      }}
    >
      <Swiper
        key={i18n.resolvedLanguage}
        dir={i18n.resolvedLanguage === "fa" ? "rtl" : "ltr"}
        spaceBetween={18}
        breakpoints={{
          0: { slidesPerView: 2.3 },
          480: { slidesPerView: 3.1 },
          640: { slidesPerView: 4.3 },
          768: { slidesPerView: 5.5 },
          860: { slidesPerView: 6.5 },
          960: { slidesPerView: 7.5 },
          1024: { slidesPerView: 10.3 },
          1280: { slidesPerView: 11.2 },
        }}
      >
        {isPending
          ? Array.from({ length: 14 }).map((_, index) => (
              <SwiperSlide key={index}>
                <WeekSliderLoading />
              </SwiperSlide>
            ))
          : data.map((item, index) => (
              <SwiperSlide key={item.date}>
                <WeekTempItem date={item.date} weatherCode={item.weatherCode} maxTemp={item.maxTemp} isToday={index === 0} />
              </SwiperSlide>
            ))}
      </Swiper>
    </Box>
  );
}
