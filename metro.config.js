// Learn more https://docs.expo.io/guides/customizing-metro
const { getDefaultConfig } = require('expo/metro-config');

/** @type {import('expo/metro-config').MetroConfig} */
const config = getDefaultConfig(__dirname);

// @react-navigation v7 ships ESM-only lib/module/ subpackages with
// {"type":"module"} package.json files. Metro's package-exports resolver
// treats those subdirectories as package boundaries and fails to resolve
// relative imports inside them (e.g. ./BaseRouter.js). Disabling package
// exports makes Metro fall back to the `main` field and use plain file
// resolution, which works correctly.
config.resolver.unstable_enablePackageExports = false;

module.exports = config;
