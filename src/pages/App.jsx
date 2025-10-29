import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import { Box, Container, Snackbar } from '@mui/material';
import { APP_TITLE, SAMPLE_JSON_PLACEHOLDER, STORAGE_KEYS, UI_TEXT } from '../constants/index.js';
import { JsonParserService } from '../services/JsonParserService.js';
import { TreeBuilderService } from '../services/TreeBuilderService.js';
import { JsonPathService } from '../services/JsonPathService.js';
import Header from '../components/Header.jsx';
import JsonInput from '../components/JsonInput.jsx';
import SearchBar from '../components/SearchBar.jsx';
import { normalizeJsonPath } from '../utils/jsonpath.js';
const FlowCanvas = React.lazy(() => import('../components/FlowCanvas.jsx'));

export default function App() {
	const [jsonText, setJsonText] = useState(SAMPLE_JSON_PLACEHOLDER);
	const [jsonError, setJsonError] = useState(null);
	const [elements, setElements] = useState({ nodes: [], edges: [], pathToId: {} });
	const [query, setQuery] = useState('');
	const [snack, setSnack] = useState(null);
	const [highlightId, setHighlightId] = useState(null);
	const [dark, setDark] = useState(() => localStorage.getItem(STORAGE_KEYS.THEME) === 'dark');
	const reactFlowInstance = useRef(null);
	
	const theme = useMemo(() => createTheme({
		palette: {
			mode: dark ? 'dark' : 'light',
			background: {
				default: dark ? '#0f172a' : '#ffffff',
				paper: dark ? '#1e293b' : '#ffffff',
			},
			text: {
				primary: dark ? '#ffffff' : '#000000',
				secondary: dark ? '#cbd5e1' : '#64748b',
			},
		},
	}), [dark]);

	useEffect(() => {
		document.documentElement.classList.toggle('dark', dark);
		localStorage.setItem(STORAGE_KEYS.THEME, dark ? 'dark' : 'light');
	}, [dark]);

	const onGenerate = useCallback(() => {
		const { data, error } = JsonParserService.parse(jsonText);
		setJsonError(error);
		setHighlightId(null);
		if (error) {
			setElements({ nodes: [], edges: [], pathToId: {} });
			return;
		}
		const treeData = TreeBuilderService.build(data);
		setElements(treeData);
		// Auto-fit view after tree is generated
		setTimeout(() => {
			if (reactFlowInstance.current) {
				reactFlowInstance.current.fitView({ padding: 0.2 });
			}
		}, 100);
	}, [jsonText]);

// canvas provided by lazy component

// use utility normalizeJsonPath

const onSearch = useCallback(() => {
		if (!elements.nodes.length) {
			setSnack({ message: 'Please generate tree first' });
			return;
		}
		const { data } = JsonParserService.parse(jsonText);
		if (!data) {
			setSnack({ message: 'Invalid JSON' });
			return;
		}
		const expr = normalizeJsonPath(query);
		const matches = JsonPathService.findMatches(data, expr);
		if (!matches.length) {
			setSnack({ message: UI_TEXT.noMatch });
			setHighlightId(null);
			return;
		}
		// jsonpath-plus returns JSON pointer like #/user/address/city
		const first = matches[0];
		const id = elements.pathToId[first];
		if (!id) {
			setSnack({ message: UI_TEXT.noMatch });
			setHighlightId(null);
			return;
		}
		setSnack({ message: UI_TEXT.matchFound });
		setHighlightId(id);
		// Center on node using ReactFlow instance
		setTimeout(() => {
			if (reactFlowInstance.current) {
				const node = elements.nodes.find(n => n.id === id);
				if (node) {
					const zoom = 1.2;
					reactFlowInstance.current.setCenter(node.position.x, node.position.y, { zoom, duration: 500 });
				}
			}
		}, 80);
	}, [elements, jsonText, query, normalizeJsonPath]);

	const onReset = useCallback(() => {
		setJsonText(SAMPLE_JSON_PLACEHOLDER);
		setJsonError(null);
		setElements({ nodes: [], edges: [], pathToId: {} });
		setHighlightId(null);
		setQuery('');
	}, []);

	const onCopyPath = useCallback(() => {
		if (!query) return;
		navigator.clipboard.writeText(query);
		setSnack({ message: 'Path copied' });
	}, [query]);

	const onDownload = useCallback(() => {
		const svg = document.querySelector('svg.react-flow__renderer');
		if (!svg) return;
		const serializer = new XMLSerializer();
		const source = serializer.serializeToString(svg);
		const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
		const url = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = url;
		a.download = 'json-tree.svg';
		a.click();
		URL.revokeObjectURL(url);
	}, []);

	return (
		<ThemeProvider theme={theme}>
			<CssBaseline />
            <Box className="min-h-screen" sx={{ bgcolor: 'background.default', color: 'text.primary' }}>
                <Container maxWidth="lg" className="py-1 sm:py-2">
			<Header title={APP_TITLE} dark={dark} onToggle={setDark} />

                    <Box className="grid gap-2 sm:gap-3 grid-cols-1 lg:grid-cols-2">
					<JsonInput jsonText={jsonText} jsonError={jsonError} onChange={setJsonText} onGenerate={onGenerate} onReset={onReset} />

						<Box sx={{ width: '100%' }}>
						<SearchBar query={query} onChange={setQuery} onSearch={onSearch} onCopy={onCopyPath} onDownload={onDownload} />

                        <Box className="rounded-lg overflow-hidden border" sx={{ height: { xs: 400, sm: 500, md: 600 }, bgcolor: 'background.paper', borderColor: 'divider' }}>
						<Suspense fallback={<Box sx={{ height: { xs: 400, sm: 500, md: 600 } }} />}>
							<FlowCanvas elements={elements} highlightId={highlightId} dark={dark} onInit={(instance) => { reactFlowInstance.current = instance; }} />
						</Suspense>
							</Box>
						</Box>
					</Box>
				</Container>
				<Snackbar 
					open={Boolean(snack)} 
					autoHideDuration={1800} 
					onClose={() => setSnack(null)} 
					message={snack?.message}
					anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
				/>
			</Box>
		</ThemeProvider>
	);
}

