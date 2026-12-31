# Puca and King
A phone checklist with two pixel dogs. Finishing a task gives each of them a treat.

- `app/` is the whole app: plain HTML and JavaScript, no build step. Pushing to `main` publishes it with GitHub Pages.
- The everyday tasks are the `EVERYDAY` list in `app/index.html`.
- Puca and King grow as they earn treats. The stages are `AGES` in `app/index.html`.
- Two yearly goals are built in (`GOALS` in `app/index.html`). Others are typed into the app. Progress and typed goals stay on the device.
- Backup saves everything to a text file and can load it back. When adding a new kind of saved record, add it to `cleanRecord` too.
- Open copies update themselves: publishing stamps the commit into `BUILD`, and the app switches when it finds a newer one.
- Tasks for Sundays only are listed in `SUNDAYS`.
- Walks have a pee and poop button for each dog. The afternoon walk only shows on weekends (`isWorkday` and `restsToday`).
- The CPA study plan is `PLAN` in `app/index.html`. Which steps are done stays on the device.
- Tasks and treats are saved in the browser on each device. Nothing is sent anywhere, and nothing syncs between devices.

To try it locally, run `python -m http.server -d app`.
