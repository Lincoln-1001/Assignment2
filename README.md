# CMSC 426 In-Class Activity 2 — Hiker API and MongoDB Posts

This revision uses the supplied screenshots to align the project with the assignment.

## Section A — Hiker REST API

Install Node.js and make sure your MongoDB server is running. In this folder run:

```bash
npm install
```

Copy `.env.example` to `.env`. For Section A's Hiker API, use the `hikerdb` database shown in the Studio 3T screenshot:

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/hikerdb
```

Start the server:

```bash
npm start
```

Expected terminal output:
```text
Connected to MongoDB.
Server running on port 3000
```

The API uses `http://localhost:3000/hikers`.

- GET all: `GET http://localhost:3000/hikers`
- GET one: `GET http://localhost:3000/hikers/REAL_HIKER_ID`
- PUT: `PUT http://localhost:3000/hikers/REAL_HIKER_ID`
- DELETE: `DELETE http://localhost:3000/hikers/REAL_HIKER_ID`

For PUT, choose Body > raw > JSON in Postman. Example body using fields visible in the Studio 3T screenshot:

```json
{
  "name": "Tom",
  "rank": 5,
  "available": true,
  "lv": 1,
  "first_name": "Tom",
  "last_name": "Gysera",
  "position": "Assistant Professor"
}
```

Use an actual `_id` from your Hiker documents. The PUT route updates the document and then queries it again to return the updated document, matching the handout's example. The DELETE route uses `findByIdAndRemove` and returns the removed document, matching the handout.

## Section B — blogs database and posts collection

Section B uses a separate database named `blogs`; run those commands in Studio 3T IntelliShell. Section A's Express API connects to `hikerdb`.

Run `mongo_shell_commands.js` in Studio 3T IntelliShell or mongosh. It includes `show dbs`, `use blogs`, `db.createCollection("posts")`, the shown `insertOne()` document, and the shown three `insertMany()` documents.

The handout's text says the database is named `blogs`, while one instruction image appears to say `use blog`. This project uses `use blogs` to match the stated database name.

## Section C — find, update, delete

The script includes the shown commands:
- `db.posts.find()` and `db.posts.findOne()`
- Update Post Title 1 to set `likes: 2`
- Upsert Post Title 5 with the shown document fields
- Delete Post Title 5
- Delete documents where `category` is `Technology`

## Postman collection

Import `CMSC426_Activity2_Postman_Collection.json` into Postman. Set the collection variable `hikerId` to an actual Hiker `_id` copied from Studio 3T. Run GET, PUT, then DELETE. For the PUT body, use the JSON example above.

## Notes about the screenshots

The supplied screenshots show Hiker documents with columns including `name`, `rank`, `available`, `lv`, `first_name`, `last_name`, and `position`, but do not reveal every original schema type or the complete starter project. The included schema is based on the visible fields. The screenshots show the PUT and DELETE route patterns; this project follows those patterns. Run it locally and capture your own Postman/Studio 3T evidence.
