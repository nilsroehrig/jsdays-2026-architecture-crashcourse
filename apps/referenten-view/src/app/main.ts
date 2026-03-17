// App — everything that makes the app run — routing, entrypoints, global styles, providers. Does not define slices, just segments.

import { mount } from "svelte";
import App from "./App.svelte";

const target = document.getElementById("app");
if (target) {
  mount(App, { target });
}
