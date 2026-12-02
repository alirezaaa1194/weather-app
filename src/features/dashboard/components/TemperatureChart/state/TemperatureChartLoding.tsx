import { Skeleton, Stack } from "@mui/material";

function TemperatureChartLoding() {
  return (
    <Stack direction="row" spacing={1.5} sx={{ direction: "ltr", width: "100%", height: "100%", paddingTop: "10px" }}>
      <Stack sx={{ justifyContent: "space-between", paddingBottom: "30px" }}>
        {[40, 30, 20, 10].map((item) => (
          <Skeleton key={item} variant="text" width={25} height={18} animation="wave" />
        ))}
      </Stack>

      <Stack sx={{ flex: 1, minWidth: 0 }}>
        <Skeleton variant="rounded" width="100%" height="85%" animation="wave" sx={{ flex: 1, height: "auto", borderRadius: "8px" }} />
        <Stack
          direction="row"
          sx={{
            justifyContent: "space-between",
            gap: 0.5,
            paddingTop: 1,
            "& > :nth-of-type(odd)": {
              "@media (max-width:768px)": {
                display: "none",
              },
            },
          }}
        >
          {Array.from({ length: 12 }).map((_, index) => (
            <Skeleton key={index} variant="text" width={25} height={18} animation="wave" />
          ))}
        </Stack>
      </Stack>
    </Stack>
  );
}

export default TemperatureChartLoding;
