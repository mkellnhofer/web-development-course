// The root component. It owns all the state (messages, draft, error) and all the logic:
// it calls the API, and decides what the page shows. The other components only show
// what they get (props) and report what the user does (events).
import { fetchMessages, postMessage } from "./services/messages.js";
import MessageForm from "./components/MessageForm.js";
import MessageList from "./components/MessageList.js";
import StatusLine from "./components/StatusLine.js";

export default {
  components: { MessageForm, MessageList, StatusLine },
  data() {
    return {
      messages: [], // change it, and MessageList updates itself
      draft: "", // the text in the form's input
      error: "", // empty = no error
    };
  },
  mounted() {
    this.load(); // load the messages when the app starts
  },
  methods: {
    async load() {
      try {
        this.messages = await fetchMessages();
        this.error = "";
      } catch (err) {
        this.error = "Could not load messages: " + err.message;
      }
    },

    async add() {
      // TODO (Task 3) — the same pattern as load() above:
      //   - trim the draft; ignore an empty one
      //   - save it with postMessage(text), and push the saved message to `messages`
      //   - then clear the draft and the error
      //   - on failure: set the error ("Could not save your message: …"), and keep
      //     the draft, so the user does not lose what they typed
    },
  },
  // TODO (Task 1): pass the messages to MessageList.
  // TODO (Task 2): pass the draft to MessageForm, and listen to its two events.
  //   "edit" brings the new text: store it in `draft`. "submit" calls add().
  template: `
    <h1>Guestbook <small>· Vue</small></h1>
    <MessageForm />
    <StatusLine :text="error" />
    <MessageList />
  `,
};
