import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { 
  Profile, 
  UserDocument, 
  ActionPlanItem, 
  Application, 
  ChatMessage, 
  NotificationItem,
  UserAuth,
  Scheme
} from '../types';
import { SCHEMES_DATA } from '../data/schemes';

const supabaseUrl = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_URL) || (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_URL) || '';
const supabaseAnonKey = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_SUPABASE_PUBLISHABLE_KEY) || (typeof process !== 'undefined' && process.env?.VITE_SUPABASE_PUBLISHABLE_KEY) || '';

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('YOUR_SUPABASE') &&
  !supabaseAnonKey.includes('YOUR_SUPABASE')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// ==============================================================================
// LOCAL STORAGE KEYS & DEFAULT CITIZEN PROFILE SEED
// ==============================================================================
const STORAGE_KEYS = {
  AUTH: 'bharat_sahayak_auth',
  PROFILE: 'bharat_sahayak_profile',
  DOCUMENTS: 'bharat_sahayak_user_documents',
  ACTION_PLANS: 'bharat_sahayak_action_plans',
  APPLICATIONS: 'bharat_sahayak_applications',
  CHAT: 'bharat_sahayak_chat_history',
  NOTIFICATIONS: 'bharat_sahayak_notifications'
};

const memoryStore = new Map<string, string>();

const safeStorage = {
  getItem: (key: string): string | null => {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        const item = localStorage.getItem(key);
        if (item !== null) return item;
      } catch {}
    }
    return memoryStore.get(key) || null;
  },
  setItem: (key: string, val: string): void => {
    memoryStore.set(key, val);
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem(key, val);
      } catch {}
    }
  },
  removeItem: (key: string): void => {
    memoryStore.delete(key);
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      try {
        localStorage.removeItem(key);
      } catch {}
    }
  }
};

const DEFAULT_PROFILE: Profile = {
  id: 'profile-demo-citizen',
  user_id: 'user-demo-citizen',
  full_name: 'Rajesh Kumar Verma',
  age: 38,
  gender: 'male',
  state: 'Uttar Pradesh',
  district: 'Varanasi',
  rural_urban: 'rural',
  occupation: 'Farmer',
  annual_income: 140000,
  education: '10th Pass',
  caste_category: 'OBC',
  marital_status: 'married',
  is_differently_abled: false,
  has_bpl_card: true,
  land_ownership_acres: 2.2,
  has_girl_child: true,
  is_street_vendor: false,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

const DEFAULT_USER: UserAuth = {
  id: 'user-demo-citizen',
  email: 'citizen.bharat@gov.in',
  role: 'citizen'
};

// ==============================================================================
// AUTHENTICATION PROVIDER
// ==============================================================================
export async function getCurrentUser(): Promise<UserAuth | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        return {
          id: user.id,
          email: user.email || '',
          phone: user.phone || '',
          role: (user.user_metadata?.role as any) || 'citizen'
        };
      }
    } catch (e) {
      console.warn('Error fetching Supabase user:', e);
    }

    const stored = safeStorage.getItem(STORAGE_KEYS.AUTH);
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && parsed.id) return parsed;
      } catch {
        // ignore
      }
    }
    return null;
  }

  const stored = safeStorage.getItem(STORAGE_KEYS.AUTH);
  if (!stored) {
    return null;
  }
  try {
    return JSON.parse(stored);
  } catch {
    return null;
  }
}

