// GTM DataLayer Type Declarations
declare global {
  interface Window {
    dataLayer: any[];
    gtag: (...args: any[]) => void;
  }
}

// GTM Event Types
export interface GTMEvent {
  event: string;
  [key: string]: any;
}

// Service Click Event
export interface ServiceClickEvent extends GTMEvent {
  event: 'service_click';
  service_name: string;
  service_id: string;
  interaction_type: 'icon_click';
  page_location: string;
}

// Navigation Button Click Event
export interface NavButtonClickEvent extends GTMEvent {
  event: 'nav_button_click';
  button_text: string;
  button_location: string;
  destination_url: string;
  page_location: string;
}

// Email Signup Event
export interface EmailSignupEvent extends GTMEvent {
  event: 'email_signup';
  form_location: string;
  method: 'email';
  page_location: string;
  success: boolean;
}

// GTM Helper Functions
export const pushToDataLayer = (event: GTMEvent) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push(event);
  }
};

export const trackServiceClick = (serviceName: string, serviceId: string) => {
  pushToDataLayer({
    event: 'service_click',
    service_name: serviceName,
    service_id: serviceId,
    interaction_type: 'icon_click',
    page_location: window.location.href
  } as ServiceClickEvent);
};

export const trackNavButtonClick = (buttonText: string, destinationUrl: string) => {
  pushToDataLayer({
    event: 'nav_button_click',
    button_text: buttonText,
    button_location: 'header',
    destination_url: destinationUrl,
    page_location: window.location.href
  } as NavButtonClickEvent);
};

export const trackEmailSignup = (formLocation: string, success: boolean = true) => {
  pushToDataLayer({
    event: 'email_signup',
    form_location: formLocation,
    method: 'email',
    page_location: window.location.href,
    success
  } as EmailSignupEvent);
};

export const trackAuditRequest = () => {
  pushToDataLayer({
    event: 'audit_request',
    form_location: 'contact',
    method: 'mailto',
    page_location: window.location.href,
  });
};
