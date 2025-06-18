import { useMemo, useState } from "react";

import { AppPage, AppLoader } from "~/common/components";
import { TripsFilterBar, TripsList, type FilteringState } from "./components";
import { useGetTripsQuery } from "~/modules/api/trips.api";

const MainPage = () => {
  const { data: trips, isLoading } = useGetTripsQuery();

  const [{ search: filterSearch, duration: filterDuration, level: filterLevel }, setFiltering] = useState<FilteringState>(
    { search: "", duration: "", level: "" }
  );

  const tripsData = useMemo(() => {
    if (!trips) return []

    return trips.filter(({ title, level, duration }) => {
      if (filterSearch && !title.toLowerCase().startsWith(filterSearch)) {
        return false
      }

      if (filterLevel && level !== filterLevel) {
        return false
      }

      if (filterDuration) {
        const index = filterDuration.lastIndexOf("_");

        if (~index) {
          const min = parseInt(filterDuration);
          const max = Number(filterDuration.slice(index + 1));

          if (duration > max || duration <= min) {
            return false
          }
        } else if (duration <= Number(filterDuration)) {
          return false
        }
      }

      return true;
    });
  }, [filterSearch, filterDuration, filterLevel, trips]);

  return (
    <AppPage>
      <TripsFilterBar setFiltering={setFiltering} />
      {isLoading ? <AppLoader /> : <TripsList tripsData={tripsData} />}
    </AppPage>
  )
};

export { MainPage }