import { defineConfig } from "wxt";

export default defineConfig({
	srcDir: "src",
	manifest: {
		manifest_version: 3,
		name: "Shared Equity Tracker",
		version: "0.0.1",
		permissions: ["storage"],
		host_permissions: ["https://gamesfortraders.com/*"],
		action: { default_title: "Shared Equity" }
	}
});
