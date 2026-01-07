Direct from Figma
- Open variables panel
- Right-click on each collection and choose "Export Modes"
- Generates a ZIP file for each export
- File naming issue - single modes always unzip to "Value.tokens.json" (where "Value" is the name of the single mode)
	- Have to unzip and rename each in turn
	- Oddly, "Radii" unzips to "Mode 1.tokens.json" even though mode is called "Value"
	- I added prefixes, so "Mode 1.tokens.json" became (eg) "Primitives.Radii.Mode 1.tokens.json"
	- Collections with multiple modes unzip into a folder (titled for that collection), with the different modes as separate JSON files in that folder, eg:
		- Semantic - Colour (folder)
			- Dark.tokens.json
			- Light.tokens.json
- Note: ALL tokens export, even primitives that have been set to "Hide from publishing"


Using Variables Pro (Figma plugin) to export
- When the plugin is run, can select checkboxes for the different collections you want to export
- Generates a single export.json file


Using Tokens Studio (Figma plugin)
- Had to import styles and variables first
- Then export to a file or folder
	- Single file
	- Not sure what "All token sets" does, but I clicked it
	  ![[CleanShot 2026-01-07 at 13.12.15.png]]

- Generates a single tokens.json file


Using VarsToJson (Figma plugin)
- Broken I think? I just get a JSON file with "[Object object]" in it







Question
- What is the ideal outcome here?
- What do we want to do with this JSON?
	- Transform it into something that front-end can consume, eg CSS variables.