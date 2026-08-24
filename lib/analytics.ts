export type DataLayerEvent = Record<string, unknown> & { event: string };

declare global {
  interface Window {
    dataLayer: DataLayerEvent[];
  }
}

function pushEvent(payload: DataLayerEvent) {
  if (typeof window === "undefined") return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(payload);
}

export function trackLeadFormSubmission(details: {
  formLocation: string;
  plotSize: string;
  budget: string;
  page: string;
}) {
  pushEvent({
    event: "lead_form_submission",
    form_location: details.formLocation,
    plot_size: details.plotSize,
    budget: details.budget,
    page_path: details.page,
  });
}

export function trackWhatsappClick(source: string) {
  pushEvent({ event: "whatsapp_click", click_source: source });
}

export function trackPhoneClick(source: string) {
  pushEvent({ event: "phone_click", click_source: source });
}
