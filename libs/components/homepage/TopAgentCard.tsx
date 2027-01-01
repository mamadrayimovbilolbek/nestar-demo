import { Stack } from "@mui/material";
import Link from "next/link";

export default function TopAgentCard() {
  return (
    <Link href="/agent">
      <Stack className="top-agent-card">
        <img src="/img/profile/girl.svg" alt="" />
        <strong>Jane Kim</strong>
        <span>Real Estate Agent</span>
      </Stack>
    </Link>
  );
}
