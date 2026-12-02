import { Box } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { appBreakpoints } from "@/app/theme/theme";
import WeekTempItem from "./WeekTempItem/WeekTempItem";
import { useTranslation } from "react-i18next";
import { useWeatherForecast } from "../../hooks/useWeekSlider";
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
        minWidth: 0,
        minHeight: 0,
        overflow: "hidden",
        borderRadius: 6,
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
        style={{ width: "100%", height: "100%" }}
        spaceBetween={18}
        breakpoints={{
          [appBreakpoints.xs]: { slidesPerView: 2.3, spaceBetween: 18 },
          480: { slidesPerView: 3.1, spaceBetween: 18 },
          [appBreakpoints.md]: { slidesPerView: 4.3, spaceBetween: 18 },
          [appBreakpoints.lg]: { slidesPerView: 5.5, spaceBetween: 18 },
          860: { slidesPerView: 6.5, spaceBetween: 18 },
          960: { slidesPerView: 7.5, spaceBetween: 18 },
          [appBreakpoints.xxl]: { slidesPerView: 10.3, spaceBetween: 18 },
          1280: { slidesPerView: 11.2, spaceBetween: 18 },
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
