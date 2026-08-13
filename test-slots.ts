import { getAvailableSlots } from "./src/lib/booking/slot-generator";

async function run() {
  const slots = await getAvailableSlots("33333333-3333-3333-3333-000000000002", "2026-08-21");
  console.log("Found slots:", slots.length);
  if (slots.length > 0) {
    console.log(slots[0]);
  }
}

run().catch(console.error);
