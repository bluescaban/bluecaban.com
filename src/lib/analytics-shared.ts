/**
 * Server-safe analytics constants (Build Plan §19.4).
 * Kept free of posthog-js so middleware can import them in the edge runtime.
 */

export const ADMIN_COOKIE = "bc_admin";
export const BOT_CATEGORY_HEADER = "x-bot-category";

export const ANALYTICS_EVENTS = {
  pageview: "$pageview",
  contactIntentClick: "contact_intent_click",
  listenPlay: "listen_play",
  videoPlay: "video_play",
  caseStudyView: "case_study_view",
  artPieceView: "art_piece_view",
  botSeen: "bot_seen",
  caseStudyClick: "case_study_click",
  artInquiryClick: "art_inquiry_click",
  outboundLinkClick: "outbound_link_click",
  resumeJsonClick: "resume_json_click",
} as const;
