// The status line: shows an error. Shows nothing while the text is empty.
// (In Block 8c this was <p id="status">.)
export default {
  props: ["text"],
  template: `
    <p v-if="text" class="error">{{ text }}</p>
  `,
};
