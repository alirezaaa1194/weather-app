import { Skeleton, Stack } from "@mui/material";
import CurrentWeatherSummaryCard from "../CurrentWeatherSummaryCard";

function CurrentWeatherSummaryLoading() {
  return (
    <CurrentWeatherSummaryCard>
      <Stack
        spacing={2}
        sx={{
          minWidth: 0,
          "@media (max-width:640px)": {
            flexDirection: "column-reverse",
            width: "100%",
            gap: 1.5,
            alignItems: "stretch",
          },
        }}
      >
        <Skeleton animation="wave" variant="rounded" width={150} height={36} sx={{ borderRadius: "50px" }} />
        <Stack
          spacing={0.5}
          sx={{
            minWidth: 0,
            "@media (max-width:640px)": {
              order: 2,
              alignItems: "flex-start",
            },
          }}
        >
          <Skeleton animation="wave" variant="text" width={180} height={44} />
          <Stack direction="row" spacing={2.5} sx={{ alignItems: "center", flexWrap: "wrap", "@media (max-width:640px)": { gap: 1.5 } }}>
            <Skeleton animation="wave" variant="text" width={100} height={20} />
            <Skeleton animation="wave" variant="text" width={60} height={20} />
          </Stack>
        </Stack>
        <Stack sx={{ "@media (max-width:640px)": { order: 1, flexDirection: "row", alignItems: "baseline", justifyContent: "space-between", flexWrap: "wrap", gap: "6px 12px" } }}>
          <Skeleton animation="wave" variant="text" width={120} height={56} />
          <Stack direction="row" spacing={1.25} sx={{ alignItems: "center", "@media (max-width:640px)": { gap: 1.5 } }}>
            <Skeleton animation="wave" variant="text" width={70} height={20} />
            <Skeleton animation="wave" variant="text" width={70} height={20} />
          </Stack>
        </Stack>
      </Stack>

      <Stack
        sx={{
          alignItems: "flex-start",
          flexShrink: 0,
          "@media (max-width:640px)": {
            width: "100%",
            flexDirection: "row",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 1.5,
            paddingBottom: 1.5,
            borderBottom: "1px solid rgba(0, 0, 0, 0.06)",
          },
        }}
      >
        <Skeleton animation="wave" variant="rounded" width={200} height={115} sx={{ borderRadius: "12px" }} />
        <Stack spacing={1} sx={{ minWidth: 0, "@media (max-width:640px)": { gap: 0.5, textAlign: "end", alignItems: "flex-end" } }}>
          <Skeleton animation="wave" variant="text" width={140} height={40} />
          <Skeleton animation="wave" variant="text" width={120} height={24} />
        </Stack>
      </Stack>
    </CurrentWeatherSummaryCard>
  );
}

export default CurrentWeatherSummaryLoading;
