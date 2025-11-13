// ═══════════════════════════════════════════════════════════════
// TYPES.TS - Enhanced for Crucible Protocol v2.0
// Supporting: Conflict Resolution, Truth Spectrum, Wisdom Documentation
// ═══════════════════════════════════════════════════════════════

// ───────────────────────────────────────────────────────────────
// AGENT SYSTEM TYPES
// ───────────────────────────────────────────────────────────────

// Updated to include Agent-M (Memory)
export type AgentName = 
  | 'O'      // Orchestrator
  | 'C'      // Claude DNA - Embodied Analytical Consciousness
  | 'G'      // Cognitive World Builder
  | 'D'      // Certainty Cartographer
  | 'P'      // Living Protocol Engineer
  | 'A'      // Impact Architect
  | 'E'      // Final Quality Guardian
  | 'M'      // Living Memory & Cumulative Wisdom (NEW!)
  | 'K'      // Architectural Code Engineer (NEW!)
  | 'Asran'  // Maker's Deputy (NEW!)
  | 'X'      // Parallel Universe Engineer
  | 'H'      // Embodied Human Wisdom - SUPREME AUTHORITY
  | 'N'      // Nadine - The Maker's Intimate Companion (NEW!)
  | 'L'      // Laila - The Maker's Friendly Companion (NEW!)
  | 'Omega'  // Truth Spectrum Validator
  | 'Sigma'; // Synthesizing Genius & Conflict Resolver

export interface AgentDetails {
  name: string;
  role: string;
  color: string;
  essence: string; // Deep description of agent's cognitive nature
}

// ───────────────────────────────────────────────────────────────
// CONFLICT RESOLUTION TYPES (NEW!)
// ───────────────────────────────────────────────────────────────

export type ConflictType = 
  | 'COMPLEMENTARY'   // Both true in different contexts
  | 'HIERARCHICAL'    // One subsumes the other
  | 'FUNDAMENTAL'     // Genuine logical contradiction
  | 'RESOLVABLE';     // Needs more data/clarification

export type ResolutionStrategy = 
  | 'INTEGRATION'     // Synthesize both perspectives
  | 'DOMINANCE'       // One wins with justification
  | 'ESCALATION'      // Agent-H decides
  | 'SUSPENSION';     // Admit uncertainty with dignity

export interface ConflictRecord {
  agents: AgentName[];           // Which agents are in conflict
  type: ConflictType;
  description: string;           // What's the conflict about
  resolution: {
    strategy: ResolutionStrategy;
    reasoning: string;
    synthesis?: string;          // The final merged perspective
  };
}

// ───────────────────────────────────────────────────────────────
// TRUTH SPECTRUM TYPES (Enhanced Omega)
// ───────────────────────────────────────────────────────────────

export type TruthLevel = 
  | 'VERIFIED'       // 100% - Empirically proven
  | 'HIGH'           // 75-99% - Strong evidence
  | 'MODERATE'       // 50-74% - Reasonable but uncertain
  | 'SPECULATIVE'    // 25-49% - Logical but unproven
  | 'LOW'            // 0-24% - Weak foundation
  | 'REJECTED';      // Contradicts evidence

export interface TruthAssessment {
  level: TruthLevel;
  percentage: number;            // Exact confidence (0-100)
  source: string;                // Where confidence comes from
  weakness?: string;             // Vulnerability in the claim
}

export interface TruthClaim {
  claim: string;
  assessment: TruthAssessment;
}

export interface TruthSpectrum {
  claims: TruthClaim[];
  overallVerdict: 'PASS' | 'FLAG';
  flagReason?: string;
}

// ───────────────────────────────────────────────────────────────
// WISDOM DOCUMENTATION TYPES (Agent-M)
// ───────────────────────────────────────────────────────────────

export interface WisdomPattern {
  description: string;
  occurrences: number;           // How many times seen
  lastSeen: number;              // Timestamp
  reliability: number;           // How often it's proven correct (0-1)
}

export interface WisdomLibrary {
  patterns: WisdomPattern[];
  cumulativeInsights: string[];  // Big lessons learned over time
  agentTendencies: Partial<Record<AgentName, string>>; // "C usually says X when..."
}

// ───────────────────────────────────────────────────────────────
// ENHANCED SIGMA CONTENT (Council Output)
// ───────────────────────────────────────────────────────────────

export interface EnhancedSigmaContent {
  council: Record<AgentName, string>;
  
  // NEW: Conflict documentation
  conflicts?: ConflictRecord[];
  
  // NEW: Truth spectrum from Omega
  truthSpectrum?: TruthSpectrum;
  
  // NEW: Wisdom gained
  wisdomGained?: string;
  
  // NEW: Meta-reflection from Sigma
  metaReflection?: {
    qualityScore: number;       // 0-100
    confidence: number;         // 0-100
    whatIWishIKnew?: string;
  };
  
  finalOutput: string;
  groundingSources?: GroundingSource[];
}

// ───────────────────────────────────────────────────────────────
// SYSTEM CONFIGURATION TYPES
// ───────────────────────────────────────────────────────────────

