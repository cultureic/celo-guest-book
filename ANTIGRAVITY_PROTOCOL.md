# 🧠 AI Agentic Development Protocol
## Stack: Next.js + Supabase + Vercel + Solidity (Hardhat) + Celo

---

## 0. Propósito del Documento

Este documento define el **flujo obligatorio de desarrollo** para este proyecto.
Funciona como:

- Marco de trabajo agentico para IA (Antigravity)
- Sistema de control de calidad humano-IA
- Mecanismo anti-alucinación
- Fuente única de verdad del progreso del proyecto

⚠️ **Toda contribución generada por IA debe seguir este protocolo.**
⚠️ **Ningún código se considera válido hasta ser verificable.**

---

## 1. Principios Fundamentales

### 1.1 Desarrollo Agentico Responsable
- La IA **propone**, el humano **verifica**
- La IA **no asume configuraciones**
- Todo lo que no esté explícito se marca como `UNKNOWN`

### 1.2 Ingestión de Contexto y Anti-Alucinación
La IA debe:
- Declarar qué sabe
- Declarar qué asume
- Declarar qué no sabe
- Sugerir cómo verificar cada paso

### 1.3 Mejora Cuantitativa por Iteración
Cada iteración debe:
- Reducir ambigüedad
- Aumentar precisión técnica
- Reutilizar contexto previo
- Dejar rastros verificables (commits, tests, logs)

---

## 2. Stack Oficial (No Negociable)

- **Frontend:** Next.js (App Router)
- **Backend:** Supabase (Postgres + Auth + Edge Functions si aplica)
- **Infra:** Vercel
- **Smart Contracts:** Solidity
- **Tooling:** Hardhat
- **Network:** Celo
- **IDE Agentico:** Antigravity

⚠️ No se introducen nuevas tecnologías sin una sección explícita de justificación.

---

## 3. Gestión de Variables de Entorno

- Todos los valores de `.env` serán proporcionados por el equipo humano
- La IA **nunca inventa valores**
- La IA solo puede:
  - Referenciar nombres de variables
  - Indicar cuándo son necesarias
  - Explicar su propósito

Ejemplo válido:
```txt
NEXT_PUBLIC_SUPABASE_URL=PROVIDED_BY_TEAM
```

---

## 4. Fases del Proyecto

### Fase 0 – Contexto y Alcance

* Objetivo del producto
* Suposiciones explícitas
* Riesgos técnicos conocidos
* Dependencias externas

📌 **Salida obligatoria:** Documento de alcance verificado

---

### Fase 1 – Arquitectura

* Diagrama lógico (frontend / backend / blockchain)
* Flujos de datos
* Puntos de fallo
* Límites de responsabilidad entre capas

📌 **Salida obligatoria:** Arquitectura aprobada

---

### Fase 2 – Smart Contracts (Celo)

* Diseño antes de código
* Interfaces claras
* Eventos definidos
* Consideraciones de gas
* Riesgos de seguridad documentados

Reglas:

* No deploy sin tests
* No tests sin casos borde
* No casos borde sin justificación

📌 **Salida obligatoria:**

* Contratos compilando
* Tests pasando
* Deploy reproducible con Hardhat

---

### Fase 3 – Backend (Supabase)

* Esquema de base de datos
* Políticas RLS explícitas
* Funciones críticas documentadas
* Relación con contratos (si aplica)

📌 **Salida obligatoria:**

* Migraciones versionadas
* Queries verificables
* Seguridad validada

---

### Fase 4 – Frontend (Next.js)

* UI desacoplada de lógica
* Estados bien definidos
* Manejo explícito de loading / error
* Integración segura con Supabase y contratos

📌 **Salida obligatoria:**

* Flujos funcionales
* Manejo de errores real
* UX mínima aceptable

---

### Fase 5 – Integración Total

* Frontend ↔ Backend
* Frontend ↔ Blockchain
* Manejo de fallos de red
* Estados inconsistentes documentados

📌 **Salida obligatoria:** MVP funcional

---

## 5. Disciplina de Control de Versiones (Modo Militar)

### Reglas de Commit

* Un commit = una unidad lógica
* Código probado antes de commitear
* Mensajes claros y rastreables

Formato:

```txt
[type]: descripción clara

contexto:
- qué problema resuelve
- qué se verificó
```

Ejemplos de `type`:

* feat
* fix
* refactor
* test
* docs
* infra

### Git Stash

* Usar stash para experimentos
* Nunca mezclar features con fixes
* Limpiar stashes regularmente

---

## 6. Protocolo Anti-Alucinación

Antes de entregar cualquier output, la IA debe incluir:

### 6.1 Declaración de Confianza

* ✅ Confirmado
* ⚠️ Parcialmente confirmado
* ❌ No confirmado

### 6.2 Checklist de Verificación Humana

* Archivos a revisar
* Comandos a ejecutar
* Resultados esperados

---

## 7. Registro de Progreso

Cada iteración debe actualizar:

```md
## Progreso Actual
- Fase:
- Estado:
- Bloqueadores:
- Próximo paso verificable:
```

---

## 8. Regla Final

> Si algo “parece correcto” pero no puede verificarse,
> **se considera incorrecto**.

---

# 🧩 Template de Prompt para Antigravity

El template oficial se encuentra en `PROMPT_TEMPLATE.md`.
**Úsalo obligatoriamente en cada iteración.**

[Ver PROMPT_TEMPLATE.md](./PROMPT_TEMPLATE.md)
