/**
 * Course 1: Principles of AI Governance - "Beyond the Book" supplementary material
 *
 * The source text predates several major regulatory and standards developments.
 * This file adds clearly labelled supplementary sections and questions to each chapter,
 * current as of December 2026. It is kept separate from book-course1-data.js so that
 * material derived from the source book stays distinguishable from material added later;
 * nothing here should be attributed to the book's author.
 */

const BOOK1_UPDATES = { chapters: {}, finalTest: [], courseDuration: '13-15 hours' };

// =====================================================================
// CHAPTER 1
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch1'] = {
    sections: [
        {
            title: 'Beyond the Book: The Regulatory Landscape as of December 2026',
            content: `<p>The book describes a field where AI-specific regulation was largely <em>proposed</em>. Since then, much of it has been enacted. The table summarizes where the major regimes stand as of December 2026.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Jurisdiction</th><th>Instrument</th><th>Status</th></tr>
                </thead>
                <tbody>
                    <tr><td>European Union</td><td>EU AI Act (Regulation (EU) 2024/1689)</td><td>In force since August 2024. Prohibited practices banned since February 2025; general-purpose AI model rules since August 2025; transparency duties since August 2026. After a 2026 amendment (the "Digital Omnibus"), high-risk obligations apply from 2 December 2027 for Annex III systems and 2 August 2028 for AI embedded in regulated products.</td></tr>
                    <tr><td>United States (federal)</td><td>Executive orders and OMB memoranda</td><td>The 2023 executive order on AI (EO 14110) was rescinded in January 2025. Federal policy now favors deregulation, while OMB memoranda M-25-21 and M-25-22 set binding AI governance and acquisition rules for federal agencies.</td></tr>
                    <tr><td>United States (states)</td><td>State and local laws</td><td>Texas TRAIGA and several California laws in force since January 2026; Colorado's replacement AI law effective January 2027; NYC Local Law 144 on hiring tools enforced since 2023.</td></tr>
                    <tr><td>South Korea</td><td>AI Basic Act</td><td>In force since January 2026 - the second comprehensive national AI law.</td></tr>
                    <tr><td>International</td><td>Council of Europe Framework Convention on AI</td><td>The first legally binding international AI treaty, open for signature since September 2024.</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">What This Means for the Book's Argument</div>
                <p>The book's central observation - that a consistent, universal framework is lacking - remains true. What has changed is that organizations now face binding, enforceable obligations in several jurisdictions at once, rather than anticipating them. The governance capabilities the book recommends have moved from good practice to, in many cases, legal necessity.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: What Maturity Looks Like Now',
            content: `<p>The book's maturity assessment showed financial services ahead of other sectors because of established model risk management practice under SR 11-7. Several developments since have raised the baseline expected of every sector.</p>

            <ul>
                <li><strong>A certifiable standard now exists.</strong> ISO/IEC 42001:2023 specifies requirements for an AI management system, and organizations in many sectors now seek certification against it. Companion standards on impact assessment (ISO/IEC 42005:2025) and certification body competence (ISO/IEC 42006:2025) have followed.</li>
                <li><strong>Dedicated leadership roles are expected.</strong> US federal agencies must designate a Chief AI Officer under OMB M-25-21, and many large organizations outside government have created equivalent roles.</li>
                <li><strong>Inventories are a baseline.</strong> NIST's AI Risk Management Framework (subcategory GOVERN 1.6), OMB requirements, and the EU AI Act's registration duties all assume an organization knows what AI it uses.</li>
                <li><strong>New technology has reset maturity.</strong> Generative AI and autonomous AI agents arrived after many governance programs were designed. An organization mature in governing predictive models may be immature in governing chatbots or agents.</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">A Practical Self-Check</div>
                <p>Assess maturity separately for each type of AI you use - predictive models, generative AI tools, and AI agents. Most organizations find they are noticeably less mature for the newer categories, which is where governance effort should go first.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: The Four Goals Mapped to Today\'s Frameworks',
            content: `<p>The book's four goals of AI governance - Ethics, Transparency, Risk Intelligence, and Explainability, leading to Trustworthiness - map closely onto the authoritative frameworks now in use. The mapping shows that these goals are not abstract aspirations; each has concrete counterparts in law and standards.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Book's Goal</th><th>OECD AI Principles</th><th>NIST AI RMF Trustworthy Characteristics</th><th>EU AI Act</th></tr>
                </thead>
                <tbody>
                    <tr><td>Ethics</td><td>Human rights and democratic values, including fairness and privacy</td><td>Fair with harmful bias managed; privacy-enhanced</td><td>Article 5 prohibitions; Article 10 data governance and bias examination</td></tr>
                    <tr><td>Transparency</td><td>Transparency and explainability</td><td>Accountable and transparent</td><td>Article 13 (information for deployers); Article 50 (transparency to the public)</td></tr>
                    <tr><td>Risk Intelligence</td><td>Robustness, security and safety</td><td>Valid and reliable; safe; secure and resilient</td><td>Article 9 risk management system; Article 15 accuracy, robustness, and cybersecurity</td></tr>
                    <tr><td>Explainability</td><td>Transparency and explainability</td><td>Explainable and interpretable</td><td>Article 86 right to explanation of individual decisions</td></tr>
                    <tr><td>Trustworthiness (outcome)</td><td>Accountability</td><td>All characteristics together</td><td>The Act's overall purpose of trustworthy, human-centric AI</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">Using the Mapping</div>
                <p>When you explain your governance program to stakeholders, framing it around the book's four goals is accessible; backing each goal with the specific framework references above makes it defensible to auditors and regulators.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'As of December 2026, from when do the EU AI Act\'s obligations for stand-alone (Annex III) high-risk AI systems apply?',
            options: ['2 February 2025', '2 August 2026', '2 December 2027', 'They were repealed'],
            correct: 2,
            explanation: 'A 2026 amendment postponed Annex III high-risk obligations from August 2026 to 2 December 2027; AI embedded in regulated products follows on 2 August 2028.'
        },
        {
            type: 'multiple-choice',
            question: 'Which of the book\'s four goals corresponds most directly to the NIST AI RMF characteristic "explainable and interpretable" and the EU AI Act\'s Article 86 right to explanation?',
            options: ['Ethics', 'Transparency', 'Risk Intelligence', 'Explainability'],
            correct: 3,
            explanation: 'Explainability maps to NIST\'s "explainable and interpretable" characteristic and to Article 86, which gives affected people a right to an explanation of decisions made with high-risk AI.'
        },
        {
            type: 'multiple-choice',
            question: 'Why might an organization that is mature in governing traditional predictive models still be immature overall?',
            options: [
                'Because predictive models are no longer regulated',
                'Because generative AI and AI agents introduce risks its existing governance was not designed for',
                'Because ISO/IEC 42001 only covers generative AI',
                'Because maturity cannot be measured'
            ],
            correct: 1,
            explanation: 'Generative AI and agentic systems arrived after many programs were designed and raise new risks (hallucination, prompt injection, autonomous action), so maturity should be assessed per type of AI.'
        }
    ]
};

// =====================================================================
// CHAPTER 2
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch2'] = {
    sections: [
        {
            title: 'Beyond the Book: Strategy Requirements in Today\'s Frameworks',
            content: `<p>The book argues that AI strategy and AI governance must be aligned. Current frameworks now make that alignment an explicit requirement rather than a recommendation.</p>

            <ul>
                <li><strong>ISO/IEC 42001 Clause 6.2 (AI objectives):</strong> the organization must establish AI objectives consistent with its AI policy, measurable where practicable, monitored, communicated, and updated - with plans setting out what will be done, by whom, with what resources, and by when. Clause 5.1 requires top management to ensure AI policy and objectives are compatible with the organization's strategic direction.</li>
                <li><strong>OMB Memorandum M-25-21:</strong> US federal agencies must publish AI strategies addressing how they will use AI responsibly, including governance, workforce, and infrastructure.</li>
                <li><strong>NIST AI RMF GOVERN 1:</strong> policies and processes for AI risk management must reflect the organization's risk tolerance, which is itself a strategic decision.</li>
            </ul>

            <h3>Linking Strategy to Risk Appetite</h3>
            <p>A strategy that says "use AI to speed up benefit decisions" without stating the organization's risk appetite for errors affecting people's rights leaves every project team to guess. Aligned strategies state, alongside each objective, the boundaries within which it must be achieved - for example, "no final adverse decision without meaningful human review."</p>

            <div class="info-box tip">
                <div class="info-box-title">A Simple Alignment Test</div>
                <p>For each objective in your AI strategy, ask: which governance control makes this objective safe to pursue, and who owns it? Objectives with no answer are where misalignment lives.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Cost Drivers That Have Emerged Since Publication',
            content: `<p>The book's cost factors remain valid. Several additional cost drivers have become significant since generative AI and binding regulation arrived.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Cost Driver</th><th>Why It Matters</th></tr>
                </thead>
                <tbody>
                    <tr><td>Usage-based inference pricing</td><td>Generative AI services are often priced per request or per unit of text processed. Costs scale with adoption and can rise sharply once a pilot becomes popular.</td></tr>
                    <tr><td>Compliance activities</td><td>Risk management systems, technical documentation, impact assessments (DPIAs and Fundamental Rights Impact Assessments), conformity assessment, registration, and audit all require staff time or external support.</td></tr>
                    <tr><td>Human oversight capacity</td><td>Meaningful review requires trained staff with enough time per case. Business cases that assume all efficiency gains become savings often leave too little oversight capacity.</td></tr>
                    <tr><td>Monitoring and evaluation</td><td>Ongoing drift monitoring, sampled human review of generative outputs, and regression testing after changes are recurring costs.</td></tr>
                    <tr><td>Energy and infrastructure</td><td>Large models consume significant energy; this affects both operating cost and sustainability commitments.</td></tr>
                    <tr><td>Exit and transition</td><td>Data portability, transition assistance, and maintaining fallback manual processes protect against lock-in but must be funded.</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">Budget for the Whole Lifecycle</div>
                <p>Pilot budgets usually cover building or buying. Governance costs fall mostly on operation - monitoring, oversight, incident response, change management, and eventual retirement. Strategy approval should require a lifecycle cost estimate, not just a launch cost.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Build, Buy, or Adapt a Foundation Model',
            content: `<p>A strategic choice the book's era rarely faced in its current form: whether to build models in-house, buy finished products, or adapt a general-purpose foundation model supplied by a third party. Each has distinct governance consequences.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Option</th><th>Governance Advantages</th><th>Governance Risks</th></tr>
                </thead>
                <tbody>
                    <tr><td>Build in-house</td><td>Full visibility of data, design, and testing; easier documentation</td><td>Requires scarce skills; the organization carries full provider responsibilities under laws such as the EU AI Act</td></tr>
                    <tr><td>Buy a finished product</td><td>Vendor carries provider duties; faster to deploy</td><td>Limited transparency; dependence on contract terms for audit, documentation, and change notification</td></tr>
                    <tr><td>Adapt a foundation model (fine-tuning, prompting, retrieval)</td><td>Fast, capable, flexible</td><td>Dependence on a "fourth party" model provider; adapting a general-purpose system for a high-risk purpose can make the organization the <em>provider</em> under EU AI Act Article 25</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">The Hidden Role Change</div>
                <p>Under EU AI Act Article 25, an organization that modifies the intended purpose of an AI system so that it becomes high-risk, or substantially modifies a high-risk system, can be treated as its provider - inheriting obligations for risk management, technical documentation, conformity assessment, and CE marking. Strategy decisions to "just adapt" a general-purpose model for a consequential use should be reviewed for this consequence before work begins.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which ISO/IEC 42001 clause requires the organization to establish measurable AI objectives consistent with its AI policy?',
            options: ['Clause 4.1', 'Clause 6.2', 'Clause 8.4', 'Clause 10.2'],
            correct: 1,
            explanation: 'Clause 6.2 covers AI objectives and planning to achieve them; Clause 5.1 requires these to be compatible with strategic direction.'
        },
        {
            type: 'multiple-choice',
            question: 'An agency fine-tunes a general-purpose model to score applicants for social housing. Under EU AI Act Article 25, what may happen?',
            options: [
                'Nothing - only the original model developer has obligations',
                'The agency may become the provider of a high-risk system, with full provider obligations',
                'The system becomes exempt because it was fine-tuned',
                'The agency must stop using all AI'
            ],
            correct: 1,
            explanation: 'Modifying an AI system\'s intended purpose so that it becomes high-risk can make the organization its provider under Article 25.'
        },
        {
            type: 'multiple-choice',
            question: 'Why do business cases for generative AI pilots often underestimate cost?',
            options: [
                'Generative AI is always free',
                'Usage-based pricing scales with adoption, and governance costs such as monitoring and oversight fall mainly after launch',
                'Regulation prohibits charging for AI services',
                'Energy costs are always zero for cloud services'
            ],
            correct: 1,
            explanation: 'Per-use pricing grows as adoption grows, and recurring governance costs are concentrated in operation rather than the build phase.'
        }
    ]
};

