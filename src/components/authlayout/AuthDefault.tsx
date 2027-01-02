import { ReactNode } from "react";
import Link from "next/link";
import Image from "next/image";

interface Props {
  children: ReactNode;
}

const AuthDefault = ({ children }: Props) => {
  return (
    <section
      aria-labelledby="login-split-title"
      className="grid min-h-screen bg-white lg:grid-cols-2"
    >
      <div className="flex flex-col px-12 lg:px-4 lg:py-8">
        <Link
          href="#"
          className="flex w-fit items-center gap-2 rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:focus-visible:outline-zinc-50"
        >
          <span className="flex size-8 items-center justify-center rounded-lg bg-gray-100 text-gray-700">
            <svg
              className="size-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
              <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
              <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
            </svg>
          </span>
          <span className="text-[15px] font-semibold tracking-tight text-gray-800">
            Lumora
          </span>
        </Link>
        <div className="flex grow items-center justify-center py-12">
          {children}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-neutral-600 dark:text-neutral-400">
          <p>© 2026 Lumora, Inc.</p>
          <a
            href="#"
            className="rounded-sm transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50"
          >
            Privacy
          </a>
          <a
            href="#"
            className="rounded-sm transition-colors duration-150 hover:text-neutral-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-950 dark:hover:text-neutral-50 dark:focus-visible:outline-zinc-50"
          >
            Terms
          </a>
        </div>
      </div>
      <div className="hidden p-2 lg:block">
        <div className="relative isolate flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-neutral-950 p-10 ring-1 ring-white/10 xl:p-14 dark:bg-neutral-900 dark:ring-neutral-800">
          <div className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)] mask-[radial-gradient(70%_60%_at_top_right,black_10%,transparent_100%)] bg-size-[32px_32px] text-white opacity-[0.06]"></div>
          <p className="font-mono text-xs tracking-widest text-neutral-400 uppercase">
            Customer story
          </p>
          <figure>
            <blockquote className="max-w-lg text-2xl font-medium tracking-tight text-balance text-white xl:text-3xl">
              <p>
                “Lumora closed our month-end in two days instead of nine.
                Finance finally gets its weekends back.”
              </p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-3">
              <Image
                src="https://readymadeui.com/team-2.webp"
                alt=""
                className="size-10 rounded-full object-cover"
                width={100}
                height={100}
              />
              <div className="text-sm">
                <p className="font-medium text-white">Daniel Mensah</p>
                <p className="text-neutral-400">Head of Finance, Brightpath</p>
              </div>
            </figcaption>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-white/10 pt-8">
              <div>
                <dt className="text-sm text-neutral-400">Month-end close</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-white tabular-nums">
                  2 days
                </dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-400">Saved each month</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-white tabular-nums">
                  38 hrs
                </dd>
              </div>
              <div>
                <dt className="text-sm text-neutral-400">Teams on Lumora</dt>
                <dd className="mt-1 text-2xl font-semibold tracking-tight text-white tabular-nums">
                  4,200
                </dd>
              </div>
            </dl>
          </figure>
        </div>
      </div>
    </section>
  );
};

export default AuthDefault;
