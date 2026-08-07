export interface User {
  id: number;
  name: string;
  email: string;
  role: 'tourist' | 'researcher' | 'admin';
  auth_provider: 'local' | 'google';
  created_at: string;
}

export interface Monument {
  id: number;
  name: string;
  slug: string;
  state: string;
  district: string;
  latitude: number;
  longitude: number;
  era: string;
  dynasty: string;
  architecture_style: string;
  builder: string;
  construction_year_start: number | null;
  construction_year_end: number | null;
  current_status: string;
  unesco_status: string;
  damage_level: 'minimal' | 'moderate' | 'severe' | 'critical' | 'destroyed';
  historical_description: string;
  hero_image_url: string;
  created_at: string;
  updated_at: string;
  evidence_count?: number;
  timeline_count?: number;
  reconstruction?: AIReconstruction;
}

export interface AIReconstruction {
  id: number;
  monument_id: number;
  version: number;
  status: 'draft' | 'pending_review' | 'approved';
  pipeline: string;
  overall_confidence: number;
  generated_at: string;
  approved_by: number | null;
  approved_at: string | null;
  elements: ReconstructionElement[];
}

export interface ReconstructionElement {
  id: number;
  reconstruction_id: number;
  element_name: string;
  confidence_score: number;
  evidence_density_score: number;
  source_reliability_score: number;
  ai_model_certainty_score: number;
  expert_validation_score: number;
  notes: string;
  evidence?: EvidenceSource[];
}

export interface EvidenceSource {
  id: number;
  monument_id: number;
  type: 'photograph' | 'sketch' | 'excavation_report' | 'research_paper' | 'unesco_report' | 'architectural_comparison';
  title: string;
  source_citation_or_url: string;
  date_or_era: string;
  reliability_tier: 'primary' | 'secondary';
  created_at: string;
}

export interface TimelineEvent {
  id: number;
  monument_id: number;
  event_type: 'construction' | 'expansion' | 'war' | 'disaster' | 'restoration' | 'present';
  title: string;
  description: string;
  year_or_era: string;
  sort_order: number;
}

export interface ConfidenceResponse {
  reconstruction_id: number;
  overall_confidence: number;
  elements: ConfidenceElement[];
}

export interface ConfidenceElement {
  element_name: string;
  confidence_score: number;
  evidence_density_score: number;
  source_reliability_score: number;
  ai_model_certainty_score: number;
  expert_validation_score: number;
  evidence_count: number;
  expert_validated: boolean;
  evidence: EvidenceSource[];
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
  sources_used?: { title: string; type: string }[];
  disclaimer_shown?: boolean;
}

export interface AdminStats {
  total_monuments: number;
  total_evidence: number;
  total_users: number;
  pending_reconstructions: number;
  approved_reconstructions: number;
}