export async function signUpUser(email: string, _password: string, fullName: string): Promise<UserAuth> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signUp({
      email,
      password: _password,
      options: {
        data: { full_name: fullName, role: 'citizen' }
      }
    });
    if (error) throw error;
    if (!data.user) throw new Error('Sign up failed');
    const userAuth: UserAuth = {
      id: data.user.id,
      email: data.user.email || email,
      role: 'citizen'
    };
    try {
      await supabase.from('profiles').upsert({
        user_id: data.user.id,
        full_name: fullName,
        age: 35,
        gender: 'male',
        state: 'Uttar Pradesh',
        district: 'Varanasi',
        rural_urban: 'rural',
        occupation: 'Farmer',
        annual_income: 140000,
        education: '10th Pass',
        caste_category: 'OBC',
        marital_status: 'married',
        is_differently_abled: false,
        has_bpl_card: true,
        land_ownership_acres: 2.2,
        has_girl_child: true,
        is_street_vendor: false,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id' });
    } catch (e) {
      console.warn('Could not auto-create profile row on signup:', e);
    }
    return userAuth;
  }

  // Local engine
  const user: UserAuth = {
    id: 'user-' + Math.random().toString(36).substring(2, 9),
    email,
    role: 'citizen'
  };
  safeStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
  
  // Create profile
  const profile: Profile = {
    ...DEFAULT_PROFILE,
    id: 'profile-' + user.id,
    user_id: user.id,
    full_name: fullName,
    updated_at: new Date().toISOString()
  };
  safeStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));

  return user;
}

export async function signInUser(email: string, _password: string): Promise<UserAuth> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password: _password
    });
    if (error) throw error;
    if (!data.user) throw new Error('Sign in failed');
    return {
      id: data.user.id,
      email: data.user.email || email,
      role: (data.user.user_metadata?.role as any) || 'citizen'
    };
  }

  const user: UserAuth = {
    id: 'user-' + Math.random().toString(36).substring(2, 9),
    email,
    role: 'citizen'
  };
  safeStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(user));
  return user;
}

/**
 * Normalizes and validates a 10-digit Indian mobile number to E.164 format (+91XXXXXXXXXX).
 */
export function formatIndianPhoneNumber(rawPhone: string): { 
  valid: boolean; 
  formatted: string; 
  cleanDigits: string; 
  errorMessage?: string; 
} {
  if (!rawPhone || typeof rawPhone !== 'string') {
    return { valid: false, formatted: '', cleanDigits: '', errorMessage: 'Phone number is required.' };
  }
  const digitsOnly = rawPhone.replace(/\D/g, '');
  let tenDigits = digitsOnly;
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) {
    tenDigits = digitsOnly.slice(2);
  } else if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) {
    tenDigits = digitsOnly.slice(1);
  }

  if (tenDigits.length !== 10) {
    return {
      valid: false,
      formatted: '',
      cleanDigits: tenDigits,
      errorMessage: 'Please enter a valid 10-digit Indian mobile number.'
    };
  }

  if (!/^[6-9]/.test(tenDigits)) {
    return {
      valid: false,
      formatted: '',
      cleanDigits: tenDigits,
      errorMessage: 'Indian mobile numbers must start with 6, 7, 8, or 9.'
    };
  }

  return {
    valid: true,
    formatted: `+91${tenDigits}`,
    cleanDigits: tenDigits
  };
}

/**
 * Sends a 6-digit OTP to the citizen's mobile number via Supabase Phone Auth.
 * If Supabase is not configured or external SMS provider is missing, provides precise guidance.
 */
