import type { Metadata } from 'next'
import { DocPage } from '@/components/docs/doc-page'
import { Callout, CodeBlock } from '@/components/docs/mdx'
import { GITHUB_URL } from '@/lib/site-data'

export const metadata: Metadata = { title: 'Troubleshooting' }

export default function TroubleshootingPage() {
  return (
    <DocPage href="/docs/troubleshooting" file="troubleshooting/page.tsx">
      <h2 id="skills-not-loading">Skills not loading</h2>
      <ul>
        <li>
          Check the path for your client: <code>.claude/skills/</code>, <code>.cursor/skills/</code>, or{' '}
          <code>.agents/skills/</code> for Muse and Antigravity.
        </li>
        <li>
          Each skill must sit in its own folder with a <code>SKILL.md</code> at the top level — not nested one folder too
          deep.
        </li>
        <li>Restart the agent after copying. Most clients only scan at startup.</li>
      </ul>

      <h2 id="mcp-not-connecting">MCP not connecting</h2>
      <table>
        <thead>
          <tr>
            <th>Symptom</th>
            <th>Fix</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>
              <code>spawn uvx ENOENT</code>
            </td>
            <td>uv isn&apos;t on the client&apos;s PATH. Use the full path to uvx in the MCP config.</td>
          </tr>
          <tr>
            <td>
              <code>spawn cmd ENOENT</code> on macOS or Linux
            </td>
            <td>
              You have a config from before v2.0. Set <code>&quot;command&quot;: &quot;uvx&quot;</code> and remove{' '}
              <code>cmd</code> and <code>/c</code>.
            </td>
          </tr>
          <tr>
            <td>Connection refused on port 9876</td>
            <td>The addon bridge isn&apos;t running. In Blender press N → BlenderMCP → Connect.</td>
          </tr>
          <tr>
            <td>Python version errors</td>
            <td>
              Keep <code>--python 3.11</code> in the args so uv provisions a compatible interpreter.
            </td>
          </tr>
        </tbody>
      </table>
      <p>Test the server outside your agent:</p>
      <CodeBlock title="Terminal" code="uvx --python 3.11 blender-mcp" />

      <h2 id="narrating">Agent narrates UI steps</h2>
      <p>
        If the agent describes menus instead of building, MCP is either disconnected or the agent didn&apos;t load the
        tools. Confirm the server is connected in your client, then tell it:
      </p>
      <CodeBlock title="Prompt" lang="text" code="Use the Blender MCP tools to execute this in my open scene. Don't describe UI steps." />

      <h2 id="get-help">Get help</h2>
      <Callout type="note" title="Still stuck?">
        Search existing{' '}
        <a href={`${GITHUB_URL}/issues`} target="_blank" rel="noopener noreferrer">
          issues
        </a>{' '}
        or open a new one with your client, OS, Blender version, and the exact error. Questions go in{' '}
        <a href={`${GITHUB_URL}/discussions`} target="_blank" rel="noopener noreferrer">
          Discussions
        </a>
        .
      </Callout>
    </DocPage>
  )
}
