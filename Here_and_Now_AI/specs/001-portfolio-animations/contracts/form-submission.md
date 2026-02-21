# API Contract: Contact Form Submission

**Phase**: 1 - Design & Structure  
**Date**: 2026-02-21  
**Endpoint**: `POST /api/contact` (configurable)  
**Protocol**: HTTP/HTTPS  
**Content-Type**: application/json

---

## Overview

This contract defines the interface between the portfolio website frontend and the backend API for handling contact form submissions. The frontend will send form data as JSON and expect a structured response.

---

## Request

### Method
```
POST /api/contact
```

### Headers
```
Content-Type: application/json
Accept: application/json
```

### Body Schema

**Type**: JSON Object

**Fields**:

| Field | Type | Required | Constraints | Example |
|-------|------|----------|-------------|---------|
| `name` | string | Yes | 2-50 chars, non-empty | "John Doe" |
| `email` | string | Yes | Valid email format | "john@example.com" |
| `subject` | string | Yes | 5-100 chars, non-empty | "Project Inquiry" |
| `message` | string | Yes | 10-1000 chars | "I'm interested in your services..." |

### Example Request

```json
{
  "name": "Jane Smith",
  "email": "jane@company.com",
  "subject": "Freelance Project Opportunity",
  "message": "I have a web development project and your portfolio impressed me. Could we discuss the timeline and budget?"
}
```

---

## Response

### Success Response (HTTP 200)

**Status Code**: `200 OK`

**Body Schema**:

```json
{
  "success": true,
  "message": "Thank you! Your message has been received. We'll get back to you soon.",
  "timestamp": "2026-02-21T14:30:00Z",
  "submissionId": "sub-20260221-001"
}
```

**Field Details**:
| Field | Type | Description |
|-------|------|-------------|
| `success` | boolean | Always `true` for success responses |
| `message` | string | User-friendly confirmation message |
| `timestamp` | string (ISO 8601) | Server timestamp of submission |
| `submissionId` | string | Unique submission identifier (for tracking) |

---

### Error Response (HTTP 400)

**Status Code**: `400 Bad Request` (validation errors)

