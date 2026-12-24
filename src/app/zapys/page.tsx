import type { Metadata } from "next";
import { Suspense } from "react";
import { Booking } from "@/components/Booking";

export const metadata: Metadata = { title: "Онлайн-запис", description: "Запис до OSOBLYVA онлайн: процедура, спеціаліст, день і час — за хвилину." };

export default function Page() {
  return (
    <Suspense fallback={<div className="bk" />}>
      <Booking />
    </Suspense>
  );
}
