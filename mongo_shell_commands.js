// SECTION B — Run in Studio 3T IntelliShell / mongosh.
show dbs
use blogs
db.createCollection("posts")

db.posts.insertOne({
  title: "Post Title 1",
  body: "Body of post.",
  category: "News",
  likes: 1,
  tags: ["news", "events"],
  date: Date()
})

db.posts.insertMany([
  {
    title: "Post Title 2",
    body: "Body of post.",
    category: "Event",
    likes: 2,
    tags: ["news", "events"],
    date: Date()
  },
  {
    title: "Post Title 3",
    body: "Body of post.",
    category: "Technology",
    likes: 3,
    tags: ["news", "events"],
    date: Date()
  },
  {
    title: "Post Title 4",
    body: "Body of post.",
    category: "Event",
    likes: 4,
    tags: ["news", "events"],
    date: Date()
  }
])

// SECTION C — Find documents.
db.posts.find()
db.posts.findOne()

// Update Post Title 1.
db.posts.updateOne(
  { title: "Post Title 1" },
  { $set: { likes: 2 } }
)

// Add/update Post Title 5 (upsert inserts it if absent).
db.posts.updateOne(
  { title: "Post Title 5" },
  {
    $set: {
      title: "Post Title 5",
      body: "Body of post.",
      category: "Event",
      likes: 5,
      tags: ["news", "events"],
      date: Date()
    }
  },
  { upsert: true }
)

// Delete Post Title 5.
db.posts.deleteOne({ title: "Post Title 5" })

// Delete posts in the Technology category.
db.posts.deleteMany({ category: "Technology" })
