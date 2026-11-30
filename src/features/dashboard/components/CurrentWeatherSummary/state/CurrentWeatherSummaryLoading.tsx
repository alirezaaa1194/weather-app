import { Skeleton } from "@mui/material";

function CurrentWeatherSummaryLoading() {
  return (
    <div className="now-temp-section" aria-busy="true" aria-live="polite">
      <div className="temp-box">
        <Skeleton animation="wave" variant="rounded" width={150} height={36} sx={{ borderRadius: "50px" }} />
        <div className="date-labels">
          <Skeleton animation="wave" variant="text" width={180} height={44} />
          <div className="date-time">
            <Skeleton animation="wave" variant="text" width={100} height={20} />
            <Skeleton animation="wave" variant="text" width={60} height={20} />
          </div>
        </div>
        <div className="temp-labels">
          <Skeleton animation="wave" variant="text" width={120} height={56} />
          <div className="temp-status-labels">
            <Skeleton animation="wave" variant="text" width={70} height={20} />
            <Skeleton animation="wave" variant="text" width={70} height={20} />
          </div>
        </div>
      </div>
      <div className="status-box">
        <Skeleton animation="wave" variant="rounded" width={200} height={115} sx={{ borderRadius: "12px" }} />
        <div className="status-labels">
          <Skeleton animation="wave" variant="text" width={140} height={40} />
          <Skeleton animation="wave" variant="text" width={120} height={24} />
        </div>
      </div>
    </div>
  );
}

export default CurrentWeatherSummaryLoading;
