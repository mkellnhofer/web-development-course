// TODO (Task 2) — the form to sign the guestbook. It holds no state of its own: it
// shows the draft it gets from its parent, and reports what the user does.
//   - declare the prop `draft`, and the two events it emits: "edit" and "submit"
//   - replace the placeholder template with a <form>: an <input> and a "Sign" button
//       · the input shows the draft
//       · on every keystroke, emit "edit" with the new text of the input
//       · on submit, emit "submit" — and stop the page reload
//   Give the input maxlength="200" and the placeholder "Leave a message…".
export default {
  template: `
    <p class="todo">TODO (Task 2): MessageForm</p>
  `,
};
