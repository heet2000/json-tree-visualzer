import React from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import RestartAltIcon from '@mui/icons-material/RestartAlt';

export default function JsonInput({ jsonText, jsonError, onChange, onGenerate, onReset }) {
	return (
		<Box className="w-full">
			<Typography variant="subtitle2" className="mb-1 text-[0.875rem] sm:text-base">
				Paste or type JSON data
			</Typography>
			<TextField
				fullWidth
				minRows={12}
				multiline
				value={jsonText}
				onChange={e => onChange(e.target.value)}
				error={Boolean(jsonError)}
				helperText={jsonError || ' '}
				className="mb-1"
			/>
			<Box className="flex flex-col sm:flex-row gap-2 flex-wrap">
				<Button variant="contained" onClick={onGenerate} className="sm:min-w-[140px]">Generate Tree</Button>
				<Button variant="outlined" startIcon={<RestartAltIcon />} onClick={onReset} className="sm:min-w-[120px]">Clear</Button>
			</Box>
		</Box>
	);
}


