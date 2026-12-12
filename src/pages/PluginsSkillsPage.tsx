import { useMemo, useState } from 'react'
import { Check, Lock, Search } from 'lucide-react'
import { PageHero } from '../components/PageHero'
import { CodeBlock } from '../components/CodeBlock'
import { PLUGINS_CATALOG, SKILLS_CATALOG, type PluginItem, type SkillItem } from '../data/plugins'

export function PluginsSkillsPage() {
  const [tab, setTab] = useState<'plugins' | 'skills'>('plugins')
  const [query, setQuery] = useState('')
  const [selectedPlugin, setSelectedPlugin] = useState<PluginItem>(PLUGINS_CATALOG[0])
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS_CATALOG[0])

  const filteredPlugins = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return PLUGINS_CATALOG
    return PLUGINS_CATALOG.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q),
    )
  }, [query])

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return SKILLS_CATALOG
    return SKILLS_CATALOG.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q),
    )
  }, [query])

  return (
    <div>
      <PageHero
        indexLabel="Ecosystem · Plugins & Skills Library"
        title="Verified Plugins."
        italicAccent="Portable Skills."
        description="Expand what your teammates can do with cryptographically signed plugin bundles and multi-file skill folders. Every permission is reviewed upfront, scripts require checksum consent, and new plugins and skills grow seamlessly over time."
        metrics={[
          { value: `${PLUGINS_CATALOG.length} Packs`, label: 'Featured Plugins' },
          { value: `${SKILLS_CATALOG.length} Skills`, label: 'Ready Blueprints' },
          { value: 'Ed25519', label: 'Signed Bundles' },
          { value: '0 Silent', label: 'Always Consented' },
        ]}
      />

      {/* BONE-WHITE CATALOG + OBSIDIAN LIVE INSPECTOR */}
      <section className="surface-paper border-b border-black/15 py-20 sm:py-26">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col justify-between gap-4 border-b border-black/15 pb-6 sm:flex-row sm:items-center">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setTab('plugins')}
                className={`px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
                  tab === 'plugins'
                    ? 'bg-[#0A0A0D] text-[#F4F4EF]'
                    : 'border border-black/20 text-neutral-700 hover:border-black'
                }`}
              >
                Plugins ({PLUGINS_CATALOG.length})
              </button>
              <button
                type="button"
                onClick={() => setTab('skills')}
                className={`px-5 py-2.5 font-mono text-xs font-bold uppercase tracking-wider transition ${
                  tab === 'skills'
                    ? 'bg-[#0A0A0D] text-[#F4F4EF]'
                    : 'border border-black/20 text-neutral-700 hover:border-black'
                }`}
              >
                Multi-File Skills ({SKILLS_CATALOG.length})
              </button>
            </div>

            <div className="relative w-full sm:w-80">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={tab === 'plugins' ? 'Filter plugins...' : 'Filter skills...'}
                className="w-full border border-black/25 bg-white py-2.5 pl-10 pr-4 text-xs text-[#0A0A0D] placeholder-neutral-500 focus:border-black focus:outline-none"
              />
            </div>
          </div>

          {tab === 'plugins' ? (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 sm:grid-cols-2 lg:col-span-7">
                {filteredPlugins.map((plugin) => {
                  const active = selectedPlugin.id === plugin.id
                  return (
                    <button
                      key={plugin.id}
                      type="button"
                      onClick={() => setSelectedPlugin(plugin)}
                      className={`p-6 text-left transition ${
                        active ? 'bg-[#0A0A0D] text-[#F4F4EF]' : 'bg-white text-[#0A0A0D] hover:bg-[#EAEAE3]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                        <span className={active ? 'text-[#00C85E] font-bold' : 'text-[#008F42] font-bold'}>
                          {plugin.tier}
                        </span>
                        <span className={active ? 'text-neutral-400' : 'text-neutral-500'}>v{plugin.version}</span>
                      </div>
                      <h3 className="mt-2 font-mono text-lg font-bold">{plugin.name}</h3>
                      <div className={`font-mono text-[11px] ${active ? 'text-neutral-400' : 'text-neutral-500'}`}>
                        {plugin.publisher} · {plugin.category}
                      </div>
                      <p className={`mt-2.5 text-xs leading-relaxed ${active ? 'text-neutral-300' : 'text-neutral-700'}`}>
                        {plugin.description}
                      </p>
                    </button>
                  )
                })}
              </div>

              <div className="lg:col-span-5">
                <div className="sticky top-22 border border-black/15 bg-[#0A0A0D] p-7 text-[#F4F4EF]">
                  <div className="flex items-center justify-between font-mono text-[11px]">
                    <span className="uppercase tracking-widest text-neutral-400">Plugin Inspector</span>
                    <span className="inline-flex items-center gap-1 text-[#00C85E]">
                      <Lock className="h-3 w-3" />
                      Verified Signature
                    </span>
                  </div>
                  <h3 className="mt-3 font-mono text-xl font-bold text-white">
                    {selectedPlugin.publisher}/{selectedPlugin.name}@{selectedPlugin.version}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-neutral-300">{selectedPlugin.description}</p>

                  <div className="mt-5 space-y-2 border-y border-white/12 py-4 font-mono text-xs">
                    <div>
                      <span className="text-neutral-500">Connectors: </span>
                      <span className="text-white">{selectedPlugin.includes.connectors.join(', ')}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500">Skills: </span>
                      <span className="text-[#00DFC4]">{selectedPlugin.includes.skills.join(', ')}</span>
                    </div>
                    {selectedPlugin.includes.routines && (
                      <div>
                        <span className="text-neutral-500">Routines: </span>
                        <span className="text-neutral-200">{selectedPlugin.includes.routines.join(', ')}</span>
                      </div>
                    )}
                    <div>
                      <span className="text-neutral-500">Permissions: </span>
                      <span className="text-amber-300">{selectedPlugin.permissions.join(' · ')}</span>
                    </div>
                  </div>

                  <div className="mt-5 space-y-4">
                    <CodeBlock title="Install Command" language="bash" code={selectedPlugin.installCmd} />
                    <CodeBlock title="Manifest Preview" language="json" code={selectedPlugin.manifestPreview} />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-px border border-black/15 bg-black/15 sm:grid-cols-2 lg:col-span-6">
                {filteredSkills.map((skill) => {
                  const active = selectedSkill.id === skill.id
                  return (
                    <button
                      key={skill.id}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`p-6 text-left transition ${
                        active ? 'bg-[#0A0A0D] text-[#F4F4EF]' : 'bg-white text-[#0A0A0D] hover:bg-[#EAEAE3]'
                      }`}
                    >
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase">
                        <span className={active ? 'text-[#00C85E] font-bold' : 'text-[#008F42] font-bold'}>
                          {skill.source}
                        </span>
                        {skill.hasScripts && (
                          <span className="bg-amber-400/20 px-1.5 py-0.5 text-amber-500">Python / Bash</span>
                        )}
                      </div>
                      <h3 className="mt-2 font-mono text-base font-bold">{skill.name}</h3>
                      <div className={`font-mono text-[11px] ${active ? 'text-neutral-400' : 'text-neutral-500'}`}>
                        {skill.category}
                      </div>
                      <p className={`mt-2 text-xs leading-relaxed ${active ? 'text-neutral-300' : 'text-neutral-700'}`}>
                        {skill.description}
                      </p>
                      <div className="mt-3 flex flex-wrap gap-1">
                        {skill.files.map((f) => (
                          <span
                            key={f}
                            className={`border px-1.5 py-0.5 font-mono text-[10px] ${
                              active ? 'border-white/15 text-neutral-300' : 'border-black/15 text-neutral-600'
                            }`}
                          >
                            {f}
                          </span>
                        ))}
                      </div>
                    </button>
                  )
                })}
              </div>

              <div className="lg:col-span-6">
                <div className="sticky top-22 border border-black/15 bg-[#0A0A0D] p-7 text-[#F4F4EF]">
                  <div className="font-mono text-[11px] uppercase tracking-widest text-[#00C85E]">
                    Live SKILL.md Bundle Preview
                  </div>
                  <h3 className="mt-2 font-mono text-xl font-bold text-white">{selectedSkill.name}</h3>
                  <p className="mt-1.5 text-xs text-neutral-400">{selectedSkill.description}</p>

                  <div className="mt-5">
                    <CodeBlock
                      title={`skills/${selectedSkill.name}/SKILL.md`}
                      language="markdown"
                      code={selectedSkill.skillMdPreview}
                    />
                  </div>

                  {selectedSkill.hasScripts && (
                    <div className="mt-4 border border-amber-400/35 bg-amber-400/10 p-3.5 text-xs text-amber-200">
                      <strong>Sandboxed Scripts:</strong> Bundled Python and Bash scripts run inside your bot’s isolated
                      companion or local sandbox and require explicit checksum-pinned approval before execution.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* OBSIDIAN CHAPTER: AUTHOR & PUBLISH YOUR OWN */}
      <section className="bg-[#050507] py-20 sm:py-26">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-10">
          <div className="lg:col-span-5">
            <div className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#00C85E]">
              Build &amp; Share Safely
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold text-white sm:text-4xl">
              Publish your own signed plugin in 4 commands.
            </h2>
            <ul className="mt-6 space-y-2.5 text-sm text-neutral-300">
              {[
                'New connectors install disabled until you test them',
                'Bundled routines install paused until you enable them',
                'Updates requesting extra permissions re-prompt consent',
                'Instant fleet-wide revocation if a publisher key is compromised',
              ].map((rule) => (
                <li key={rule} className="flex items-start gap-2.5">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#00C85E]" />
                  <span>{rule}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-7">
            <CodeBlock
              title="HuGo Plugin Creator Workflow"
              language="bash"
              code={`# 1. Scaffold a clean plugin folder
hugo plugin init acme-billing --mcp-url https://mcp.acme.example/v1

# 2. Validate manifests, skills, policies & script checksums
hugo plugin validate ./acme-billing

# 3. Pack deterministic archive + Ed25519 signature
hugo plugin pack ./acme-billing

# 4. Publish to the public or private organization registry
hugo plugin publish ./acme-billing-0.1.0.hugoplugin`}
            />
          </div>
        </div>
      </section>
    </div>
  )
}