// =====================================================================
// CHAPTER 3
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch3'] = {
    sections: [
        {
            title: 'Beyond the Book: A 2026 Vocabulary Update',
            content: `<p>The vocabulary of AI governance has grown since the book was written. These terms now appear routinely in regulation, contracts, and board papers.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Term</th><th>Meaning</th><th>Where You'll Meet It</th></tr>
                </thead>
                <tbody>
                    <tr><td><strong>Provider / Deployer</strong></td><td>The body that develops and places an AI system on the market, versus the body that uses it</td><td>EU AI Act Article 3; obligations differ sharply by role</td></tr>
                    <tr><td><strong>General-purpose AI (GPAI) model</strong></td><td>A model trained on broad data that can perform a wide range of tasks and be integrated into many downstream systems</td><td>EU AI Act Articles 51-55</td></tr>
                    <tr><td><strong>Systemic risk</strong></td><td>Risk from the most capable GPAI models that can have significant effects at scale; presumed above 10<sup>25</sup> floating-point operations of training compute</td><td>EU AI Act Article 51</td></tr>
                    <tr><td><strong>FRIA</strong></td><td>Fundamental Rights Impact Assessment required of public bodies before deploying high-risk AI</td><td>EU AI Act Article 27</td></tr>
                    <tr><td><strong>AIMS</strong></td><td>AI Management System</td><td>ISO/IEC 42001</td></tr>
                    <tr><td><strong>Hallucination / confabulation</strong></td><td>A generative model producing fluent but false or unsupported content</td><td>NIST AI 600-1 (Generative AI Profile)</td></tr>
                    <tr><td><strong>Retrieval-augmented generation (RAG)</strong></td><td>A generative system that looks up documents and uses them to ground its answers</td><td>Architecture and procurement discussions</td></tr>
                    <tr><td><strong>Prompt injection</strong></td><td>Malicious instructions, typed directly or hidden in content the AI reads, that hijack its behavior</td><td>NIST AI 100-2; security assessments</td></tr>
                    <tr><td><strong>Agentic AI</strong></td><td>AI that plans and executes multi-step tasks using tools, with limited human intervention</td><td>Emerging frameworks such as Singapore's agentic AI framework</td></tr>
                    <tr><td><strong>Red-teaming</strong></td><td>Structured adversarial testing to find failure modes</td><td>EU AI Act Article 55; NIST AI 600-1</td></tr>
                </tbody>
            </table>`
        },
        {
            title: 'Beyond the Book: Model Risk Management Meets Generative AI',
            content: `<p>The book contrasts traditional model risk management (MRM) with broader AI model risk governance. Generative AI stretches classic MRM practice - developed under the US banking guidance SR 11-7 - in specific ways.</p>

            <table class="content-table">
                <thead>
                    <tr><th>SR 11-7 Element</th><th>Classic Application</th><th>Challenge With Generative AI</th></tr>
                </thead>
                <tbody>
                    <tr><td>Conceptual soundness</td><td>Review the model's theory, assumptions, and design</td><td>Large models' internal logic is not inspectable in the same way; review shifts to intended use, limitations, and controls around the model</td></tr>
                    <tr><td>Outcomes analysis</td><td>Compare predictions with actual results</td><td>Open-ended text has no single "correct" answer; organizations use curated evaluation sets and sampled human review</td></tr>
                    <tr><td>Ongoing monitoring</td><td>Track performance against benchmarks</td><td>Behavior can change through prompt, retrieval, or vendor model updates with no retraining by the organization</td></tr>
                    <tr><td>Vendor models</td><td>Require developer documentation and validate use</td><td>Foundation model providers may share limited information; EU AI Act Article 53 now requires GPAI providers to give downstream integrators documentation</td></tr>
                    <tr><td>Effective challenge</td><td>Objective, informed reviewers able to force change</td><td>Requires new skills: evaluating generative outputs, adversarial testing, and understanding failure modes such as hallucination</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">The Constant Principle</div>
                <p>The tools change, but SR 11-7's core idea holds: model risk comes both from flawed models <em>and</em> from correct models used inappropriately. For generative AI, governance of <em>use</em> - what tasks it may perform, with what human checks - is often more tractable than validating the model itself.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Data-Centric Governance in Law',
            content: `<p>The book emphasizes data-centric AI governance. The EU AI Act now turns this emphasis into specific legal requirements for high-risk systems under Article 10.</p>

            <h3>Article 10 Data Governance Requirements</h3>
            <p>Training, validation, and testing data sets must be subject to data governance and management practices appropriate to the intended purpose, covering:</p>
            <ul>
                <li>design choices, data collection processes, and the origin of data (including, for personal data, the original purpose of collection);</li>
                <li>data preparation operations such as annotation, labeling, cleaning, updating, enrichment, and aggregation;</li>
                <li>assumptions about what the data measures and represents;</li>
                <li>assessment of availability, quantity, and suitability of the data;</li>
                <li>examination of possible biases likely to affect health, safety, or fundamental rights, or lead to prohibited discrimination - and measures to detect, prevent, and mitigate them;</li>
                <li>identification of data gaps or shortcomings and how they can be addressed.</li>
            </ul>
            <p>Data sets must be relevant, sufficiently representative, and to the best extent possible free of errors and complete in view of the intended purpose, taking into account the specific geographical, contextual, behavioral, or functional setting of use.</p>

            <div class="info-box important">
                <div class="info-box-title">The Bias-Detection Exception</div>
                <p>Article 10(5) allows providers, exceptionally and to the extent strictly necessary, to process special categories of personal data (such as ethnicity) to detect and correct bias - subject to strict safeguards including pseudonymization, access controls, no onward transfer, and deletion once the bias is corrected.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Under the EU AI Act, a general-purpose AI model is presumed to have "systemic risk" when:',
            options: [
                'It is used by more than 100 people',
                'Its cumulative training compute exceeds 10^25 floating-point operations, or the Commission designates it',
                'It generates images',
                'It is open source'
            ],
            correct: 1,
            explanation: 'Article 51 presumes systemic risk above 10^25 FLOPs of training compute, and the Commission can also designate models.'
        },
        {
            type: 'multiple-choice',
            question: 'Why is SR 11-7\'s "outcomes analysis" harder to apply to generative AI?',
            options: [
                'Generative AI has no outputs',
                'Open-ended text rarely has a single correct answer to compare against, so curated evaluation sets and sampled human review are needed',
                'SR 11-7 forbids testing generative AI',
                'Outcomes analysis only applies to hardware'
            ],
            correct: 1,
            explanation: 'Classic outcomes analysis compares predictions with actual results; generative outputs need structured evaluation instead.'
        },
        {
            type: 'multiple-choice',
            question: 'Which EU AI Act article sets data governance requirements for training, validation, and testing data of high-risk systems?',
            options: ['Article 5', 'Article 10', 'Article 50', 'Article 99'],
            correct: 1,
            explanation: 'Article 10 covers data governance, representativeness, bias examination, and the narrow special-category data exception in 10(5).'
        }
    ]
};

