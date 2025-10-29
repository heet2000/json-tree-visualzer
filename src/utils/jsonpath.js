export function normalizeJsonPath(input) {
	if (!input) return '';
	const q = input.trim();
	if (q.startsWith('$')) return q;
	if (q.startsWith('#/')) return '$' + q.slice(1).replace(/\/(\w+)/g, '.$1');
	return q.startsWith('$.') ? q : `$.${q}`;
}


