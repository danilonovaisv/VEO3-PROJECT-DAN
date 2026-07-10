# Frontend Guidelines - VEO3 Project

Este documento define as diretrizes estritas para o desenvolvimento da interface Next.js de orquestração do VEO3.

## Diretrizes de Arquitetura Next.js
*   **App Router:** Todas as rotas do aplicativo devem ser desenvolvidas sob o diretório `src/app`.
*   **Server vs Client Components:**
    *   Mantenha os componentes como Server Components por padrão.
    *   Use `'use client'` apenas quando necessitar de hooks de estado (`useState`, `useEffect`), hooks de navegação do cliente, ou animações dinâmicas do Framer Motion.
    *   Chamadas diretas a APIs externas e gerenciamento de chaves secretas (como `VEO_API_KEY`) devem ser isolados em Server Components ou Next.js Route Handlers (`src/app/api/veo3/route.ts`).
*   **TypeScript:** Tipagem estrita é obrigatória. Não use `any`.

## Estilização & UI/UX
*   **Tailwind CSS:** Toda a interface deve utilizar classes utilitárias do Tailwind. Evite estilos em linha ou ad-hoc.
*   **Aspect Ratio:** O dashboard de visualização de Reels deve focar no layout vertical, utilizando a proporção `aspect-[9/16]`.
*   **Animações:** Use Framer Motion para animações fluidas na entrada/saída de componentes e loaders de esqueleto.
