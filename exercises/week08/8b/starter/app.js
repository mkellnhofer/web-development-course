// Block 8b — fetch & render. This runs in the BROWSER.
// Open the page and the dev-tools Console. Follow ../README.md.

const status = document.querySelector("#status");
const container = document.querySelector("#posts");

// TODO 1 — write and CALL an async function loadPosts():
//   - fetch "data/posts.json"
//   - if the response is not OK, throw an Error with the HTTP status
//   - parse the body as JSON, and console.log it
//   - clear the "Loading…" text in `status`
//   - for each post: create a <div class="post"> containing an <h2> (post.title)
//     and a <p> (post.body), and append it to `container`
//   Wrap the whole thing in try / catch. On error, write
//   "Could not load posts: " plus the error message into `status`, and add the
//   class "error" to it.

// TODO 2 — once it works, make it fail on purpose (README, Task 2):
//   a) a missing file, b) the same without the res.ok check,
//   c) a host that does not exist. Change everything back when you're done.
