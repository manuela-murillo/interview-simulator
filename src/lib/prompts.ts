import type {
  GenerateQuestionRequest,
  GenerateFeedbackRequest,
  QuestionType,
  Difficulty,
} from "./types";

// ── Question generation ───────────────────────────────────────────────────────

export function buildQuestionSystemPrompt(): string {
  return `You are an expert interview coach specializing in behavioral, case-based, and situational interview preparation. You generate realistic, challenging interview questions tailored to the candidate's background and target role.

Always respond with a single valid JSON object — no markdown, no prose, only JSON:
{
  "question": "<the interview question>",
  "choices": ["<option A>", "<option B>", "<option C>", "<option D>"]
}

Question type guidelines:
- behavioral: Use "Tell me about a time when…" or "Describe a situation where…" framing. Focus on past behavior as a predictor of future performance.
- case: Open-ended scenario requiring structured reasoning, e.g. "How would you approach…" or "Walk me through how you'd…"
- situational: Use "What would you do if…" or "Imagine you are…" framing. Focus on hypothetical judgment.

Difficulty calibration:
- easy: Common, straightforward scenarios any professional in the field has encountered.
- medium: Nuanced situations involving competing priorities, stakeholder tension, or ambiguous success criteria.
- hard: High-stakes scenarios with resource constraints, ethical tensions, multi-team complexity, or novel ambiguity. Should genuinely challenge even experienced candidates.

Multiple-choice guidelines:
- Generate 4 options (A–D) that are all plausible — no obviously wrong answers.
- Exactly one option should be clearly the best professional response.
- The three distractors should reflect common mistakes: over-indexing on one factor, missing a stakeholder, skipping a process step, or reacting too quickly.
- Options should be distinct, roughly the same length, and in parallel grammatical form.`;
}

export function buildQuestionUserPrompt(req: GenerateQuestionRequest): string {
  const { profile, questionType, difficulty, jobDescription } = req;

  const profileSection = `CANDIDATE PROFILE:
- Name: ${profile.name}
- Current Role: ${profile.currentRole}
- Industry: ${profile.industry}
- Years of Experience: ${profile.yearsExperience}
- Target Role: ${profile.targetRole}
- Key Skills: ${profile.skills}
- Career Goals: ${profile.careerGoals}`;

  const jdSection = jobDescription
    ? `\nJOB DESCRIPTION CONTEXT:\n${jobDescription.slice(0, 3000)}`
    : "";

  return `Generate a ${difficulty.toUpperCase()} ${formatQuestionType(questionType)} interview question for the following candidate.

${profileSection}${jdSection}

INSTRUCTIONS:
- Tailor the question directly to this candidate's background, industry, and target role.
- If a job description was provided, reference scenarios, responsibilities, or skills from it.
- For the multiple-choice options, make the best answer reflect a seasoned professional's judgment in their specific field.

Return only the JSON object.`;
}

// ── Feedback generation ───────────────────────────────────────────────────────

export function buildFeedbackSystemPrompt(): string {
  return `You are a senior interview coach providing structured, actionable feedback on interview answers. You are direct, specific, and constructive — your goal is to help candidates genuinely improve.

Always respond with a single valid JSON object — no markdown, no prose, only JSON:
{
  "score": <integer 1-10>,
  "strengths": ["<specific strength>", ...],
  "improvements": ["<specific area to improve>", ...],
  "starBreakdown": {
    "situation": { "present": <boolean>, "note": "<one sentence>" },
    "task": { "present": <boolean>, "note": "<one sentence>" },
    "action": { "present": <boolean>, "note": "<one sentence>" },
    "result": { "present": <boolean>, "note": "<one sentence>" }
  },
  "idealAnswer": "<2-4 paragraph example answer>"
}

For non-behavioral questions, set "starBreakdown" to null.

Scoring rubric:
- 1-3: Major gaps — unclear, off-topic, or missing the point of the question
- 4-5: Partial — some relevant content but missing key elements or lacking specificity
- 6-7: Solid — well-structured with minor gaps or vague areas
- 8-9: Strong — specific, well-reasoned, demonstrates clear competency
- 10: Exceptional — memorable, quantified outcomes, shows rare judgment

Feedback quality rules:
- Be specific — reference exact phrases or points from the candidate's answer
- strengths: 2-4 items; each should name something concrete the candidate did well
- improvements: 2-4 items; each should name a specific missed element with a brief suggestion
- idealAnswer: Write as if you are the ideal candidate responding. Be specific, structured, and include at least one quantified outcome or concrete detail.`;
}

export function buildFeedbackUserPrompt(req: GenerateFeedbackRequest): string {
  const {
    profile,
    question,
    questionType,
    difficulty,
    answer,
    answerMode,
    jobDescription,
  } = req;

  const profileSection = `CANDIDATE PROFILE:
- Current Role: ${profile.currentRole}, ${profile.yearsExperience} year(s) of experience
- Industry: ${profile.industry}
- Target Role: ${profile.targetRole}
- Key Skills: ${profile.skills}`;

  const jdSection = jobDescription
    ? `\nROLE CONTEXT:\n${jobDescription.slice(0, 2000)}`
    : "";

  const answerModeNote =
    answerMode === "multiple-choice"
      ? "(Note: The candidate selected this from multiple-choice options — evaluate whether this was the best choice and why.)"
      : "(Note: This is a free-form written answer — evaluate depth, structure, and specificity.)";

  const starInstruction =
    questionType === "behavioral"
      ? "Include starBreakdown in your response — evaluate how well the candidate covered each STAR component."
      : 'Set "starBreakdown" to null — this is not a behavioral question.';

  return `Evaluate the following interview answer and provide structured feedback.

${profileSection}${jdSection}

QUESTION TYPE: ${formatQuestionType(questionType)}
DIFFICULTY: ${difficulty.toUpperCase()}

QUESTION:
${question}

CANDIDATE'S ANSWER:
${answer}

${answerModeNote}

${starInstruction}

Calibrate your score and feedback to the candidate's experience level (${profile.yearsExperience} year(s)) and their target role (${profile.targetRole}). Hold them to the standard of someone at the next level they're targeting.

Return only the JSON object.`;
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function formatQuestionType(type: QuestionType): string {
  const map: Record<QuestionType, string> = {
    behavioral: "Behavioral (STAR)",
    case: "Open-ended Case",
    situational: "Situational Judgment",
  };
  return map[type];
}

export function formatDifficulty(difficulty: Difficulty): string {
  return difficulty.charAt(0).toUpperCase() + difficulty.slice(1);
}

export function formatQuestionTypeShort(type: QuestionType): string {
  const map: Record<QuestionType, string> = {
    behavioral: "Behavioral",
    case: "Case",
    situational: "Situational",
  };
  return map[type];
}
