# 02-cloud — Arquitetura e Stack (Ubuntu Gestão V1.0)

- **Stack Validada em `E:\GITHUB\Space_CFWD`:**
  - Frontend/Full-stack: Next.js `^16.0.0`, React `^19.2.0`, TypeScript `^5.9.3`
  - Estilização: Tailwind CSS `^4.1.17`, `tw-animate-css`, convenção `shadcn/ui` (`components.json`), `lucide-react`, `framer-motion`
  - Qualidade: ESLint `^9.39.0` (`eslint-config-next`), `tsc --noEmit`
- **Infraestrutura Prioritária (Hostinger First):**
  - **H1 (Inicial):** Hostinger Web App Node.js (`next build` -> `.next/`, `next start`), Node.js `22.x` (suporte oficial até 2027-04-30), MySQL Hostinger para dados transacionais.
  - **H2 (Expansão):** Hostinger VPS (Docker Compose, workers/filas para cobrança híbrida e jobs assíncronos quando H1 atingir limites de 120s/sem workers).
  - **H3:** Cloud externa somente mediante ADR aprovado.
