// hooks/useFilterReset.js
import { useCallback } from "react";

export const useFilterReset = ({
  setSearchValue,
  setDebouncedSearchValue,
  setSelectedStatus,
  setSelectedDistrictId,
  setSelectedSubCategoryId,
  setSelectedCategory,
  setPerPage, // ✅ NEW
  setCurrentPage,
  fetchFunction,
  setSelectedYear,
  setSelectedSportId,

}) => {
  return useCallback(() => {
    setSearchValue("");
    setDebouncedSearchValue && setDebouncedSearchValue("");
    if (setSelectedStatus) setSelectedStatus(0);
    if (setSelectedYear) setSelectedYear(""); 
    setSelectedDistrictId("");
    setSelectedSubCategoryId("");
    setSelectedCategory("");
    setPerPage(10); // ✅ reset perPage to 10
    setCurrentPage(1);
    setSelectedSportId("");
    fetchFunction(10, 1, 0, "", "", "");
  }, [
    setSearchValue,
    setDebouncedSearchValue,
    setSelectedStatus,
    setSelectedDistrictId,
    setSelectedSubCategoryId,
    setSelectedCategory,
    setPerPage, // ✅ dependency
    setCurrentPage,
    setSelectedYear,
    fetchFunction,
    setSelectedSportId
  ]);
};


