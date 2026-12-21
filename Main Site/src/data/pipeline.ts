import type { Phase, PipelineProgram } from '@/types/content'

// TODO: confirm with Diplopharma — replace with real pipeline data (or remove the Pipeline page).
// Program codes and indications below are generic placeholders, not real compounds.

export const phases: { id: Phase; label: string; short: string }[] = [
  { id: 'discovery', label: 'Discovery', short: 'Disc.' },
  { id: 'preclinical', label: 'Preclinical', short: 'Pre.' },
  { id: 'phase1', label: 'Phase 1', short: 'P1' },
  { id: 'phase2', label: 'Phase 2', short: 'P2' },
  { id: 'phase3', label: 'Phase 3', short: 'P3' },
  { id: 'regulatory', label: 'Regulatory review', short: 'Reg.' },
]

export const phaseIndex = (phase: Phase): number => phases.findIndex((p) => p.id === phase)
export const phaseLabel = (phase: Phase): string => phases[phaseIndex(phase)]?.label ?? phase

export const pipeline: PipelineProgram[] = [
  {
    code: 'DP-101',
    modality: 'Small molecule',
    indication: 'Advanced solid tumors',
    area: 'oncology',
    phase: 'phase2',
    summary:
      'An oral inhibitor designed to block a growth-signaling pathway that is overactive in a subset of solid tumors.',
  },
  {
    code: 'DP-114',
    modality: 'Antibody–drug conjugate',
    indication: 'Biomarker-selected breast cancer',
    area: 'oncology',
    phase: 'phase1',
    partner: '[Partner name]',
    summary:
      'A targeted conjugate that delivers its payload to cells expressing a specific surface marker.',
  },
  {
    code: 'DP-127',
    modality: 'Monoclonal antibody',
    indication: 'Hematological malignancies',
    area: 'oncology',
    phase: 'preclinical',
    summary: 'An antibody intended to help immune cells recognize and clear malignant blood cells.',
  },
  {
    code: 'DP-203',
    modality: 'Small molecule',
    indication: 'Heart failure',
    area: 'cardiovascular',
    phase: 'phase3',
    summary:
      'Designed to improve how heart muscle uses energy in people with reduced ejection fraction.',
  },
  {
    code: 'DP-218',
    modality: 'siRNA',
    indication: 'Elevated lipoprotein levels',
    area: 'cardiovascular',
    phase: 'phase2',
    summary:
      'A gene-silencing approach aimed at lowering a genetically determined cardiovascular risk factor.',
  },
  {
    code: 'DP-305',
    modality: 'Monoclonal antibody',
    indication: 'Moderate-to-severe atopic dermatitis',
    area: 'immunology',
    phase: 'regulatory',
    summary: 'Targets a cytokine that drives itch and skin-barrier inflammation.',
  },
  {
    code: 'DP-312',
    modality: 'Small molecule',
    indication: 'Inflammatory bowel disease',
    area: 'immunology',
    phase: 'phase2',
    partner: '[Partner name]',
    summary:
      'A gut-selective oral therapy intended to reduce inflammation with limited systemic exposure.',
  },
  {
    code: 'DP-330',
    modality: 'Bispecific antibody',
    indication: 'Systemic autoimmune disease',
    area: 'immunology',
    phase: 'discovery',
    summary: 'Explores resetting the immune cells that sustain autoimmune activity.',
  },
  {
    code: 'DP-401',
    modality: 'Small molecule',
    indication: 'Early neurodegenerative disease',
    area: 'neuroscience',
    phase: 'phase1',
    summary: 'Investigating whether reducing neuroinflammation can slow disease progression.',
  },
  {
    code: 'DP-415',
    modality: 'Antisense oligonucleotide',
    indication: 'Rare genetic neuromuscular disorder',
    area: 'neuroscience',
    phase: 'preclinical',
    summary: 'Aims to correct the production of a protein missing in a rare inherited condition.',
  },
  {
    code: 'DP-502',
    modality: 'Peptide',
    indication: 'Type 2 diabetes and obesity',
    area: 'metabolic-health',
    phase: 'phase3',
    summary: 'A long-acting peptide that acts on appetite and glucose control pathways.',
  },
  {
    code: 'DP-517',
    modality: 'Small molecule',
    indication: 'Metabolic liver fibrosis',
    area: 'metabolic-health',
    phase: 'phase2',
    summary: 'Designed to slow scarring in the liver by targeting activated fibrotic cells.',
  },
  {
    code: 'DP-604',
    modality: 'Small molecule',
    indication: 'Drug-resistant bacterial infections',
    area: 'infectious-diseases',
    phase: 'phase1',
    partner: '[Partner name]',
    summary:
      'A new antibacterial class that acts on a target not addressed by existing antibiotics.',
  },
  {
    code: 'DP-621',
    modality: 'Monoclonal antibody',
    indication: 'Respiratory viral infection in infants',
    area: 'infectious-diseases',
    phase: 'discovery',
    summary: 'Explores long-acting protection for infants during their first viral season.',
  },
]
