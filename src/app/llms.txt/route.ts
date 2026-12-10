import { buildLlmsTxt, llmsTxtContentType } from "@/data/llms-txt";

export const dynamic = "force-static";

export function GET() {
  return new Response(buildLlmsTxt(), {
    headers: { "Content-Type": llmsTxtContentType },
  });
}
