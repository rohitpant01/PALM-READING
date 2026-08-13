-- Supabase Seed Script
-- Clear existing data
TRUNCATE TABLE public.services, public.service_variants, public.experts, public.service_experts, public.business_locations, public.availability_rules CASCADE;

-- Insert Business Location
INSERT INTO public.business_locations (id, name, address_line_1, city, state, postal_code, is_active)
VALUES 
  ('11111111-1111-1111-1111-111111111111', 'Main Spiritual Center', '123 Mystical Path', 'New Delhi', 'Delhi', '110001', true);

-- Insert Expert
INSERT INTO public.experts (id, name, title, experience_text, bio, is_active)
VALUES 
  ('22222222-2222-2222-2222-222222222222', 'Rashmi Singh Ma''am', 'Master Akashic Reader', '4+ years', 'Experienced reader providing deep spiritual insights.', true);

-- Insert Services
-- 1. Tarot Chat Reading
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000001', 'tarot-chat-reading', 'Tarot Chat Reading', 'Get your questions answered via chat.', 'Chat', false, true, 1);

INSERT INTO public.service_variants (service_id, name, quantity, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000001', '1 Question', 1, 111, 1),
  ('33333333-3333-3333-3333-000000000001', '2 Questions', 2, 222, 2),
  ('33333333-3333-3333-3333-000000000001', '3 Questions', 3, 333, 3),
  ('33333333-3333-3333-3333-000000000001', '4 Questions', 4, 555, 4),
  ('33333333-3333-3333-3333-000000000001', '10 Questions', 10, 755, 5);

-- 2. Tarot Audio Call
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000002', 'tarot-audio-call', 'Tarot Audio Call', 'Detailed reading over voice call.', 'Audio', true, true, 2);

INSERT INTO public.service_variants (service_id, name, duration_minutes, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000002', '10 minutes', 10, 555, 1),
  ('33333333-3333-3333-3333-000000000002', '20 minutes', 20, 755, 2),
  ('33333333-3333-3333-3333-000000000002', '30 minutes', 30, 1055, 3),
  ('33333333-3333-3333-3333-000000000002', '1 hour', 60, 1500, 4);

-- 3. Tarot Video Call
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000003', 'tarot-video-call', 'Tarot Video Call', 'Face-to-face virtual reading.', 'Video', true, true, 3);

INSERT INTO public.service_variants (service_id, name, duration_minutes, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000003', '10 minutes', 10, 900, 1),
  ('33333333-3333-3333-3333-000000000003', '20 minutes', 20, 1400, 2),
  ('33333333-3333-3333-3333-000000000003', '30 minutes', 30, 1800, 3);

-- 4. In-Person Reading
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000004', 'in-person-reading', 'In-Person Reading', 'Physical meeting at our center.', 'In-Person', true, true, 4);

INSERT INTO public.service_variants (service_id, name, duration_minutes, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000004', '30 minutes', 30, 8888, 1);

-- 5. Vedic Astrology Call
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000005', 'vedic-astrology-call', 'Vedic Astrology Call', 'Deep astrological insights via call.', 'Audio', true, true, 5);

INSERT INTO public.service_variants (service_id, name, duration_minutes, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000005', '10 minutes', 10, 444, 1),
  ('33333333-3333-3333-3333-000000000005', '20 minutes', 20, 555, 2),
  ('33333333-3333-3333-3333-000000000005', '1 hour', 60, 1111, 3);

-- 6. Vedic Astrology Video Call
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000006', 'vedic-astrology-video-call', 'Vedic Astrology Video Call', 'Virtual face-to-face astrology reading.', 'Video', true, true, 6);

INSERT INTO public.service_variants (service_id, name, duration_minutes, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000006', '10 minutes', 10, 666, 1),
  ('33333333-3333-3333-3333-000000000006', '20 minutes', 20, 777, 2),
  ('33333333-3333-3333-3333-000000000006', '1 hour', 60, 1222, 3);

-- 7. Akashic Record Reading
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000007', 'akashic-record-reading', 'Akashic Record Reading', 'Access the wisdom of your soul.', 'Video', true, true, 7);

INSERT INTO public.service_variants (service_id, name, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000007', '1 Session', 5555, 1);

INSERT INTO public.service_experts (service_id, expert_id) VALUES
  ('33333333-3333-3333-3333-000000000007', '22222222-2222-2222-2222-222222222222');

-- Setting specific availability for Akashic Reading (11 AM to 6 PM, Monday to Friday)
INSERT INTO public.availability_rules (service_id, day_of_week, start_time, end_time, slot_duration_minutes) VALUES
  ('33333333-3333-3333-3333-000000000007', 1, '11:00:00', '18:00:00', 60),
  ('33333333-3333-3333-3333-000000000007', 2, '11:00:00', '18:00:00', 60),
  ('33333333-3333-3333-3333-000000000007', 3, '11:00:00', '18:00:00', 60),
  ('33333333-3333-3333-3333-000000000007', 4, '11:00:00', '18:00:00', 60),
  ('33333333-3333-3333-3333-000000000007', 5, '11:00:00', '18:00:00', 60);

-- 8. Seven Chakra Healing
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000008', 'seven-chakra-healing', 'Seven Chakra Healing', 'Align and balance your energy centers.', 'Video', true, true, 8);

INSERT INTO public.service_variants (service_id, name, quantity, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000008', '1 Session', 1, 2555, 1),
  ('33333333-3333-3333-3333-000000000008', '3 Sessions', 3, 5555, 2);

-- 9. Theta / Inner Child Healing
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000009', 'theta-inner-child-healing', 'Theta / Inner Child Healing', 'Deep subconscious healing.', 'Video', true, true, 9);

INSERT INTO public.service_variants (service_id, name, quantity, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000009', '1 Session', 1, 1111, 1),
  ('33333333-3333-3333-3333-000000000009', '5 Sessions', 5, 3333, 2);

-- 10. Numerology Report
INSERT INTO public.services (id, slug, name, short_description, service_type, requires_slot, is_active, display_order)
VALUES ('33333333-3333-3333-3333-000000000010', 'numerology-report', 'Numerology Report', 'Full Vedic Numerology Report.', 'Report', false, true, 10);

INSERT INTO public.service_variants (service_id, name, current_price, display_order) VALUES
  ('33333333-3333-3333-3333-000000000010', 'Full Report', 199, 1);

-- General Availability for all other slot-based services (10 AM - 8 PM, Mon-Sat)
DO $$
DECLARE
  sid UUID;
  d INTEGER;
BEGIN
  FOR sid IN SELECT id FROM public.services WHERE requires_slot = true AND id != '33333333-3333-3333-3333-000000000007' LOOP
    FOR d IN 1..6 LOOP
      INSERT INTO public.availability_rules (service_id, day_of_week, start_time, end_time, slot_duration_minutes)
      VALUES (sid, d, '10:00:00', '20:00:00', 30);
    END LOOP;
  END LOOP;
END $$;
