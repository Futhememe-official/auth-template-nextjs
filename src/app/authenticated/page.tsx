"use client";
import { authClient } from "@/lib/auth-client";
import { GalleryVerticalEnd } from "lucide-react";

const { useSession } = authClient;

export default function AuthenticatedPage() {
  const { data: session } = useSession();

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <a href="#" className="flex items-center gap-2 self-center font-medium">
          <div className="bg-primary text-primary-foreground flex size-6 items-center justify-center rounded-md">
            <GalleryVerticalEnd className="size-4" />
          </div>
          Acme Inc.
        </a>
        <h1>Welcome {session?.user.name}</h1>
        <p>You&apos;re authenticated</p>
      </div>
    </div>
  );
}
