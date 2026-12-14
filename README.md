# School Grade Viewer Starter

A responsive, static gradebook dashboard built with plain HTML, CSS, and JavaScript. It includes sample classes, term switching, search, grade summaries, and recent assignments. No build step or external JavaScript dependencies are required.

## Run locally

Open `index.html` in a browser, or serve this folder with any static file server. For example, with Python installed:

```sh
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Customize

- Replace the sample class and assignment arrays in `app.js` with data from your application.
- Update the school name, links, and branding in `index.html` and `styles.css`.
- This project is a front-end demo only: it has no authentication, backend, or database.

## Student privacy and production use

The included names, grades, teacher names, and assignments are fictional demo data. Do not put real student records in browser code or public files. A production grade portal needs server-side authentication and authorization for every request, secure storage, and access controls so each student can only view authorized records. Follow applicable school policies and student privacy laws before handling real data.
