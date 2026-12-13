# Sample complaint fixture and filtering

## The eight sample complaints

The demo dataset is exported as `seed` from `src/lib/model.ts`. Its `complaints` array contains eight realistic campus reports: three associated with Ayush Singh and five associated with other students. Scenarios include a classroom projector fault, water-cooler maintenance, a request for extended statistics-lab hours, flickering seminar-hall lights, an air-conditioning issue, library Wi-Fi, a student-feedback suggestion, and a confidential counseling request.

Each complaint includes its ID, title, category, description, location, priority, status, submitted and updated timestamps, submitter, assigned team or staff member, attachments, status history, and comments. The helper `ago(days)` calculates timestamps relative to the time the fixture is loaded, so the seeded reports appear recent rather than being anchored to fixed dates. The same module also seeds example notifications and a demo profile.

## Loading and saving the demo data

`ComplaintApp` initializes its state from `loadData()` in a React effect. `loadData()` in `src/lib/model.ts` reads the browser `localStorage` key `complaintflow-demo-v1`. If there is no saved value, or the stored value cannot be parsed, it returns `seed`. App changes are written back through `saveData()` to that same key.

As a result, a browser with no prior demo state starts with the eight seeded complaints. Creating or updating records changes that browser's local copy; a later visit in the same browser normally restores the saved copy instead of resetting to the original seed. Clearing that local-storage key restores the seed on the next app load.

## Filtering and ordering

The `visibleItems` memo in `src/components/ComplaintApp.tsx` derives the list shown in the complaint screens:

1. Admin view starts from all complaints. User view first keeps records whose `user` field is exactly `Ayush Singh`.
2. Search checks complaint ID, title, and submitter name, case-insensitively.
3. Selected status and category filters narrow the records. Admin listings can also filter by priority.
4. Results are sorted by submitted date, newest first by default; the sort control toggles to oldest first.
5. The listing paginates the filtered result set, displaying six complaints per page.

The listing controls are stateful: changing the search field resets the page to the first page, and clearing filters restores the unfiltered view.

## Demo limitations

The fixture is suitable for demonstrating the interface, status counts, search, filters, and complaint timelines. It is not account-isolated storage: complaint records live in browser `localStorage`, not in a shared Supabase database with row-level security. The current user filter and several demo-facing labels use the fixed name `Ayush Singh`, rather than deriving ownership from the authenticated Supabase user's stable ID. Therefore this sample setup should not be treated as production complaint storage or authorization.
