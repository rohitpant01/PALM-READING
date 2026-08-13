import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const env = fs.readFileSync(".env.local", "utf8");
const urlMatch = env.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/);
const keyMatch = env.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/);

const supabase = createClient(urlMatch![1], keyMatch![1]);

async function seed() {
  const { data: services } = await supabase.from("services").select("id, slug, requires_slot");
  
  const slotServices = services?.filter(s => s.requires_slot) || [];
  console.log("Services requiring slots:", slotServices.length);

  for (const s of slotServices) {
    console.log("Seeding:", s.slug);
    // Delete old rules just in case
    await supabase.from("availability_rules").delete().eq("service_id", s.id);
    
    // Insert new rules
    const rules = [];
    for (let day = 0; day <= 6; day++) {
      rules.push({
        service_id: s.id,
        day_of_week: day,
        start_time: "10:00:00",
        end_time: "20:00:00",
        slot_duration_minutes: 30,
        is_active: true
      });
    }
    
    const { error } = await supabase.from("availability_rules").insert(rules);
    if (error) {
      console.error("Error for", s.slug, error);
    } else {
      console.log("Success for", s.slug);
    }
  }
}

seed().catch(console.error);