// =====================================================================
// CHAPTER 4
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch4'] = {
    sections: [
        {
            title: 'Beyond the Book: Lifecycle Models in the Standards',
            content: `<p>The book's lifecycle - from problem identification through monitoring - aligns with lifecycle models now formalized in authoritative frameworks. Using the standard terminology helps when working with auditors and vendors.</p>

            <h3>NIST AI Risk Management Framework</h3>
            <p>The NIST AI RMF describes an AI lifecycle with stages including <strong>Plan and Design; Collect and Process Data; Build and Use Model; Verify and Validate; Deploy and Use; and Operate and Monitor</strong>, and identifies the different "AI actors" responsible at each stage - including people affected by the system, who are part of the lifecycle even though they do not build it.</p>

            <h3>ISO/IEC Standards</h3>
            <ul>
                <li><strong>ISO/IEC 22989</strong> (AI concepts and terminology) describes an AI system lifecycle running from inception, through design and development, verification and validation, deployment, and operation and monitoring, to re-evaluation and retirement.</li>
                <li><strong>ISO/IEC 5338</strong> (AI system life cycle processes) adapts established software and systems engineering lifecycle processes to AI.</li>
                <li><strong>ISO/IEC 42001 Annex A.6</strong> contains controls for the AI system life cycle, including defining objectives for responsible development, requirements and specification, design and development documentation, verification and validation, deployment, operation and monitoring, and technical documentation.</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">Note the Ends of the Lifecycle</div>
                <p>The standards begin earlier and end later than many project plans: they include inception (should we use AI at all?) and retirement (how do we decommission safely?). Both are frequently skipped in practice.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Governance Gates Mapped to the Lifecycle',
            content: `<p>A well-governed lifecycle places decision gates where evidence is reviewed before work proceeds. The table connects each stage to a gate, the evidence expected, and the relevant legal or standards reference.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Stage</th><th>Gate Question</th><th>Evidence</th><th>Reference</th></tr>
                </thead>
                <tbody>
                    <tr><td>Inception</td><td>Is AI the right solution, and is the use lawful?</td><td>Problem statement; check against prohibited practices; initial risk classification</td><td>EU AI Act Arts. 5-6; NIST MAP 1-2</td></tr>
                    <tr><td>Design</td><td>Are risks and impacts understood?</td><td>Risk assessment; DPIA; FRIA plan; stakeholder analysis</td><td>EU AI Act Arts. 9, 27; GDPR Art. 35</td></tr>
                    <tr><td>Data</td><td>Is data lawful, representative, and documented?</td><td>Datasheets; bias examination; lawful basis</td><td>EU AI Act Art. 10; GDPR Art. 6</td></tr>
                    <tr><td>Verification and validation</td><td>Does it meet predefined thresholds?</td><td>Test reports against pre-set metrics; subgroup results; red-team findings</td><td>EU AI Act Arts. 9, 15; NIST MEASURE 2</td></tr>
                    <tr><td>Deployment</td><td>Are people, processes, and controls ready?</td><td>Trained overseers; logging; notices; registration; monitoring plan</td><td>EU AI Act Arts. 12, 14, 26, 49</td></tr>
                    <tr><td>Operation</td><td>Is it still performing safely?</td><td>Monitoring reports; incidents; change records</td><td>EU AI Act Arts. 72-73; NIST MANAGE 4</td></tr>
                    <tr><td>Retirement</td><td>Can it be withdrawn without harm?</td><td>Transition plan; retention decisions</td><td>ISO/IEC 42001 A.6</td></tr>
                </tbody>
            </table>`
        },
        {
            title: 'Beyond the Book: Lifecycles for Generative and Agentic Systems',
            content: `<p>The lifecycle stages still apply to generative AI and AI agents, but several elements behave differently and need their own controls.</p>

            <ul>
                <li><strong>Behavior changes without retraining.</strong> Edits to a system prompt, additions to a retrieval document store, or a vendor's model update can all change outputs. Treat each as a lifecycle change requiring evaluation before release.</li>
                <li><strong>Evaluation replaces simple accuracy metrics.</strong> Maintain a fixed evaluation set of representative, difficult, and adversarial prompts with acceptable responses, and re-run it after every change.</li>
                <li><strong>Permissions are part of the design.</strong> For agents, which tools and systems the agent can access, and which actions require human approval, are core design decisions with risk consequences - not configuration afterthoughts.</li>
                <li><strong>Monitoring needs human sampling.</strong> Because outputs are open-ended, operational monitoring relies on regular human review of sampled outputs, alongside automated filters and user feedback.</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">The Quiet Lifecycle</div>
                <p>A generative AI tool can go through dozens of meaningful changes - prompt tweaks, new documents, model upgrades - without anyone thinking of it as a "new version." Without change control, the system validated at launch may bear little resemblance to the one running six months later.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which stages do the standards include that many AI project plans omit?',
            options: [
                'Testing and deployment',
                'Inception (whether to use AI at all) and retirement',
                'Data collection and coding',
                'Procurement and invoicing'
            ],
            correct: 1,
            explanation: 'Standards such as ISO/IEC 22989 frame the lifecycle from inception to retirement - stages often skipped in practice.'
        },
        {
            type: 'multiple-choice',
            question: 'At the inception gate, which EU AI Act provisions should be checked first?',
            options: [
                'Article 5 prohibitions and Article 6 risk classification',
                'Article 99 penalties',
                'Article 73 incident reporting',
                'Article 18 document retention'
            ],
            correct: 0,
            explanation: 'Before investing, confirm the use is not prohibited (Article 5) and determine whether it is high-risk (Article 6), since this drives all later obligations.'
        },
        {
            type: 'multiple-choice',
            question: 'For a generative AI system, which of the following should be treated as a lifecycle change requiring evaluation before release?',
            options: [
                'Only retraining the model from scratch',
                'Edits to the system prompt, changes to retrieval documents, or a vendor model update',
                'Changing the color of the user interface',
                'None - generative AI does not change after launch'
            ],
            correct: 1,
            explanation: 'Generative system behavior can change substantially through prompts, retrieval content, or underlying model updates, so each should go through change control.'
        }
    ]
};

