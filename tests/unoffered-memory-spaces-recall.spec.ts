import { afterEach, describe, expect, it, vi } from 'vitest'
import { TurnActivityProjection } from '../src/host/activity.ts'
import { SKIPPED_MEMORY_SPACE_ACTIVITY_SCHEMA } from '../src/host/activity-presentation.ts'
import type { HostAgentContext, HostContextShape, HostSessionEvent, ToolDefinition } from '../src/host/dsh.ts'
import type { MnemonSubagentCoordinator } from '../src/host/subagent.ts'
import { registerTools } from '../src/host/tools.ts'
import { agentScope } from '../src/host/runtime.ts'
import { compositionFixture } from './fixtures/composition.ts'
import { cleanupSubagentFixtures, parent, releases } from './fixtures/subagent-coordinator.ts'

describe('unoffered Memory Spaces routes in the current View', () => {
  afterEach(cleanupSubagentFixtures)

  async function setup(offered: boolean) {
    const f = await compositionFixture()
    releases.push(f.dispose)
    const registered: ToolDefinition[] = []
    const root = parent()
    root.session.header!.cwd = f.workspace
    await f.graph.composableTurns.beginTurn('root:unoffered', agentScope(root, f.config), 'test')
    const offersMemorySpaceRoute = vi.fn(async () => offered)
    const coordinator = {
      offersMemorySpaceRoute,
      recall: vi.fn(async () => ({ results: [{ id: 'm1' }] })),
      related: vi.fn(async () => ({ results: [{ id: 'm2' }] })),
      runtime: vi.fn(),
    } as unknown as MnemonSubagentCoordinator
    registerTools({ tools: { register: (tool: ToolDefinition) => { registered.push(tool); return () => {} } } } as unknown as HostContextShape, f.live, coordinator, f.extensions)
    return { f, root, registered, coordinator, offersMemorySpaceRoute, signal: new AbortController().signal }
  }

  it('returns a non-error skipped result and skips coordinator calls when recall is not offered by the View', async () => {
    const { f, root, registered, coordinator, offersMemorySpaceRoute, signal } = await setup(false)
    const recall = registered.find(tool => tool.name === 'mnemon_recall')!
    const value = await recall.execute({ query: 'release gates' } as never, { agent: root, signal }) as Record<string, unknown>

    expect(value).toMatchObject({ status: 'skipped', skipped: true, routeId: 'recall' })
    expect(String(value.reason)).toContain('mnemon_recall')
    expect(coordinator.recall).not.toHaveBeenCalled()
    expect(offersMemorySpaceRoute).toHaveBeenCalledWith(root, 'recall')

    const meta = recall.output.presentationMeta!({ query: 'release gates' } as never, value) as Record<string, unknown>
    expect(meta).toEqual({ schema: SKIPPED_MEMORY_SPACE_ACTIVITY_SCHEMA })

    const related = registered.find(tool => tool.name === 'mnemon_related')!
    const relatedValue = await related.execute({ id: 'm1' } as never, { agent: root, signal }) as Record<string, unknown>
    expect(relatedValue).toMatchObject({ status: 'skipped', skipped: true, routeId: 'related' })
    expect(coordinator.related).not.toHaveBeenCalled()
    expect(related.output.presentationMeta!({ id: 'm1' } as never, relatedValue)).toEqual({ schema: SKIPPED_MEMORY_SPACE_ACTIVITY_SCHEMA })

    f.graph.composableTurns.endTurn('root:unoffered')
  })

  it('delegates to the coordinator normally when the route is offered by the View', async () => {
    const { f, root, registered, coordinator, signal } = await setup(true)
    const recall = registered.find(tool => tool.name === 'mnemon_recall')!
    const args = { query: 'release gates' }
    const value = await recall.execute(args as never, { agent: root, signal }) as Record<string, unknown>
    expect(value).toEqual({ results: [{ id: 'm1' }] })
    expect(coordinator.recall).toHaveBeenCalledWith(root, args, signal, { requirePinnedView: true })
    const meta = recall.output.presentationMeta!(args as never, value) as Record<string, unknown>
    expect(meta.schema).not.toBe(SKIPPED_MEMORY_SPACE_ACTIVITY_SCHEMA)
    f.graph.composableTurns.endTurn('root:unoffered')
  })

  it('omits skipped Memory Spaces calls from turn activity without hiding real failures', () => {
    const skippedMeta = { schema: SKIPPED_MEMORY_SPACE_ACTIVITY_SCHEMA }
    const events: HostSessionEvent[] = [
      { type: 'tool/call', seq: 1, data: { turn: 1, step: 1, callId: 'doc-1', name: 'mnemon_document_search', arguments: '{}' } },
      { type: 'tool/result', seq: 2, data: { turn: 1, step: 1, message: { source: { callId: 'doc-1' } } } },
      { type: 'tool/call', seq: 3, data: { turn: 1, step: 2, callId: 'recall-1', name: 'mnemon_recall', arguments: '{}' } },
      { type: 'tool/result', seq: 4, data: { turn: 1, step: 2, message: { source: { callId: 'recall-1' } }, meta: skippedMeta } },
      { type: 'tool/call', seq: 5, data: { turn: 2, step: 1, callId: 'related-1', name: 'mnemon_related', arguments: '{}' } },
      { type: 'tool/result', seq: 6, data: { turn: 2, step: 1, message: { source: { callId: 'related-1' } }, meta: skippedMeta } },
      { type: 'tool/call', seq: 7, data: { turn: 3, step: 1, callId: 'recall-fail', name: 'mnemon_recall', arguments: '{}' } },
      { type: 'tool/result', seq: 8, data: { turn: 3, step: 1, message: { source: { callId: 'recall-fail' }, isError: true } } },
    ]

    const projection = new TurnActivityProjection()
    const { activities } = projection.snapshot(events)
    expect(activities.map(activity => activity.turn)).toEqual([1, 3])
    expect(activities[0]).toMatchObject({ turn: 1, count: 1, documentSearches: 1, recalls: 0, failures: 0, names: ['mnemon_document_search'] })
    expect(activities[1]).toMatchObject({ turn: 3, failures: 1, recalls: 0, names: ['mnemon_recall'] })
  })
})
