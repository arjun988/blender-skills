import type { Metadata } from 'next'
import Link from 'next/link'
import { DocPage } from '@/components/docs/doc-page'
import { Callout, CodeBlock, Step, Steps, Tabs } from '@/components/docs/mdx'
import { SKILL_COUNT } from '@/lib/skills-data'

export const metadata: Metadata = { title: 'Installation' }

export default function InstallationPage() {
  return (
    <DocPage href="/docs/installation" file="installation/page.tsx">
      <h2 id="requirements">Requirements</h2>
      <ul>
        <li>An agent that supports Agent Skills: Claude Code, Cursor, Kiro, Codex, Muse, or Antigravity.</li>
        <li>Blender 3.0 or later. Recent 4.x and 5.x releases are recommended.</li>
        <li>
          <code>uv</code> for launching Blender MCP — covered in the <Link href="/docs/blender-mcp">Blender MCP</Link> guide.
        </li>
      </ul>

      <h2 id="claude-code">Claude Code</h2>
      <p>The repository ships its own plugin marketplace, so you can install the whole pack from inside Claude Code.</p>
      <CodeBlock title="Claude Code" code={`/plugin marketplace add arjun988/blender-skills\n/plugin install blender-skills@blender-skills`} />
      <Callout type="note" title="Official marketplace listing">
        The listing in Anthropic&apos;s official marketplace is still under review. The repository marketplace above works
        today.
      </Callout>
      <p>To install manually instead, copy the skills into your project:</p>
      <CodeBlock
        title="Terminal"
        code={`git clone https://github.com/arjun988/blender-skills.git\ncp -r blender-skills/.claude/skills /path/to/your/project/.claude/skills/\n# Restart Claude Code after copying`}
      />

      <h2 id="cursor">Cursor</h2>
      <p>Cursor reads project skills from <code>.cursor/skills/</code>.</p>
      <Tabs
        tabs={[
          {
            label: 'macOS / Linux',
            content: (
              <CodeBlock
                title="Terminal"
                code={`git clone https://github.com/arjun988/blender-skills.git\nmkdir -p .cursor/skills\ncp -r blender-skills/.claude/skills/* .cursor/skills/`}
              />
            ),
          },
          {
            label: 'Windows',
            content: (
              <CodeBlock
                title="PowerShell"
                lang="powershell"
                code={`git clone https://github.com/arjun988/blender-skills.git\nCopy-Item -Recurse -Force "blender-skills\\.claude\\skills\\*" ".cursor\\skills\\"`}
              />
            ),
          },
        ]}
      />

      <h2 id="muse-antigravity">Muse &amp; Antigravity</h2>
      <p>
        Both load workspace skills from <code>.agents/skills/&lt;skill&gt;/SKILL.md</code>.
      </p>
      <Tabs
        tabs={[
          {
            label: 'Muse',
            content: (
              <CodeBlock
                title="Terminal"
                code={`mkdir -p .agents/skills\ncp -r blender-skills/.claude/skills/* .agents/skills/\n# or import existing Claude skills\nmuse skills import --from claude`}
              />
            ),
          },
          {
            label: 'Antigravity',
            content: (
              <>
                <CodeBlock title="Terminal" code={`mkdir -p .agents/skills\ncp -r blender-skills/.claude/skills/* .agents/skills/`} />
                <p className="mt-3 text-sm text-muted-foreground">
                  For a global install, copy the folders into <code>~/.gemini/config/skills/</code>.
                </p>
              </>
            ),
          },
        ]}
      />

      <h2 id="kiro-codex">Kiro &amp; Codex</h2>
      <p>
        Copy or symlink the skill folders into the agent&apos;s skills directory so it can discover each{' '}
        <code>SKILL.md</code>, then point it at the same Blender MCP server.
      </p>
      <Tabs
        tabs={[
          { label: 'Kiro', content: <CodeBlock title="Terminal" code={`cp -r blender-skills/.claude/skills/* /path/to/kiro/skills/`} /> },
          {
            label: 'Codex',
            content: (
              <CodeBlock
                title="Terminal"
                code={`# Symlink keeps one source of truth\nln -s /path/to/blender-skills/.claude/skills /path/to/codex/skills/blender-skills`}
              />
            ),
          },
        ]}
      />
      <Callout type="tip" title="Copy references too">
        If you copy only some skills, keep the shared <code>references/</code> folder. Skills link to it with relative paths.
      </Callout>

      <h2 id="verify">Verify the install</h2>
      <Steps>
        <Step title="Restart your agent">
          <p className="text-sm text-muted-foreground">Most agents only scan for skills at startup.</p>
        </Step>
        <Step title="Check the skill list">
          <p className="text-sm text-muted-foreground">
            You should see {SKILL_COUNT} skills, including <code>blender-director</code>.
          </p>
        </Step>
        <Step title="Connect Blender">
          <p className="text-sm text-muted-foreground">
            Continue to <Link href="/docs/blender-mcp">Blender MCP</Link> so the agent can execute inside Blender.
          </p>
        </Step>
      </Steps>
    </DocPage>
  )
}
