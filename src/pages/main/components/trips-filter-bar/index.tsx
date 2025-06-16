import { useCallback, type ChangeEvent } from "react";

import { AppInput, AppSelect } from "~/common/components";
import "./index.css";

interface FilteringState {
  search: string,
  duration: string;
  level: string;
}

interface TripsFilterBarProps {
  setFiltering: (cb: (state: FilteringState) => FilteringState) => void
}

function TripsFilterBar({ setFiltering }: TripsFilterBarProps) {
  const changeHandler = useCallback(({ target: { name, value } }: ChangeEvent<HTMLFormElement>) => {
    setFiltering((state) => {
      return {...state, [name]: (value as string).toLowerCase() }
    });
  }, [setFiltering]);

  return (
    <section className="trips-filter">
      <h2 className="visually-hidden">Trips filter</h2>
      <form className="trips-filter__form" autoComplete="off" onChange={changeHandler}>
        <AppInput
          heading="Search by name"
          hiddenHeading={true}
          data-test-id="filter-search"
          name="search"
          type="search"
          placeholder="search by title"
          labelAttributes={{ className: "trips-filter__search" }}
        />
        <AppSelect description="Search by duration" data-test-id="filter-duration" name="duration">
          <option value="">duration</option>
          <option value="0_x_5">&lt; 5 days</option>
          <option value="5_x_10">&lt; 10 days</option>
          <option value="10">&ge; 10 days</option>
        </AppSelect>
        <AppSelect description="Search by level" data-test-id="filter-level" name="level">
          <option value="">level</option>
          <option value="easy">easy</option>
          <option value="moderate">moderate</option>
          <option value="difficult">difficult</option>
        </AppSelect>
      </form>
    </section>
  )
}

export { TripsFilterBar, type FilteringState }