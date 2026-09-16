import { 
  ActionPlanItem, 
  Scheme, 
  UserDocument, 
  Application, 
  EligibilityResult 
} from '../types';
import { getActionPlanItems, saveActionPlanItems } from './supabase';

/**
 * Initializes or updates the 5-step action plan for a specific scheme based on actual state:
 * Step 1: Check Eligibility
 * Step 2: Prepare Documents
 * Step 3: Review Application Instructions
 * Step 4: Open Official Application Portal
 * Step 5: Update Application Tracker
 */
export async function getOrInitializeSchemeActionPlan(
  userId: string,
  scheme: Scheme,
  eligibilityResult?: EligibilityResult | null,
  userDocs?: UserDocument[],
  applications?: Application[]
): Promise<{ items: ActionPlanItem[]; progressPercentage: number; nextStep: ActionPlanItem | null }> {
  let existingItems = await getActionPlanItems(userId, scheme.id);

  if (existingItems.length === 0) {
    existingItems = [
      {
        id: `ap-${scheme.id}-1`,
        user_id: userId,
        scheme_id: scheme.id,
        step_number: 1,
        title_en: 'Check Eligibility Requirements',
        title_hi: 'पात्रता मानदंडों की जांच करें',
        description_en: 'Run deterministic rule verification against your citizen profile parameters.',
        description_hi: 'अपने नागरिक प्रोफ़ाइल मापदंडों के विरुद्ध नियमों का सत्यापन करें।',
        status: 'pending',
        action_type: 'check_eligibility',
        completed_at: null
      },
      {
        id: `ap-${scheme.id}-2`,
        user_id: userId,
        scheme_id: scheme.id,
        step_number: 2,
        title_en: 'Prepare Mandatory Documents',
        title_hi: 'अनिवार्य दस्तावेज तैयार करें',
        description_en: `Gather and self-verify the ${scheme.documents.length} required documents before applying.`,
        description_hi: `आवेदन करने से पहले आवश्यक ${scheme.documents.length} दस्तावेज जुटाएं और पुष्टि करें।`,
        status: 'pending',
        action_type: 'prepare_documents',
        completed_at: null
      },
      {
        id: `ap-${scheme.id}-3`,
        user_id: userId,
        scheme_id: scheme.id,
        step_number: 3,
        title_en: 'Review Application Guidelines',
        title_hi: 'आवेदन दिशानिर्देशों की समीक्षा करें',
        description_en: 'Understand procedural steps, offline/online verification, and submission channels.',
        description_hi: 'प्रक्रियात्मक चरणों, सत्यापन और जमा करने के माध्यमों को समझें।',
        status: 'pending',
        action_type: 'review_instructions',
        completed_at: null
      },
      {
        id: `ap-${scheme.id}-4`,
        user_id: userId,
        scheme_id: scheme.id,
        step_number: 4,
        title_en: 'Open Official Government Portal',
        title_hi: 'आधिकारिक सरकारी पोर्टल खोलें',
        description_en: `Proceed directly to the official government portal: ${scheme.official_portal_url}`,
        description_hi: `सीधे आधिकारिक सरकारी पोर्टल पर आगे बढ़ें: ${scheme.official_portal_url}`,
        status: 'pending',
        action_type: 'open_portal',
        completed_at: null
      },
      {
        id: `ap-${scheme.id}-5`,
        user_id: userId,
        scheme_id: scheme.id,
        step_number: 5,
        title_en: 'Record & Track Application Reference',
        title_hi: 'आवेदन संदर्भ संख्या दर्ज व ट्रैक करें',
        description_en: 'Save your official application acknowledgment or reference number in Bharat Sahayak.',
        description_hi: 'भारत सहायक में अपनी आधिकारिक आवेदन पावती या संदर्भ संख्या सुरक्षित रखें।',
        status: 'pending',
        action_type: 'track_application',
        completed_at: null
      }
    ];
  }

  // Real-time synchronization based on live state
  let hasChanges = false;

  // Sync Step 1: If eligibility result is present and evaluated
  if (eligibilityResult) {
    const step1 = existingItems.find(i => i.step_number === 1);
    if (step1 && step1.status === 'pending') {
      step1.status = 'completed';
      step1.completed_at = new Date().toISOString();
      hasChanges = true;
    }
  }

  // Sync Step 2: Check if all mandatory documents are marked 'ready'
  if (userDocs && scheme.documents.length > 0) {
    const mandatoryDocs = scheme.documents.filter(d => d.is_mandatory);
    const readyCount = mandatoryDocs.filter(d => 
      userDocs.some(u => u.document_name.toLowerCase() === d.document_name_en.toLowerCase() && u.status === 'ready')
    ).length;

    const step2 = existingItems.find(i => i.step_number === 2);
    if (step2) {
      if (readyCount === mandatoryDocs.length && mandatoryDocs.length > 0) {
        if (step2.status !== 'completed') {
          step2.status = 'completed';
          step2.completed_at = new Date().toISOString();
          hasChanges = true;
        }
      } else if (readyCount > 0 && step2.status === 'pending') {
        step2.status = 'in_progress';
        hasChanges = true;
      }
    }
  }

  // Sync Step 5: Check if user has added an application for this scheme
  if (applications) {
    const hasApp = applications.some(a => a.scheme_id === scheme.id);
    const step5 = existingItems.find(i => i.step_number === 5);
    if (step5 && hasApp && step5.status !== 'completed') {
      step5.status = 'completed';
      step5.completed_at = new Date().toISOString();
      hasChanges = true;
    }
  }

  if (hasChanges) {
    await saveActionPlanItems(userId, existingItems);
  }

  const completedCount = existingItems.filter(i => i.status === 'completed').length;
  const progressPercentage = Math.round((completedCount / existingItems.length) * 100);
  const nextStep = existingItems.find(i => i.status !== 'completed') || null;

  return {
    items: existingItems,
    progressPercentage,
    nextStep
  };
}

export async function updateStepManualStatus(
  userId: string,
  schemeId: string,
  stepNumber: number,
  newStatus: 'pending' | 'in_progress' | 'completed'
): Promise<ActionPlanItem[]> {
  const items = await getActionPlanItems(userId, schemeId);
  const target = items.find(i => i.step_number === stepNumber);
  if (target) {
    target.status = newStatus;
    target.completed_at = newStatus === 'completed' ? new Date().toISOString() : null;
    await saveActionPlanItems(userId, items);
  }
  return items;
}
