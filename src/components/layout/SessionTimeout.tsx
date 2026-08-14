"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

const TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export function SessionTimeout() {
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    let throttleTimer: NodeJS.Timeout | null = null;
    
    const updateLastActivity = () => {
      if (throttleTimer) return;
      
      // Throttle localStorage writes to once every 5 seconds to prevent performance issues
      throttleTimer = setTimeout(() => {
        localStorage.setItem("last_activity", Date.now().toString());
        throttleTimer = null;
      }, 5000);
    };

    // Set initial activity if missing
    if (!localStorage.getItem("last_activity")) {
      localStorage.setItem("last_activity", Date.now().toString());
    }

    // Events to track user activity (passive for better scroll performance)
    const events = ["mousemove", "keydown", "click", "scroll", "touchstart"];
    events.forEach(event => window.addEventListener(event, updateLastActivity, { passive: true }));

    const handleTimeout = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      // Only do the expensive signOut if they were actually logged in
      if (session) {
        await supabase.auth.signOut();
        localStorage.removeItem("last_activity");
        router.push("/login?error=Session expired due to inactivity");
        router.refresh();
      }
    };

    // Check for timeout every minute
    const checkInterval = setInterval(() => {
      const lastActivity = localStorage.getItem("last_activity");
      if (lastActivity) {
        const timeSinceLastActivity = Date.now() - parseInt(lastActivity, 10);
        
        if (timeSinceLastActivity > TIMEOUT_MS) {
          handleTimeout();
        }
      }
    }, 60000); // Check every minute

    // Also check immediately on mount (in case they left the tab open and came back after 30+ mins)
    const checkOnMount = () => {
      const lastActivity = localStorage.getItem("last_activity");
      if (lastActivity) {
        const timeSinceLastActivity = Date.now() - parseInt(lastActivity, 10);
        if (timeSinceLastActivity > TIMEOUT_MS) {
          handleTimeout();
        }
      }
    };
    checkOnMount();

    // Cleanup listeners
    return () => {
      events.forEach(event => window.removeEventListener(event, updateLastActivity));
      clearInterval(checkInterval);
      if (throttleTimer) clearTimeout(throttleTimer);
    };
  }, [router, supabase]);

  return null;
}
