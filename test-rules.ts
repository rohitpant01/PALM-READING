import { createClient } from "@supabase/supabase-js";
import fs from "fs";

const env = fs.readFileSync(".env.local", "utf8");
const urlMatch = env.match(/NEXT_PUBLIC_SUPABASE_URL=(.*)/);
const keyMatch = env.match(/NEXT_PUBLIC_SUPABASE_ANON_KEY=(.*)/);

const supabase = createClient(urlMatch![1], keyMatch![1]);

async function check() {
  const { data } = await supabase.from("availability_rules").select("*");
  console.log("Total rules:", data?.length);
  if (data?.length) {
    console.log("Sample rule:", data[0]);
  }
}

check().catch(console.error);
