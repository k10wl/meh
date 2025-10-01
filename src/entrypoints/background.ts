import { browser } from "wxt/browser";
import { defineBackground } from "wxt/utils/define-background";
import { adjustEquity, readEquity, writeEquity } from "~/shared/equity";

type Msg =
	| { type: "equity:get" }
	| { type: "equity:set"; equity: number; currency?: string }
	| { type: "equity:adjust"; amount: number };

export default defineBackground(() => {
browser.runtime.onMessage.addListener((msg: Msg) => {
	if (msg.type === "equity:get") {
		return Promise.resolve(readEquity());
	}
	if (msg.type === "equity:set") {
		return Promise.resolve((async () => {
			const current = await readEquity();
			const next = { equity: msg.equity, currency: msg.currency ?? current.currency, updatedAt: Date.now() };
			await writeEquity(next);
			return next;
		})());
	}
	if (msg.type === "equity:adjust") {
		return Promise.resolve(adjustEquity(msg.amount));
	}
});
});
