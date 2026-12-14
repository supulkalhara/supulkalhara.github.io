/**
 * Ask Supul's AI
 *
 * A local, rule-based assistant. No network calls, every answer is derived from
 * the same content published on this page. Intents are scored rather than matched
 * in a fixed if-chain, so a question like "what projects has he worked on?" is not
 * captured by the word "work".
 */

(function () {
  'use strict';

  var kb = {
    name: 'Supul Pushpakumara',
    positioning: 'ML systems researcher and AI platform engineer working on LLM serving, sovereign AI and Kubernetes',
    company: 'IFS R&D International',
    role: 'Senior Data Scientist',
    since: 'June 2024',
    location: 'Sri Lanka',
    email: 'supul9229kalhara@gmail.com',
    phone: '+94 71 518 0267',
    linkedin: 'https://www.linkedin.com/in/supul-pushpakumara',
    github: 'https://github.com/supulkalhara',
    medium: 'https://medium.com/@supul9229kalhara',
    cv: 'assets/cv/Supul-Pushpakumara-CV.pdf',
    paper: 'https://www.researchsquare.com/article/rs-6976719/v1',
    aether: 'https://github.com/supulkalhara/agent-ops',
    lidlens: 'https://github.com/supulkalhara/lidlens.ai',
    litellmPr: 'https://github.com/BerriAI/litellm/pull/29689',
    postAgent: 'https://medium.com/@supul9229kalhara/i-built-an-agent-security-gateway-here-are-the-three-threat-models-its-actually-for-39fb6d6c52a6',
    postFinance: 'https://medium.com/@supul9229kalhara/i-built-a-privacy-first-ai-finance-dashboard-that-reads-my-bank-statements-so-i-dont-have-to-2441eb987833'
  };

  /* ------------------------------------------------------------------
   * Intents. First match wins on ties, so specific topics are declared
   * before the general ones.
   * ---------------------------------------------------------------- */
  var intents = [
    {
      id: 'greeting',
      re: [/^\s*(hi|hello|hey|yo|greetings|howdy)\b/],
      answer: function () {
        return 'Hello. I answer questions about Supul, an **' + kb.positioning +
          '** at ' + kb.company + '.\n\nTry: *the AI gateway work*, *sovereign and self-hosted AI*, ' +
          '*LLM observability*, or *what he has built*.';
      }
    },

    {
      id: 'contact',
      re: [/contact|email|e-mail|reach out|get in touch|phone|linkedin|\bcv\b|resume|available|relocat/],
      answer: function () {
        return 'How to reach Supul:\n\n' +
          '**Email** ' + kb.email + '\n' +
          '**LinkedIn** [supul-pushpakumara](' + kb.linkedin + ')\n' +
          '**GitHub** [supulkalhara](' + kb.github + ')\n' +
          '**Writing** [Medium](' + kb.medium + ')\n' +
          '**CV** [PDF, 2026](' + kb.cv + ')\n' +
          '**Phone** ' + kb.phone + '\n\n' +
          'He is based in ' + kb.location + ' and open to relocation.';
      }
    },

    {
      id: 'sovereign',
      re: [/sovereign|air.?gap|self.?host|on.?prem|data residency|gpu|vllm|qwen|gpt-oss|open.?weight|in.?tenant|egress/],
      answer: function () {
        return 'Sovereign and self-hosted AI is a large part of the current role:\n\n' +
          '**The deployment path** is region-scoped and air-gapped-capable, with inference, ' +
          'embeddings and telemetry all resolving inside the tenant and zero public-cloud egress. ' +
          'That is what unblocks customers with data-residency constraints.\n\n' +
          '**The serving side** runs GPU node pools on AKS hosting open-weight models such as ' +
          'Qwen3 and gpt-oss behind the internal gateway, so there is no hard dependency on ' +
          'external LLM APIs. vLLM is in pilot as the serving engine, for continuous batching and ' +
          'PagedAttention.\n\n' +
          '**The planning input** was a cross-region Azure AI divergence analysis covering ' +
          'geo-scoped services and staggered model rollouts, which produced the regional ' +
          'compatibility matrix now used for sovereign deployment planning.';
      }
    },

    {
      id: 'gateway',
      re: [/gateway|litellm|routing|router|provider|failover|apisix|bifrost|apim|promoter|intelligent/],
      answer: function () {
        return 'The AI gateway is the centre of his work:\n\n' +
          'He benchmarked four gateways, LiteLLM, Bifrost, APISIX and Azure APIM, on performance, ' +
          'cost, observability and operability, then productionised **LiteLLM across eight or more ' +
          'LLM providers** with intelligent routing, automatic failover and per-team cost tracking.\n\n' +
          'Production traffic moved off direct Azure OpenAI endpoints onto the internal gateway ' +
          'with **zero downtime**, using Kubernetes ServiceAccount JWT auth through a Go authz ' +
          'adapter, Helm-gated External Secrets and a declarative routing ConfigMap.\n\n' +
          'On top of that sits an **adaptive workload promoter**: a state machine that shifts ' +
          'repeat request shapes from commercial API models onto self-hosted GPU models for bulk ' +
          'OCR, rerank and batch inference. He redesigned its routing signal from quality-scored ' +
          'to throughput-based, because with fixed GPU capacity queue depth, not output quality, ' +
          'is what binds cost and latency SLAs.';
      }
    },

    {
      id: 'observability',
      re: [/observab|monitor|langfuse|opentelemetry|otel|telemetry|tracing|prometheus|grafana|finops|cost track|mttd|elastic/],
      answer: function () {
        return 'LLM observability, built on the GenAI semantic conventions:\n\n' +
          '• **OpenTelemetry** instrumentation with gen_ai spans carrying token and cost attributes\n' +
          '• A single **OTel Collector** pipeline fanning out to Prometheus, Elasticsearch and Langfuse\n' +
          '• **Langfuse** in production for request-level prompt and response tracing, session views, ' +
          'and cost attribution per team, model and product\n' +
          '• **Prometheus and Grafana** SLA dashboards covering p50, p95 and p99 latency, throughput ' +
          'and error rates, adopted by four or more product teams\n' +
          '• Billing metrics streamed through **Redpanda Kafka**\n\n' +
          'Distributed tracing cut mean time to detect from roughly two hours to under fifteen minutes.';
      }
    },

    {
      id: 'serving',
      re: [/kserve|seldon|model serving|cold start|inference|autoscal|predictive|serving/],
      answer: function () {
        return 'Model serving:\n\n' +
          'He migrated **more than ten ML services from Seldon to KServe**, cutting cold start from ' +
          'about 45 seconds to about 12 seconds, adding GPU autoscaling and standardising inference ' +
          'contracts platform-wide.\n\n' +
          'The services behind them are Python microservices with versioned API contracts and ' +
          'distroless images, roughly 75% smaller, deploying to AKS with zero downtime at p95 ' +
          'inference under 200 ms.';
      }
    },

    {
      id: 'agentic',
      re: [/agent|langgraph|\bmcp\b|multi.?agent|aether|tool poison|confused deputy|guardrail|llm guard/],
      answer: function () {
        return '**AgentOps** (formerly AetherWall) is his open-source governance gateway for ' +
          'agent-to-agent and agent-to-tool traffic. Agents calling other agents is an unguarded east-west network: no ' +
          'identity, no payload inspection, no policy.\n\n' +
          'It is built against three specific threat models rather than general anxiety: **tool ' +
          'poisoning**, where instructions hide in an MCP tool description the model reads and the ' +
          'reviewer does not; the **confused deputy** in its multi-agent form; and **topology ' +
          'itself**, where agents coordinate covertly through channels no per-agent guardrail sees.\n\n' +
          'Five phases: a governance gate (auth, kill switch, allow-lists, rate limits, spend caps), ' +
          'verification through LLM Guard, a LangGraph council that keeps reviewers separate from the ' +
          'primary agent (rule-based nodes today, LLM reviewers planned), a human-approval queue, and ' +
          'routing through APISIX. Every decision lands in a Qdrant audit trail, and the code has 124 ' +
          'tests in CI.\n\n' +
          '[Repository](' + kb.aether + ') · [Write-up on Medium](' + kb.postAgent + ')';
      }
    },

    {
      id: 'writing',
      re: [/writ(e|es|ing|ten)|article|blog|medium|wrote|post|publish|author/],
      answer: function () {
        return 'Supul writes on agentic AI security and LLM gateway architecture:\n\n' +
          '**[I Built an Agent Security Gateway. Here Are the Three Threat Models It\'s Actually ' +
          'For.](' + kb.postAgent + ')**\nMay 2026. Tool poisoning, the multi-agent confused deputy, ' +
          'and topology as the attack surface, each mapped to a stage of the AetherWall pipeline.\n\n' +
          '**[I Built a Privacy-First AI Finance Dashboard That Reads My Bank Statements So I Don\'t ' +
          'Have To](' + kb.postFinance + ')**\nMarch 2026. How Groq, LLM Guard, Ollama, ChromaDB, Prefect ' +
          'and Next.js came together so personal data is anonymised before any text reaches a cloud model.\n\n' +
          'He also has an open pull request adding ECS structured logging to LiteLLM: ' +
          '[PR #29689](' + kb.litellmPr + ').';
      }
    },

    {
      id: 'privacy',
      re: [/lidlens|privacy|finance|bank|statement|pdf|prefect|chromadb|ollama|groq/],
      answer: function () {
        return '**LidLens.ai** is a privacy-first AI finance platform. Every personal finance app ' +
          'wants your bank login, and none of them support Sri Lankan banks anyway, where statements ' +
          'arrive as password-protected PDFs with a different password scheme per card.\n\n' +
          'It is a five-stage Prefect flow triggered by a directory watcher: unlock the PDF, extract ' +
          'transactions on Groq with LLM Guard anonymising every prompt and response (a local Ollama ' +
          'model takes over if the API fails), validate, convert, then index into ChromaDB.\n\n' +
          'It ships two ways from one codebase: an all-in-one container for a laptop, and a ' +
          'Kubernetes sidecar deployment with an ingress-restricting NetworkPolicy and Crossplane-managed ' +
          'infrastructure.\n\n' +
          '[Repository](' + kb.lidlens + ') · [Write-up on Medium](' + kb.postFinance + ')';
      }
    },

    {
      id: 'research',
      re: [/research|paper|sinfund|sinocr|sinhala|\bocr\b|dataset|benchmark|academic|thesis|multilingual/],
      answer: function () {
        return '**SinFUND & SinOCR**, benchmarks for Sinhala handwritten OCR and template-free form ' +
          'understanding, supervised by Dr. Thanuja Ambegoda between July 2023 and January 2024.\n\n' +
          'Sinhala is spoken by over 20 million people and had effectively no public benchmarks for ' +
          'document understanding, so the contribution is the data itself:\n\n' +
          '• **SinFUND**, 100 annotated Sinhala forms with bounding boxes, transcriptions and semantic labels\n' +
          '• **SinOCR**, 100,000 printed-text images in 200 Sinhala fonts, plus 1,135 handwritten images\n\n' +
          'Baselines cover OCR, where a TrOCR-style model reached a handwritten character error rate of ' +
          '0.53 against 0.75 for Google Cloud Vision, and form understanding with LiLT and XLM-R.\n\n' +
          'Supul designed the system architecture, built the proof-of-concept models for both stages and ' +
          'integrated them into one pipeline. The paper is a preprint under review, with Supul as third ' +
          'of four authors.\n\n[Read the paper](' + kb.paper + ')';
      }
    },

    {
      id: 'kubernetes',
      re: [/kubernetes|k8s|\baks\b|cluster|docker|container|helm|keda|devops|deploy|tekton|argocd|terraform|crossplane|iac/],
      answer: function () {
        return 'Kubernetes is the substrate for everything:\n\n' +
          '**Clusters** AKS on Azure with GPU node pools, packaged with Helm, autoscaled with KEDA\n' +
          '**Serving** KServe with GPU autoscaling\n' +
          '**Delivery** Tekton, ArgoCD for GitOps, Terraform and Crossplane for infrastructure as code\n' +
          '**Images** Docker with multi-stage builds and distroless bases, roughly 75% smaller\n' +
          '**Identity** Kubernetes ServiceAccount JWT auth and zero-trust NetworkPolicy\n\n' +
          'He rebuilt the AI business unit dev environment IaC, taking provisioning from about an ' +
          'hour to under ten minutes and returning roughly 100 engineering hours a month, and cut ' +
          'monthly cluster cost about 30%.';
      }
    },

    {
      id: 'projects',
      re: [/project|built|build|side.?project|case stud|portfolio|open source|github|repo/],
      answer: function () {
        return 'What Supul has built outside the day job:\n\n' +
          '**AgentOps** (formerly AetherWall), an open-source governance gateway for agent traffic. ' +
          'FastAPI, LangGraph, LLM Guard, Qdrant and APISIX, with 124 tests in CI.\n\n' +
          '**LidLens.ai**, a privacy-first AI finance platform. Five-stage Prefect pipeline with ' +
          'LLM Guard anonymisation, Groq extraction with a local Ollama fallback, and a ChromaDB index.\n\n' +
          '**PACMAN**, a personal AI operating system with zero runtime dependencies where Markdown ' +
          'is the source of truth.\n\n' +
          '**Trading Intelligence**, multi-agent signal research that grades its own past calls and ' +
          'keeps live trading blocked in code until the scorecard proves an edge.\n\n' +
          'Plus an upstream contribution adding ECS structured logging to LiteLLM, and earlier ' +
          'applied ML work including Safe TakeOff, Customer Churn Prediction and ChallengerX.';
      }
    },

    {
      id: 'experience',
      re: [/experience|\bifs\b|\bcml\b|career|job|employ|work(ed|ing)? (at|for)|current role|history|mentor|leadership/],
      answer: function () {
        return '**' + kb.company + '**, ' + kb.role + ', ' + kb.since + ' to present.\n' +
          'He owns the AI gateway and MLOps layer behind more than ten AI services on AKS. Five ' +
          'tracks: sovereign and self-hosted AI, the gateway and intelligent routing, LLM ' +
          'observability and FinOps, model serving on KServe, and platform and developer ' +
          'experience. He also mentors four junior engineers and drives cross-team MLOps standards ' +
          'across the AI business unit.\n\n' +
          '**CML Insight**, ML and Software Engineer, January to October 2023.\n' +
          'GCP ML data pipelines on Airflow, led the migration from Airflow to Dagster, ran Kubeflow ' +
          'and Kubernetes ML workflows across three or more models, and built full-stack features in ' +
          'React.js, Python, Go, Keycloak SSO and PostgreSQL.\n\n' +
          'Ask about *the gateway*, *sovereign AI* or *observability* for the detail.';
      }
    },

    {
      id: 'education',
      re: [/education|universit|degree|stud(y|ied)|school|academic|cgpa|\bgpa\b|moratuwa|graduat|royal college/],
      answer: function () {
        return '**BSc Engineering (Hons), Computer Science and Engineering**\n' +
          'University of Moratuwa, 2020 to 2024\n' +
          'CGPA 3.85 / 4.2, First Class Honours, Data Science and Engineering stream. Dean\'s List in ' +
          'four of eight semesters, and an A+ for the final-year research project.\n\n' +
          '**GCE Advanced Level, Physical Science**\n' +
          'Royal College, Colombo 07. Z-score 2.03 in Mathematics, Physics and Chemistry, and the ' +
          '2018 Class Prize.';
      }
    },

    {
      id: 'certifications',
      re: [/certif|course|coursera|training|specialization|nvidia|cuda/],
      answer: function () {
        return 'Certifications:\n\n' +
          '• Accelerated Computing in CUDA C/C++, NVIDIA\n' +
          '• Machine Learning Specialization, Coursera with Andrew Ng\n' +
          '• Deep Learning Specialization, Coursera with Andrew Ng\n' +
          '• Google Hash Code 2021';
      }
    },

    {
      id: 'skills',
      re: [/skill|stack|tech|tool|expertise|proficient|language|know how|good at|python|golang/],
      answer: function () {
        return 'Ordered by how central each layer is to his current work:\n\n' +
          '**LLM platform** LiteLLM, vLLM, intelligent routing, Azure OpenAI, self-hosted open weights, APISIX, Groq, Ollama\n' +
          '**Observability** OpenTelemetry, Langfuse, Prometheus, Grafana, Elasticsearch, Redpanda\n' +
          '**Sovereign AI** air-gapped topologies, in-tenant inference, data residency, zero-trust NetworkPolicy\n' +
          '**Serving and ML** KServe, GPU autoscaling, PyTorch, Transformers, Seldon, NLP, OCR\n' +
          '**Agentic and RAG** LangGraph, MCP, Qdrant, ChromaDB, LLM Guard, FAISS, LangChain\n' +
          '**Infrastructure** Kubernetes, AKS, Helm, Docker, Terraform, Crossplane\n' +
          '**CI/CD** Tekton, ArgoCD, Prefect, Airflow, Dagster, Kubeflow, MLflow\n' +
          '**Languages** Python and FastAPI primarily, Go for small services such as the authz adapter';
      }
    },

    {
      id: 'impact',
      re: [/achieve|accomplish|impact|result|number|metric|outcome|proud|saving|cost/],
      answer: function () {
        return 'The numbers he can point at:\n\n' +
          '**8+** LLM providers behind one gateway with routing and failover\n' +
          '**~30%** off the monthly AKS cluster bill\n' +
          '**~85%** faster incident detection, roughly two hours down to under fifteen minutes\n' +
          '**~70%** faster cold start on the Seldon to KServe migration, about 45s to about 12s\n' +
          '**~85%** faster environment provisioning, about an hour to under ten minutes, worth ' +
          'roughly 100 engineering hours a month\n' +
          '**~60%** faster Docker builds after moving ten or more repositories to uv\n\n' +
          'Most of them are platform results, which is to say other people\'s velocity and other ' +
          'people\'s bills.';
      }
    },

    {
      id: 'strengths',
      re: [/\bwhy\b|hire|recruit|interview/, /strength|unique|different|stand out|best|good fit|should we|worth/],
      answer: function () {
        return 'What separates him from a pure MLOps engineer, or a pure researcher:\n\n' +
          '**1.** He has shipped both ends: research on low-resource language document ' +
          'understanding (a preprint under review), and the production infrastructure that serves models.\n\n' +
          '**2.** He works on the expensive problems. Self-hosted GPU serving, sovereign deployment ' +
          'and routing economics are where AI platform costs are actually decided.\n\n' +
          '**3.** He builds the observability before it is asked for, which is why mean time to ' +
          'detect is measured in minutes rather than hours.\n\n' +
          '**4.** He writes and open-sources the thinking, not just the code.';
      }
    },

    {
      id: 'mindset',
      re: [/philosoph|mindset|approach|principle|believe|opinion|how does he think|reliab|maintainab/],
      answer: function () {
        return 'His framing: *I don\'t just build models. I build the systems around them.*\n\n' +
          'Seven constraints he designs against: sovereignty, cost, observability, routing, ' +
          'security, reliability and developer experience.\n\n' +
          'The underlying view is that a model is not a system. The system is the routing, the ' +
          'identity, the serving capacity, the cost attribution, and the traces that let you answer ' +
          'why it did that.';
      }
    },

    {
      id: 'location',
      re: [/where|location|based|live|country|remote|timezone/],
      answer: function () {
        return 'Supul is based in **' + kb.location + '**, working at ' + kb.company +
          ', and is open to relocation. He graduated from the University of Moratuwa, Sri Lanka\'s ' +
          'leading engineering university.';
      }
    },

    {
      id: 'who',
      re: [/who is|who's|about supul|introduce|tell me about him|summar|overview|bio/],
      answer: function () {
        return '**' + kb.name + '** is an **' + kb.positioning + '**, at ' + kb.company +
          ' since ' + kb.since + ', with 3+ years building production LLM and ML infrastructure at ' +
          'enterprise scale.\n\n' +
          'He owns the AI gateway and MLOps layer behind more than ten AI services on AKS: ' +
          'multi-provider LLM routing, sovereign and air-gapped deployment, self-hosted GPU serving, ' +
          'and LLM observability on OpenTelemetry and Langfuse.\n\n' +
          'He created AgentOps (formerly AetherWall) and LidLens.ai, co-authored the SinFUND and SinOCR Sinhala ' +
          'benchmarks, and graduated with First Class Honours from the University of Moratuwa.';
      }
    }
  ];

  function generateResponse(query) {
    var q = String(query).toLowerCase();
    var best = null;
    var bestScore = 0;

    for (var i = 0; i < intents.length; i++) {
      var score = 0;
      for (var j = 0; j < intents[i].re.length; j++) {
        if (intents[i].re[j].test(q)) score++;
      }
      if (score > bestScore) {
        bestScore = score;
        best = intents[i];
      }
    }

    if (best) return best.answer();

    return 'I can answer from what is published on this page:\n\n' +
      '• **The AI gateway** routing, failover and cost tracking across 8+ providers\n' +
      '• **Sovereign AI** air-gapped topologies and self-hosted GPU serving\n' +
      '• **Observability** OpenTelemetry, Langfuse, and how MTTD got to 15 minutes\n' +
      '• **Projects and writing** AetherWall, LidLens.ai, and the Medium articles\n' +
      '• **Research, education and how to get in touch**\n\n' +
      'Try "tell me about the AI gateway work" or "what is his experience with sovereign AI".';
  }

  /* ------------------------------------------------------------------
   * Rendering
   * ---------------------------------------------------------------- */
  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatMessage(text) {
    return escapeHtml(text)
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/\[(.+?)\]\((https?:\/\/[^\s)]+)\)/g,
               '<a href="$2" target="_blank" rel="noopener">$1</a>')
      .replace(/\n/g, '<br>');
  }

  var messages;

  function scrollToEnd() {
    messages.scrollTop = messages.scrollHeight;
  }

  function addMessage(content, isBot) {
    var row = document.createElement('div');
    row.className = 'chat-message ' + (isBot ? 'bot' : 'user');

    var avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.setAttribute('aria-hidden', 'true');
    avatar.innerHTML = '<svg class="ic" aria-hidden="true"><use href="' +
      (isBot ? '#i-sparkle' : '#i-person') + '"></use></svg>';

    var body = document.createElement('div');
    body.className = 'message-content';
    var p = document.createElement('p');

    if (isBot) {
      p.innerHTML = formatMessage(content);
    } else {
      p.textContent = content;
    }

    body.appendChild(p);

    if (isBot) {
      row.appendChild(avatar);
      row.appendChild(body);
    } else {
      row.appendChild(body);
      row.appendChild(avatar);
    }

    messages.appendChild(row);
    scrollToEnd();
  }

  function showTyping() {
    var row = document.createElement('div');
    row.className = 'chat-message bot';
    row.id = 'typingIndicator';
    row.innerHTML =
      '<div class="message-avatar" aria-hidden="true"><svg class="ic"><use href="#i-sparkle"></use></svg></div>' +
      '<div class="message-content"><div class="typing-dots"><span></span><span></span><span></span></div></div>';
    messages.appendChild(row);
    scrollToEnd();
  }

  function removeTyping() {
    var typing = document.getElementById('typingIndicator');
    if (typing) typing.remove();
  }

  function respondTo(question) {
    showTyping();
    window.setTimeout(function () {
      removeTyping();
      addMessage(generateResponse(question), true);
    }, 520 + Math.random() * 380);
  }

  function ask(question) {
    addMessage(question, false);
    respondTo(question);
  }

  /* ------------------------------------------------------------------
   * Wiring
   * ---------------------------------------------------------------- */
  function init() {
    var toggle = document.getElementById('chatbotToggle');
    var panel = document.getElementById('chatbotWindow');
    var closeBtn = document.getElementById('chatbotClose');
    var input = document.getElementById('chatInput');
    var send = document.getElementById('chatSend');
    messages = document.getElementById('chatbotMessages');

    if (!toggle || !panel || !messages) return;

    function setOpen(open) {
      panel.classList.toggle('active', open);
      toggle.classList.toggle('active', open);
      toggle.setAttribute('aria-expanded', String(open));
      if (open) {
        input.focus();
        scrollToEnd();
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(!panel.classList.contains('active'));
    });

    closeBtn.addEventListener('click', function () {
      setOpen(false);
      toggle.focus();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && panel.classList.contains('active')) {
        setOpen(false);
        toggle.focus();
      }
    });

    function handleSend() {
      var value = input.value.trim();
      if (!value) return;
      input.value = '';
      ask(value);
    }

    send.addEventListener('click', handleSend);

    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleSend();
      }
    });

    messages.addEventListener('click', function (e) {
      var btn = e.target.closest ? e.target.closest('.quick-btn') : null;
      if (!btn) return;
      ask(btn.getAttribute('data-question'));
      var actions = btn.closest('.quick-actions');
      if (actions) actions.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
