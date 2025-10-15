import React from "react";

const Pagination = ({ page, totalPages, setPage }) => {
  const prevPage = () => page > 1 && setPage(page - 1);
  const nextPage = () => page < totalPages && setPage(page + 1);

  return (
    <div className="flex justify-center items-center gap-4 my-6">
      <button
        onClick={prevPage}
        disabled={page === 1}
        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50 hover:bg-gray-400 transition"
      >
        Prev
      </button>
      <span>
        {page} / {totalPages}
      </span>
      <button
        onClick={nextPage}
        disabled={page === totalPages}
        className="px-3 py-1 bg-gray-300 rounded disabled:opacity-50 hover:bg-gray-400 transition"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;
