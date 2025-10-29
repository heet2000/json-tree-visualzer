import React, { useMemo } from 'react';
import ReactFlow, { Background, BackgroundVariant, Controls, MiniMap, MarkerType } from 'reactflow';
import 'reactflow/dist/style.css';
import NodeLabel from './NodeLabel.jsx';
import { COLORS } from '../constants/index.js';

export default function FlowCanvas({ elements, highlightId, dark, onInit }) {
	const nodeTypes = useMemo(() => ({ default: NodeLabel }), []);
	return (
		<ReactFlow
			onInit={onInit}
			nodes={elements.nodes.map(n => ({
				...n,
				style: {
					outline: n.id === highlightId ? `3px solid ${COLORS.highlight}` : undefined,
					outlineOffset: 2,
					borderRadius: 8,
				},
				selected: n.id === highlightId,
			}))}
			edges={elements.edges.map(e => ({
				...e,
				type: 'smoothstep',
				style: { stroke: dark ? '#94a3b8' : '#1e293b', strokeWidth: 3 },
				markerEnd: { type: MarkerType.ArrowClosed, color: dark ? '#94a3b8' : '#1e293b', width: 22, height: 22 },
			}))}
			defaultEdgeOptions={{
				type: 'smoothstep',
				animated: false,
				style: { strokeWidth: 3, stroke: dark ? '#94a3b8' : '#334155' },
				markerEnd: { type: MarkerType.ArrowClosed },
			}}
			nodeTypes={nodeTypes}
			fitView
			fitViewOptions={{ padding: 0.2 }}
		>
			<MiniMap pannable zoomable nodeColor={dark ? '#475569' : '#cbd5e1'} maskColor={dark ? 'rgba(15, 23, 42, 0.6)' : 'rgba(255, 255, 255, 0.6)'} />
			<Controls position="top-left" />
			<Background variant={BackgroundVariant.Dots} gap={12} size={1} color={dark ? '#334155' : '#e2e8f0'} />
		</ReactFlow>
	);
}


