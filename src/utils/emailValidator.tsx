// Comprehensive email validation and normalization utilities
// Supports all standard email formats and provides detailed validation feedback

export interface EmailValidationResult {
  isValid: boolean;
  normalizedEmail: string;
  issues: string[];
  suggestions: string[];
  format: 'standard' | 'plus' | 'dot' | 'international' | 'subdomain';
}

// Comprehensive email regex that supports:
// - Standard emails (user@domain.com)
// - Plus addressing (user+tag@domain.com)
// - Dot notation (user.name@domain.com)
// - International domains (.co.uk, .com.au, etc.)
// - Subdomain emails (user@mail.domain.com)
// - Special characters in local part
const COMPREHENSIVE_EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

// More permissive regex for borderline cases
const PERMISSIVE_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Common email domains that should always work
const COMMON_DOMAINS = [
  'gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com', 'icloud.com',
  'protonmail.com', 'aol.com', 'mail.com', 'yandex.com', 'zoho.com',
  'live.com', 'msn.com', 'yahoo.co.in', 'rediffmail.com', 'mailinator.com'
];

// Domains that are commonly blocked by Supabase and other providers
const BLOCKED_DOMAINS = [
  'example.com', 'example.org', 'example.net', 
  'test.com', 'test.org', 'test.net',
  'dummy.com', 'fake.com', 'invalid.com',
  'localhost', '127.0.0.1', 'temporary.email',
  'throwaway.email', '10minutemail.com', 'guerrillamail.com',
  'mailinator.org', 'tempmail.org', 'dispostable.com'
];

// Temporary/disposable email domains that might be blocked
const DISPOSABLE_DOMAINS = [
  '10minutemail.com', 'guerrillamail.com', 'mailinator.com',
  'tempmail.org', 'throwaway.email', 'temporary.email',
  'dispostable.com', 'maildrop.cc', 'sharklasers.com'
];

// Common international domains
const INTERNATIONAL_DOMAINS = [
  '.co.uk', '.com.au', '.co.in', '.co.jp', '.co.kr', '.com.br',
  '.co.za', '.com.mx', '.co.nz', '.com.sg', '.co.th', '.com.my'
];

