-- Update all existing availability rules to the new 8 AM to 6 PM schedule
UPDATE public.availability_rules
SET 
    start_time = '08:00:00',
    end_time = '18:00:00';

-- (Optional) Verification: View the updated rules
-- SELECT * FROM public.availability_rules;
