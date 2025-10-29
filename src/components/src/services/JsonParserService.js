export class JsonParserService {
	static parse(text) {
		if (!text || !text.trim()) return { data: null, error: null };
		try {
			const data = JSON.parse(text);
			return { data, error: null };
		} catch (e) {
			return { data: null, error: e?.message || 'Invalid JSON' };
		}
	}
}

