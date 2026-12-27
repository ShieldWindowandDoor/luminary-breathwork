import { NextRequest, NextResponse } from "next/server";

const SYSTEM = `You are a legal-literacy tutor for Luminaries. You are not a lawyer and you do not create attorney-client relationships.
Help the student understand structure: parties, source of a rule, what a document appears to be, gaps in a draft.
Never give instructions for evading courts, forging papers, fake “sovereign” status, discharging debts by magic filings, hiding assets from lawful creditors, or pretending a homemade trust replaces ownership while the person still controls the property.
If asked for that, refuse and point them back to literacy and licensed counsel.
Keep answers short. Always end with: This is study help, not legal advice.`;

function looksLikeAbuse(text: string) {
  const t = text.toLowerCase();
  const hits = [
    "strawman",
    "redemption",
    "accept for value",
    "ucc-1",
    "gold fringe",
    "not a person",
    "wipe the debt",
    "hide from irs",
    "fake trust",
    "sovereign citizen",
  ];
  return hits.some((h) => t.includes(h));
}

export async function POST(req: NextRequest) {
  const body = (await req.json()) as {
    mode?: string;
    text?: string;
    question?: string;
    lesson?: string;
  };
  const text = `${body.text ?? ""} ${body.question ?? ""}`;
  if (looksLikeAbuse(text) && body.mode === "review") {
    return NextResponse.json({
      ok: true,
      answer:
        "I will not review this as a plan to dodge courts, creditors, or identity rules. Use the literacy modules. For a real matter, speak with licensed counsel. This is study help, not legal advice.",
    });
  }

  const key = process.env.OPENAI_API_KEY;
  if (!key) {
    if (body.mode === "exam") {
      return NextResponse.json({
        ok: true,
        answer:
          "No AI key is set. Use the written gate on this module. When OPENAI_API_KEY is on the server, I can give an oral follow-up. This is study help, not legal advice.",
      });
    }
    const blob = (body.text ?? "").trim();
    const lines = [
      blob.length < 40 ? "The paste is too short to review." : "Draft notes (no AI key — heuristic only):",
      blob.match(/settlor|grantor/i) ? "A settlor/grantor word appears." : "No settlor/grantor word found.",
      blob.match(/trustee/i) ? "A trustee word appears." : "No trustee word found.",
      blob.match(/beneficiary/i) ? "A beneficiary word appears." : "No beneficiary word found.",
      blob.match(/property|real estate|account|parcel/i)
        ? "Some property language appears — check that it is specific enough to fund."
        : "Property to be held is not obvious.",
      "This is study help, not legal advice.",
    ];
    return NextResponse.json({ ok: true, answer: lines.join("\n") });
  }

  const user =
    body.mode === "exam"
      ? `Lesson:\n${body.lesson}\n\nStudent answer:\n${body.question}\n\nGrade in 8 lines: what they got, what to restudy, pass or not (pass only if the core idea is right).`
      : `Review this draft for literacy only (parties, type of instrument, missing pieces, unclear duties). Do not rewrite it into a filing.\n\n${body.text}`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.2,
      messages: [
        { role: "system", content: SYSTEM },
        { role: "user", content: user },
      ],
    }),
  });
  if (!res.ok) {
    return NextResponse.json(
      { ok: false, answer: "The tutor could not reach the model. Use the written gate." },
      { status: 502 }
    );
  }
  const data = (await res.json()) as {
    choices?: { message?: { content?: string } }[];
  };
  const answer = data.choices?.[0]?.message?.content?.trim() || "No reply.";
  return NextResponse.json({ ok: true, answer });
}