// =====================================================================
// CHAPTER 5
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch5'] = {
    sections: [
        {
            title: 'Beyond the Book: Integrated Management Systems',
            content: `<p>The book describes the convergence of AI governance with other governance models. International standards now make that convergence structural. ISO/IEC 42001 uses the same harmonized clause structure (Clauses 4-10: context, leadership, planning, support, operation, performance evaluation, improvement) as other ISO management system standards, so organizations can run them as one integrated system.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Standard</th><th>Domain</th><th>Integration Point With AI Governance</th></tr>
                </thead>
                <tbody>
                    <tr><td>ISO/IEC 42001</td><td>AI management</td><td>The AI-specific system: AI policy, AI risk and impact assessment, AI lifecycle controls</td></tr>
                    <tr><td>ISO/IEC 27001</td><td>Information security</td><td>Shared risk methodology, access control, supplier security, incident management</td></tr>
                    <tr><td>ISO/IEC 27701</td><td>Privacy information management</td><td>Personal data processing in AI training and operation; data subject rights</td></tr>
                    <tr><td>ISO 9001</td><td>Quality management</td><td>Process control, document control, corrective action</td></tr>
                    <tr><td>ISO 31000 / ISO/IEC 23894</td><td>Risk management (general / AI-specific guidance)</td><td>A common risk vocabulary and process across all domains</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Integrate, Don't Duplicate</div>
                <p>Because the clause structure is shared, an organization already certified to ISO/IEC 27001 can extend its existing document control, internal audit, management review, and corrective action processes to cover AI - adding only the AI-specific elements rather than building a parallel system. Many certification bodies also offer combined audits.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Aligning AI and Cybersecurity Frameworks',
            content: `<p>AI security has developed its own body of guidance since the book was written. These references connect AI governance to existing cybersecurity programs.</p>

            <ul>
                <li><strong>NIST Cybersecurity Framework 2.0</strong> (2024) added a "Govern" function alongside Identify, Protect, Detect, Respond, and Recover - mirroring the AI RMF's Govern function and making joint governance natural.</li>
                <li><strong>NIST Cyber AI Profile</strong> (draft, NIST IR 8596): applies CSF 2.0 to AI, covering both securing AI systems and AI-enabled attacks.</li>
                <li><strong>NIST AI 100-2</strong>: the authoritative taxonomy of adversarial machine learning attacks - evasion, poisoning, privacy attacks, and prompt injection.</li>
                <li><strong>OWASP Top 10 for Large Language Model Applications</strong> (2025 edition): a practitioner list of the most critical risks in LLM-based applications, including prompt injection, sensitive information disclosure, supply chain vulnerabilities, data and model poisoning, improper output handling, excessive agency, system prompt leakage, vector and embedding weaknesses, misinformation, and unbounded consumption.</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Why Security Teams Must Be at the Table</div>
                <p>Several of the most serious generative AI risks - prompt injection, data leakage through AI assistants, and "excessive agency" in AI agents - are security problems first. AI governance that does not include the security function will miss them; security programs that do not understand AI will misjudge them.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Overlapping EU Digital Regulation',
            content: `<p>In the EU, the AI Act sits within a dense web of digital regulation. An AI system can be subject to several of these regimes at once, and governance programs must coordinate them.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Regulation</th><th>Relevance to AI</th><th>Status</th></tr>
                </thead>
                <tbody>
                    <tr><td>GDPR</td><td>Any processing of personal data in training or operating AI</td><td>In force since 2018</td></tr>
                    <tr><td>NIS2 Directive</td><td>Cybersecurity risk management and incident reporting for essential and important entities, including their AI systems</td><td>Applicable through national transposition since 2024</td></tr>
                    <tr><td>Digital Operational Resilience Act (DORA)</td><td>ICT risk management, including AI, for financial entities and oversight of critical ICT providers</td><td>Applies from January 2025</td></tr>
                    <tr><td>Data Act</td><td>Access to and sharing of data generated by connected products and services; cloud switching</td><td>Applies from September 2025</td></tr>
                    <tr><td>Cyber Resilience Act</td><td>Security requirements for products with digital elements, which can include AI-enabled products</td><td>In force since December 2024; reporting duties from September 2026; main obligations from December 2027</td></tr>
                    <tr><td>Revised Product Liability Directive</td><td>Expressly treats software, including AI systems, as a "product" for no-fault liability for defective products</td><td>Member States must apply it from December 2026</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">A Proposal That Was Withdrawn</div>
                <p>A separate proposed AI Liability Directive, intended to ease claims for harm caused by AI, was withdrawn by the European Commission in 2025. Liability for defective AI is now addressed mainly through the revised Product Liability Directive and existing national law - an example of why governance teams must track not only new laws but also proposals that do not proceed.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Why can ISO/IEC 42001 be integrated with ISO/IEC 27001 and ISO 9001 relatively easily?',
            options: [
                'They are the same standard under different names',
                'They share a harmonized clause structure (context, leadership, planning, support, operation, performance evaluation, improvement)',
                'ISO/IEC 42001 replaces both of them',
                'They are only used in the EU'
            ],
            correct: 1,
            explanation: 'The shared clause structure lets organizations extend existing management system processes to AI instead of building a parallel system.'
        },
        {
            type: 'multiple-choice',
            question: 'Which practitioner list identifies "excessive agency" and "prompt injection" among the most critical risks for LLM applications?',
            options: ['ISO 9001', 'OWASP Top 10 for LLM Applications', 'GDPR Article 22', 'SR 11-7'],
            correct: 1,
            explanation: 'The OWASP Top 10 for Large Language Model Applications catalogs critical LLM risks, including prompt injection and excessive agency.'
        },
        {
            type: 'multiple-choice',
            question: 'Under the revised EU Product Liability Directive, how is AI software treated?',
            options: [
                'It is excluded from product liability',
                'Software, including AI systems, is expressly treated as a product for liability for defects',
                'Only hardware containing AI is covered',
                'Liability applies only if the developer acted intentionally'
            ],
            correct: 1,
            explanation: 'The revised Directive expressly includes software, including AI, as a product subject to no-fault liability for defects.'
        }
    ]
};

// =====================================================================
// CHAPTER 6
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch6'] = {
    sections: [
        {
            title: 'Beyond the Book: Using ISO/IEC 42001 as the Framework Skeleton',
            content: `<p>The book walks through designing an AI governance framework from assessment to roles. ISO/IEC 42001 now offers a ready-made, internationally recognized skeleton for exactly this, which can be certified by an accredited body.</p>

            <table class="content-table">
                <thead>
                    <tr><th>42001 Clause</th><th>Framework Component It Provides</th></tr>
                </thead>
                <tbody>
                    <tr><td>4 - Context</td><td>Scope of the framework; internal and external issues; interested parties and their requirements (including legal obligations); the organization's role as AI provider, deployer, or both</td></tr>
                    <tr><td>5 - Leadership</td><td>Top management commitment; the AI policy; roles, responsibilities, and authorities</td></tr>
                    <tr><td>6 - Planning</td><td>AI risk assessment and treatment; AI system impact assessment; AI objectives</td></tr>
                    <tr><td>7 - Support</td><td>Resources, competence, awareness, communication, documented information</td></tr>
                    <tr><td>8 - Operation</td><td>Carrying out the assessments and controls in day-to-day work</td></tr>
                    <tr><td>9 - Performance evaluation</td><td>Monitoring and measurement, internal audit, management review</td></tr>
                    <tr><td>10 - Improvement</td><td>Corrective action and continual improvement</td></tr>
                </tbody>
            </table>

            <p>Annex A supplies 38 reference controls across nine objectives (policies, internal organization, resources, impact assessment, lifecycle, data, information for interested parties, use of AI, and third-party relationships). A <strong>Statement of Applicability</strong> records which controls the organization adopts and why any are excluded.</p>

            <div class="info-box tip">
                <div class="info-box-title">Certification Is Optional; the Structure Is Valuable Either Way</div>
                <p>Organizations not ready for certification can still use the clause structure and Annex A as a checklist to make sure their framework has no structural gaps - particularly the often-missed Clauses 9 and 10, which make a framework self-correcting rather than static.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Scoping With NIST AI RMF Profiles',
            content: `<p>The book recommends starting with an assessment. The NIST AI Risk Management Framework formalizes this as building <strong>profiles</strong>:</p>
            <ul>
                <li>a <strong>Current Profile</strong> recording which AI RMF outcomes (categories such as GOVERN 1, MAP 5, or MEASURE 2) the organization achieves today;</li>
                <li>a <strong>Target Profile</strong> recording the outcomes it needs, given its risk tolerance, legal obligations, and AI uses; and</li>
                <li>a prioritized plan to close the gap.</li>
            </ul>

            <p>NIST's companion Playbook lists suggested actions for every subcategory, and published crosswalks map AI RMF outcomes to ISO/IEC 42001 controls and EU AI Act requirements - so one assessment can inform compliance with several frameworks.</p>

            <div class="info-box example">
                <div class="info-box-title">Worked Example</div>
                <p>An agency's current profile shows strong policy (GOVERN 1) but no inventory of AI systems (GOVERN 1.6) and no subgroup fairness testing (MEASURE 2.11). With a high-risk deployment planned, its target profile requires both. The inventory goes first, because risk assessment, monitoring, and reporting all depend on knowing what systems exist.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: A Minimum Viable Governance Framework',
            content: `<p>Smaller agencies and organizations may not have the capacity for a full management system immediately. These seven elements form a defensible starting point that can grow into a full ISO/IEC 42001 or NIST-aligned program.</p>

            <ol>
                <li><strong>An AI inventory</strong> - what AI the organization uses, who owns it, and what it does.</li>
                <li><strong>An approved AI policy</strong> - mandatory rules and accountabilities, signed off by leadership.</li>
                <li><strong>A risk classification method</strong> - for example, using the EU AI Act's prohibited, high-risk, transparency, and minimal-risk tiers as a template.</li>
                <li><strong>An approval gate</strong> - no consequential AI goes live without a documented risk assessment and sign-off.</li>
                <li><strong>A generative AI acceptable use policy</strong> - which tools staff may use, and what data must never be entered.</li>
                <li><strong>An incident procedure</strong> - how AI problems are reported, contained, and escalated, including legal notification duties.</li>
                <li><strong>A named governance owner</strong> - someone accountable for keeping all of the above current.</li>
            </ol>

            <div class="info-box important">
                <div class="info-box-title">Start Small, But Start</div>
                <p>A simple framework that is actually followed is far more valuable than a comprehensive one that exists only on paper. Build the seven elements, use them on real systems, and expand based on what you learn.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'In ISO/IEC 42001, which clauses make a governance framework self-correcting rather than static?',
            options: [
                'Clauses 4 and 5',
                'Clauses 9 (performance evaluation) and 10 (improvement)',
                'Annex A only',
                'Clause 7 only'
            ],
            correct: 1,
            explanation: 'Clause 9 requires monitoring, internal audit, and management review; Clause 10 requires corrective action and continual improvement.'
        },
        {
            type: 'multiple-choice',
            question: 'What does an ISO/IEC 42001 Statement of Applicability record?',
            options: [
                'The organization\'s annual AI budget',
                'Which Annex A controls are applied and the justification for any exclusions',
                'A list of all AI vendors',
                'The results of every model test'
            ],
            correct: 1,
            explanation: 'The Statement of Applicability links risk treatment to Annex A controls and justifies any that are excluded.'
        },
        {
            type: 'multiple-choice',
            question: 'In a minimum viable governance framework, why is the AI inventory usually built first?',
            options: [
                'It is the cheapest element',
                'Risk assessment, monitoring, and reporting all depend on knowing which AI systems exist',
                'Regulators only ask for inventories',
                'It replaces the need for a policy'
            ],
            correct: 1,
            explanation: 'Every other governance activity depends on visibility of what AI the organization actually uses.'
        }
    ]
};

