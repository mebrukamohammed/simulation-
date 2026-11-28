# Science Lab (Next.js)

    npm install
    cp .env.local.example .env.local     # then change ADMIN_KEY
    npm run dev

- Students: http://localhost:3000
- Admin:    http://localhost:3000/admin  (needs ADMIN_KEY)

## Add a new reaction type (developer)
1. Copy chemicalPhysical/fizz.js to chemicalPhysical/yourthing.js and change it.
2. Add it to chemicalPhysical/index.js.
The tab, the admin dropdown and the answer all appear automatically.

## Add a new object (admin)
Admin page -> name, engine, SVG (and optional audio) -> Add.
Files go to /uploads, the list goes to /data/objects.json.
