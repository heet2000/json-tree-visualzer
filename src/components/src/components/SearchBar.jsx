import React from 'react';
import { Box, Button, IconButton, TextField, Tooltip } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import DownloadIcon from '@mui/icons-material/Download';

export default function SearchBar({ query, onChange, onSearch, onCopy, onDownload }) {
	return (
		<Box className="flex flex-col sm:flex-row gap-2 items-stretch sm:items-center mb-1">
			<TextField fullWidth placeholder="$.user.address.city or items[0].name" value={query} onChange={e => onChange(e.target.value)} size="small" className="flex-1" />
			<Button variant="contained" startIcon={<SearchIcon />} onClick={onSearch} className="sm:min-w-[auto]">Search</Button>
			<Box className="flex gap-1">
				<Tooltip title="Copy path">
					<span><IconButton disabled={!query} onClick={onCopy} size="small"><ContentCopyIcon fontSize="small" /></IconButton></span>
				</Tooltip>
				<Tooltip title="Download tree"><IconButton onClick={onDownload} size="small"><DownloadIcon fontSize="small" /></IconButton></Tooltip>
			</Box>
		</Box>
	);
}