export async function sendMobileOtp(rawPhone: string, language: 'en' | 'hi' = 'en'): Promise<{ 
  success: boolean; 
  phone: string; 
  message: string; 
}> {
  const check = formatIndianPhoneNumber(rawPhone);
  if (!check.valid) {
    throw new Error(
      language === 'hi' 
        ? 'कृपया एक मान्य 10-अंकों का भारतीय मोबाइल नंबर दर्ज करें (6, 7, 8 या 9 से शुरू होने वाला)।' 
        : (check.errorMessage || 'Invalid 10-digit Indian mobile number.')
    );
  }

  // If Supabase is not configured, do NOT fake success
  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      language === 'hi'
        ? 'सुपाबेस प्रमाणीकरण कॉन्फ़िगर नहीं है (VITE_SUPABASE_URL और VITE_SUPABASE_PUBLISHABLE_KEY सेट नहीं हैं)। वास्तविक एसएमएस ओटीपी भेजने के लिए सुपाबेस क्रेडेंशियल सेट करें और एसएमएस प्रोवाइडर सक्षम करें।'
        : 'Supabase authentication is not configured (missing VITE_SUPABASE_URL or VITE_SUPABASE_PUBLISHABLE_KEY). To enable live SMS OTP authentication, configure your Supabase environment and activate an SMS provider.'
    );
  }

  try {
    const { error } = await supabase.auth.signInWithOtp({
      phone: check.formatted,
      options: {
        channel: 'sms'
      }
    });

    if (error) {
      const msg = error.message.toLowerCase();
      // Detect missing SMS Gateway in Supabase
      if (
        msg.includes('sms provider') ||
        msg.includes('phone provider') ||
        msg.includes('provider is not enabled') ||
        msg.includes('unsupported_phone_provider') ||
        msg.includes('error sending sms') ||
        msg.includes('twilio') ||
        msg.includes('not configured')
      ) {
        throw new Error(
          language === 'hi'
            ? 'सुपाबेस में एसएमएस गेटवे कॉन्फ़िगर नहीं है। लाइव एसएमएस भेजने के लिए सुपाबेस कंसोल (Authentication → Providers → Phone) में ट्विलियो (Twilio), मैसेज बर्ड (MessageBird) या कस्टम एसएमएस प्रोवाइडर को सक्रिय करना आवश्यक है।'
            : 'SMS Gateway is not configured in Supabase. An external SMS provider (such as Twilio, MessageBird, or custom SMS hook) must be enabled in the Supabase Dashboard under Authentication → Providers → Phone to dispatch SMS OTPs.'
        );
      }

      if (msg.includes('rate limit') || msg.includes('over_sms_send_rate_limit') || (error as any).status === 429) {
        throw new Error(
          language === 'hi'
            ? 'एसएमएस अनुरोध की सीमा समाप्त हो गई है। कृपया कुछ मिनट बाद पुनः प्रयास करें।'
            : 'SMS rate limit exceeded. Please wait a few minutes before requesting another OTP.'
        );
      }

      throw new Error(error.message);
    }

    return {
      success: true,
      phone: check.formatted,
      message: language === 'hi' 
        ? `सत्यापन कोड ${check.formatted} पर एसएमएस द्वारा भेज दिया गया है।` 
        : `Verification code sent via SMS to ${check.formatted}.`
    };
  } catch (err: any) {
    throw err;
  }
}

/**
 * Verifies the 6-digit OTP code against Supabase Phone Auth.
 */
export async function verifyMobileOtp(
  rawPhone: string, 
  otpToken: string, 
  fullName?: string, 
  language: 'en' | 'hi' = 'en'
): Promise<UserAuth> {
  const check = formatIndianPhoneNumber(rawPhone);
  if (!check.valid) {
    throw new Error(
      language === 'hi' 
        ? 'कृपया मान्य 10-अंकों का मोबाइल नंबर प्रदान करें।' 
        : 'Please provide a valid 10-digit mobile number.'
    );
  }

  const cleanToken = otpToken ? otpToken.trim() : '';
  if (!cleanToken || cleanToken.length < 4 || cleanToken.length > 8) {
    throw new Error(
      language === 'hi'
        ? 'कृपया 6-अंकों का मान्य ओटीपी कोड दर्ज करें।'
        : 'Please enter a valid 6-digit OTP verification code.'
    );
  }

  if (!isSupabaseConfigured || !supabase) {
    throw new Error(
      language === 'hi'
        ? 'सुपाबेस प्रमाणीकरण कॉन्फ़िगर नहीं है।'
        : 'Supabase authentication is not configured.'
    );
  }

  const { data, error } = await supabase.auth.verifyOtp({
    phone: check.formatted,
    token: cleanToken,
    type: 'sms'
  });

  if (error) {
    const msg = error.message.toLowerCase();
    if (msg.includes('expired')) {
      throw new Error(
        language === 'hi'
          ? 'ओटीपी की समय सीमा समाप्त हो गई है। कृपया "पुनः ओटीपी भेजें" पर क्लिक करें।'
          : 'The OTP has expired. Please request a new verification code.'
      );
    }
    if (msg.includes('invalid') || msg.includes('token') || (error as any).status === 400) {
      throw new Error(
        language === 'hi'
          ? 'दर्ज किया गया ओटीपी अमान्य या गलत है। कृपया जांच कर पुनः दर्ज करें।'
          : 'The OTP entered is invalid or incorrect. Please verify and try again.'
      );
    }
    if (msg.includes('rate limit') || (error as any).status === 429) {
      throw new Error(
        language === 'hi'
          ? 'सत्यापन प्रयासों की सीमा समाप्त। कृपया प्रतीक्षा करें।'
          : 'Too many verification attempts. Please wait a moment before trying again.'
      );
    }
    throw new Error(error.message);
  }

  if (!data.user) {
    throw new Error(language === 'hi' ? 'ओटीपी सत्यापन विफल रहा।' : 'OTP verification failed.');
  }

  const citizenName = fullName?.trim() || data.user.user_metadata?.full_name || `Citizen ${check.cleanDigits.slice(-4)}`;
  const userAuth: UserAuth = {
    id: data.user.id,
    email: data.user.email || '',
    phone: data.user.phone || check.formatted,
    role: 'citizen'
  };

  try {
    await supabase.from('profiles').upsert({
      user_id: data.user.id,
      full_name: citizenName,
      age: 35,
      gender: 'male',
      state: 'Uttar Pradesh',
      district: 'Varanasi',
      rural_urban: 'rural',
      occupation: 'Farmer',
      annual_income: 140000,
      education: '10th Pass',
      caste_category: 'OBC',
      marital_status: 'married',
      is_differently_abled: false,
      has_bpl_card: true,
      land_ownership_acres: 2.2,
      has_girl_child: true,
      is_street_vendor: false,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }, { onConflict: 'user_id' });
  } catch (e) {
    console.warn('Could not auto-create profile row on mobile OTP verify:', e);
  }

  safeStorage.setItem(STORAGE_KEYS.AUTH, JSON.stringify(userAuth));
  return userAuth;
}

