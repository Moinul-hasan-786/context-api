import React, { useContext } from "react";
import { AppContext } from "../Context/AppContext";

const Pagination = () => {
  const { page, totalPages, handlePageChange } = useContext(AppContext);
  return (
    <div className="w-full border-2 shadow-md border-t-slate-100 fixed bottom-[0px] bg-white">
      <div className=" w-11/12 max-w-[650px] py-2 mx-auto flex items-center justify-between">
        <div className="flex gap-x-5">
          {page > 1 && (
            <button
              className="py-2 px-5 rounded-md text-[16px] border-2 shadow-md border-slate-100"
              onClick={() => handlePageChange(page - 1)}
            >
              Previous
            </button>
          )}
          {page < totalPages && (
            <button
              className="py-2 px-5 rounded-md text-[16px] border-2 shadow-md border-slate-100"
              onClick={() => handlePageChange(page + 1)}
            >
              Next
            </button>
          )}
        </div>
        <p className="font-bold">
          Page {page} of {totalPages}
        </p>
      </div>
    </div>
  );
};

export default Pagination;
