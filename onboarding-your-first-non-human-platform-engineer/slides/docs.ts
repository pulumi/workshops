// Every QR code in the deck points to one of these pages. Pulumi links carry the
// workshop's UTM parameters (repo AGENTS.md).
const pulumi = (path: string) =>
  `https://www.pulumi.com/docs/${path}/?utm_source=GitHub&utm_medium=referral&utm_campaign=workshops`

export const docs: Record<string, { label: string; from: string; url: string }> = {
  repo: { label: 'Code, tutorial, slides', from: 'GitHub', url: 'https://github.com/pulumi/workshops/tree/main/onboarding-your-first-non-human-platform-engineer' },
  agents: { label: 'Pulumi Agents', from: 'Pulumi', url: pulumi('ai/agents') },
  asCode: { label: 'Agents as code', from: 'Pulumi', url: pulumi('ai/agents/as-code') },
  linear: { label: 'Linear integration', from: 'Pulumi', url: pulumi('ai/agents/integrations/linear') },
  esc: { label: 'Pulumi ESC', from: 'Pulumi', url: pulumi('esc') },
  entire: { label: 'Pulumi for Entire', from: 'Pulumi', url: pulumi('integrations/version-control/entire') },
  deployments: { label: 'Pulumi Deployments', from: 'Pulumi', url: pulumi('deployments') },
  protect: { label: 'The protect option', from: 'Pulumi', url: pulumi('iac/concepts/resources/options/protect') },
  delivery: { label: 'Pulumi Delivery', from: 'Pulumi', url: pulumi('delivery') },
  trails: { label: 'Entire Trails', from: 'Entire', url: 'https://docs.entire.com/guides/trails/overview' },
  gates: { label: 'Merge gates', from: 'Entire', url: 'https://docs.entire.com/guides/trails/gates' },
  memory: { label: 'Continuous Memory', from: 'Entire', url: 'https://docs.entire.com/guides/brain/overview' },
}