// =====================================================================
// CHAPTER 7
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch7'] = {
    sections: [
        {
            title: 'Beyond the Book: Chief AI Officers and AI Governance Boards',
            content: `<p>The book's governance structure for large organizations anticipated roles that have since become formal requirements in some sectors.</p>

            <h3>US Federal Agencies</h3>
            <p>OMB Memorandum M-25-21 (April 2025) requires each federal agency to designate a <strong>Chief AI Officer (CAIO)</strong> responsible for promoting AI innovation and adoption while managing its risks, and requires larger agencies to convene an <strong>AI governance board</strong> of senior officials to coordinate AI issues. CAIOs coordinate the agency's AI strategy, maintain its AI use case inventory, and oversee minimum risk management practices for "high-impact AI."</p>

            <h3>Beyond Government</h3>
            <p>Many large organizations have created equivalent roles, often reporting to the chief executive, chief operating officer, or chief risk officer. The key design questions are the same everywhere:</p>
            <ul>
                <li>Does the role have authority to pause or stop a non-compliant system, or only to advise?</li>
                <li>How does it work with the chief information, data, security, and privacy officers?</li>
                <li>Does it report to the board or a board committee on AI risk?</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">Connecting to the Book's AI Center of Excellence</div>
                <p>A Center of Excellence typically drives capability and adoption; a CAIO and governance board provide accountability and challenge. The strongest structures have both, with clear lines between enabling AI and approving it.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: The Three Lines Model Applied to AI',
            content: `<p>The Institute of Internal Auditors' Three Lines Model (updated in 2020) offers a widely used way to divide AI oversight responsibilities so that no single group marks its own homework.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Line</th><th>Who</th><th>AI Governance Role</th></tr>
                </thead>
                <tbody>
                    <tr><td><strong>First line</strong></td><td>Business owners, product teams, data scientists, operational staff</td><td>Own and manage AI risks day to day: build and run systems in line with policy, perform testing, exercise human oversight, report incidents</td></tr>
                    <tr><td><strong>Second line</strong></td><td>Risk management, compliance, privacy, AI governance function</td><td>Set policies and standards, provide expertise, challenge first-line risk assessments, monitor compliance</td></tr>
                    <tr><td><strong>Third line</strong></td><td>Internal audit</td><td>Provide independent assurance to the governing body that AI governance is designed and operating effectively</td></tr>
                    <tr><td>Governing body</td><td>Board or equivalent</td><td>Sets risk appetite, holds management accountable, receives assurance</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">A Common Failure</div>
                <p>When the team that builds an AI system also performs its only risk review, the second line is missing. Independent challenge - what banking guidance calls "effective challenge" - requires reviewers with the competence, authority, and incentive to change the outcome.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Traceability Requirements in Law',
            content: `<p>The book stresses traceability and accountability. For high-risk AI under the EU AI Act, specific traceability duties now apply.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Requirement</th><th>Provision</th></tr>
                </thead>
                <tbody>
                    <tr><td>Systems must technically allow automatic recording of events (logs) over their lifetime</td><td>Article 12</td></tr>
                    <tr><td>Providers must keep logs under their control for at least six months</td><td>Article 19</td></tr>
                    <tr><td>Deployers must keep logs under their control for at least six months</td><td>Article 26(6)</td></tr>
                    <tr><td>Providers must keep technical documentation and the declaration of conformity for ten years</td><td>Article 18</td></tr>
                    <tr><td>High-risk systems - and public authorities' use of them - must be registered in the EU database</td><td>Articles 49 and 71</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Traceability Supports People, Not Just Regulators</div>
                <p>Logs and records are what allow an organization to explain a past decision to the person affected, handle an appeal, and investigate an incident. Retention periods should reflect how long decisions can be challenged, not only the legal minimum.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Under OMB M-25-21, what must each US federal agency designate?',
            options: ['A Chief Data Scientist', 'A Chief AI Officer', 'An external AI auditor', 'A national AI regulator'],
            correct: 1,
            explanation: 'M-25-21 requires each agency to designate a Chief AI Officer; larger agencies must also convene an AI governance board.'
        },
        {
            type: 'multiple-choice',
            question: 'In the Three Lines Model, who provides independent assurance to the governing body that AI governance is working?',
            options: ['The first line', 'The second line', 'Internal audit (the third line)', 'The AI vendor'],
            correct: 2,
            explanation: 'Internal audit, as the third line, provides independent assurance to the governing body.'
        },
        {
            type: 'multiple-choice',
            question: 'For how long must a deployer keep the automatically generated logs of a high-risk AI system under its control, under the EU AI Act?',
            options: ['At least 30 days', 'At least six months, unless other law requires otherwise', 'Exactly one year', 'No requirement'],
            correct: 1,
            explanation: 'Article 26(6) requires deployers to keep logs for at least six months unless other applicable law provides otherwise.'
        }
    ]
};

// =====================================================================
// CHAPTER 8
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch8'] = {
    sections: [
        {
            title: 'Beyond the Book: From Proposed to Enacted',
            content: `<p>The book describes compliance in a landscape of "proposed AI-specific regulations." Since publication, many of those proposals have become law, some have been delayed or amended, and at least one has been withdrawn.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Instrument</th><th>What Happened</th></tr>
                </thead>
                <tbody>
                    <tr><td>EU AI Act</td><td>Adopted 2024. Prohibitions apply since February 2025; GPAI rules since August 2025; high-risk obligations postponed by a 2026 amendment to December 2027 (stand-alone) and August 2028 (embedded in products)</td></tr>
                    <tr><td>EU AI Liability Directive</td><td>Proposal withdrawn by the Commission in 2025</td></tr>
                    <tr><td>EU revised Product Liability Directive</td><td>Adopted 2024; covers software including AI; applies from December 2026</td></tr>
                    <tr><td>US Executive Order 14110</td><td>Issued 2023; rescinded January 2025</td></tr>
                    <tr><td>Colorado AI Act</td><td>Enacted 2024; repealed and replaced in 2026 by a narrower law effective January 2027</td></tr>
                    <tr><td>Canada's proposed AI and Data Act</td><td>Lapsed when Parliament was prorogued in January 2025</td></tr>
                    <tr><td>South Korea AI Basic Act</td><td>Enacted; in force since January 2026</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">The Book's Advice Holds</div>
                <p>The book's emphasis on avoiding "compliance surprises" has proven well founded: the landscape changed substantially in just two years, in both directions. Organizations that built adaptable governance capability absorbed these changes; those that waited for certainty were caught out.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Building a Compliance Obligations Register',
            content: `<p>Achieving compliance at scale requires a structured record of what the organization is obliged to do. Two standards support this directly:</p>
            <ul>
                <li><strong>ISO/IEC 42001 Clause 4.2</strong> requires the organization to determine the interested parties relevant to its AI management system and their requirements - including legal and regulatory requirements.</li>
                <li><strong>ISO 37301:2021</strong> (compliance management systems) provides general requirements for identifying compliance obligations, assessing compliance risk, and maintaining compliance.</li>
            </ul>

            <h3>Register Fields</h3>
            <table class="content-table">
                <thead>
                    <tr><th>Field</th><th>Example</th></tr>
                </thead>
                <tbody>
                    <tr><td>Obligation</td><td>Inform persons that a high-risk AI system is used in decisions about them</td></tr>
                    <tr><td>Source</td><td>EU AI Act Article 26(11)</td></tr>
                    <tr><td>Applies to</td><td>Benefits prioritization system; recruitment screening tool</td></tr>
                    <tr><td>Effective date</td><td>2 December 2027</td></tr>
                    <tr><td>Control</td><td>Standard notice included in decision letters</td></tr>
                    <tr><td>Owner</td><td>Head of Benefits Operations</td></tr>
                    <tr><td>Evidence</td><td>Template letter; quarterly sample check</td></tr>
                    <tr><td>Status</td><td>In design</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Track Dates, Not Just Duties</div>
                <p>With obligations phasing in over 2025-2028 in the EU alone, an effective-date field and a regular review of upcoming dates are what prevent compliance surprises.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Understanding Enforcement Exposure',
            content: `<p>Compliance priorities should reflect the real consequences of non-compliance.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Regime</th><th>Maximum Penalties and Enforcement</th></tr>
                </thead>
                <tbody>
                    <tr><td>EU AI Act (Article 99)</td><td>Up to EUR 35 million or 7% of worldwide annual turnover for prohibited practices; up to EUR 15 million or 3% for most other obligations; up to EUR 7.5 million or 1% for misleading information to authorities. Member States decide how fines apply to their own public authorities.</td></tr>
                    <tr><td>GDPR (Article 83)</td><td>Up to EUR 20 million or 4% of worldwide annual turnover for the most serious infringements, plus orders to stop processing</td></tr>
                    <tr><td>US federal</td><td>The Federal Trade Commission enforces against unfair or deceptive AI practices under existing consumer protection law; existing civil rights and sector laws apply to AI decisions</td></tr>
                    <tr><td>US states and cities</td><td>Attorney General enforcement of state AI laws (e.g., Texas TRAIGA); civil penalties under NYC Local Law 144</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">Beyond Fines</div>
                <p>For public bodies, the most serious consequence is often not a fine but legal challenge: a decision made with a non-compliant AI system may be overturned, and every similar decision may then need to be revisited - as several public-sector AI scandals have shown.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'What happened to the proposed EU AI Liability Directive?',
            options: [
                'It entered into force in 2024',
                'It was withdrawn by the European Commission in 2025',
                'It replaced the AI Act',
                'It applies only to US companies'
            ],
            correct: 1,
            explanation: 'The Commission withdrew the proposal in 2025; liability for defective AI is now addressed mainly through the revised Product Liability Directive and national law.'
        },
        {
            type: 'multiple-choice',
            question: 'Which standard provides general requirements for compliance management systems that can support an AI obligations register?',
            options: ['ISO 37301', 'ISO 14001', 'ISO 45001', 'ISO 22301'],
            correct: 0,
            explanation: 'ISO 37301:2021 covers compliance management systems; ISO/IEC 42001 Clause 4.2 also requires identifying legal and regulatory requirements.'
        },
        {
            type: 'multiple-choice',
            question: 'What is the maximum EU AI Act fine for engaging in a prohibited AI practice?',
            options: [
                'EUR 1 million',
                'EUR 35 million or 7% of worldwide annual turnover, whichever is higher',
                'EUR 20 million or 4% of turnover',
                'There is no fine'
            ],
            correct: 1,
            explanation: 'Article 99 sets the highest tier - EUR 35 million or 7% - for prohibited practices. EUR 20 million or 4% is the GDPR maximum.'
        }
    ]
};

