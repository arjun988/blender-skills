import type { Metadata } from 'next'
import { DocPage } from '@/components/docs/doc-page'
import { Callout, CodeBlock, Step, Steps, Tabs } from '@/components/docs/mdx'
import { GITHUB_URL } from '@/lib/site-data'

export const metadata: Metadata = { title: 'Blender MCP' }

const mcpJson = `{
  "mcpServers": {
    "blender": {
      "command": "uvx",
      "args": ["--python", "3.11", "blender-mcp"],
      "env": {
        "BLENDER_HOST": "localhost",
        "BLENDER_PORT": "9876",
        "DISABLE_TELEMETRY": "true"
      }
    }
  }
}`

export default function BlenderMcpPage() {
  return (
    <DocPage href="/docs/blender-mcp" file="blender-mcp/page.tsx">
      <p>
        Blender MCP is a small server plus a Blender addon. The addon listens on <code>localhost:9876</code>; your agent
        talks to it through the server, which is launched with <code>uvx</code> on Windows, macOS and Linux.
      </p>

      <h2 id="install-uv">Install uv</h2>
      <Tabs
        tabs={[
          { label: 'macOS / Linux', content: <CodeBlock title="Terminal" code="curl -LsSf https://astral.sh/uv/install.sh | sh" /> },
          {
            label: 'Windows',
            content: <CodeBlock title="PowerShell" lang="powershell" code={`powershell -ExecutionPolicy ByPass -c "irm https://astral.sh/uv/install.ps1 | iex"`} />,
          },
        ]}
      />

      <h2 id="install-addon">Install the addon</h2>
      <Steps>
        <Step title="Download the addon">
          <p className="text-sm text-muted-foreground">
            Download{' '}
            <a href="https://github.com/ahujasid/blender-mcp/raw/main/addon.py" target="_blank" rel="noopener noreferrer">
              addon.py
            </a>{' '}
            from the Blender MCP repository.
          </p>
        </Step>
        <Step title="Install it in Blender">
          <p className="text-sm text-muted-foreground">
            <strong>Edit → Preferences → Add-ons → Install</strong>, select <code>addon.py</code>, and enable{' '}
            <strong>Interface: Blender MCP</strong>.
          </p>
        </Step>
        <Step title="Start the bridge">
          <p className="text-sm text-muted-foreground">
            In the 3D Viewport press <code>N</code>, open the <strong>BlenderMCP</strong> tab, and click{' '}
            <strong>Connect to Claude</strong>. The same bridge serves every client.
          </p>
        </Step>
      </Steps>

      <h2 id="configure-client">Configure your client</h2>
      <p>
        Cursor and Claude Code pick up the configs that ship in the repository. For Claude Code you can also register the
        server from the command line:
      </p>
      <CodeBlock title="Terminal" code="claude mcp add blender -- uvx --python 3.11 blender-mcp" />
      <p>For other clients, add the same server definition to their MCP config:</p>
      <CodeBlock title=".mcp.json" lang="json" code={mcpJson} />
      <Callout type="tip" title="uvx not found?">
        GUI apps sometimes don&apos;t inherit your shell <code>PATH</code>. Replace <code>uvx</code> with its full path, for
        example <code>~/.local/bin/uvx</code> or <code>%USERPROFILE%\.local\bin\uvx.exe</code>.
      </Callout>

      <h2 id="client-paths">Client paths</h2>
      <table>
        <thead>
          <tr>
            <th>Client</th>
            <th>Skills</th>
            <th>MCP config</th>
          </tr>
        </thead>
        <tbody>
          {[
            ['Claude Code', '.claude/skills/', '.mcp.json'],
            ['Cursor', '.cursor/skills/', '.cursor/mcp.json'],
            ['Muse', '.agents/skills/', 'Muse MCP settings'],
            ['Antigravity', '.agents/skills/', 'Antigravity MCP settings'],
            ['Kiro', 'Kiro skills directory', 'Kiro MCP settings'],
            ['Codex', 'Codex skills path', 'Codex MCP settings'],
          ].map(([c, s, m]) => (
            <tr key={c}>
              <td className="font-medium text-foreground">{c}</td>
              <td>
                <code>{s}</code>
              </td>
              <td className="text-muted-foreground">{m}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <h2 id="safety">Safety</h2>
      <Callout type="warning" title="The agent can run arbitrary Python">
        The <code>execute_blender_code</code> tool runs Python inside your open Blender session. Save your{' '}
        <code>.blend</code> file first, review the plan before letting the agent build, and don&apos;t connect it to
        production files you can&apos;t restore.
      </Callout>
      <p>
        Read the full{' '}
        <a href={`${GITHUB_URL}/blob/main/SECURITY.md`} target="_blank" rel="noopener noreferrer">
          security policy
        </a>{' '}
        for reporting vulnerabilities and supported versions.
      </p>
    </DocPage>
  )
}
