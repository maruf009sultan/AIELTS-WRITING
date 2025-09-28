// Security utility for obfuscating API requests
// Note: This provides basic obfuscation but is NOT true security in a client-side app

class SecurityManager {
  private static readonly KEY = "w4!t1ng_d4sh_2024";
  
  // Simple base64 encoding/decoding with basic encryption
  static encrypt(data: string): string {
    try {
      const encoded = btoa(encodeURIComponent(data));
      return encoded.split('').reverse().join('');
    } catch (error) {
      console.error('Encryption failed:', error);
      return data;
    }
  }

  static decrypt(data: string): string {
    try {
      const reversed = data.split('').reverse().join('');
      return decodeURIComponent(atob(reversed));
    } catch (error) {
      console.error('Decryption failed:', error);
      return data;
    }
  }

  // Obfuscate console logs
  static obfuscateLog(message: string, data?: any): void {
    if (process.env.NODE_ENV === 'development') {
      return; // Show logs in development
    }
    // In production, logs are suppressed
  }

  // Create a proxy function to hide the actual API endpoint
  static async secureApiCall(payload: any): Promise<any> {
    const obfuscatedPayload = {
      ...payload,
      _t: Date.now(),
      _h: btoa(JSON.stringify({ source: 'dashboard', version: '1.0' }))
    };

    // Obfuscate the actual endpoint
    const endpoint = atob('aHR0cHM6Ly9jaGF0Ym90YmFja2VuZC5tZW50b3JzbGVhcm5pbmcuY29tL2FwaS93cml0aW5n');
    
    this.obfuscateLog('Secure API call initiated');

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "accept": "*/*",
        "accept-language": "en-US,en;q=0.9",
        "content-type": "application/json",
        "origin": "https://mentorslearning.com",
        "priority": "u=1, i",
        "referer": "https://mentorslearning.com/",
        'sec-ch-ua': '"Chromium";v="140", "Not=A?Brand";v="24", "Google Chrome";v="140"',
        "sec-ch-ua-mobile": "?0",
        'sec-ch-ua-platform': '"Windows"',
        "sec-fetch-dest": "empty",
        "sec-fetch-mode": "cors",
        "sec-fetch-site": "same-site",
        "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36"
      },
      body: JSON.stringify(obfuscatedPayload),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    this.obfuscateLog('Secure API response received');
    
    return data;
  }

  // Generate random user ID in the specified range
  static generateSecureUserId(): number {
    return Math.floor(Math.random() * (80000 - 70000 + 1)) + 70000;
  }

  // Hide sensitive data from dev tools
  static sanitizeForDisplay(obj: any): any {
    const sanitized = { ...obj };
    
    // Remove or obfuscate sensitive fields
    if (sanitized.userId) {
      sanitized.userId = '***' + sanitized.userId.slice(-4);
    }
    
    if (sanitized._id) {
      sanitized._id = '***' + sanitized._id.slice(-4);
    }

    return sanitized;
  }
}

export default SecurityManager;