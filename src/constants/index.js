export const APP_TITLE = 'JSON Tree Visualizer';
export const SAMPLE_JSON_PLACEHOLDER = `{
  "user": {
    "id": 1,
    "name": "John Doe",
    "address": { "city": "New York", "country": "USA" },
    "items": [{ "name": "item1" }, { "name": "item2" }]
  }
}`;

export const COLORS = {
	object: '#6366f1',
	array: '#10b981',
	primitive: '#f59e0b',
	highlight: '#ef4444',
};

export const NODE_TYPES = {
	OBJECT: 'object',
	ARRAY: 'array',
	PRIMITIVE: 'primitive',
};

export const STORAGE_KEYS = {
	THEME: 'jtv_theme',
};

export const UI_TEXT = {
	generate: 'Generate Tree',
	searchPlaceholder: '$.user.address.city or items[0].name',
	matchFound: 'Match found',
	noMatch: 'No match found',
};

export const TREE_LAYOUT = {
	HORIZONTAL_SPACING: 250, // For sibling nodes (left-right)
	VERTICAL_SPACING: 150,   // For depth levels (top-down)
};

