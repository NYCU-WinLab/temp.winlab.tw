"use client";

import { useRouter } from "next/navigation";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";
import { Button } from "@/components/ui/button";
import { useState } from "react";

export default function Home() {
  const router = useRouter();
  const [code, setCode] = useState("");

  function handleJoin() {
    if (code.length === 6) {
      router.push(`/${code.toLowerCase()}`);
    }
  }

  return (
    <main className="flex h-[calc(100dvh-8rem)] flex-col items-center justify-center gap-6 p-4">
      <InputOTP
        maxLength={6}
        value={code}
        onChange={setCode}
        onComplete={(value) => router.push(`/${value.toLowerCase()}`)}
      >
        <InputOTPGroup>
          <InputOTPSlot index={0} />
          <InputOTPSlot index={1} />
          <InputOTPSlot index={2} />
          <InputOTPSlot index={3} />
          <InputOTPSlot index={4} />
          <InputOTPSlot index={5} />
        </InputOTPGroup>
      </InputOTP>

      <Button className="w-48" onClick={handleJoin} disabled={code.length !== 6}>
        Join Temp Note
      </Button>
    </main>
  );
}
