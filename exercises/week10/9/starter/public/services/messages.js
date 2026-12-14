// The guestbook API. Plain JavaScript: it knows HTTP, but nothing about Vue or the page.
// Both functions throw on a bad status, because fetch does not reject on a 404 or 400
// (Block 8b).

export async function fetchMessages() {
  const res = await fetch("/api/messages");
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json();
}

export async function postMessage(text) {
  const res = await fetch("/api/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text }),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
  return res.json(); // the saved message, with the id the server gave it
}