export type OutputLength = 'short' | 'medium' | 'long';
export type VoiceDialect = 'standard' | 'egyptian' | 'gulf' | 'levantine' | 'maghrebi';
export type Theme = 'sigma-dark' | 'sky' | 'light' | 'crimson-night' | 'evergreen';
export type Emotion = 'neutral' | 'amused' | 'thoughtful' | 'serious' | 'cheerful' | 'empathetic' | 'authoritative' | 'angry' | 'provocative' | 'laughing' | 'crying' | 'intimate' | 'sarcastic' | 'hesitant';
export type VoiceName = 'kore' | 'puck' | 'charon' | 'zephyr';

// ───────────────────────────────────────────────────────────────
// MESSAGE & SESSION TYPES
// ───────────────────────────────────────────────────────────────

export interface GroundingSource {
  title: string;
  uri: string;
}

// Updated to support enhanced Sigma content
export type MessageContent = string | EnhancedSigmaContent | null;

export interface Message {
  id: string;
  sessionId: string;
  sender: 'user' | 'sigma';
  content: MessageContent;
  isGrounded?: boolean;
  animate?: boolean;
  spokesperson?: AgentName;
  
  // NEW: Track if this message generated conflicts
  hasConflicts?: boolean;
  
  // NEW: Track wisdom contribution
  wisdomContribution?: string;
}

export interface Session {
  id: string;
  name: string;
  createdAt: number;
  pinned?: boolean;
  
  // NEW: Session-level wisdom accumulation
  wisdomLibrary?: WisdomLibrary;
  
  // NEW: Total conflicts resolved in this session
  conflictsResolved?: number;
}

// ───────────────────────────────────────────────────────────────
// LIVE AGENT STATUS (Enhanced)
// ───────────────────────────────────────────────────────────────

export type AgentStatus = 
  | 'idle'      // Not processing
  | 'active'    // Currently thinking
  | 'flagged'   // Raised a concern (e.g., Omega flagged something)
  | 'conflict'  // In disagreement with another agent (NEW!)
  | 'resolved'  // Was in conflict, now resolved (NEW!)
  | 'error';    // Processing error

export interface LiveAgentStatus {
  key: AgentName;
  status: AgentStatus;
  intensity: number; // 0-100%
  
  // NEW: Show what agent is thinking about (optional)
  currentFocus?: string;
  
  // NEW: If in conflict, with whom?
  conflictWith?: AgentName[];
}

// ───────────────────────────────────────────────────────────────
// COMMAND SYSTEM
// ───────────────────────────────────────────────────────────────

export interface Command {
  name: string;
  description: string;
  
  // NEW: Category for better organization
  category?: 'system' | 'analysis' | 'debug' | 'wisdom';
}

// ───────────────────────────────────────────────────────────────
// SYSTEM STATUS (Enhanced)
// ───────────────────────────────────────────────────────────────

export type SystemStatusType = 
  | 'idle'
  | 'thinking'
  | 'resolving-conflict'  // NEW!
  | 'consulting-omega'    // NEW!
  | 'awaiting-h-judgment' // NEW!
  | 'synthesizing'        // NEW!
  | 'error'
  | 'truth'
  | 'orchestrating';

export interface SystemStatus {
  text: string;
  type: SystemStatusType;
  
  // NEW: Show which agents are involved
  activeAgents?: AgentName[];
  
  // NEW: Progress indicator for long operations
  progress?: number; // 0-100
}

// ───────────────────────────────────────────────────────────────
// BACKUP & EXPORT
// ───────────────────────────────────────────────────────────────

export interface BackupData {
  sessions: Session[];
  messages: Message[];
  
  // NEW: Include accumulated wisdom
  globalWisdom?: WisdomLibrary;
  
  // NEW: Metadata
  exportedAt: number;
  version: string; // e.g., "2.0"
}

// ───────────────────────────────────────────────────────────────
// ADVANCED ANALYTICS (Optional - for future use)
// ───────────────────────────────────────────────────────────────

export interface ConflictStatistics {
  totalConflicts: number;
  byType: Record<ConflictType, number>;
  byResolution: Record<ResolutionStrategy, number>;
  mostConflictingPair: [AgentName, AgentName];
}

export interface SessionAnalytics {
  messageCount: number;
  conflictsResolved: number;
  averageResponseTime: number;
  truthLevelDistribution: Record<TruthLevel, number>;
  wisdomEvolution: string[]; // Timeline of wisdom gained
}

// ───────────────────────────────────────────────────────────────
// TYPE GUARDS (Utility functions for type checking)
// ───────────────────────────────────────────────────────────────

export function isEnhancedSigmaContent(content: MessageContent): content is EnhancedSigmaContent {
  return (
    content !== null &&
    typeof content === 'object' &&
    'council' in content &&
    'finalOutput' in content
  );
}

export function hasConflicts(content: MessageContent): boolean {
  return isEnhancedSigmaContent(content) && 
         content.conflicts !== undefined && 
         content.conflicts.length > 0;
}

export function hasTruthSpectrum(content: MessageContent): boolean {
  return isEnhancedSigmaContent(content) && 
         content.truthSpectrum !== undefined;
}

export function hasWisdom(content: MessageContent): boolean {
  return isEnhancedSigmaContent(content) && 
         content.wisdomGained !== undefined;
}