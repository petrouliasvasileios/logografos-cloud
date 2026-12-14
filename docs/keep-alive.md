# Supabase keep-alive

Vercel Cron καλεί μία φορά την ημέρα το `/api/keep-alive`, που διαβάζει μία γραμμή από τον πίνακα `keep_alive`.

## Ενεργοποίηση
1. Τρέξε το `supabase/keep-alive.sql` στον SQL Editor του Supabase.
2. Κάνε merge στο `main`. Τα cron τρέχουν μόνο στο production.
3. Vercel → project `clinicscribe` → Settings → Cron Jobs → **Run**.
4. Στα logs περιμένουμε `200` και απάντηση `{"ok":true}`.

Το keep-alive μειώνει την πιθανότητα pause, αλλά δεν την εγγυάται. Η μόνη εγγύηση είναι το Pro plan.
