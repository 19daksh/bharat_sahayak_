export type Gender = 'male' | 'female' | 'other' | 'all';
export type RuralUrban = 'rural' | 'urban' | 'both';
export type MaritalStatus = 'single' | 'married' | 'widowed' | 'divorced';
export type SocialCategory = 'General' | 'OBC' | 'SC' | 'ST' | 'EWS';

export interface Profile {
  id: string;
  user_id: string;
  full_name: string;
  age: number | null;
  gender: Gender;
  state: string;
  district: string;
  rural_urban: 'rural' | 'urban';
  occupation: string;
  annual_income: number | null;
  education: string;
  caste_category: SocialCategory;
  marital_status: MaritalStatus;
  is_differently_abled: boolean;
  has_bpl_card: boolean;
  land_ownership_acres: number | null;
  has_girl_child: boolean;
  is_street_vendor: boolean;
  is_taxpayer?: boolean;
  is_government_employee?: boolean;
  owns_pucca_house?: boolean;
  created_at: string;
  updated_at: string;
}

export type SchemeCategory = 
  | 'agriculture'
  | 'health'
  | 'education'
  | 'social_welfare'
  | 'housing'
  | 'business_msme'
  | 'pension';

export interface SchemeStructuredRules {
  min_age?: number;
  max_age?: number;
  gender?: Gender;
  occupations?: string[];
  states?: string[];
  rural_urban?: RuralUrban;
  max_annual_income?: number;
  min_education?: string;
  requires_bpl?: boolean;
  requires_landowner?: boolean;
  max_land_acres?: number;
  requires_girl_child?: boolean;
  is_street_vendor?: boolean;
  excludes_taxpayers?: boolean;
  excludes_govt_employees?: boolean;
  requires_no_pucca_house?: boolean;
  unevaluated_conditions_en?: string[];
  unevaluated_conditions_hi?: string[];
  other_criteria_en?: string[];
  other_criteria_hi?: string[];
}

export interface SchemeDocument {
  id: string;
  scheme_id: string;
  document_name_en: string;
  document_name_hi: string;
  is_mandatory: boolean;
  description_en: string;
  description_hi: string;
  how_to_procure_en?: string;
  how_to_procure_hi?: string;
}

export interface Scheme {
  id: string;
  slug: string;
  code: string;
  name_en: string;
  name_hi: string;
  ministry_en: string;
  ministry_hi: string;
  category: SchemeCategory;
  tagline_en: string;
  tagline_hi: string;
  summary_en: string;
  summary_hi: string;
  benefits_en: string[];
  benefits_hi: string[];
  financial_benefit_amount?: string;
  structured_rules: SchemeStructuredRules;
  documents: SchemeDocument[];
  official_portal_url: string;
  source_reference_url?: string;
  verification_status: 'verified' | 'pending';
  application_mode: 'online' | 'offline' | 'both';
  application_steps_en: string[];
  application_steps_hi: string[];
  tags: string[];
  last_verified_date: string;
}

export type DocumentStatus = 'ready' | 'missing';

export interface UserDocument {
  id: string;
  user_id: string;
  document_name: string;
  status: DocumentStatus;
  file_ref?: string;
  notes?: string;
  updated_at: string;
}

export type ActionPlanStepType = 
  | 'check_eligibility'
  | 'prepare_documents'
  | 'review_instructions'
  | 'open_portal'
  | 'track_application';

export type ActionPlanStatus = 'pending' | 'in_progress' | 'completed';

export interface ActionPlanItem {
  id: string;
  user_id: string;
  scheme_id: string;
  step_number: number;
  title_en: string;
  title_hi: string;
  description_en: string;
  description_hi: string;
  status: ActionPlanStatus;
  action_type: ActionPlanStepType;
  completed_at?: string | null;
}

export type ApplicationStatus = 
  | 'draft'
  | 'submitted'
  | 'under_review'
  | 'approved'
  | 'rejected'
  | 'disbursed';

export interface Application {
  id: string;
  user_id: string;
  scheme_id: string;
  reference_number: string;
  applied_date: string;
  status: ApplicationStatus;
  portal_url: string;
  notes: string;
  created_at: string;
  updated_at: string;
}

export interface ChatMessage {
  id: string;
  user_id?: string;
  role: 'user' | 'assistant' | 'system';
  content: string;
  created_at: string;
  context_scheme_id?: string;
}

export interface NotificationItem {
  id: string;
  user_id: string;
  title_en: string;
  title_hi: string;
  message_en: string;
  message_hi: string;
  type: 'info' | 'success' | 'warning' | 'reminder';
  is_read: boolean;
  link?: string;
  created_at: string;
}

export type EligibilityStatus = 'eligible' | 'not_eligible' | 'potentially_eligible';
export type CriterionStatus = 'PASS' | 'FAIL' | 'UNKNOWN';

export interface EligibilityCriterionBreakdown {
  criterion: string;
  status: CriterionStatus;
  message_en: string;
  message_hi: string;
}

export interface EligibilityResult {
  status: EligibilityStatus;
  scorePercentage: number;
  breakdown: EligibilityCriterionBreakdown[];
  reasons_en: string[];
  reasons_hi: string[];
  missing_profile_fields: string[];
}

export interface UserAuth {
  id: string;
  email: string;
  phone?: string;
  role: 'citizen' | 'sahayak_agent' | 'admin';
}

export type ActivityActionType = 
  | 'view_scheme' 
  | 'upload_document' 
  | 'update_profile' 
  | 'action_plan' 
  | 'application' 
  | 'ask_ai';

export interface RecentActivity {
  id: string;
  action_type: ActivityActionType;
  title_en: string;
  title_hi: string;
  description_en?: string;
  description_hi?: string;
  timestamp: string;
  link_tab?: 'discover' | 'verify' | 'prepare' | 'apply' | 'track' | 'assistant';
  scheme_code?: string;
  scheme_id?: string;
}
