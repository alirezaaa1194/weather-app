import { Skeleton } from "@mui/material";
import WeekItemCard from "../WeekTempItem/WeekItemCard";

function WeekSliderLoading() {
  return (
    <WeekItemCard>
      <Skeleton variant="text" width={55} height={24} />
      <Skeleton variant="rounded" width={60} height={60} />
      <Skeleton variant="text" width={45} height={24} />
    </WeekItemCard>
  );
}

export default WeekSliderLoading;
