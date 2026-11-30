import { Skeleton } from "@mui/material";

function WeekSliderLoading() {
  return (
    <div className="week-item">
      <Skeleton variant="text" width={55} height={24} />
      <Skeleton variant="rounded" width={60} height={60} />
      <Skeleton variant="text" width={45} height={24} />
    </div>
  );
}

export default WeekSliderLoading;
