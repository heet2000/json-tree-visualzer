/** @type {import('tailwindcss').Config} */
export default {
	content: [
		'./index.html',
		'./src/**/*.{js,jsx,ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				brand: {
					primary: '#2563eb',
					accent: '#22c55e',
					warning: '#f59e0b',
				},
			},
		},
	},
	darkMode: 'class',
};

