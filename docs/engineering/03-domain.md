# 03-domain — Modelo de Domínio Multi-Tenant (Ubuntu Gestão V1.0)

## Entidades Principais
- **Institution (Tenant):** raiz de isolamento (`tenant_id`), configurações de tema (`ametista` | `rubi` | `onix` | `safira` | `ambar`), modo (`light` | `dark`), plano e status.
- **Nucleus (Núcleo):** unidade física/regional vinculada a uma `Institution`.
- **User / Role:** `ADMIN_TENANT`, `INSTRUTOR`, `FINANCEIRO`, `RESPONSAVEL`, `ALUNO`.
- **Student (Aluno) & Guardian (Responsável):** vínculo N:N com controle de menoridade e consentimento LGPD.
- **ClassGroup (Turma) & Attendance (Frequência):** grade horária por núcleo e registro de presença.
- **Graduation (Graduação):** cordas/níveis configuráveis por `tenant_id` e histórico de graduação do aluno.
- **FinancialPlan / Invoice / Payment (Cobrança Híbrida):** mensalidades, taxas de eventos/batizado, conciliação e `idempotency_key`.

## Invariantes
1. Toda entidade de negócio pertence a exatamente um `tenant_id`.
2. Nenhuma query ou mutação pode cruzar `tenant_id` diferente do token autenticado.
3. Exclusão de dados pessoais segue retenção legal e anonimização LGPD.
