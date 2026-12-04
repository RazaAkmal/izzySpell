"use client";
import { Dialog, DialogPanel, DialogTitle } from "@headlessui/react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { authFocusRing } from "@/components/auth/styles";

// Shown only when the automatic sign in after sign up fails.
export default function SuccessSignUpModal({
  isOpen,
  handleNavigate,
}: {
  isOpen: boolean;
  handleNavigate: () => void;
}) {
  return (
    <Dialog open={isOpen} as="div" className="relative z-50 focus:outline-none" onClose={() => {}}>
      <div className="fixed inset-0 bg-lp-navy/40 backdrop-blur-sm" aria-hidden="true" />
      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-center justify-center p-4">
          <DialogPanel
            transition
            className="lp-chunk flex w-full max-w-sm flex-col items-center gap-4 rounded-3xl bg-paper p-8 text-center [--edge:theme(colors.lp.blueDark)] duration-500 ease-brand data-[closed]:scale-95 data-[closed]:opacity-0"
          >
            <Image src="/images/LandingPage/how-it-works-interactive.png" alt="" width={1024} height={1024} className="lp-hop h-auto w-24" sizes="96px" />
            <DialogTitle className="font-display heading-5 text-lp-navy">Your account is ready</DialogTitle>
            <p className="body-6 text-lp-navy/80">Log in with your new username and password to start practicing.</p>
            <button type="button" onClick={handleNavigate} className={cn("group relative mt-2 w-full rounded-full", authFocusRing)}>
              <span className="absolute inset-0 translate-y-1.5 rounded-full bg-lp-yellowDark" aria-hidden="true" />
              <span className="relative flex w-full items-center justify-center rounded-full border-2 border-lp-navy/10 bg-lp-yellow px-3 py-3 text-lp-navy button-md transition-transform duration-300 ease-brand group-hover:-translate-y-0.5 group-active:translate-y-1.5">
                Log in now
              </span>
            </button>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
}
