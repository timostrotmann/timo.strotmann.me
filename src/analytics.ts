type EventData = Record<string, string | number>;

declare global {
	interface Window {
		umami?: {
			track(name: string, data?: EventData): unknown;
		};
	}
}

export async function track(name: string, data?: EventData) {
	try {
		await window.umami?.track(name, data);
	} catch {
		// Analytics may be blocked or unavailable. Keep the interaction working.
	}
}
