import { Skeleton } from "@mui/material";

function TemperatureChartLoding() {
  return (
    <div className="chart-skeleton">
      <div className="chart-skeleton-y-axis">
        {[40, 30, 20, 10].map((item) => (
          <Skeleton key={item} variant="text" width={25} height={18} animation="wave" />
        ))}
      </div>

      <div className="chart-skeleton-content">
        <Skeleton variant="rounded" width="100%" height="85%" animation="wave" />
        <div className="chart-skeleton-x-axis">
          {Array.from({ length: 12 }).map((_, index) => (
            <Skeleton key={index} variant="text" width={25} height={18} animation="wave" className="x-axis-skeleton" />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TemperatureChartLoding;
