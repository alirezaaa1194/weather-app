import { Skeleton, Stack } from "@mui/material";
import CurrentWeatherSummaryCard from "../CurrentWeatherSummaryCard";

function CurrentWeatherSummaryLoading() {
  return (
    <CurrentWeatherSummaryCard>
      <Stack
        direction={{ xs: "column-reverse", md: "column" }}
        spacing={{ xs: 1.5, md: 2 }}
        sx={{ minWidth: 0, width: { xs: "100%", md: "auto" } }}
      >
        <Skeleton animation="wave" variant="rounded" width={150} height={36} sx={{ borderRadius: "50px" }} />
        <Stack
          spacing={0.5}
          sx={{
            order: { xs: 2, md: 0 },
            alignItems: { xs: "flex-start", md: "stretch" },
            minWidth: 0,
          }}
        >
          <Skeleton animation="wave" variant="text" width={180} height={44} />
          <Stack
            direction="row"
            spacing={{ xs: 1.5, md: 2.5 }}
            sx={{ alignItems: "center", flexWrap: "wrap" }}
          >
            <Skeleton animation="wave" variant="text" width={100} height={20} />
            <Skeleton animation="wave" variant="text" width={60} height={20} />
          </Stack>
        </Stack>
        <Stack
          direction={{ xs: "row", md: "column" }}
          sx={{
            order: { xs: 1, md: 0 },
            alignItems: { xs: "baseline", md: "stretch" },
            justifyContent: { xs: "space-between", md: "flex-start" },
            flexWrap: { xs: "wrap", md: "nowrap" },
            gap: { xs: "6px 12px", md: 0 },
          }}
        >
          <Skeleton animation="wave" variant="text" width={120} height={56} />
          <Stack direction="row" spacing={{ xs: 1.5, md: 1.25 }} sx={{ alignItems: "center" }}>
            <Skeleton animation="wave" variant="text" width={70} height={20} />
            <Skeleton animation="wave" variant="text" width={70} height={20} />
          </Stack>
        </Stack>
      </Stack>

      <Stack
        direction={{ xs: "row", md: "column" }}
        sx={{
          alignItems: { xs: "center", md: "flex-start" },
          flexShrink: 0,
          width: { xs: "100%", md: "auto" },
          justifyContent: { xs: "space-between", md: "flex-start" },
          gap: { xs: 1.5, md: 0 },
          paddingBottom: { xs: 1.5, md: 0 },
          borderBottom: { xs: "1px solid rgba(0, 0, 0, 0.06)", md: "none" },
        }}
      >
        <Skeleton animation="wave" variant="rounded" width={200} height={115} sx={{ borderRadius: "12px" }} />
        <Stack
          spacing={{ xs: 0.5, md: 1 }}
          sx={{
            minWidth: 0,
            textAlign: { xs: "end", md: "start" },
            alignItems: { xs: "flex-end", md: "stretch" },
          }}
        >
          <Skeleton animation="wave" variant="text" width={140} height={40} />
          <Skeleton animation="wave" variant="text" width={120} height={24} />
        </Stack>
      </Stack>
    </CurrentWeatherSummaryCard>
  );
}

export default CurrentWeatherSummaryLoading;