export async function signOutUser(): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.auth.signOut();
    } catch (e) {
      console.warn('Error signing out of Supabase:', e);
    }
  }
  safeStorage.removeItem(STORAGE_KEYS.AUTH);
}

/**
 * Retrieves the current session Bearer token for server-side API authorization.
 * Returns Supabase JWT access_token if present, or demo-citizen-token for demo session.
 */
export async function getAuthToken(): Promise<string | null> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.access_token) {
        return session.access_token;
      }
    } catch (e) {
      console.warn('Could not retrieve Supabase session token:', e);
    }
  }

  const stored = safeStorage.getItem(STORAGE_KEYS.AUTH);
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed?.id === 'user-demo-citizen') {
        return 'demo-citizen-token';
      }
    } catch {}
  }

  return null;
}

// ==============================================================================
// CITIZEN PROFILE DATA LAYER
// ==============================================================================
export function generateUuid(): string {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export async function getProfile(userId: string): Promise<Profile> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();
      if (!error && data) return data as Profile;
    } catch (err) {
      console.warn('Supabase getProfile fallback:', err);
    }
  }

  const userProfileKey = `${STORAGE_KEYS.PROFILE}_${userId}`;
  const stored = safeStorage.getItem(userProfileKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.PROFILE) : null);
  if (!stored) {
    const profile = { ...DEFAULT_PROFILE, user_id: userId };
    safeStorage.setItem(userProfileKey, JSON.stringify(profile));
    return profile;
  }
  try {
    const parsed = JSON.parse(stored);
    return { ...DEFAULT_PROFILE, ...parsed, user_id: userId };
  } catch {
    return DEFAULT_PROFILE;
  }
}

export async function updateProfile(userId: string, updates: Partial<Profile>): Promise<Profile> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert({ 
          ...updates, 
          user_id: userId, 
          updated_at: new Date().toISOString() 
        }, { onConflict: 'user_id' })
        .select()
        .maybeSingle();
      if (!error && data) return data as Profile;
    } catch (err) {
      console.warn('Supabase updateProfile fallback:', err);
    }
  }

  const current = await getProfile(userId);
  const updated: Profile = {
    ...current,
    ...updates,
    updated_at: new Date().toISOString()
  };
  const userProfileKey = `${STORAGE_KEYS.PROFILE}_${userId}`;
  safeStorage.setItem(userProfileKey, JSON.stringify(updated));
  return updated;
}

