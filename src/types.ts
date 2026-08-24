export type ScanType = 'message' | 'screenshot' | 'link';

export type RiskLevel = 'safe' | 'caution' | 'high_risk';

export type SeverityLevel = 'high' | 'medium' | 'low';

export interface WarningSignal {
  id: string;
  title: string;
  description: string;
  category: string;
  severity: SeverityLevel;
  icon: string;
  defenseTip: string;
  prevalence?: string;
  technicalTell?: string;
}

export interface DeceptiveTrigger {
  phrase: string;
  tactic: string;
  explanation: string;
  severity?: SeverityLevel;
}

export interface SecurityAudit {
  rateLimitRemaining?: number;
  encryptionStandard: string;
  zeroKnowledge: boolean;
  piiRedactionActive: boolean;
  quarantineActive: boolean;
  promptInjectionDefense: boolean;
}

export interface ScanResult {
  id: string;
  title: string;
  riskScore: number;
  riskLevel: RiskLevel;
  verdict: string;
  confidence: 'High' | 'Moderate' | 'Low';
  summary: string;
  originalContent: string;
  sanitizedContent?: string;
  piiRedacted?: boolean;
  redactedItemsCount?: number;
  defangedUrl?: string;
  promptInjectionDetected?: boolean;
  securityAudit?: SecurityAudit;
  analyzedAt: string;
  type: ScanType;
  warningSignals: WarningSignal[];
  deceptiveTriggers: DeceptiveTrigger[];
  recommendedActions: string[];
  screenshotUrl?: string;
}

export interface HighlightDetail {
  id: string;
  key: string;
  title: string;
  desc: string;
  defense: string;
  icon: string;
  color: string;
  iconColor: string;
  prevalence: string;
  tag: string;
}

export interface LearningModule {
  id: string;
  moduleNumber: number;
  totalModules: number;
  title: string;
  subtitle: string;
  channelType: 'sms' | 'email' | 'slack' | 'web3' | 'browser_popup';
  senderName: string;
  senderAddress: string;
  senderWarning?: string;
  flagsFoundCount: number;
  flags: Record<string, HighlightDetail>;
  paragraphs: Array<{
    text?: string;
    elements?: Array<{
      text: string;
      highlightKey?: string;
      isHotspot?: boolean;
      emoji?: string;
    }>;
  }>;
  actionButtonText?: string;
  actionButtonUrl?: string;
  actionType?: 'link' | 'tel' | 'wallet' | 'download';
  imageOrScreenshotUrl?: string;
  imageCaption?: string;
  footerSignoff?: string;
  referenceId?: string;
}

export interface SecurityTip {
  id: string;
  category: string;
  title: string;
  tip: string;
  actionableStep: string;
  tag: string;
  iconName?: string;
}
