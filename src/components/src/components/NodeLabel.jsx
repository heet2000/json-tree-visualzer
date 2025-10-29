import React from 'react';
import { Box, Tooltip, Typography } from '@mui/material';
import { Handle, Position } from 'reactflow';
import { COLORS, NODE_TYPES } from '../constants/index.js';

export default function NodeLabel({ data }) {
	const color = data.type === NODE_TYPES.OBJECT ? COLORS.object : data.type === NODE_TYPES.ARRAY ? COLORS.array : COLORS.primitive;
	return (
		<Box className="relative max-w-[220px] rounded-md shadow p-1.5 text-white" style={{ backgroundColor: color }}>
			<Handle type="source" position={Position.Bottom} style={{ background: '#94a3b8', width: 10, height: 10, border: '2px solid #fff' }} />
			<Handle type="target" position={Position.Top} style={{ background: '#94a3b8', width: 10, height: 10, border: '2px solid #fff' }} />
			<Tooltip title={`${data.path}${data.type === NODE_TYPES.PRIMITIVE ? ` = ${JSON.stringify(data.value)}` : ''}`} arrow>
				<Box>
					<Typography variant="caption" className="font-semibold">
						{data.key}
					</Typography>
					{data.type === NODE_TYPES.PRIMITIVE && (
						<Typography variant="caption" className="block mt-1">
							{String(data.value)}
						</Typography>
					)}
				</Box>
			</Tooltip>
		</Box>
	);
}