// ==============================================================================
// USER DOCUMENTS REPOSITORY
// ==============================================================================
export async function getUserDocuments(userId: string): Promise<UserDocument[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('user_documents')
      .select('*')
      .eq('user_id', userId);
    if (!error && data) return data as UserDocument[];
  }

  const userDocsKey = `${STORAGE_KEYS.DOCUMENTS}_${userId}`;
  const stored = safeStorage.getItem(userDocsKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.DOCUMENTS) : null);
  if (!stored) {
    // Seed basic documents as ready/missing
    const initialDocs: UserDocument[] = [
      {
        id: `udoc-${userId}-1`,
        user_id: userId,
        document_name: 'Aadhaar Card',
        status: 'ready',
        notes: 'Linked with bank and verified on UIDAI portal',
        updated_at: new Date().toISOString()
      },
      {
        id: `udoc-${userId}-2`,
        user_id: userId,
        document_name: 'Bank Account Passbook (Aadhaar Seeded)',
        status: 'ready',
        notes: 'State Bank of India (Varanasi Branch)',
        updated_at: new Date().toISOString()
      },
      {
        id: `udoc-${userId}-3`,
        user_id: userId,
        document_name: 'Land Ownership Records (Khatauni / RoR)',
        status: 'ready',
        notes: 'UP Bhulekh verified',
        updated_at: new Date().toISOString()
      },
      {
        id: `udoc-${userId}-4`,
        user_id: userId,
        document_name: 'Ration Card (NFSA / BPL)',
        status: 'missing',
        notes: 'Need to collect updated digital copy from Tehsil',
        updated_at: new Date().toISOString()
      }
    ];
    safeStorage.setItem(userDocsKey, JSON.stringify(initialDocs));
    return initialDocs;
  }

  try {
    const parsed: UserDocument[] = JSON.parse(stored);
    return parsed.filter(d => d.user_id === userId || !d.user_id);
  } catch {
    return [];
  }
}

export async function toggleDocumentStatus(
  userId: string, 
  documentName: string, 
  status: 'ready' | 'missing', 
  notes?: string
): Promise<UserDocument> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('user_documents')
        .upsert({
          user_id: userId,
          document_name: documentName,
          status,
          notes: notes || '',
          updated_at: new Date().toISOString()
        }, { onConflict: 'user_id,document_name' })
        .select()
        .maybeSingle();
      if (!error && data) return data as UserDocument;
    } catch (err) {
      console.warn('Supabase toggleDocumentStatus fallback:', err);
    }
  }

  const docs = await getUserDocuments(userId);
  const existingIndex = docs.findIndex(d => d.document_name.toLowerCase() === documentName.toLowerCase());
  
  let updatedDoc: UserDocument;
  if (existingIndex >= 0) {
    updatedDoc = {
      ...docs[existingIndex],
      status,
      notes: notes !== undefined ? notes : docs[existingIndex].notes,
      updated_at: new Date().toISOString()
    };
    docs[existingIndex] = updatedDoc;
  } else {
    updatedDoc = {
      id: generateUuid(),
      user_id: userId,
      document_name: documentName,
      status,
      notes: notes || '',
      updated_at: new Date().toISOString()
    };
    docs.push(updatedDoc);
  }

  const userDocsKey = `${STORAGE_KEYS.DOCUMENTS}_${userId}`;
  safeStorage.setItem(userDocsKey, JSON.stringify(docs));
  return updatedDoc;
}

// ==============================================================================
// ACTION PLAN ITEMS REPOSITORY
// ==============================================================================
export async function getActionPlanItems(userId: string, schemeId?: string): Promise<ActionPlanItem[]> {
  if (isSupabaseConfigured && supabase) {
    let query = supabase.from('action_plan_items').select('*').eq('user_id', userId);
    if (schemeId) query = query.eq('scheme_id', schemeId);
    const { data, error } = await query;
    if (!error && data) return data as ActionPlanItem[];
  }

  const userPlansKey = `${STORAGE_KEYS.ACTION_PLANS}_${userId}`;
  const stored = safeStorage.getItem(userPlansKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.ACTION_PLANS) : null);
  const allPlans: ActionPlanItem[] = stored ? JSON.parse(stored) : [];
  if (schemeId) {
    return allPlans.filter(p => p.scheme_id === schemeId);
  }
  return allPlans;
}

