import { NODE_TYPES, TREE_LAYOUT } from '../constants/index.js';

let idCounter = 0;
const nextId = () => `n_${idCounter++}`;

export class TreeBuilderService {
	static build(json) {
		idCounter = 0;
		if (json === null || json === undefined) return { nodes: [], edges: [], pathToId: {} };

		const nodes = [];
		const edges = [];
		const pathToId = {};

		const traverse = (value, key, parentId, path, depth, xStart) => {
			let type = NODE_TYPES.PRIMITIVE;
			if (Array.isArray(value)) type = NODE_TYPES.ARRAY;
			else if (value && typeof value === 'object') type = NODE_TYPES.OBJECT;

			const id = nextId();
			pathToId[path] = id;

			let currentX = xStart;
			let maxX = xStart;
			const childPositions = [];

			// Process children first to calculate their positions
			if (type === NODE_TYPES.OBJECT) {
				const keys = Object.keys(value);
				let childX = xStart;
				
				keys.forEach((k) => {
					const childPath = `${path}/${k}`;
					const result = traverse(value[k], k, id, childPath, depth + 1, childX);
					childPositions.push(result.x);
					childX = result.maxX + TREE_LAYOUT.HORIZONTAL_SPACING;
					maxX = Math.max(maxX, result.maxX);
				});

				// Center parent above children (horizontally)
				if (childPositions.length > 0) {
					currentX = (Math.min(...childPositions) + Math.max(...childPositions)) / 2;
				}
			} else if (type === NODE_TYPES.ARRAY) {
				let childX = xStart;
				
				value.forEach((v, idx) => {
					const childPath = `${path}/${idx}`;
					const result = traverse(v, String(idx), id, childPath, depth + 1, childX);
					childPositions.push(result.x);
					childX = result.maxX + TREE_LAYOUT.HORIZONTAL_SPACING;
					maxX = Math.max(maxX, result.maxX);
				});

				// Center parent above children (horizontally)
				if (childPositions.length > 0) {
					currentX = (Math.min(...childPositions) + Math.max(...childPositions)) / 2;
				}
			}

			// Create node with vertical layout: x for siblings, y for depth
			nodes.push({
				id,
				data: { key, value, type, path },
				position: { x: currentX, y: depth * TREE_LAYOUT.VERTICAL_SPACING },
			});

			// Add edge to parent
			if (parentId) {
				edges.push({ 
					id: `e_${parentId}_${id}`, 
					source: parentId, 
					target: id,
					type: 'smoothstep',
					animated: false
				});
			}

			return { x: currentX, maxX: Math.max(currentX, maxX) };
		};

		// Build tree
		traverse(json, 'root', null, '#', 0, 0);
		
		// Center the tree horizontally
		if (nodes.length > 0) {
			const minX = Math.min(...nodes.map(n => n.position.x));
			const maxX = Math.max(...nodes.map(n => n.position.x));
			const centerX = (minX + maxX) / 2;
			const offsetX = -centerX;
			nodes.forEach(n => {
				n.position.x += offsetX;
			});
		}
		
		// Add some top padding
		nodes.forEach(n => {
			n.position.y += 50;
		});

		return { nodes, edges, pathToId };
	}
}

