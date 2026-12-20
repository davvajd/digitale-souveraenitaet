export type SourceId = string;
export type EvidenceRef = { sourceId: SourceId; locator?: string };

export type FactStatus = 'documented' | 'reported' | 'plan' | 'forecast' | 'derived' | 'hypothetical';

export type Fact = {
  id: string;
  subject: string;
  value?: number;
  displayValue: string;
  unit?: string;
  population?: string;
  asOf?: string;
  status: FactStatus;
  /** Muss überall sichtbar neben der Zahl stehen. */
  visibleQualifier: string;
  caveat?: string;
  evidence: EvidenceRef[];
};

export type SectionId = 'why' | 'projects' | 'challenges' | 'achievements' | 'way-forward';
export type ViewId = 'home' | SectionId | 'takeaways' | 'sources' | 'method' | 'knowledge';

export type Source = {
  id: SourceId;
  category: string;
  reference: string;
  urls: string[];
  shortCitation: string;
  firstCitation?: string;
  note: string;
};

export type Inline =
  | { t: 'text'; v: string }
  | { t: 'strong'; v: string }
  | { t: 'cite'; ref: EvidenceRef }
  | { t: 'own' };

export type Block =
  | { t: 'p'; c: Inline[] }
  | { t: 'ul'; items: Inline[][] }
  | { t: 'table'; head: Inline[][]; rows: Inline[][][] };

export type Topic = {
  id: string;
  title: string;
  section: SectionId | 'takeaways' | 'method';
  summary: string;
  paperSections: string[];
  relatedTopicIds: string[];
  widget?: 'gate';
  sections: { heading: string; blocks: Block[] }[];
  evidence: EvidenceRef[];
};
