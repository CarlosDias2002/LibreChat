import { ResourceType } from 'librechat-data-provider';
import { replaceNewConversationUrl } from '~/hooks/SSE/pane';
import { RESOURCE_CONFIGS } from '../resources';

let mockBase = '';
jest.mock('librechat-data-provider', () => ({
  ...jest.requireActual('librechat-data-provider'),
  apiBaseUrl: () => mockBase,
}));

describe.each([
  ['a path prefix', '/prefix'],
  ['a root deployment', ''],
])('app URLs under %s', (_label, base) => {
  beforeEach(() => {
    mockBase = base;
  });

  it('builds the copied agent link and remote-agent API URL with the base path', () => {
    const agentUrl = RESOURCE_CONFIGS[ResourceType.AGENT]?.getResourceUrl?.('agent_1');
    const apiUrl = RESOURCE_CONFIGS[ResourceType.REMOTE_AGENT]?.getResourceUrl?.('x');
    expect(agentUrl).toBe(`${window.location.origin}${base}/c/new?agent_id=agent_1`);
    expect(apiUrl).toBe(`${window.location.origin}${base}/api/v1/responses`);
  });

  it('rewrites /c/new to the conversation URL, keeping the base path and query', () => {
    window.history.replaceState({}, '', `${base}/c/new?agent_id=a1`);
    replaceNewConversationUrl('abc');
    expect(window.location.pathname + window.location.search).toBe(`${base}/c/abc?agent_id=a1`);
  });

  it('leaves other URLs alone', () => {
    window.history.replaceState({}, '', `${base}/c/existing`);
    replaceNewConversationUrl('abc');
    expect(window.location.pathname).toBe(`${base}/c/existing`);
  });
});
