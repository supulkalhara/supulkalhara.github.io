/**
 * Ask Supul's AI
 *
 * A local, rule-based assistant. No network calls — every answer is derived from
 * the same content published on this page. Intents are scored rather than matched
 * in a fixed if-chain, so a question like "what projects has he worked on?" is not
 * captured by the word "work".
 */

(function () {
  'use strict';

  var kb = {
    name: 'Supul Pushpakumara',
    positioning: 'AI Engineer working across AI infrastructure and MLOps',
    company: 'IFS R&D International',
    role: 'Data Scientist',
    since: 'June 2024',
    location: 'Sri Lanka',
    email: 'supul9229kalhara@gmail.com',
    phone: '+94 71 518 0267',
    linkedin: 'https://www.linkedin.com/in/supul-pushpakumara-323a38151',
    github: 'https://github.com/supulkalhara',
    cv: 'https://github.com/supulkalhara/cv/raw/main/Supul%20Pushpakumara%20-%20CV%202026.pdf',
    paper: 'https://www.researchsquare.com/article/rs-6976719/v1'
  };

  /* ------------------------------------------------------------------
   * Intents — first match wins on ties, so specific topics are declared
   * before the general ones.
   * ---------------------------------------------------------------- */
  var intents = [
    {
      id: 'greeting',
      re: [/^\s*(hi|hello|hey|yo|greetings|howdy)\b/],
      answer: function () {
        return 'Hello. I answer questions about Supul — an **' + kb.positioning +
          '** at ' + kb.company + '.\n\nTry: *what has he built*, *his Kubernetes experience*, ' +
          '*the AI platform work*, or *his research*.';
      }
    },

    {
      id: 'contact',
      re: [/contact|email|e-mail|reach|hire him|get in touch|phone|linkedin|github|cv|resume|available/],
      answer: function () {
        return 'How to reach Supul:\n\n' +
          '**Email** — ' + kb.email + '\n' +
          '**LinkedIn** — [supul-pushpakumara](' + kb.linkedin + ')\n' +
          '**GitHub** — [supulkalhara](' + kb.github + ')\n' +
          '**CV** — [PDF, 2026](' + kb.cv + ')\n' +
          '**Phone** — ' + kb.phone + '\n\n' +
          'He is most interested in conversations about putting models into production.';
      }
    },

    {
      id: 'research',
      re: [/research|paper|publi|sinfund|sinocr|sinhala|\bocr\b|dataset|benchmark|academic|thesis/],
      answer: function () {
        return '**SinFUND & SinOCR** — benchmarks for Sinhala handwritten OCR and template-free ' +
          'form understanding, supervised by Dr. Thanuja Ambegoda (July 2023 – January 2024).\n\n' +
          'Sinhala is spoken by over 20 million people and had effectively no public benchmarks for ' +
          'document understanding. The contribution is the data itself:\n\n' +
          '• **SinFUND** — 100 annotated Sinhala forms with bounding boxes, transcriptions and semantic labels\n' +
          '• **SinOCR** — 100,000 handwriting images spanning 200 Sinhala fonts\n\n' +
          'Built with PyTorch and Transformers, covering OCR, token classification and document ' +
          'understanding.\n\n[Read the paper](' + kb.paper + ')';
      }
    },

    {
      id: 'platform',
      re: [/ai platform|platform|gateway|llm|infrastructure|infra|mlops|ml-ops|architect|microservice|routing|serving/],
      answer: function () {
        return 'Supul\'s AI platform work at ' + kb.company + ' breaks into five tracks:\n\n' +
          '**1. AI platform & infrastructure** — replaced per-developer Kubernetes namespaces with a ' +
          'shared infrastructure model. Environment deploys went from about an hour to five minutes ' +
          '(a 92% reduction).\n\n' +
          '**2. AI gateway & LLM infrastructure** — a Go microservice with dual protocol support ' +
          '(gRPC internally, REST externally) and a provider abstraction layer that routes across ' +
          'multiple LLM providers with failover, collecting request-level metrics at the gateway.\n\n' +
          '**3. MLOps & delivery** — model serving on KServe, CI/CD on Tekton, GitOps with ArgoCD, ' +
          'plus a zero-disruption repository migration onto a Git-based workflow.\n\n' +
          '**4. Security & service identity** — service-to-service auth on short-lived Kubernetes ' +
          'ServiceAccount tokens, so there are no static credentials to rotate or leak.\n\n' +
          '**5. Developer productivity** — code coverage from 8% to 80%, \'A\' ratings on SonarCloud.';
      }
    },

    {
      id: 'kubernetes',
      re: [/kubernetes|k8s|\baks\b|cluster|docker|container|helm|keda|devops|deploy|kserve|tekton|argocd|terraform/],
      answer: function () {
        return 'Kubernetes is the substrate for most of his work:\n\n' +
          '**Clusters** — AKS on Azure, packaged with Helm, autoscaled with KEDA\n' +
          '**Model serving** — KServe\n' +
          '**Delivery** — Tekton pipelines, ArgoCD for GitOps, Terraform for infrastructure as code\n' +
          '**Images** — Docker with multi-stage builds and distroless bases\n' +
          '**Identity** — service-to-service authentication using Kubernetes ServiceAccount tokens\n\n' +
          'The headline result: a shared infrastructure model that cut environment deployment from ' +
          'roughly an hour to five minutes.';
      }
    },

    {
      id: 'golang',
      re: [/\bgo\b|golang|grpc|protocol|\brest\b|\bapi\b/],
      answer: function () {
        return 'Go is his primary language for infrastructure services. At ' + kb.company + ' he:\n\n' +
          '• Designed a Go microservice architecture with **dual protocol support** — gRPC between ' +
          'internal services, REST for external consumers, from one codebase\n' +
          '• Built a provider abstraction layer so model choice is a routing decision rather than a ' +
          'code change, with automatic failover\n' +
          '• Put multi-region load balancing and request-level metrics in front of it\n\n' +
          'Python remains the language for anything model-adjacent.';
      }
    },

    {
      id: 'security',
      re: [/security|secure|auth|zero.?trust|keycloak|oauth|\bjwt\b|rbac|credential|token|veracode/],
      answer: function () {
        return 'Security is designed in rather than added:\n\n' +
          '**Service identity** — service-to-service authentication on short-lived Kubernetes ' +
          'ServiceAccount tokens. Each service receives a token the receiver validates, so every ' +
          'internal request is authenticated and there are no long-lived secrets.\n\n' +
          '**User-facing** — Keycloak, OAuth2, JWT and RBAC.\n\n' +
          '**Pipeline** — Veracode and SonarCloud wired into CI, distroless runtime images to keep ' +
          'the attack surface small.';
      }
    },

    {
      id: 'observability',
      re: [/observab|monitor|prometheus|grafana|tracing|logging|telemetry|metric.?s\b/],
      answer: function () {
        return 'Observability is collected at the gateway, not retrofitted downstream:\n\n' +
          '• Request-level metrics emitted by the AI gateway itself\n' +
          '• Prometheus and Grafana for service and infrastructure signals\n' +
          '• Structured logging and tracing across service boundaries\n\n' +
          'His framing: you cannot operate what you cannot see.';
      }
    },

    {
      id: 'projects',
      re: [/project|built|build|side.?project|case stud|portfolio|app\b|application/],
      answer: function () {
        return 'Selected work outside the day job:\n\n' +
          '**Safe TakeOff** — time series weather forecasting turned into a takeoff and landing ' +
          'assessment for aviation crews. React, Flask, TensorFlow, PowerBI, MongoDB.\n\n' +
          '**Customer Churn Prediction** — end-to-end pipeline with several algorithms compared side ' +
          'by side, exposed through a Streamlit dashboard business users can actually read.\n\n' +
          '**ChallengerX** — disaster risk analysis and asset management, an incubator project with ' +
          'IFS and Hatch, combining ML predictions with ArcGIS geospatial analysis.\n\n' +
          'Earlier full-stack work includes an HR management system, a supplier management system, ' +
          'E-Pharmacy and E-nstitute.\n\n' +
          'His research on **SinFUND & SinOCR** is the strongest single piece — ask about it.';
      }
    },

    {
      id: 'experience',
      re: [/experience|\bifs\b|\bcml\b|career|job|employ|work(ed|ing)? (at|for)|current role|history/],
      answer: function () {
        return '**' + kb.company + '** — ' + kb.role + ', ' + kb.since + ' to present.\n' +
          'The title says Data Scientist; the work is AI/ML engineering and AI infrastructure. ' +
          'Highlights: 92% reduction in deployment time, code coverage from 8% to 80% with \'A\' ' +
          'SonarCloud ratings, a Go-based AI gateway with HTTP and gRPC, zero-trust service ' +
          'authentication, and adoption of SonarCloud, Veracode, KServe, Tekton and UV.\n\n' +
          '**CML Insight** — ML and Software Engineer, January to October 2023.\n' +
          'Google Cloud Platform architecture with Dataflow and Workflow pipelines, Python data ' +
          'pipelines in Apache Airflow and Dagster, plus React.js and MUI frontend work.\n\n' +
          'Ask about *the AI platform work* for the detail.';
      }
    },

    {
      id: 'education',
      re: [/education|universit|degree|stud(y|ied)|school|academic|cgpa|\bgpa\b|moratuwa|graduat/],
      answer: function () {
        return '**BSc Engineering (Hons), Computer Science & Engineering**\n' +
          'University of Moratuwa, 2019 – 2024\n' +
          'CGPA 3.85 / 4.2 — First Class Honours, Data Science Engineering stream.\n\n' +
          '**GCE Advanced Level — Physical Science**\n' +
          'Royal College, Colombo 07, 2015 – 2018. Mathematics A, Chemistry A, Physics B.';
      }
    },

    {
      id: 'certifications',
      re: [/certif|course|coursera|training|specialization/],
      answer: function () {
        return 'Certifications:\n\n' +
          '• Machine Learning Specialization — Coursera\n' +
          '• Deep Learning Specialization — Coursera\n' +
          '• Google Hash Code 2021\n' +
          '• SQL — Coursera\n' +
          '• Git and GitHub — Google / Coursera\n' +
          '• C Programming — Coursera\n' +
          '• JavaScript, jQuery & JSON — Coursera';
      }
    },

    {
      id: 'skills',
      re: [/skill|stack|tech|tool|expertise|proficient|language|know how|good at/],
      answer: function () {
        return 'Ordered by how central each layer is to his current work:\n\n' +
          '**AI & ML** — LLM providers, model serving, PyTorch, Transformers, TensorFlow\n' +
          '**Infrastructure** — Kubernetes, AKS, Helm, Docker, KEDA, Terraform\n' +
          '**MLOps & CI/CD** — KServe, Tekton, ArgoCD, Kubeflow, Airflow, Dagster, UV\n' +
          '**Backend & protocols** — Go, Python, gRPC, REST, FastAPI, Flask\n' +
          '**Cloud** — Azure, GCP\n' +
          '**Observability** — Prometheus, Grafana, tracing, structured logging\n' +
          '**Security** — Keycloak, OAuth2, JWT, RBAC, SonarCloud, Veracode\n\n' +
          'Supporting: PostgreSQL, MySQL, MongoDB, Firebase, React.js, Streamlit, PowerBI, Plotly.';
      }
    },

    {
      id: 'impact',
      re: [/achieve|accomplish|impact|result|number|metric|outcome|proud/],
      answer: function () {
        return 'The numbers he can point at:\n\n' +
          '**92%** — deployment time reduction, roughly one hour down to five minutes, from a shared ' +
          'infrastructure model replacing per-developer namespaces\n' +
          '**10x** — code coverage improvement, 8% to 80%\n' +
          '**A** — SonarCloud rating for both security and maintainability\n\n' +
          'Each one is a developer-productivity result as much as a technical one.';
      }
    },

    {
      id: 'strengths',
      re: [/why|hire|strength|unique|different|stand out|best|fit\b/],
      answer: function () {
        return 'What separates him from a pure MLOps engineer, or a pure researcher:\n\n' +
          '**1.** He has shipped both ends — published research on low-resource language document ' +
          'understanding, and the production infrastructure that serves models.\n\n' +
          '**2.** His wins are platform wins: 92% faster deploys, 10x coverage. Those are other ' +
          'people\'s velocity, not just his own.\n\n' +
          '**3.** He introduces tools and makes them stick — SonarCloud, Veracode, KServe, Tekton ' +
          'and UV each needed consensus, documentation and training, not just a config change.\n\n' +
          '**4.** Security and observability are design inputs for him, not follow-up tickets.';
      }
    },

    {
      id: 'mindset',
      re: [/philosoph|mindset|approach|principle|believe|opinion|how does he think|reliab|scalab|maintainab|cost/],
      answer: function () {
        return 'His framing: *I don\'t just build models. I build the systems around them.*\n\n' +
          'Seven constraints he designs against — reliability, scalability, security, observability, ' +
          'developer experience, cost and maintainability.\n\n' +
          'The underlying view is that good infrastructure is invisible: data scientists build models, ' +
          'and deployment, scaling and monitoring should just happen underneath them.';
      }
    },

    {
      id: 'location',
      re: [/where|location|based|live|country|remote|relocat|timezone/],
      answer: function () {
        return 'Supul is based in **' + kb.location + '**, working at ' + kb.company +
          ', a global enterprise software company. He graduated from the University of Moratuwa, ' +
          'Sri Lanka\'s leading engineering university.';
      }
    },

    {
      id: 'who',
      re: [/who is|who's|about supul|introduce|tell me about him|summar|overview|bio/],
      answer: function () {
        return '**' + kb.name + '** is an **' + kb.positioning + '**, at ' + kb.company +
          ' since ' + kb.since + '.\n\n' +
          'He builds the platforms that move models out of experimentation and into production — ' +
          'the AI gateway in front of the models, the Kubernetes infrastructure underneath, the ' +
          'delivery pipelines, the service identity and the telemetry.\n\n' +
          'Before that: published research on Sinhala document understanding, and a First Class ' +
          'Honours degree from the University of Moratuwa.';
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

    return 'I can answer from what\'s published on this page:\n\n' +
      '• **What he has built** — the AI platform, gateway and infrastructure\n' +
      '• **Kubernetes and MLOps** — AKS, KServe, Tekton, ArgoCD\n' +
      '• **Research** — SinFUND & SinOCR, Sinhala document understanding\n' +
      '• **Projects, education and certifications**\n' +
      '• **How to get in touch**\n\n' +
      'Try "tell me about his AI platform work" or "show me his research".';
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
      btn.closest('.quick-actions').remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
