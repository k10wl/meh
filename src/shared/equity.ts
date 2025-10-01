import { storage } from "@wxt-dev/storage";

export type EquityState = {
	equity: number;
	currency: string;
	updatedAt: number;
};

export const equityItem = storage.defineItem<EquityState>("local:equity", {
	fallback: {
		equity: 1000,
		currency: "USD",
		updatedAt: 0,
	},
});

export async function readEquity(): Promise<EquityState> {
	const value = await equityItem.getValue();
	return value;
}

export async function writeEquity(next: EquityState): Promise<void> {
	await equityItem.setValue(next);
}

export async function adjustEquity(amount: number): Promise<EquityState> {
	const current = await readEquity();
	const equity = current.equity + amount;
	const updated: EquityState = { equity, currency: current.currency, updatedAt: Date.now() };
	await writeEquity(updated);
	return updated;
}