**Body Schema**:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "email": "Invalid email format",
    "message": "Message must be at least 10 characters"
  }
}
```

**Field Details**:
| Field | Type | Description |
|-------|------|-------------|
| `success` | boolean | Always `false` for error responses |
| `message` | string | General error description |
| `errors` | object | Field-level error messages (if applicable) |

---

### Error Response (HTTP 500)

**Status Code**: `500 Internal Server Error` (server-side failure)

**Body Schema**:

```json
{
  "success": false,
  "message": "An error occurred while processing your request. Please try again later.",
  "error": "INTERNAL_ERROR"
}
```

---

### Error Response (HTTP 429)

**Status Code**: `429 Too Many Requests` (rate limiting)

**Body Schema**:

```json
{
  "success": false,
  "message": "Too many requests. Please wait before sending another message.",
  "retryAfter": 3600
}
```

**Field Details**:
| Field | Type | Description |
|-------|------|-------------|
| `retryAfter` | number | Seconds to wait before retrying |

---

## Validation Rules

### Server-Side Validation (TBD during implementation)

The backend MUST validate:

1. **Required Fields**: All fields present and non-empty
2. **Field Constraints**: 
   - `name`: 2-50 characters
   - `email`: Valid email format (RFC 5322)
   - `subject`: 5-100 characters
   - `message`: 10-1000 characters
3. **Security**:
   - Filter HTML/JavaScript from message (prevent XSS)
   - Rate limiting (max 5 submissions per hour per IP)
   - CAPTCHA or honeypot (optional, TBD)
4. **Business Logic**:
   - Validate sender email is reachable (optional, TBD)
   - Add to mail queue/notification system
   - Send confirmation email to sender (optional, TBD)

### Client-Side Validation

The frontend MUST validate before sending:

1. **HTML5 Native Validation**:
   - `<input type="email">` for email field
   - `required` attribute on all fields
   - `minlength` / `maxlength` attributes

2. **JavaScript Custom Validation**:
   ```javascript
   function validateForm(form) {
     const errors = [];
     const name = form.name.value.trim();
     const email = form.email.value.trim();
     const subject = form.subject.value.trim();
     const message = form.message.value.trim();
     
     if (name.length < 2 || name.length > 50) {
       errors.push('Name must be 2-50 characters');
     }
     if (!isValidEmail(email)) {
       errors.push('Please enter a valid email address');
     }
     if (subject.length < 5 || subject.length > 100) {
       errors.push('Subject must be 5-100 characters');
     }
     if (message.length < 10 || message.length > 1000) {
       errors.push('Message must be 10-1000 characters');
     }
     
     return errors;
   }
   ```

---

## Frontend Implementation

### Form Submission Handler

```javascript
async function submitContactForm(event) {
  event.preventDefault();
  
  const form = event.target;
  const formData = {
    name: form.name.value.trim(),
    email: form.email.value.trim(),
    subject: form.subject.value.trim(),
    message: form.message.value.trim()
  };
  
  // Validate
  const errors = validateForm(form);
  if (errors.length > 0) {
    displayErrors(errors);
    return;
  }
  
  // Show loading state
  const submitBtn = form.querySelector('button[type="submit"]');
  submitBtn.disabled = true;
  submitBtn.textContent = 'Sending...';
  
  try {
    // Send to backend
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData)
    });
    
    const result = await response.json();
    
    if (response.ok && result.success) {
      // Success
      displaySuccess('Message sent! We\'ll be in touch soon.');
      form.reset();
    } else {
      // Server validation error
      displayErrors(result.errors || [result.message]);
    }
  } catch (error) {
    // Network error
    displayErrors(['Unable to send message. Please check your connection and try again.']);
  } finally {
    // Reset button state
    submitBtn.disabled = false;
    submitBtn.textContent = 'Send Message';
  }
}
```

### Error Handling

| Scenario | Status | Frontend Behavior |
|----------|--------|------------------|
| Network error | N/A | Show generic error, enable retry |
| Rate limit exceeded | 429 | Show "Please wait" error with wait time |
| Server error | 500 | Show "Try again later" error |
| Validation error | 400 | Show specific field errors |
| Success | 200 | Show confirmation, reset form |

---

## Development Endpoint (Mock)

For local development, implement a mock endpoint:

```javascript
// In main.js or separate mock API
if (process.env.NODE_ENV === 'development') {
  self.mockApi = {
    contact: (data) => {
      return new Promise((resolve) => {
        setTimeout(() => {
          resolve({
            success: true,
            message: 'Mock: Thank you! Your message has been received.',
            timestamp: new Date().toISOString(),
            submissionId: 'mock-' + Date.now()
          });
        }, 1500);
      });
    }
  };
}
```

---

## Production Endpoint Configuration

For production, configure the endpoint via environment variable or JavaScript constant:

```javascript
const API_ENDPOINT = process.env.REACT_APP_API_URL || '/api/contact';
// Or
const API_ENDPOINT = window.__CONFIG?.apiEndpoint || '/api/contact';
```

---

## Testing Scenarios

### Happy Path
```
✓ Valid form data
✓ Successful submission (200)
✓ Success message displayed
✓ Form reset
```

### Validation Errors
```
✓ Empty name field → "Name is required"
✓ Invalid email → "Please enter a valid email"
✓ Short message → "Message too short (minimum 10 characters)"
✓ Multiple errors → All displayed at once
```

### Network Errors
```
✓ Network timeout → "Unable to send message..."
✓ Server error (500) → "An error occurred. Please try again later."
✓ Rate limit (429) → "Please wait before sending another message"
```

### Edge Cases
```
✓ Very long form data (at limits)
✓ Special characters in name (é, ñ, etc.)
✓ Multiple spaces in text (trimmed correctly)
✓ Copy-pasted text with formatting (plain text only)
```

---

## Future Enhancements (Out of Scope)

- [ ] CAPTCHA integration (reCAPTCHA v3)
- [ ] Email confirmation to sender
- [ ] Admin notification email
- [ ] Webhook notifications (Slack, Discord)
- [ ] File attachments
- [ ] Multi-field conditional submission
- [ ] Database persistence
- [ ] CRM integration (Salesforce, HubSpot)

---

## Summary

**Endpoint**: `POST /api/contact`

**Request**: JSON with name, email, subject, message

**Success Response**: HTTP 200 with submission confirmation

**Error Response**: HTTP 400/429/500 with error details

**Client Validation**: HTML5 + JavaScript

**Server Validation**: TBD (implement in backend)

---

**Status**: ✅ API contract defined and ready for implementation  
**Completed**: 2026-02-21
