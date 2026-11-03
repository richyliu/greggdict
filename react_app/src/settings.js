import { version as packageVersion } from '../package.json';

// package.json is the source of truth for the app and displayed version.
const version = `v${packageVersion}`;

// Public assets are copied from the repository's assets/ directory at build time.
const dictRoot = '';
const imageRoot = '';


// list of available shorthand series
const series = ['Simplified', 'Anniversary'];

export { version, dictRoot, imageRoot, series };
