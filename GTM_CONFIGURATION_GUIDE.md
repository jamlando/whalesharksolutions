# GTM Configuration Guide for Whale Shark Solutions

## GA4 Configuration Tag Setup in GTM

### Step 1: Create GA4 Configuration Tag
1. In your GTM workspace "Production - www.whalesharksolutions.com"
2. Go to Tags → New
3. Tag Configuration: Google Analytics: GA4 Configuration
4. Measurement ID: G-YQTCM9J2LZ
5. Trigger: All Pages
6. Name: "GA4 Configuration - All Pages"

### Step 2: Enhanced Measurement Settings
Enable the following in GA4 Configuration tag:
- ✅ Page views
- ✅ Scrolls
- ✅ Outbound clicks
- ✅ Site search
- ✅ Video engagement
- ✅ File downloads

### Step 3: Additional GA4 Event Tags

#### Scroll Depth Tracking
1. Tag Type: Google Analytics: GA4 Event
2. Event Name: scroll
3. Parameters:
   - percent_scrolled: {{Scroll Depth Threshold}}
4. Trigger: Scroll Depth (25%, 50%, 75%, 90%)

#### Form Submission Tracking
1. Tag Type: Google Analytics: GA4 Event
2. Event Name: form_submit
3. Parameters:
   - form_id: {{Form ID}}
   - form_name: {{Form Name}}
4. Trigger: Form Submission

#### Outbound Link Tracking
1. Tag Type: Google Analytics: GA4 Event
2. Event Name: click
3. Parameters:
   - link_url: {{Click URL}}
   - link_text: {{Click Text}}
4. Trigger: All Links

### Step 4: Custom Events for Whale Shark Solutions

#### Service Section Interaction
1. Tag Type: Google Analytics: GA4 Event
2. Event Name: service_interaction
3. Parameters:
   - service_name: {{Service Name}}
   - interaction_type: {{Interaction Type}}
4. Trigger: Custom Event (service_click)

#### Email Signup Conversion
1. Tag Type: Google Analytics: GA4 Event
2. Event Name: sign_up
3. Parameters:
   - method: email
   - form_location: {{Form Location}}
4. Trigger: Custom Event (email_signup)

#### Navigation Button Clicks
1. Tag Type: Google Analytics: GA4 Event
2. Event Name: click
3. Parameters:
   - button_text: {{Button Text}}
   - button_location: {{Button Location}}
4. Trigger: Custom Event (nav_button_click)

## Data Layer Implementation

The following dataLayer events will be pushed from the website:

```javascript
// Service interaction
dataLayer.push({
  'event': 'service_click',
  'service_name': 'Website Design',
  'interaction_type': 'icon_click'
});

// Email signup
dataLayer.push({
  'event': 'email_signup',
  'form_location': 'homepage',
  'method': 'email'
});

// Navigation button click
dataLayer.push({
  'event': 'nav_button_click',
  'button_text': 'Get Started',
  'button_location': 'header'
});
```

## Testing and Validation

### GTM Preview Mode
1. Enable Preview mode in GTM
2. Visit whalesharksolutions.com
3. Verify all tags fire correctly
4. Check GA4 Real-time reports

### GA4 Real-time Validation
1. Go to GA4 → Reports → Realtime
2. Verify page views are tracking
3. Test event firing for custom events
4. Confirm enhanced measurement events

## Performance Considerations
- All tags load asynchronously
- No blocking scripts
- Minimal performance impact
- Compatible with existing HubSpot tracking
