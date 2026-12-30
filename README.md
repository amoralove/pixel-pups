# Puca and King
A phone checklist with two pixel dogs. Finishing a task gives each of them a treat.

- `app/` is the whole app: plain HTML and JavaScript, no build step. Pushing to `main` publishes it with GitHub Pages.
- The everyday tasks are the `EVERYDAY` list in `app/index.html`.
- Tasks and treats are saved in the browser on each device. Nothing is sent anywhere, and nothing syncs between devices.

To try it locally, run `python -m http.server -d app`.