export async function saveActionPlanItems(userId: string, items: ActionPlanItem[]): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    await supabase.from('action_plan_items').upsert(items);
    return;
  }

  const userPlansKey = `${STORAGE_KEYS.ACTION_PLANS}_${userId}`;
  const stored = safeStorage.getItem(userPlansKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.ACTION_PLANS) : null);
  let allPlans: ActionPlanItem[] = stored ? JSON.parse(stored) : [];
  
  for (const item of items) {
    const idx = allPlans.findIndex(p => p.user_id === userId && p.scheme_id === item.scheme_id && p.step_number === item.step_number);
    if (idx >= 0) {
      allPlans[idx] = item;
    } else {
      allPlans.push(item);
    }
  }
  safeStorage.setItem(userPlansKey, JSON.stringify(allPlans));
}

// ==============================================================================
// APPLICATIONS TRACKER REPOSITORY
// ==============================================================================
export async function getApplications(userId: string): Promise<Application[]> {
  if (isSupabaseConfigured && supabase) {
    const { data, error } = await supabase
      .from('applications')
      .select('*')
      .eq('user_id', userId)
      .order('applied_date', { ascending: false });
    if (!error && data) return data as Application[];
  }

  const userAppsKey = `${STORAGE_KEYS.APPLICATIONS}_${userId}`;
  const stored = safeStorage.getItem(userAppsKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.APPLICATIONS) : null);
  if (!stored) {
    // Initial real application sample for user
    const initialApps: Application[] = [
      {
        id: `app-sample-${userId}`,
        user_id: userId,
        scheme_id: 'scheme-pm-kisan',
        reference_number: 'PMK-UP-2026-88194',
        applied_date: '2026-01-15',
        status: 'under_review',
        portal_url: 'https://pmkisan.gov.in',
        notes: 'e-KYC verified with mobile OTP. Waiting for state level approval.',
        created_at: '2026-01-15T10:00:00.000Z',
        updated_at: '2026-02-10T14:30:00.000Z'
      }
    ];
    safeStorage.setItem(userAppsKey, JSON.stringify(initialApps));
    return initialApps;
  }

  try {
    const parsed: Application[] = JSON.parse(stored);
    return parsed.filter(a => a.user_id === userId || !a.user_id);
  } catch {
    return [];
  }
}

export async function createApplication(
  userId: string, 
  schemeId: string, 
  referenceNumber: string, 
  portalUrl: string, 
  notes: string = ''
): Promise<Application> {
  const newApp: Application = {
    id: generateUuid(),
    user_id: userId,
    scheme_id: schemeId,
    reference_number: referenceNumber,
    applied_date: new Date().toISOString().split('T')[0],
    status: 'submitted',
    portal_url: portalUrl,
    notes,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('applications')
        .insert({
          id: newApp.id,
          user_id: userId,
          scheme_id: schemeId,
          reference_number: referenceNumber,
          applied_date: newApp.applied_date,
          status: newApp.status,
          portal_url: portalUrl,
          notes
        })
        .select()
        .maybeSingle();
      if (!error && data) return data as Application;
    } catch (err) {
      console.warn('Supabase createApplication fallback:', err);
    }
  }

  const apps = await getApplications(userId);
  apps.unshift(newApp);
  const userAppsKey = `${STORAGE_KEYS.APPLICATIONS}_${userId}`;
  safeStorage.setItem(userAppsKey, JSON.stringify(apps));
  return newApp;
}

