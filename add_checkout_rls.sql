-- Enable RLS for public insertions during checkout
CREATE POLICY "Public can insert into booking_slots" ON public.booking_slots FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can update own booking_slots" ON public.booking_slots FOR UPDATE USING (true) WITH CHECK (true);

CREATE POLICY "Public can insert into orders" ON public.orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert into order_items" ON public.order_items FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert into numerology_reports" ON public.numerology_reports FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert into bookings" ON public.bookings FOR INSERT WITH CHECK (true);
CREATE POLICY "Public can insert into payments" ON public.payments FOR INSERT WITH CHECK (true);
