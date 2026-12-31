
const SCRIPT_URL = import.meta.env.VITE_GOOGLE_SCRIPT_URL;

export const getVisitId = () => {
  let id = sessionStorage.getItem("visit_id");

  if (!id) {
    id = crypto.randomUUID();
    sessionStorage.setItem("visit_id", id);
  }

  return id;
};

export const detectVisitorType = (ua) => {
  ua = ua.toLowerCase();

  if (ua.includes("googlebot")) return "Googlebot";

  if (
    ua.includes("facebookexternalhit") ||
    ua.includes("meta-externalagent")
  ) {
    return "Meta crawler";
  }

  if (/bot|crawler|spider|slurp|headless/.test(ua)) {
    return "Other bot";
  }

  return "Human";
};

export const logEvent = (event, formData = {}) => {
  const params = new URLSearchParams(window.location.search);
  const ua = navigator.userAgent;

  const data = {
    event,
    visit_id: getVisitId(),
    page: window.location.href,
    referrer: document.referrer || "Direct",
    user_agent: ua,
    screen_size: `${screen.width}x${screen.height}`,
    visitor_type: detectVisitorType(ua),

    utm_source: params.get("utm_source") || "",
    utm_campaign: params.get("utm_campaign") || "",
    utm_content: params.get("utm_content") || "",
    fbclid: params.get("fbclid") || "",

    ...formData
  };

  fetch(SCRIPT_URL, {
    method: "POST",
    mode: "no-cors",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(data)
  }).catch(console.error);
};
