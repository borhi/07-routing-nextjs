"use client";

import ReactPaginateImport from "react-paginate";
import css from "./Pagination.module.css";

// react-paginate is a CommonJS package: Vite may hand over the whole module
// object instead of the component, so take its `default` when it is there.
type ModuleWithDefault<T> = { default?: T };
const ReactPaginate =
  (ReactPaginateImport as ModuleWithDefault<typeof ReactPaginateImport>)
    .default ?? ReactPaginateImport;

interface PaginationProps {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export default function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: PaginationProps) {
  return (
    <ReactPaginate
      pageCount={totalPages}
      pageRangeDisplayed={5}
      marginPagesDisplayed={1}
      onPageChange={({ selected }) => onPageChange(selected + 1)}
      forcePage={currentPage - 1}
      containerClassName={css.pagination}
      activeClassName={css.active}
      nextLabel="→"
      previousLabel="←"
    />
  );
}