export function validateEmail(email: string): EmailValidationResult {
  const result: EmailValidationResult = {
    isValid: false,
    normalizedEmail: '',
    issues: [],
    suggestions: [],
    format: 'standard'
  };

  if (!email || typeof email !== 'string') {
    result.issues.push('Email is required');
    return result;
  }

  // Step 1: Basic cleanup and normalization
  let normalizedEmail = email.trim();
  
  // Remove invisible characters and normalize whitespace
  normalizedEmail = normalizedEmail.replace(/[\u200B-\u200D\uFEFF]/g, '');
  normalizedEmail = normalizedEmail.replace(/\s+/g, ' ').trim();
  
  // Convert to lowercase (email addresses are case-insensitive)
  normalizedEmail = normalizedEmail.toLowerCase();
  
  // Step 2: Basic format checks
  if (normalizedEmail.length === 0) {
    result.issues.push('Email cannot be empty');
    return result;
  }

  if (normalizedEmail.length > 254) {
    result.issues.push('Email is too long (maximum 254 characters)');
    return result;
  }

  if (!normalizedEmail.includes('@')) {
    result.issues.push('Email must contain @ symbol');
    result.suggestions.push('Add @ symbol and domain (e.g., user@example.com)');
    return result;
  }

  const parts = normalizedEmail.split('@');
  if (parts.length !== 2) {
    result.issues.push('Email must contain exactly one @ symbol');
    return result;
  }

  const [localPart, domain] = parts;

  // Step 3: Local part validation
  if (localPart.length === 0) {
    result.issues.push('Email must have a username before @');
    return result;
  }

  if (localPart.length > 64) {
    result.issues.push('Username part is too long (maximum 64 characters)');
    return result;
  }

  if (localPart.startsWith('.') || localPart.endsWith('.')) {
    result.issues.push('Username cannot start or end with a dot');
    return result;
  }

  if (localPart.includes('..')) {
    result.issues.push('Username cannot contain consecutive dots');
    return result;
  }

  // Step 4: Domain validation
  if (domain.length === 0) {
    result.issues.push('Email must have a domain after @');
    result.suggestions.push('Add domain (e.g., gmail.com, yahoo.com)');
    return result;
  }

  if (domain.length > 253) {
    result.issues.push('Domain is too long (maximum 253 characters)');
    return result;
  }

  if (!domain.includes('.')) {
    result.issues.push('Domain must contain at least one dot');
    result.suggestions.push('Add domain extension (e.g., .com, .org)');
    return result;
  }

  if (domain.startsWith('.') || domain.endsWith('.')) {
    result.issues.push('Domain cannot start or end with a dot');
    return result;
  }

  if (domain.includes('..')) {
    result.issues.push('Domain cannot contain consecutive dots');
    return result;
  }

  // Step 5: Advanced pattern matching
  let isValidFormat = false;
  
  // Try comprehensive regex first
  if (COMPREHENSIVE_EMAIL_REGEX.test(normalizedEmail)) {
    isValidFormat = true;
  } else if (PERMISSIVE_EMAIL_REGEX.test(normalizedEmail)) {
    // Use permissive regex as fallback
    isValidFormat = true;
    result.suggestions.push('Email format is unusual but may work');
  }

  // Step 6: Domain-specific validation
  const domainLower = domain.toLowerCase();
  
  // Check for blocked domains
  if (BLOCKED_DOMAINS.includes(domainLower)) {
    result.issues.push(`Domain '${domainLower}' is blocked by most email services`);
    result.suggestions.push('Use a real email provider like Gmail, Yahoo, or Outlook');
    return result;
  }
  
  // Check for disposable email domains
  if (DISPOSABLE_DOMAINS.includes(domainLower)) {
    result.issues.push(`Temporary email domain '${domainLower}' may be rejected`);
    result.suggestions.push('Use a permanent email address for account registration');
    return result;
  }
  
  // Check for localhost or IP addresses
  if (domainLower.includes('localhost') || /^\d+\.\d+\.\d+\.\d+$/.test(domainLower)) {
    result.issues.push('Localhost and IP addresses are not valid email domains');
    result.suggestions.push('Use a real domain name like gmail.com or yahoo.com');
    return result;
  }

  // Step 7: Determine email format type
  if (localPart.includes('+')) {
    result.format = 'plus';
  } else if (localPart.includes('.')) {
    result.format = 'dot';
  } else if (domain.split('.').length > 2) {
    result.format = 'subdomain';
  } else if (INTERNATIONAL_DOMAINS.some(intl => domain.endsWith(intl.substring(1)))) {
    result.format = 'international';
  }

  // Step 8: Domain-specific recommendations
  if (COMMON_DOMAINS.includes(domainLower)) {
    // Known good domain
    result.suggestions.push('Using trusted email provider');
  } else {
    // Less common domain - provide helpful info
    result.suggestions.push('Make sure your email provider accepts registrations');
    
    // Suggest alternatives if domain seems suspicious
    if (domainLower.length < 5 || !domainLower.includes('.')) {
      result.suggestions.push('Consider using gmail.com, yahoo.com, or outlook.com for better compatibility');
    }
  }

  // Step 9: Final validation
  if (isValidFormat && result.issues.length === 0) {
    result.isValid = true;
    result.normalizedEmail = normalizedEmail;
    
    // Add success suggestions
    if (result.format === 'plus') {
      result.suggestions.push('Plus addressing detected (great for filtering!)');
    }
    if (result.format === 'international') {
      result.suggestions.push('International domain detected');
    }
  } else if (result.issues.length === 0) {
    result.issues.push('Email format is not recognized as valid');
    result.suggestions.push('Try a standard format like user@domain.com');
  }

  return result;
}

