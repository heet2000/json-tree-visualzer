import { JSONPath } from 'jsonpath-plus';

export class JsonPathService {
	static findMatches(json, pathExpression) {
		if (!json || !pathExpression) return [];
		try {
			return JSONPath({ path: pathExpression, json, resultType: 'pointer' });
		} catch (_) {
			return [];
		}
	}
}