export async function updateApplication(
  userId: string, 
  applicationId: string, 
  updates: Partial<Application>
): Promise<Application> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('applications')
        .update({ ...updates, updated_at: new Date().toISOString() })
        .eq('id', applicationId)
        .eq('user_id', userId)
        .select()
        .maybeSingle();
      if (!error && data) return data as Application;
    } catch (err) {
      console.warn('Supabase updateApplication fallback:', err);
    }
  }

  const apps = await getApplications(userId);
  const idx = apps.findIndex(a => a.id === applicationId);
  if (idx === -1) throw new Error('Application not found');
  
  const updated: Application = {
    ...apps[idx],
    ...updates,
    updated_at: new Date().toISOString()
  };
  apps[idx] = updated;
  const userAppsKey = `${STORAGE_KEYS.APPLICATIONS}_${userId}`;
  safeStorage.setItem(userAppsKey, JSON.stringify(apps));
  return updated;
}

export async function deleteApplication(userId: string, applicationId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('applications')
        .delete()
        .eq('id', applicationId)
        .eq('user_id', userId);
    } catch (err) {
      console.warn('Supabase deleteApplication fallback:', err);
    }
  }

  const apps = await getApplications(userId);
  const filtered = apps.filter(a => a.id !== applicationId);
  const userAppsKey = `${STORAGE_KEYS.APPLICATIONS}_${userId}`;
  safeStorage.setItem(userAppsKey, JSON.stringify(filtered));
}

// ==============================================================================
// CHAT HISTORY REPOSITORY
// ==============================================================================
export async function getChatHistory(userId: string): Promise<ChatMessage[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('chat_history')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: true });
      if (!error && data) return data as ChatMessage[];
    } catch (err) {
      console.warn('Supabase getChatHistory fallback:', err);
    }
  }

  const userChatKey = `${STORAGE_KEYS.CHAT}_${userId}`;
  const stored = safeStorage.getItem(userChatKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.CHAT) : null);
  if (!stored) return [];
  try {
    const parsed: ChatMessage[] = JSON.parse(stored);
    return parsed.filter(m => m.user_id === userId || !m.user_id);
  } catch {
    return [];
  }
}

export async function saveChatMessage(
  userId: string, 
  role: 'user' | 'assistant' | 'system', 
  content: string, 
  contextSchemeId?: string
): Promise<ChatMessage> {
  const newMsg: ChatMessage = {
    id: generateUuid(),
    user_id: userId,
    role,
    content,
    context_scheme_id: contextSchemeId,
    created_at: new Date().toISOString()
  };

  if (isSupabaseConfigured && supabase) {
    try {
      await supabase.from('chat_history').insert({
        id: newMsg.id,
        user_id: userId,
        role,
        content,
        context_scheme_id: contextSchemeId || null
      });
    } catch (err) {
      console.warn('Supabase saveChatMessage fallback:', err);
    }
  }

  const history = await getChatHistory(userId);
  history.push(newMsg);
  const userChatKey = `${STORAGE_KEYS.CHAT}_${userId}`;
  safeStorage.setItem(userChatKey, JSON.stringify(history));
  return newMsg;
}