// Generate alternative email suggestions
export function generateEmailSuggestions(email: string): string[] {
  const validation = validateEmail(email);
  const suggestions: string[] = [];
  
  if (!validation.isValid && email.includes('@')) {
    const [localPart, domain] = email.toLowerCase().trim().split('@');
    
    if (localPart && domain) {
      // Check if domain is blocked
      if (BLOCKED_DOMAINS.includes(domain) || DISPOSABLE_DOMAINS.includes(domain)) {
        // Suggest popular domains for blocked ones
        const popularDomains = ['gmail.com', 'yahoo.com', 'outlook.com'];
        popularDomains.forEach(suggestedDomain => {
          suggestions.push(`${localPart}@${suggestedDomain}`);
        });
      } else if (!COMMON_DOMAINS.includes(domain)) {
        // Check for common typos
        const domainSuggestions = [];
        
        if (domain.includes('gmail') || domain.includes('gmai')) {
          domainSuggestions.push('gmail.com');
        }
        if (domain.includes('yahoo') || domain.includes('yaho')) {
          domainSuggestions.push('yahoo.com');
        }
        if (domain.includes('outlook') || domain.includes('hotmail')) {
          domainSuggestions.push('outlook.com', 'hotmail.com');
        }
        if (domain.includes('icloud') || domain.includes('apple')) {
          domainSuggestions.push('icloud.com');
        }
        
        // If no typos detected, suggest popular alternatives
        if (domainSuggestions.length === 0) {
          domainSuggestions.push('gmail.com', 'yahoo.com', 'outlook.com');
        }
        
        // Generate suggestions
        domainSuggestions.forEach(suggestedDomain => {
          suggestions.push(`${localPart}@${suggestedDomain}`);
        });
      }
    }
  } else if (email && !email.includes('@')) {
    // No @ symbol, suggest complete email formats
    suggestions.push(`${email}@gmail.com`, `${email}@yahoo.com`, `${email}@outlook.com`);
  }
  
  return suggestions.slice(0, 4); // Limit to 4 suggestions
}

// Test email against Supabase-specific patterns
export function isSupabaseCompatible(email: string): boolean {
  const validation = validateEmail(email);
  
  if (!validation.isValid) {
    return false;
  }
  
  // Additional Supabase-specific checks
  const normalizedEmail = validation.normalizedEmail;
  
  // Check for patterns that might cause Supabase issues
  const potentialIssues = [
    // Very long emails
    normalizedEmail.length > 200,
    // Multiple consecutive special characters
    /[.+_-]{3,}/.test(normalizedEmail),
    // Unusual character combinations
    /[!#$%&*=?^`{|}~]/.test(normalizedEmail),
  ];
  
  return !potentialIssues.some(issue => issue);
}

// Enhanced email normalization for maximum compatibility
export function normalizeEmailForSupabase(email: string): string {
  const validation = validateEmail(email);
  
  if (!validation.isValid) {
    return email; // Return original if invalid
  }
  
  let normalized = validation.normalizedEmail;
  
  // Additional normalization for Supabase compatibility
  // Remove any potential problematic characters
  normalized = normalized.replace(/[^\w@.-]/g, '');
  
  // Ensure proper format
  if (!normalized.includes('@') || normalized.split('@').length !== 2) {
    return email; // Return original if normalization failed
  }
  
  return normalized;
}

// Comprehensive email testing function
export async function testEmailWithSupabase(
  email: string, 
  supabaseClient: any
): Promise<{
  email: string;
  success: boolean;
  error: string | null;
  suggestions: string[];
}> {
  const validation = validateEmail(email);
  
  if (!validation.isValid) {
    return {
      email,
      success: false,
      error: `Invalid format: ${validation.issues.join(', ')}`,
      suggestions: validation.suggestions
    };
  }
  
  try {
    // Test with a dummy signup (we'll handle the user creation)
    const { data, error } = await supabaseClient.auth.signUp({
      email: validation.normalizedEmail,
      password: 'TempPass123!@#',
      options: {
        data: {
          full_name: 'Test User',
          name: 'Test User'
        }
      }
    });
    
    if (error) {
      return {
        email: validation.normalizedEmail,
        success: false,
        error: error.message,
        suggestions: generateEmailSuggestions(email)
      };
    }
    
    return {
      email: validation.normalizedEmail,
      success: true,
      error: null,
      suggestions: [`✅ ${validation.normalizedEmail} works perfectly!`]
    };
    
  } catch (err: any) {
    return {
      email: validation.normalizedEmail,
      success: false,
      error: err.message || 'Unknown error',
      suggestions: generateEmailSuggestions(email)
    };
  }
}