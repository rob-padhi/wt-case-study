import React from 'react';

// Shown briefly while an on-demand route loads on first visit.
export function PageLoading() {
  return (
    <div
      role="status"
      aria-label="Loading page"
      className="flex min-h-screen items-center justify-center bg-[#FCFBFF]"
    >
      <span className="h-8 w-8 animate-spin rounded-full border-2 border-[#18143B]/15 border-t-[#18143B]" />
    </div>
  );
}