// =====================================================================
// CHAPTER 9
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch9'] = {
    sections: [
        {
            title: 'Beyond the Book: The Risk Standards Behind AI GRC',
            content: `<p>The book makes the case for integrating AI governance with enterprise governance, risk, and compliance (GRC). A recognized family of risk standards now supports that integration:</p>
            <ul>
                <li><strong>ISO 31000:2018</strong> - the general risk management standard: principles, framework, and a process of identifying, analyzing, evaluating, treating, monitoring, and communicating risk.</li>
                <li><strong>ISO/IEC 23894:2023</strong> - guidance on AI risk management that explicitly adapts ISO 31000 to AI, adding AI-specific risk sources and lifecycle considerations.</li>
                <li><strong>COSO Enterprise Risk Management</strong> - an integrated framework widely used by finance and audit functions, which organizations commonly extend to AI.</li>
                <li><strong>NIST AI RMF</strong> - designed to work alongside existing enterprise risk processes rather than replace them.</li>
            </ul>

            <h3>AI Risk Categories for the Enterprise Register</h3>
            <table class="content-table">
                <thead>
                    <tr><th>Category</th><th>Examples</th></tr>
                </thead>
                <tbody>
                    <tr><td>Rights and fairness</td><td>Discrimination; privacy violations; lack of due process or redress</td></tr>
                    <tr><td>Safety and reliability</td><td>Erroneous outputs; drift; hallucination in generative systems</td></tr>
                    <tr><td>Security</td><td>Prompt injection; data poisoning; leakage through AI assistants</td></tr>
                    <tr><td>Legal and regulatory</td><td>Non-compliance with AI, data protection, or sectoral law</td></tr>
                    <tr><td>Third-party</td><td>Vendor failure; foundation model changes; lock-in</td></tr>
                    <tr><td>Strategic and reputational</td><td>Loss of public trust; political or media consequences</td></tr>
                </tbody>
            </table>`
        },
        {
            title: 'Beyond the Book: One Control, Many Frameworks',
            content: `<p>The biggest efficiency gain from GRC integration is mapping each internal control to every framework it satisfies, so one piece of evidence serves many requirements. The examples below show how a handful of controls cover multiple authorities at once.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Internal Control</th><th>ISO/IEC 42001</th><th>NIST AI RMF</th><th>EU AI Act</th><th>Other</th></tr>
                </thead>
                <tbody>
                    <tr><td>Maintain an AI inventory</td><td>Supports scope (Clause 4.3) and A.4 resources</td><td>GOVERN 1.6</td><td>Registration of high-risk systems (Art. 49)</td><td>OMB M-25-21 use case inventory; SR 11-7 model inventory</td></tr>
                    <tr><td>Perform impact assessments</td><td>Clause 6.1.4; A.5</td><td>MAP 5</td><td>FRIA (Art. 27)</td><td>GDPR DPIA (Art. 35)</td></tr>
                    <tr><td>Assign trained human oversight</td><td>A.9 use of AI systems</td><td>MAP 3.5</td><td>Arts. 14 and 26(2)</td><td>GDPR Art. 22(3)</td></tr>
                    <tr><td>Record event logs</td><td>A.6.2.8</td><td>MEASURE 3</td><td>Arts. 12, 19, 26(6)</td><td>-</td></tr>
                    <tr><td>Manage AI suppliers</td><td>A.10</td><td>GOVERN 6; MANAGE 3</td><td>Arts. 25, 53</td><td>OMB M-25-22</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Use Published Crosswalks</div>
                <p>NIST and others publish crosswalks between the AI RMF, ISO/IEC 42001, and the EU AI Act. Starting from these saves effort - but always check mappings yourself, since crosswalks simplify relationships that are rarely exactly one-to-one.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Choosing AI Governance Tooling in 2026',
            content: `<p>A market of dedicated AI governance platforms has grown alongside traditional GRC tools. When evaluating any tool, focus on capabilities rather than brand claims.</p>

            <h3>Capabilities to Look For</h3>
            <ul>
                <li><strong>Inventory:</strong> registering AI systems, including vendor and foundation model dependencies</li>
                <li><strong>Workflow:</strong> intake, risk classification, impact assessment, and approval with audit trail</li>
                <li><strong>Obligation mapping:</strong> linking controls to frameworks and laws, with updates as requirements change</li>
                <li><strong>Evidence management:</strong> collecting and versioning test results, documentation, and sign-offs</li>
                <li><strong>Monitoring integration:</strong> pulling performance and drift metrics from technical systems</li>
                <li><strong>Reporting:</strong> portfolio-level views for executives and boards</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">Tools Do Not Govern</div>
                <p>A platform can organize governance; it cannot exercise judgment. Watch for tools whose "automated compliance" scores give false assurance. A green dashboard means only that the configured checks passed - not that the system is fair, safe, or lawful.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which standard adapts the general ISO 31000 risk management standard specifically to AI?',
            options: ['ISO/IEC 23894', 'ISO 9001', 'ISO/IEC 27001', 'ISO 37301'],
            correct: 0,
            explanation: 'ISO/IEC 23894:2023 provides AI risk management guidance based on ISO 31000.'
        },
        {
            type: 'multiple-choice',
            question: 'An agency\'s impact assessment process is mapped to ISO/IEC 42001 Clause 6.1.4, NIST MAP 5, EU AI Act Article 27, and GDPR Article 35. What is the main benefit?',
            options: [
                'It avoids the need for any assessment',
                'One coordinated assessment can produce evidence for several frameworks at once',
                'It makes the assessment legally optional',
                'It replaces the AI inventory'
            ],
            correct: 1,
            explanation: 'Mapping a control to multiple frameworks lets a single, well-designed activity serve many requirements.'
        },
        {
            type: 'multiple-choice',
            question: 'What is the main caution when relying on AI governance software?',
            options: [
                'Such tools are illegal in the EU',
                'A tool organizes governance but cannot exercise judgment; a passing dashboard does not prove a system is fair or lawful',
                'Tools always replace internal audit',
                'Tools cannot store documents'
            ],
            correct: 1,
            explanation: 'Automated checks only verify what they are configured to check; governance judgment remains a human responsibility.'
        }
    ]
};

