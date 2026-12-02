"use client";

export type ErrorPageProp = {
  error: Error;
  reset: () => void;
};

export default function ErrorPage({ error, reset }: ErrorPageProp) {
  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center gap-4 text-center">
      <h2 className="text-2xl font-semibold">Something went wrong</h2>

      <p className="text-sm text-muted-foreground">
        We couldn&apos;t load your transactions. Please try again.
      </p>
      <button
        type="button"
        onClick={() => {
          reset();
        }}
        className="rounded-md bg-primary px-4 py-2 text-primary-foreground hover:bg-primary/90"
      >
        Try again
      </button>
    </div>
  );
}
