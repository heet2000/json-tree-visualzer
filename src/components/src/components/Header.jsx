import React from 'react';
import { Box, Switch, Typography } from '@mui/material';

export default function Header({ title, dark, onToggle }) {
	return (
		<Box className="flex items-center justify-between gap-1 mb-2">
			<Typography variant="h5" fontWeight={700} className="text-xl sm:text-2xl">
				{title}
			</Typography>
			<Box className="flex items-center gap-2">
				<Typography variant="body2" className="text-xs sm:text-sm">Dark</Typography>
				<Switch checked={dark} onChange={e => onToggle(e.target.checked)} />
			</Box>
		</Box>
	);
}