// =====================================================================
// CHAPTER 10
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch10'] = {
    sections: [
        {
            title: 'Beyond the Book: The Generative AI Acceptable Use Policy',
            content: `<p>Since generative AI tools became widely available, the policy most organizations need first is an acceptable use policy for staff. It addresses the everyday risks that arise long before any formal AI project is approved.</p>

            <h3>What It Should Cover</h3>
            <ul>
                <li><strong>Approved tools:</strong> which generative AI services staff may use, and on what terms (preferably enterprise agreements that prohibit training on the organization's data and limit retention).</li>
                <li><strong>Prohibited data:</strong> categories that must never be entered - personal data of citizens or staff, special category data, classified or confidential information, and security details.</li>
                <li><strong>Prohibited uses:</strong> for example, making or recommending decisions about individuals' rights or entitlements without an approved, governed process.</li>
                <li><strong>Verification:</strong> staff remain responsible for accuracy; outputs must be checked, especially facts, figures, citations, and legal statements.</li>
                <li><strong>Disclosure:</strong> when AI-generated content must be labeled, internally and externally - including duties such as EU AI Act Article 50 for published content.</li>
                <li><strong>Intellectual property:</strong> respecting copyright and confidentiality in inputs and outputs.</li>
                <li><strong>Reporting:</strong> how to report problems, errors, or suspected data exposure.</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">Prohibition Alone Backfires</div>
                <p>Banning generative AI without offering an approved alternative tends to push use out of sight ("shadow AI"), where it cannot be governed at all. Pair clear rules with a sanctioned tool.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Policies Required by Standards and Law',
            content: `<p>The book's policy lifecycle now has formal anchors. Several authorities require specific policies or documented procedures.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Source</th><th>Policy Requirement</th></tr>
                </thead>
                <tbody>
                    <tr><td>ISO/IEC 42001 Clause 5.2 and Annex A.2</td><td>An AI policy appropriate to the organization's purpose, with commitments to meet applicable requirements and continual improvement; alignment with other organizational policies; and review at planned intervals</td></tr>
                    <tr><td>NIST AI RMF GOVERN 1</td><td>Policies, processes, and procedures for mapping, measuring, and managing AI risk, implemented effectively</td></tr>
                    <tr><td>EU AI Act Article 17 (providers)</td><td>A quality management system documented in written policies, procedures, and instructions</td></tr>
                    <tr><td>EU AI Act Article 26 (deployers)</td><td>Organizational measures to use high-risk systems as instructed, assign oversight, monitor, and keep logs - in practice requiring documented procedures</td></tr>
                    <tr><td>OMB M-25-21 (US federal)</td><td>Agency AI strategies and policies implementing minimum practices for high-impact AI</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Review Cycles Must Match the Pace of Change</div>
                <p>An annual policy review was a reasonable default before 2023. Given how quickly AI law and technology now change, many organizations review AI policies at least every six months and trigger ad hoc reviews when major regulatory dates or capabilities arrive.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Enforcement That Actually Works',
            content: `<p>Policies that are not enforced become documentation of good intentions. Effective enforcement combines several mechanisms:</p>
            <ul>
                <li><strong>Technical controls:</strong> approved-tool lists enforced at the network level, data loss prevention that detects sensitive data sent to AI services, and deployment pipelines that block models lacking required approvals or test results.</li>
                <li><strong>Process gates:</strong> procurement and project approval cannot proceed without the required AI risk assessment.</li>
                <li><strong>An exception process:</strong> a documented route to request and approve exceptions, with expiry dates - so people do not bypass the policy when it genuinely doesn't fit.</li>
                <li><strong>Metrics:</strong> for example, the proportion of AI systems in the inventory with current risk assessments, or the number of blocked attempts to send sensitive data to unapproved tools.</li>
                <li><strong>Proportionate consequences:</strong> clear expectations, with learning-focused responses to honest mistakes and firmer responses to deliberate circumvention.</li>
            </ul>

            <div class="info-box example">
                <div class="info-box-title">Shadow AI Amnesty</div>
                <p>When launching a new AI policy, some organizations run a time-limited "amnesty" inviting staff to declare AI tools they already use, without penalty. It quickly reveals the true scale of use and populates the inventory far faster than discovery alone.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which of the following should a generative AI acceptable use policy typically prohibit?',
            options: [
                'Using any computer for work',
                'Entering citizens\' personal data into unapproved AI tools',
                'Checking AI outputs for accuracy',
                'Reporting errors'
            ],
            correct: 1,
            explanation: 'Personal and confidential data must not be entered into unapproved tools whose terms may allow retention or training.'
        },
        {
            type: 'multiple-choice',
            question: 'Which ISO/IEC 42001 provisions require an AI policy and its periodic review?',
            options: ['Clause 5.2 and Annex A.2', 'Clause 9.2 only', 'Annex A.10 only', 'Clause 4.1 only'],
            correct: 0,
            explanation: 'Clause 5.2 requires an AI policy; Annex A.2 contains controls on AI policy, its alignment with other policies, and its review.'
        },
        {
            type: 'multiple-choice',
            question: 'Why does an AI policy need a documented exception process?',
            options: [
                'To let anyone ignore the policy',
                'So that genuine edge cases are handled transparently with approval and expiry, rather than by quiet circumvention',
                'Because regulators require all policies to have loopholes',
                'To avoid ever reviewing the policy'
            ],
            correct: 1,
            explanation: 'A legitimate exception route reduces the incentive to bypass the policy and keeps deviations visible and time-limited.'
        }
    ]
};

// =====================================================================
// CHAPTER 11
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch11'] = {
    sections: [
        {
            title: 'Beyond the Book: Are AI Models Themselves Personal Data?',
            content: `<p>A question the book's era had not settled: once a model has been trained on personal data, does the model itself contain personal data? The European Data Protection Board (EDPB) addressed this in <strong>Opinion 28/2024</strong> (December 2024).</p>

            <ul>
                <li>A model trained on personal data <strong>cannot automatically be considered anonymous</strong>. Anonymity must be shown case by case: the likelihood of extracting personal data from the model, or obtaining it through queries, must be insignificant.</li>
                <li><strong>Legitimate interest</strong> can in principle be a legal basis for developing and using AI models - for private-sector controllers - but only after a rigorous three-step test of purpose, necessity, and balancing. (Public authorities generally cannot rely on legitimate interest when performing their tasks.)</li>
                <li>If a model was developed with unlawfully processed personal data, this can affect the lawfulness of its later use, unless the model has been properly anonymized.</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Practical Consequences</div>
                <p>If a model may contain personal data, data subject rights - including erasure - may apply to the model itself, not only the training database. Removing one person's influence from a trained model is technically difficult ("machine unlearning" is still maturing), so organizations should plan before training how they will honor such requests - for example, through retraining schedules or architectures that look up personal data at query time rather than embedding it in the model.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Automated Decisions in the Courts',
            content: `<p>Two judgments of the Court of Justice of the EU have significantly sharpened privacy obligations for AI-assisted decisions.</p>

            <h3>SCHUFA (Case C-634/21, December 2023)</h3>
            <p>A credit agency produced probability scores that banks relied on to decide on loans. The Court held that generating the score was itself an automated individual decision under GDPR Article 22 where the bank <strong>drew strongly</strong> on it. Upstream scoring by one organization, relied on by another, is therefore not a safe harbor.</p>

            <h3>Dun &amp; Bradstreet Austria (Case C-203/22, February 2025)</h3>
            <p>The Court clarified that the right to "meaningful information about the logic involved" requires explaining the procedure and principles actually applied in a way the person can understand. Supplying a complex mathematical formula or the algorithm itself does not satisfy the right.</p>

            <h3>A Diverging UK Approach</h3>
            <p>The UK's Data (Use and Access) Act 2025 reformed UK GDPR's automated decision-making rules, permitting such decisions more broadly provided safeguards are in place - including information, the ability to make representations, human intervention, and the right to contest - with tighter limits for special category data.</p>

            <div class="info-box tip">
                <div class="info-box-title">Governance Takeaway</div>
                <p>Where a human "signs off" an AI recommendation but in practice relies on it heavily, treat the decision as potentially within Article 22 and provide its safeguards: human intervention, the ability to contest, and an explanation the person can genuinely understand.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Privacy-Enhancing Technologies in Practice',
            content: `<p>Collaboration between privacy and AI teams increasingly involves choosing privacy-enhancing technologies (PETs). Each offers different protection and trade-offs.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Technique</th><th>What It Does</th><th>Trade-off</th></tr>
                </thead>
                <tbody>
                    <tr><td>Differential privacy</td><td>Adds calibrated noise so outputs reveal almost nothing about any one individual; strength controlled by a parameter, epsilon</td><td>Stronger privacy reduces accuracy, especially for small groups. NIST SP 800-226 (2025) guides evaluation of vendor claims.</td></tr>
                    <tr><td>Federated learning</td><td>Trains a shared model without centralizing raw data</td><td>Engineering complexity; model updates can still leak information without further safeguards</td></tr>
                    <tr><td>Synthetic data</td><td>Generates artificial records preserving statistical properties</td><td>May still leak information if generated from small or unusual datasets; may miss rare patterns</td></tr>
                    <tr><td>Pseudonymization</td><td>Replaces identifiers with codes held separately</td><td>A safeguard, but the data remains personal data for whoever holds the key (EDPB Guidelines 01/2025)</td></tr>
                    <tr><td>Secure multi-party computation</td><td>Lets parties compute jointly over data without seeing each other's inputs</td><td>Computational cost; specialist expertise</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">The Everyday Privacy Risk</div>
                <p>The most common AI privacy failure in many organizations is not a sophisticated attack but staff pasting personal data into public generative AI tools. Acceptable use policies, enterprise contracts with no-training terms, and data loss prevention controls address this directly (see Chapter 10's Beyond the Book section).</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'According to EDPB Opinion 28/2024, can an AI model trained on personal data automatically be treated as anonymous?',
            options: [
                'Yes, always',
                'No - anonymity must be demonstrated case by case, showing extraction of personal data is insignificantly likely',
                'Only if it is open source',
                'Only if trained outside the EU'
            ],
            correct: 1,
            explanation: 'The EDPB rejected automatic anonymity; it must be demonstrated for each model.'
        },
        {
            type: 'multiple-choice',
            question: 'In Dun & Bradstreet Austria (C-203/22), what did the CJEU say about explaining automated decisions?',
            options: [
                'Providing the algorithm\'s mathematical formula is sufficient',
                'The explanation must convey the procedure and principles actually applied in a way the person can understand',
                'No explanation is ever required',
                'Only courts may receive explanations'
            ],
            correct: 1,
            explanation: 'The Court required an intelligible explanation of the procedure and principles applied; formulas or code alone do not suffice.'
        },
        {
            type: 'multiple-choice',
            question: 'Under GDPR, pseudonymized data held by an organization that also holds the re-identification key is:',
            options: [
                'Anonymous and outside GDPR',
                'Still personal data, with pseudonymization acting as a safeguard',
                'Automatically special category data',
                'Exempt if used for AI'
            ],
            correct: 1,
            explanation: 'Pseudonymized data remains personal data for a controller able to re-identify it; pseudonymization reduces risk but does not remove GDPR obligations.'
        }
    ]
};