// ==============================================================================
// NOTIFICATIONS REPOSITORY
// ==============================================================================
export async function getNotifications(userId: string): Promise<NotificationItem[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('notifications')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });
      if (!error && data) return data as NotificationItem[];
    } catch (err) {
      console.warn('Supabase getNotifications fallback:', err);
    }
  }

  const userStorageKey = `${STORAGE_KEYS.NOTIFICATIONS}_${userId}`;
  const stored = safeStorage.getItem(userStorageKey) || (userId === 'user-demo-citizen' ? safeStorage.getItem(STORAGE_KEYS.NOTIFICATIONS) : null);
  
  if (!stored) {
    const initialNotes: NotificationItem[] = [
      {
        id: `notif-${userId}-1`,
        user_id: userId,
        title_en: '[Demo] PM-KISAN 17th Installment Checklist',
        title_hi: '[डेमो] पीएम-किसान 17वीं किस्त चेकलिस्ट',
        message_en: 'Make sure your Aadhaar e-KYC is active to receive the upcoming 17th installment.',
        message_hi: 'आगामी 17वीं किस्त प्राप्त करने के लिए सुनिश्चित करें कि आपका आधार ई-केवाईसी सक्रिय है।',
        type: 'info',
        is_read: false,
        link: 'discover',
        created_at: new Date(Date.now() - 3600000 * 2).toISOString()
      },
      {
        id: `notif-${userId}-2`,
        user_id: userId,
        title_en: '[Demo] Document Readiness Notice',
        title_hi: '[डेमो] दस्तावेज तत्परता सूचना',
        message_en: 'You have 3 documents marked Ready out of 4 required for your top eligible schemes.',
        message_hi: 'आपकी शीर्ष पात्र योजनाओं के लिए आवश्यक 4 में से 3 दस्तावेज तैयार चिह्नित हैं।',
        type: 'success',
        is_read: false,
        link: 'prepare',
        created_at: new Date(Date.now() - 3600000 * 18).toISOString()
      },
      {
        id: `notif-${userId}-3`,
        user_id: userId,
        title_en: '[Demo] Application Status Update',
        title_hi: '[डेमो] आवेदन स्थिति अपडेट',
        message_en: 'Application PMK-UP-2026-88194 moved to "Under Verification" status.',
        message_hi: 'आवेदन PMK-UP-2026-88194 की स्थिति "सत्यापन अधीन" हो गई है।',
        type: 'reminder',
        is_read: true,
        link: 'track',
        created_at: new Date(Date.now() - 3600000 * 48).toISOString()
      }
    ];
    safeStorage.setItem(userStorageKey, JSON.stringify(initialNotes));
    return initialNotes;
  }

  try {
    const parsed: NotificationItem[] = JSON.parse(stored);
    return parsed.filter(n => n.user_id === userId || !n.user_id);
  } catch {
    return [];
  }
}

export async function markNotificationAsRead(userId: string, notificationId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('id', notificationId)
        .eq('user_id', userId);
    } catch (err) {
      console.warn('Supabase markNotificationAsRead fallback:', err);
    }
  }

  const userStorageKey = `${STORAGE_KEYS.NOTIFICATIONS}_${userId}`;
  const notes = await getNotifications(userId);
  const updated = notes.map(n => n.id === notificationId ? { ...n, is_read: true } : n);
  safeStorage.setItem(userStorageKey, JSON.stringify(updated));
}

export async function markAllNotificationsAsRead(userId: string): Promise<void> {
  if (isSupabaseConfigured && supabase) {
    try {
      await supabase
        .from('notifications')
        .update({ is_read: true })
        .eq('user_id', userId)
        .eq('is_read', false);
    } catch (err) {
      console.warn('Supabase markAllNotificationsAsRead fallback:', err);
    }
  }

  const userStorageKey = `${STORAGE_KEYS.NOTIFICATIONS}_${userId}`;
  const notes = await getNotifications(userId);
  const updated = notes.map(n => ({ ...n, is_read: true }));
  safeStorage.setItem(userStorageKey, JSON.stringify(updated));
}

// ==============================================================================
// SCHEMES & SCHEME DOCUMENTS DATA LAYER
// ==============================================================================
export async function getSchemes(): Promise<Scheme[]> {
  if (isSupabaseConfigured && supabase) {
    try {
      const { data, error } = await supabase
        .from('schemes')
        .select('*, scheme_documents(*)');
      if (!error && data && data.length > 0) {
        return data.map((s: any) => ({
          ...s,
          documents: (s.scheme_documents || []).map((d: any) => ({
            id: d.id,
            scheme_id: d.scheme_id,
            document_name_en: d.document_name_en,
            document_name_hi: d.document_name_hi,
            is_mandatory: d.is_mandatory,
            description_en: d.description_en,
            description_hi: d.description_hi,
            how_to_procure_en: d.how_to_procure_en,
            how_to_procure_hi: d.how_to_procure_hi,
          }))
        }));
      }
    } catch (e) {
      console.warn('Could not query schemes from Supabase, falling back to verified dataset:', e);
    }
  }
  return SCHEMES_DATA;
}

export async function getSchemeById(schemeId: string): Promise<Scheme | undefined> {
  const allSchemes = await getSchemes();
  return allSchemes.find(s => s.id === schemeId || s.slug === schemeId || s.code === schemeId);
}

