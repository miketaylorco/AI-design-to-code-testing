In Figma, when I select the two prototype pages (index and article page), it suggests this prompt in dev mode:

Implement these 2 Figma designs.
@https://www.figma.com/design/TjTWucHv9xCAtckJA4qRKQ/My-blog-01?node-id=2-21&m=dev
@https://www.figma.com/design/TjTWucHv9xCAtckJA4qRKQ/My-blog-01?node-id=2-301&m=dev


In VS code, terminal:
claude mcp add --transport http figma-mcp-server http://127.0.0.1:3845/mcp

(see https://developers.figma.com/docs/figma-mcp-server/local-server-installation/)


Could only get it to work with CLI mode - not VS Code extension.

Did a reasonable job, but required some to-and-fro to get it working.

Asked for React+Vite, but need to check how Figma variables are mapping.