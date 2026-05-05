export type TrafficLight = 'green' | 'yellow' | 'orange' | 'red' | 'gray';

export interface ClaimDecompositionItem {
  claim: string;
  claim_type: string;
  claim_type_he: string;
  verification_status: string;
  confidence_level: 'high' | 'medium' | 'low' | 'unknown';
  confidence_level_he: 'גבוהה' | 'בינונית' | 'נמוכה' | 'לא ניתן לקבוע';
  required_evidence_level: string;
  risk_level: 'low' | 'medium' | 'high';
  risk_level_he: 'נמוך' | 'בינוני' | 'גבוה';
  what_we_found: string;
  what_is_missing: string;
}

export interface AnalysisResult {
  claim_summary: string;
  main_claims: string[];
  claim_decomposition: ClaimDecompositionItem[];
  content_type: 'text';
  category: string;
  traffic_light: TrafficLight;
  reliability_score: number;
  confidence_level: 'high' | 'medium' | 'low' | 'unknown';
  short_summary: string;
  recommendation: string;
  manipulation_indicators: { type: string; severity: 'low' | 'medium' | 'high'; explanation: string }[];
  rhetoric_indicators: { type: string; explanation: string }[];
  numerical_claims: { number: string; context: string; source_needed: string; notes: string }[];
  source_assessment: { source_type: string; source_reliability: number; possible_interest_or_bias: string; notes: string };
  verification: { supporting_sources: string[]; contradicting_sources: string[]; missing_evidence: string[] };
  external_sources?: { title: string; link: string; snippet: string; source_type: 'official' | 'news' | 'fact_check' | 'research' | 'other' }[];
  detailed_analysis: string;
  critical_thinking_questions: string[];
  respectful_response: string;
  shareable_post: string;
  legal_safe_language_check: boolean;
  neutrality_check: boolean;
}
