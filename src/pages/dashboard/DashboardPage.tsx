import { useLoaderData, Await, useAsyncValue } from "react-router";
import DashboardLayout from "@/shared/layouts/DashboardLayout/DashboardLayout";
import DashboardContent from "@/features/dashboard/components/DashboardContent/DashboardContent";
import type { CityType } from "@/types";
import { CityContextProvider } from "@/contexts/cityContext/cityContext.provider";
import { Suspense } from "react";
import DashboardPageLoading from "@/features/dashboard/components/state/DashboardPageLoading/DashboardPageLoading";
import DashboardPageError from "@/features/dashboard/components/state/DashboardPageError/DashboardPageError";
import { UserContextProvider } from "@/contexts/userContext/userContext.provider";

function CityProviderFromAwait() {
  const currentCity = useAsyncValue() as CityType;

  return (
    <CityContextProvider currentCity={currentCity}>
      <DashboardLayout>
        <DashboardContent />
      </DashboardLayout>
    </CityContextProvider>
  );
}

export default function DashboardPageComp() {
  const { user, currentCity } = useLoaderData();

  return (
    <UserContextProvider userData={user}>
      <Suspense fallback={<DashboardPageLoading />}>
        <Await resolve={currentCity} errorElement={<DashboardPageError />}>
          <CityProviderFromAwait />
        </Await>
      </Suspense>
    </UserContextProvider>
  );
}