// =====================================================================
// CHAPTER 12
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch12'] = {
    sections: [
        {
            title: 'Beyond the Book: EU AI Act Article 14 in Practice',
            content: `<p>The book's case for human oversight is now codified in law. For high-risk AI systems, Article 14 requires design that enables effective oversight by people, commensurate with the system's risks, autonomy, and context. Overseers must be enabled, as appropriate, to:</p>
            <ol>
                <li>understand the system's capacities and limitations and monitor its operation, detecting anomalies and unexpected performance;</li>
                <li>remain aware of the tendency to over-rely on its output (automation bias);</li>
                <li>correctly interpret its output;</li>
                <li>decide not to use the system, or to disregard, override, or reverse its output; and</li>
                <li>intervene or interrupt the system through a "stop" button or similar procedure that brings it to a safe halt.</li>
            </ol>

            <p>For remote biometric identification, Article 14(5) adds a <strong>two-person rule</strong>: no action may be taken on an identification unless separately verified by at least two competent people, subject to narrow exceptions.</p>

            <div class="info-box important">
                <div class="info-box-title">Design and Deployment Share the Duty</div>
                <p>Providers must build these capabilities into the system; deployers must assign oversight to people with the necessary competence, training, authority, and support (Article 26(2)). Either half failing defeats the safeguard.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Why Oversight Fails, and How to Tell',
            content: `<p>The book identifies challenges in human oversight. Research since then gives those challenges names and measurable symptoms.</p>

            <ul>
                <li><strong>Automation bias:</strong> people follow automated advice even when it is wrong, and miss problems the system does not flag. It affects experts as well as novices and is worsened by time pressure.</li>
                <li><strong>Complacency with reliable systems:</strong> the more often a system is right, the less carefully people check it - so its rare errors slip through.</li>
                <li><strong>The "moral crumple zone":</strong> a term coined by researcher Madeleine Clare Elish for how blame for automated failures collapses onto the nearest human, even when that person had little real control.</li>
            </ul>

            <h3>Measuring Whether Oversight Is Real</h3>
            <table class="content-table">
                <thead>
                    <tr><th>Signal</th><th>Warning Sign</th></tr>
                </thead>
                <tbody>
                    <tr><td>Override rate</td><td>Near zero for long periods, suggesting rubber-stamping</td></tr>
                    <tr><td>Time per decision</td><td>Far shorter than a careful assessment requires</td></tr>
                    <tr><td>Override quality</td><td>Appeals show overrides and acceptances are equally often wrong</td></tr>
                    <tr><td>Workload</td><td>Throughput targets that make overriding impractical</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">Legal Stakes</div>
                <p>If human review is nominal, decisions may in substance be "solely automated" under GDPR Article 22, triggering its protections regardless of the organization's intent.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Oversight for AI Agents',
            content: `<p>AI agents - systems that plan and take multi-step actions using tools - challenge the traditional model of a human reviewing each output, because an agent may take many actions between human checkpoints.</p>

            <h3>Oversight Patterns for Agents</h3>
            <ul>
                <li><strong>Approval gates:</strong> require explicit human approval before consequential or irreversible actions (sending communications to the public, changing records, making payments).</li>
                <li><strong>Bounded autonomy:</strong> define in writing which decisions the agent may take alone and which it must escalate.</li>
                <li><strong>Least privilege:</strong> give the agent access only to the tools and data its task requires.</li>
                <li><strong>Action logging:</strong> record every action with the agent's identity and the human authority under which it acted.</li>
                <li><strong>Interruptibility:</strong> make sure the agent can be paused or stopped reliably at any point.</li>
            </ul>

            <p>Singapore's Model AI Governance Framework for Agentic AI - first published in January 2026 and updated to version 1.5 by mid-2026 - was the first government framework addressing these issues, and describes itself as a living document. Formal international standards for agentic AI are still in development.</p>

            <div class="info-box tip">
                <div class="info-box-title">Start Conservative</div>
                <p>Until your policies explicitly cover agents, keep agents in narrow roles with human approval for anything consequential, and expand autonomy only as monitoring evidence justifies it.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which of the following is one of the capabilities EU AI Act Article 14 requires overseers of high-risk systems to have?',
            options: [
                'The ability to retrain the model from scratch',
                'The ability to override or reverse the system\'s output and to stop the system safely',
                'The ability to change the vendor\'s source code',
                'The ability to approve the system\'s CE marking'
            ],
            correct: 1,
            explanation: 'Article 14(4) includes deciding not to use, disregarding, overriding, or reversing output, and interrupting the system via a stop procedure.'
        },
        {
            type: 'multiple-choice',
            question: 'A team of reviewers has overridden an AI system in only a handful of cases over two years, spending under a minute per case. What does this most likely indicate?',
            options: [
                'The system is perfect',
                'Possible rubber-stamping due to automation bias or workload, which may make decisions effectively solely automated',
                'The reviewers are over-qualified',
                'The system should be given more autonomy'
            ],
            correct: 1,
            explanation: 'Near-zero overrides combined with very short review times are warning signs that oversight is nominal.'
        },
        {
            type: 'multiple-choice',
            question: 'Which oversight pattern is most important for an AI agent that can send letters to members of the public?',
            options: [
                'Removing all logging to protect privacy',
                'Requiring human approval before letters are sent, with logging and the ability to stop the agent',
                'Giving the agent access to all agency systems',
                'Reviewing the agent once a year'
            ],
            correct: 1,
            explanation: 'Consequential, externally visible actions should require human approval, backed by action logging and reliable interruptibility.'
        }
    ]
};

// =====================================================================
// CHAPTER 13
// =====================================================================
BOOK1_UPDATES.chapters['book1-ch13'] = {
    sections: [
        {
            title: 'Beyond the Book: Stakeholder Analysis as a Legal Duty',
            content: `<p>The book argues that stakeholder engagement builds trust. Under the EU AI Act, part of it is now mandatory. Article 27 requires public bodies (and certain other deployers) to carry out a <strong>Fundamental Rights Impact Assessment (FRIA)</strong> before first deploying a high-risk AI system. It must describe:</p>
            <ul>
                <li>the deployer's processes in which the system will be used, and the intended purpose;</li>
                <li>the period and frequency of intended use;</li>
                <li>the <strong>categories of natural persons and groups likely to be affected</strong>;</li>
                <li>the specific risks of harm to those people and groups;</li>
                <li>the human oversight measures; and</li>
                <li>the measures to be taken if the risks materialize, including internal governance and complaint mechanisms.</li>
            </ul>
            <p>The deployer must notify the market surveillance authority of the results, using a template provided by the EU AI Office. Where a GDPR Data Protection Impact Assessment already covers some elements, the FRIA complements it.</p>

            <div class="info-box important">
                <div class="info-box-title">Timing</div>
                <p>Following the 2026 amendment, FRIAs will be required from 2 December 2027 for Annex III systems. Agencies that begin practicing structured stakeholder impact analysis now will be ready, and will make better deployment decisions in the meantime.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Public Transparency Registers',
            content: `<p>A powerful way to sustain public trust is standing transparency: publishing, before anyone asks, what AI a public body uses and how.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Mechanism</th><th>Example</th></tr>
                </thead>
                <tbody>
                    <tr><td>City algorithm registers</td><td>Amsterdam and Helsinki launched public AI registers in 2020, describing systems, data, and human oversight in plain language</td></tr>
                    <tr><td>National transparency standards</td><td>The UK's Algorithmic Transparency Recording Standard, required for central government departments</td></tr>
                    <tr><td>Public inventories</td><td>US federal agencies' annual AI use case inventories under OMB M-25-21</td></tr>
                    <tr><td>Statutory registration</td><td>The EU database for high-risk AI systems, including registration of public authorities' use (EU AI Act Articles 49 and 71)</td></tr>
                    <tr><td>Published impact assessments</td><td>Canada's Algorithmic Impact Assessments under its Directive on Automated Decision-Making</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">What a Good Entry Answers</div>
                <p>What does the system do? Why do we use it? What data does it use? Who checks its outputs? How can I get an explanation or challenge a decision? Entries written for the public, not the regulator, build the most trust.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Deliberative Engagement Methods',
            content: `<p>For contested or high-stakes uses of AI, deliberative methods give the public a genuine role in shaping decisions rather than simply reacting to them.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Method</th><th>How It Works</th><th>Best Suited For</th></tr>
                </thead>
                <tbody>
                    <tr><td>Citizens' jury or panel</td><td>A small, demographically representative group hears evidence from experts and affected people, deliberates, and makes recommendations</td><td>Ethical trade-offs such as whether to use facial recognition in public spaces</td></tr>
                    <tr><td>Citizens' assembly</td><td>A larger representative body deliberating over several sessions</td><td>Broad questions about AI's role in public services</td></tr>
                    <tr><td>Community advisory group</td><td>A standing group representing affected communities</td><td>Ongoing oversight of a specific system</td></tr>
                    <tr><td>Co-design</td><td>Affected people participate as design partners from problem framing onward</td><td>Systems affecting marginalized or vulnerable groups</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">Close the Loop</div>
                <p>Engagement that cannot change the outcome damages trust more than no engagement at all. Report back to participants on what changed because of their input - and explain honestly why other recommendations were not adopted.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which EU AI Act article requires public bodies to carry out a Fundamental Rights Impact Assessment before deploying a high-risk AI system?',
            options: ['Article 5', 'Article 14', 'Article 27', 'Article 50'],
            correct: 2,
            explanation: 'Article 27 sets out the FRIA requirement, including identifying categories of people and groups likely to be affected.'
        },
        {
            type: 'multiple-choice',
            question: 'Which jurisdiction requires central government departments to publish records using the Algorithmic Transparency Recording Standard?',
            options: ['The United Kingdom', 'Japan', 'Brazil', 'Texas'],
            correct: 0,
            explanation: 'The UK\'s Algorithmic Transparency Recording Standard is required for central government departments.'
        },
        {
            type: 'multiple-choice',
            question: 'What is a citizens\' jury?',
            options: [
                'A court that hears AI lawsuits',
                'A small, demographically representative group that hears evidence, deliberates, and makes recommendations',
                'An online poll open to anyone',
                'A panel of AI vendors'
            ],
            correct: 1,
            explanation: 'Citizens\' juries bring together a representative group to deliberate on evidence and recommend a course of action.'
        }
    ]
};

// =====================================================================
// FINAL ASSESSMENT - additional questions on the Beyond the Book material
// =====================================================================
BOOK1_UPDATES.finalTest = [
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Which statement about the EU AI Act is accurate as of December 2026?',
        options: [
            'None of it applies yet',
            'Prohibitions, GPAI rules, and transparency duties apply; high-risk obligations apply from December 2027 (stand-alone) and August 2028 (embedded in products)',
            'It was repealed in 2026',
            'It applies only to EU institutions'
        ],
        correct: 1,
        explanation: 'The 2026 amendment postponed only the high-risk obligations; much of the Act already applies.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Which standard specifies certifiable requirements for an AI management system?',
        options: ['ISO/IEC 42001', 'ISO/IEC 22989', 'ISO 31000', 'NIST AI RMF'],
        correct: 0,
        explanation: 'ISO/IEC 42001 is the certifiable AI management system standard; 22989 is terminology, ISO 31000 is general risk guidance, and the NIST AI RMF is a voluntary framework.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) In the Three Lines Model, which line sets AI policies and challenges the risk assessments of product teams?',
        options: ['First line', 'Second line', 'Third line', 'External auditor'],
        correct: 1,
        explanation: 'The second line - risk, compliance, privacy, and AI governance functions - sets standards and provides challenge; the third line (internal audit) provides independent assurance.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) In the SCHUFA judgment, why was a credit agency\'s score treated as an automated decision under GDPR Article 22?',
        options: [
            'Because the agency used AI',
            'Because the bank drew strongly on the score when making its own decision',
            'Because the score used special category data',
            'Because the agency was located outside the EU'
        ],
        correct: 1,
        explanation: 'The CJEU held that producing the score falls within Article 22 when a third party draws strongly on it to make its decision.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) What is the safest default for overseeing a newly piloted AI agent that can take actions in agency systems?',
        options: [
            'Full autonomy to maximize efficiency',
            'Narrow permissions, human approval for consequential actions, action logging, and reliable interruptibility',
            'No logging, to reduce cost',
            'Annual review only'
        ],
        correct: 1,
        explanation: 'Conservative controls should apply until policies and monitoring evidence justify more autonomy.'
    }
];

// =====================================================================
// MERGE INTO COURSE DATA
// =====================================================================
function applyBookCourseUpdates(course, updates) {
    if (!course || course._beyondTheBookApplied) return;
    let addedWords = 0;
    const countWords = html => html.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
    course.chapters.forEach(ch => {
        const u = updates.chapters[ch.id];
        if (!u) return;
        const words = u.sections.reduce((n, s) => n + countWords(s.content), 0);
        addedWords += words;
        ch.content.sections.push(...u.sections);
        ch.content.chapterTest.questions.push(...u.questions);
        // Extend the chapter's stated duration by the added reading time (~150 words/min) and quiz items
        const base = parseInt(ch.duration, 10);
        if (!isNaN(base)) {
            const extra = Math.ceil((words / 150 + u.questions.length) / 5) * 5;
            ch.duration = (base + extra) + ' min';
        }
    });
    if (updates.finalTest && updates.finalTest.length) {
        course.finalTest.questions.push(...updates.finalTest);
    }
    if (updates.courseDuration) course.duration = updates.courseDuration;
    course.description += ' Each chapter also includes clearly marked "Beyond the Book" sections, written separately from the source text, that bring the material up to date with law, standards, and practice as of December 2026.';
    course._beyondTheBookApplied = true;
    return addedWords;
}

if (typeof BOOK_COURSE1_DATA !== 'undefined') {
    applyBookCourseUpdates(BOOK_COURSE1_DATA, BOOK1_UPDATES);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BOOK1_UPDATES, applyBookCourseUpdates };
}
