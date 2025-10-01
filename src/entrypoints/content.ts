import { browser } from "wxt/browser";
import { defineContentScript } from "wxt/utils/define-content-script";

export default defineContentScript({
	matches: ["https://gamesfortraders.com/trading-simulator/*"],
	runAt: "document_idle",
	main() {
	if (typeof location === "undefined") return;
	const url = location.href;
	const match = /https:\/\/gamesfortraders\.com\/trading-simulator\//.test(url);
	if (!match) return;

	const ui = document.createElement("div");
	ui.id = "shared-equity";
	ui.style.position = "fixed";
	ui.style.bottom = "12px";
	ui.style.right = "12px";
	ui.style.zIndex = "2147483647";
	ui.style.background = "#111827";
	ui.style.color = "#fff";
	ui.style.padding = "8px 12px";
	ui.style.borderRadius = "8px";
	ui.style.fontFamily = "ui-sans-serif, system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Helvetica Neue, Arial";
	ui.style.fontSize = "12px";
	ui.style.boxShadow = "0 6px 18px rgba(0,0,0,0.25)";
	ui.innerText = "Shared Equity: ...";
	document.documentElement.appendChild(ui);

	function setText(value: { equity: number; currency: string }) {
		ui.innerText = `Shared Equity: ${value.currency} ${value.equity.toFixed(2)}`;
	}

	browser.runtime.sendMessage({ type: "equity:get" } as any).then(setText);

	const observer = new MutationObserver(() => {
		const result = document.querySelector("#current-trade-result-value");
		if (!result) return;
		const text = result.textContent || "";
		const value = Number(text.replace(/[^-0-9.]/g, ""));
		if (Number.isFinite(value) && value !== 0) {
			browser.runtime
				.sendMessage({ type: "equity:adjust", amount: value } as any)
				.then(setText);
		}
	});

	observer.observe(document.documentElement, { subtree: true, childList: true, characterData: true });
	}
});
