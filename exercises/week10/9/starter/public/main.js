// Starts the app: Vue renders the App component into #app.
// Vue itself comes from the CDN script in index.html, as the global `Vue`.
import App from "./App.js";

const { createApp } = Vue;

createApp(App).mount("#app");
