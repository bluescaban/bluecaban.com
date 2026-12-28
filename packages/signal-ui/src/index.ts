export {
  StreamingMarkdown,
  type StreamingMarkdownProps,
} from "./components/StreamingMarkdown";
export {
  CitationPopover,
  type CitationPopoverProps,
} from "./components/CitationPopover";
export {
  ToolCallAccordion,
  type ToolCallAccordionProps,
  type ToolCallStatus,
} from "./components/ToolCallAccordion";
export {
  ConfidenceBadge,
  type ConfidenceBadgeProps,
  type ConfidenceLevel,
} from "./components/ConfidenceBadge";
export {
  ApprovalCard,
  type ApprovalCardProps,
  type ApprovalDiffRow,
} from "./components/ApprovalCard";
export {
  PromptComposer,
  type PromptComposerProps,
} from "./components/PromptComposer";
export {
  FeedbackBar,
  type FeedbackBarProps,
} from "./components/FeedbackBar";
export {
  ErrorRecoveryBanner,
  type ErrorRecoveryBannerProps,
} from "./components/ErrorRecoveryBanner";
export {
  CommandPalette,
  type CommandPaletteProps,
  type CommandPaletteAction,
} from "./components/CommandPalette";
export {
  StickyAudioSummary,
  type StickyAudioSummaryProps,
} from "./components/StickyAudioSummary";

export const SIGNAL_UI_PRIMITIVES = [
  "StreamingMarkdown",
  "CitationPopover",
  "ToolCallAccordion",
  "ConfidenceBadge",
  "ApprovalCard",
  "PromptComposer",
  "FeedbackBar",
  "ErrorRecoveryBanner",
  "CommandPalette",
  "StickyAudioSummary",
] as const;
