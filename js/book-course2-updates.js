/**
 * Course 2: Model Risk Management - "Beyond the Book" supplementary material
 *
 * Clearly labelled supplementary sections and questions for chapters 14-23, current as of
 * December 2026. Kept separate from book-course2-data.js so that material derived from the
 * source book stays distinguishable from material added later; nothing here should be
 * attributed to the book's author. Relies on applyBookCourseUpdates() defined in
 * book-course1-updates.js, which must be loaded first.
 */

const BOOK2_UPDATES = { chapters: {}, finalTest: [] };

// =====================================================================
// CHAPTER 14
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch14'] = {
    sections: [
        {
            title: 'Beyond the Book: The Evidence Base in 2025-2026',
            content: `<p>The book raises the environmental footprint of AI as a governance concern. Authoritative estimates published since then show the scale.</p>

            <ul>
                <li>The International Energy Agency's <em>Energy and AI</em> report (April 2025) estimated that data centers used around 415 TWh of electricity in 2024 - roughly 1.5% of global electricity consumption - and projected this could more than double to around 945 TWh by 2030, with AI a major driver of growth.</li>
                <li>Impacts are concentrated locally. Where large data centers cluster, they can strain grid capacity and water supplies even when their share of national consumption looks small.</li>
                <li>Water is used both directly, for cooling, and indirectly, in generating the electricity data centers consume.</li>
                <li>Energy use occurs in both training (a large, one-off cost per model) and inference (an ongoing cost that grows with every use). As generative AI adoption grows, inference increasingly dominates.</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Why It Is a Governance Issue</div>
                <p>The UNESCO Recommendation on the Ethics of AI names environment and ecosystem flourishing as one of its four core values, and the OECD AI Principles include sustainable development. Environmental impact is part of the case for or against an AI use, not just an operating cost.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Disclosure and Reporting Requirements',
            content: `<p>Environmental transparency about AI is beginning to appear in binding rules.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Instrument</th><th>Requirement</th></tr>
                </thead>
                <tbody>
                    <tr><td>EU AI Act, Annex XI</td><td>Technical documentation that general-purpose AI model providers must maintain includes the known or estimated energy consumption of the model</td></tr>
                    <tr><td>EU AI Act, Article 40</td><td>The Commission's standardization requests include deliverables on reporting and documentation to improve AI systems' resource performance, such as reducing energy consumption</td></tr>
                    <tr><td>EU Energy Efficiency Directive (recast 2023)</td><td>Operators of data centers above a power threshold must report energy performance data, feeding an EU database</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Ask Your Suppliers</div>
                <p>When procuring AI services, ask for energy use information per unit of work, the provider's energy sourcing, and data center locations. Few buyers ask today; asking signals that efficiency is a selection criterion.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Practical Green AI Governance',
            content: `<p>Governance teams can reduce AI's environmental footprint through ordinary decisions:</p>
            <ol>
                <li><strong>Question the need.</strong> Include environmental cost in the initial "is AI the right solution?" assessment. A simpler non-AI approach may meet the need.</li>
                <li><strong>Right-size the model.</strong> A smaller or task-specific model often performs a narrow task well at a fraction of the energy of the largest general-purpose model.</li>
                <li><strong>Engineer for efficiency.</strong> Caching repeated requests, limiting unnecessary output length, and batching work all reduce inference energy.</li>
                <li><strong>Consider location and timing.</strong> Where workloads are flexible, regions and times with cleaner electricity reduce emissions.</li>
                <li><strong>Measure.</strong> Track energy or emissions per transaction for significant AI systems, so improvements can be seen and targets set.</li>
            </ol>

            <div class="info-box warning">
                <div class="info-box-title">Avoid Vague Claims</div>
                <p>Statements such as "our AI is green" without measured, verifiable figures risk being treated as misleading environmental claims. Report what you measure, and say how.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'According to the IEA\'s 2025 Energy and AI report, roughly how much electricity could data centers use globally by 2030?',
            options: ['Around 45 TWh', 'Around 945 TWh', 'Around 9,450 TWh', 'It will fall to zero'],
            correct: 1,
            explanation: 'The IEA projected data center consumption could rise from about 415 TWh in 2024 to around 945 TWh by 2030.'
        },
        {
            type: 'multiple-choice',
            question: 'Under the EU AI Act, which providers must document the known or estimated energy consumption of their models?',
            options: [
                'Deployers of chatbots',
                'Providers of general-purpose AI models, under Annex XI',
                'Only providers outside the EU',
                'No one - energy is not mentioned'
            ],
            correct: 1,
            explanation: 'Annex XI technical documentation for GPAI model providers includes known or estimated energy consumption.'
        },
        {
            type: 'multiple-choice',
            question: 'Which choice usually has the largest effect on the energy footprint of a narrow AI task?',
            options: [
                'Using the largest available model for every task',
                'Right-sizing to the smallest model that reliably meets the requirement',
                'Making outputs as long as possible',
                'Disabling caching'
            ],
            correct: 1,
            explanation: 'Smaller, task-appropriate models can meet narrow needs with far less energy than the largest general-purpose models.'
        }
    ]
};

// =====================================================================
// CHAPTER 15
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch15'] = {
    sections: [
        {
            title: 'Beyond the Book: The Notification Clocks',
            content: `<p>Rapid response now runs against legal deadlines. A single AI incident can start several clocks at once, and the earliest is often not the AI-specific one.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Regime</th><th>Trigger</th><th>Deadline</th></tr>
                </thead>
                <tbody>
                    <tr><td>EU AI Act Art. 73 (providers of high-risk AI)</td><td>Serious incident</td><td>No later than 15 days after awareness; 10 days where a death is involved; 2 days for widespread infringements or serious disruption of critical infrastructure</td></tr>
                    <tr><td>EU AI Act Art. 26(5) (deployers)</td><td>Serious incident or risk identified</td><td>Inform the provider immediately; suspend use where the system presents a risk</td></tr>
                    <tr><td>GDPR Art. 33</td><td>Personal data breach (e.g., an AI assistant disclosing someone's data)</td><td>Notify the supervisory authority without undue delay and, where feasible, within 72 hours</td></tr>
                    <tr><td>GDPR Art. 34</td><td>Breach likely to result in high risk to individuals</td><td>Inform affected individuals without undue delay</td></tr>
                    <tr><td>NIS2 Art. 23 (essential and important entities)</td><td>Significant cybersecurity incident</td><td>Early warning within 24 hours; incident notification within 72 hours; final report within one month</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">Pre-Map Before the Crisis</div>
                <p>Decide in advance which incident types trigger which notifications, who decides, and who sends them. A crisis is the wrong time to discover that the data protection officer, security team, and AI system owner each assumed someone else was reporting.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Stop Buttons and Safe Degradation',
            content: `<p>The fastest containment action in an AI crisis is usually to stop or limit the system. That only works if it was designed in.</p>

            <ul>
                <li><strong>A legal design requirement:</strong> EU AI Act Article 14(4)(e) requires that overseers of high-risk systems be able to interrupt the system through a "stop" button or similar procedure that brings it to a halt in a safe state.</li>
                <li><strong>Graceful degradation:</strong> define fallback modes in advance - for example, routing all cases to manual review, reverting to the last validated model version, or disabling only the risky feature (such as automated sending) while keeping the rest.</li>
                <li><strong>Rollback readiness:</strong> keep previous approved model versions and configurations ready to restore, and test the restore process.</li>
                <li><strong>A living manual process:</strong> if no staff remember how to do the work without AI, "turning it off" stops the service entirely.</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Pre-Authorize the Decision</div>
                <p>Name, in advance, who may suspend each critical AI system - including out of hours - without waiting for a committee. Delays in deciding to stop are a recurring feature of AI incidents that caused avoidable harm.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Tabletop Exercises for AI Crises',
            content: `<p>Rapid response protocols should be rehearsed. Tabletop exercises walk a cross-functional team through a realistic scenario to test decisions, communication, and notification paths. Scenarios worth rehearsing in 2026 include:</p>

            <table class="content-table">
                <thead>
                    <tr><th>Scenario</th><th>What It Tests</th></tr>
                </thead>
                <tbody>
                    <tr><td>A public-facing chatbot gives dangerous or unlawful advice that spreads on social media</td><td>Suspension authority; public communications; content review</td></tr>
                    <tr><td>A deepfake video of a senior official circulates</td><td>Verification; rapid public correction; platform takedown routes</td></tr>
                    <tr><td>Analysis reveals a deployed model has been disadvantaging a protected group for months</td><td>Identifying all affected people; remediation; regulatory notification</td></tr>
                    <tr><td>Hidden instructions in a document cause an AI assistant to leak personal data</td><td>Security and privacy coordination; the GDPR 72-hour clock</td></tr>
                    <tr><td>A vendor withdraws or materially changes the foundation model your service depends on</td><td>Fallback processes; contract rights; continuity</td></tr>
                    <tr><td>An AI agent takes an unauthorized action in a live system</td><td>Interruptibility; action logs; agent permissions</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Include the Right People</div>
                <p>Exercises should include the system owner, technical leads, legal counsel, the data protection officer, security, communications, and frontline service managers - the same people who will need to act together in a real event.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'An AI assistant leaks one citizen\'s personal data to another. Under GDPR, how quickly must the supervisory authority generally be notified?',
            options: ['Within 15 days', 'Without undue delay and, where feasible, within 72 hours', 'Within one year', 'Notification is never required'],
            correct: 1,
            explanation: 'GDPR Article 33 requires notification without undue delay and, where feasible, within 72 hours, unless the breach is unlikely to result in risk.'
        },
        {
            type: 'multiple-choice',
            question: 'Which EU AI Act provision requires that high-risk systems can be interrupted through a "stop" button or similar procedure?',
            options: ['Article 5', 'Article 14(4)(e)', 'Article 50', 'Article 99'],
            correct: 1,
            explanation: 'Article 14(4)(e) requires that overseers be able to intervene or interrupt the system so it halts in a safe state.'
        },
        {
            type: 'multiple-choice',
            question: 'Under NIS2, what is the first reporting step for a significant cybersecurity incident?',
            options: ['A final report within one year', 'An early warning within 24 hours', 'A press release within 7 days', 'No reporting is required'],
            correct: 1,
            explanation: 'NIS2 Article 23 requires an early warning within 24 hours, an incident notification within 72 hours, and a final report within one month.'
        }
    ]
};

// =====================================================================
// CHAPTER 16
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch16'] = {
    sections: [
        {
            title: 'Beyond the Book: AI Literacy Becomes an Expectation in Law',
            content: `<p>The book makes the case for capacity building across AI actors. In the EU this became a legal expectation in February 2025, when Article 4 of the AI Act - on AI literacy - began to apply. It addresses the skills, knowledge, and understanding that allow providers, deployers, and affected persons to make informed use of AI and to be aware of its opportunities, risks, and possible harms.</p>

            <p>As originally adopted, Article 4 required providers and deployers to take measures to ensure, to their best extent, a sufficient level of AI literacy among staff dealing with AI systems. The 2026 "Digital Omnibus" amendment softened this requirement. Two things have not changed:</p>
            <ul>
                <li>The Act's human oversight rules still require that people overseeing high-risk AI have the necessary competence, training, and authority (Articles 14 and 26(2)).</li>
                <li>ISO/IEC 42001 Clause 7.2 requires organizations to determine and ensure the competence of people doing work that affects AI performance, and to retain evidence of it.</li>
            </ul>

            <p>In the US, OMB M-25-21 directs federal agencies to build AI capability across their workforce as part of their AI strategies.</p>

            <div class="info-box important">
                <div class="info-box-title">Literacy Is a Control</div>
                <p>Untrained overseers cannot catch errors, untrained buyers cannot assess vendors, and untrained staff cannot recognize when they are leaking data into an AI tool. Capacity building is not a soft extra; it is what makes other controls work.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Competency Frameworks and Professional Credentials',
            content: `<p>Capacity building is most effective when tied to a competency framework that defines what each role needs to know and do.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Role</th><th>Core Competencies</th></tr>
                </thead>
                <tbody>
                    <tr><td>All staff</td><td>What AI can and cannot do; acceptable use rules; recognizing and reporting concerns; data protection when using AI tools</td></tr>
                    <tr><td>Overseers and users of specific systems</td><td>The system's limitations and error patterns; automation bias; when and how to override</td></tr>
                    <tr><td>Data scientists and engineers</td><td>Bias testing, explainability methods, privacy-enhancing technologies, secure development, documentation duties</td></tr>
                    <tr><td>Risk, compliance, and audit</td><td>AI regulation and standards; AI-specific risk assessment; auditing AI systems</td></tr>
                    <tr><td>Procurement</td><td>AI due diligence; contract protections; supply-chain risk</td></tr>
                    <tr><td>Executives and boards</td><td>Strategic risk; accountability; risk appetite; the right oversight questions</td></tr>
                </tbody>
            </table>

            <p>A professional credentials market has grown alongside: professional bodies now offer AI governance certifications, and training providers offer ISO/IEC 42001 implementer and lead auditor courses. These can help structure learning, but no single credential guarantees competence for a specific role.</p>

            <div class="info-box tip">
                <div class="info-box-title">Prioritize Overseers</div>
                <p>If resources are limited, train the people who oversee high-risk systems first. Their competence is the safeguard regulators rely on most directly.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Measuring Whether Capacity Building Works',
            content: `<p>Course completion rates measure attendance, not capability. Better measures look at what people can do:</p>
            <ul>
                <li><strong>Scenario-based assessments:</strong> realistic cases that require applying knowledge - for example, spotting the governance gap in a proposed AI deployment.</li>
                <li><strong>Practical exercises:</strong> tabletop crisis drills, red-team exercises, or reviewing a real model card.</li>
                <li><strong>Operational indicators:</strong> override patterns, quality of risk assessments submitted for approval, and the number and quality of concerns raised.</li>
                <li><strong>Policy indicators:</strong> fewer incidents of sensitive data entered into unapproved AI tools after training.</li>
            </ul>

            <div class="info-box example">
                <div class="info-box-title">An Evidence Trail</div>
                <p>Recording who was trained, on what, when, and how they performed on assessments produces exactly the evidence ISO/IEC 42001 Clause 7.2 and oversight obligations call for - and shows a regulator that competence was managed, not assumed.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which ISO/IEC 42001 clause requires an organization to ensure and evidence the competence of people whose work affects AI performance?',
            options: ['Clause 4.3', 'Clause 7.2', 'Clause 9.3', 'Annex A.10'],
            correct: 1,
            explanation: 'Clause 7.2 (Competence) requires determining necessary competence, ensuring it, and retaining documented evidence.'
        },
        {
            type: 'multiple-choice',
            question: 'If training resources are limited, which group should generally be prioritized?',
            options: [
                'Staff who never interact with AI',
                'People who oversee high-risk AI systems',
                'External vendors',
                'Only the IT department'
            ],
            correct: 1,
            explanation: 'Overseers of high-risk systems are the human safeguard the law relies on most directly, so their competence matters most.'
        },
        {
            type: 'multiple-choice',
            question: 'Which is the best evidence that an AI training program is effective?',
            options: [
                'The number of people who opened the course',
                'Performance on scenario-based assessments and improvements in operational indicators',
                'The length of the training videos',
                'The number of slides presented'
            ],
            correct: 1,
            explanation: 'Capability is shown by applying knowledge in realistic scenarios and by changes in real-world behavior, not by attendance.'
        }
    ]
};

// =====================================================================
// CHAPTER 17
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch17'] = {
    sections: [
        {
            title: 'Beyond the Book: Copyright and AI Training - Where Things Stand',
            content: `<p>The use of copyrighted material to train AI models remains one of the most contested legal questions in the field. The position differs by jurisdiction.</p>

            <h3>European Union</h3>
            <ul>
                <li>The 2019 Copyright in the Digital Single Market Directive provides text-and-data-mining exceptions. For general purposes (Article 4), rightsholders may <strong>opt out</strong> by reserving their rights, for example in machine-readable form.</li>
                <li>The EU AI Act (Article 53) requires general-purpose AI model providers to put in place a policy to comply with EU copyright law, including identifying and respecting such opt-outs, and to publish a sufficiently detailed summary of training content using a template issued by the AI Office.</li>
                <li>The GPAI Code of Practice (2025) includes a dedicated copyright chapter setting out how providers can meet these duties.</li>
            </ul>

            <h3>United States</h3>
            <p>Whether training on copyrighted works is "fair use" is being decided case by case in numerous lawsuits, with differing results at different stages. The US Copyright Office has published a multi-part report on copyright and AI, including a part on generative AI training. Treat this area as unsettled and check current case law before relying on any position.</p>

            <div class="info-box warning">
                <div class="info-box-title">Governance Implication</div>
                <p>When procuring or building generative AI, ask how training data was obtained, whether opt-outs were respected, and what contractual protection the provider offers if outputs infringe third-party rights.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Who Owns AI-Generated Output?',
            content: `<p>The book raises questions of authorship and ownership. Authorities have since provided clearer answers in some jurisdictions.</p>

            <ul>
                <li><strong>US Copyright Office (Part 2 report, January 2025):</strong> copyright protects only material with sufficient human authorship. Prompts alone generally do not provide enough human control to make the user the author of the output; but human selection, arrangement, or modification of AI-generated material, and human-authored work incorporating it, can be protected.</li>
                <li><strong><em>Thaler v. Perlmutter</em> (US Court of Appeals for the D.C. Circuit, 2025):</strong> affirmed the refusal to register a work listing an AI system as its sole author, holding that copyright requires human authorship.</li>
                <li><strong>United Kingdom:</strong> the Copyright, Designs and Patents Act 1988 contains a distinctive provision for "computer-generated works" with no human author, treating the person who made the necessary arrangements as the author - an approach under review as part of UK consultation on copyright and AI.</li>
                <li><strong>Patents:</strong> courts in several major jurisdictions, including the UK Supreme Court (2023), have held that an AI system cannot be named as an inventor.</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">Practical Rule for Organizations</div>
                <p>If your organization needs to own and protect content, ensure meaningful human authorship - substantive human creation, selection, or editing - and keep a record of it. Do not assume purely AI-generated output is protected.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Contracts, Indemnities, and Content Provenance',
            content: `<h3>Contract Terms</h3>
            <ul>
                <li><strong>Data rights:</strong> who owns inputs, outputs, and any model fine-tuned on your data; whether the provider may train on your data. US federal acquisition guidance (OMB M-25-22) emphasizes protecting government data and preventing its use to train commercial models without consent.</li>
                <li><strong>IP indemnities:</strong> several major providers offer to defend customers against third-party copyright claims arising from generative output, usually subject to conditions such as using built-in content filters. Read the conditions carefully.</li>
                <li><strong>Confidentiality:</strong> retention periods and human review of prompts by the provider.</li>
            </ul>

            <h3>Content Provenance and Labeling</h3>
            <p>Signaling where content came from is becoming mandatory:</p>
            <ul>
                <li><strong>EU AI Act Article 50(2):</strong> providers of systems generating synthetic audio, images, video, or text must mark outputs in a machine-readable format as artificially generated (applicable from 2 December 2026). Article 50(4) requires deployers to disclose deepfakes.</li>
                <li><strong>China:</strong> mandatory labeling rules for AI-generated synthetic content have applied since September 2025.</li>
                <li><strong>California SB 942:</strong> requires covered providers to offer detection tools and embed disclosures in AI-generated content.</li>
                <li><strong>C2PA Content Credentials:</strong> an open technical standard for attaching tamper-evident provenance information to media, widely adopted by technology and media organizations.</li>
            </ul>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Under the EU AI Act, what must general-purpose AI model providers publish about their training content?',
            options: [
                'Nothing',
                'A sufficiently detailed summary of the content used for training, using the AI Office template',
                'Every individual training document',
                'Only the model\'s name'
            ],
            correct: 1,
            explanation: 'Article 53 requires a public summary of training content, alongside a copyright compliance policy that respects opt-outs.'
        },
        {
            type: 'multiple-choice',
            question: 'According to the US Copyright Office\'s January 2025 report, are AI outputs generated from prompts alone generally protected by copyright?',
            options: [
                'Yes, the prompt writer is always the author',
                'Generally no - prompts alone usually lack sufficient human control, though human selection, arrangement, or modification can be protected',
                'Yes, the AI developer owns all outputs',
                'Copyright never applies to any work involving AI'
            ],
            correct: 1,
            explanation: 'The Office requires sufficient human authorship; prompting alone generally does not meet the threshold.'
        },
        {
            type: 'multiple-choice',
            question: 'What is C2PA Content Credentials?',
            options: [
                'A copyright registration office',
                'An open technical standard for attaching tamper-evident provenance information to media',
                'An EU regulation on AI liability',
                'A type of AI model'
            ],
            correct: 1,
            explanation: 'C2PA defines a standard for provenance metadata ("Content Credentials") that helps show how media was created and edited.'
        }
    ]
};

// =====================================================================
// CHAPTER 18
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch18'] = {
    sections: [
        {
            title: 'Beyond the Book: Audit Criteria Available in 2026',
            content: `<p>An audit needs criteria to audit against. Since the book was written, a set of recognized criteria has emerged.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Criteria</th><th>Use in AI Audits</th></tr>
                </thead>
                <tbody>
                    <tr><td>ISO/IEC 42001</td><td>Certification audits of an AI management system by accredited bodies</td></tr>
                    <tr><td>ISO/IEC 42006 (2025)</td><td>Requirements for bodies that audit and certify AI management systems, including auditor competence</td></tr>
                    <tr><td>ISO 19011</td><td>General guidance on auditing management systems</td></tr>
                    <tr><td>EU AI Act conformity assessment</td><td>Internal control by providers for most high-risk systems; assessment by independent notified bodies for certain biometric systems</td></tr>
                    <tr><td>NIST AI RMF</td><td>Outcome-based criteria for assessing risk management practices</td></tr>
                    <tr><td>NYC Local Law 144</td><td>Mandatory independent bias audits of automated employment decision tools</td></tr>
                    <tr><td>Internal audit frameworks</td><td>Professional bodies such as the Institute of Internal Auditors publish AI auditing frameworks for internal audit functions</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">Name the Criteria</div>
                <p>An audit report should always state which criteria were used. "We audited the AI" without named criteria makes the conclusions impossible to interpret or compare.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Audit Types and Access Levels',
            content: `<p>"AI audit" covers very different activities. Being precise prevents over-reliance on a report that tested less than its title suggests.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Type</th><th>Question Answered</th></tr>
                </thead>
                <tbody>
                    <tr><td>Governance / process audit</td><td>Are the right processes designed and actually followed?</td></tr>
                    <tr><td>Technical / outcome audit</td><td>Does the system actually perform accurately, fairly, and robustly?</td></tr>
                    <tr><td>Documentation audit</td><td>Is required documentation complete and accurate?</td></tr>
                    <tr><td>Compliance audit</td><td>Are specific legal or contractual requirements met?</td></tr>
                </tbody>
            </table>

            <h3>Access Levels</h3>
            <ul>
                <li><strong>Black-box:</strong> inputs and outputs only - useful for outcome testing, but cannot explain causes.</li>
                <li><strong>Grey-box:</strong> plus documentation and some internal information.</li>
                <li><strong>White-box:</strong> full access to code, data, and models - the deepest assurance, but often resisted by vendors.</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">Independence</div>
                <p>Some laws require formal independence. NYC Local Law 144, for example, requires bias audits by an auditor who was not involved in developing or using the tool and has no material financial interest in it. Even where not required, independence should be disclosed and considered when weighing an audit's conclusions.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Auditing Generative AI',
            content: `<p>Audit techniques developed for predictive models need adapting for generative systems, whose outputs are open-ended and whose behavior can change through configuration.</p>

            <ul>
                <li><strong>Evaluation evidence:</strong> Is there a maintained evaluation set of representative, difficult, and adversarial prompts, and is it re-run after changes?</li>
                <li><strong>Factual accuracy:</strong> Is there regular human review of sampled outputs against source material?</li>
                <li><strong>Security testing:</strong> Has the system been tested for prompt injection, data leakage, and jailbreaking, with findings tracked to resolution?</li>
                <li><strong>Red-teaming:</strong> Have structured adversarial exercises been conducted with diverse testers, and documented?</li>
                <li><strong>Change control:</strong> Are system prompts, retrieval sources, tool permissions, and model versions under change control with records?</li>
                <li><strong>Supply chain:</strong> Is documentation available from the foundation model provider (EU AI Act Article 53 requires GPAI providers to supply it to downstream integrators)?</li>
                <li><strong>Disclosure:</strong> Are users told they are interacting with AI (Article 50), and is generated content labeled where required?</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">Audit the Configuration, Not Just the Model</div>
                <p>For generative AI, much of the risk sits in how a model is configured and connected. An auditor who reviews only the vendor's model documentation will miss the organization's own prompts, data sources, and permissions.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which standard sets requirements for bodies that audit and certify AI management systems?',
            options: ['ISO/IEC 42006', 'ISO 9001', 'ISO/IEC 22989', 'ISO 14001'],
            correct: 0,
            explanation: 'ISO/IEC 42006:2025 sets requirements, including auditor competence, for bodies certifying against ISO/IEC 42001.'
        },
        {
            type: 'multiple-choice',
            question: 'An auditor had access only to a system\'s inputs and outputs. What kind of audit access is this, and what is its main limitation?',
            options: [
                'White-box; it cannot test outcomes',
                'Black-box; it can test outcomes but cannot explain their causes',
                'Grey-box; it is illegal',
                'Full access; it has no limitations'
            ],
            correct: 1,
            explanation: 'Black-box access supports outcome testing but cannot reveal why the system behaves as it does.'
        },
        {
            type: 'multiple-choice',
            question: 'Why should an audit of a generative AI tool examine its system prompts, retrieval sources, and tool permissions?',
            options: [
                'These are purely cosmetic settings',
                'Much of the risk in generative systems sits in configuration and connections, which can change behavior without retraining',
                'Regulators require prompts to be published',
                'They determine the price of the service'
            ],
            correct: 1,
            explanation: 'Configuration choices strongly shape generative AI behavior and risk, so they must be within audit scope.'
        }
    ]
};

// =====================================================================
// CHAPTER 19
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch19'] = {
    sections: [
        {
            title: 'Beyond the Book: Inventories Are Now Required, Not Optional',
            content: `<p>The book presents the AI model inventory as a foundation of governance. Since then, it has become an explicit expectation across nearly every major framework.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Source</th><th>Inventory Requirement</th></tr>
                </thead>
                <tbody>
                    <tr><td>NIST AI RMF, GOVERN 1.6</td><td>Mechanisms are in place to inventory AI systems, resourced according to organizational risk priorities</td></tr>
                    <tr><td>OMB M-25-21 (US federal)</td><td>Agencies must maintain and publicly report AI use case inventories at least annually, identifying high-impact uses</td></tr>
                    <tr><td>EU AI Act, Articles 49 and 71</td><td>High-risk systems must be registered in the EU database; public authorities must also register their use of high-risk systems</td></tr>
                    <tr><td>SR 11-7 (US banking)</td><td>Banks must maintain a comprehensive inventory of models in use, under development, or recently retired</td></tr>
                    <tr><td>ISO/IEC 42001</td><td>Scope (Clause 4.3) and resource controls (Annex A.4) presuppose knowing which AI systems are covered</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">One Inventory, Many Uses</div>
                <p>A single well-structured internal inventory can feed public transparency reports, regulatory registrations, risk reporting to the board, and audit planning. Design it once with all of those outputs in mind.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: A 2026 Inventory Record Template',
            content: `<p>The book's AI factsheets capture model facts. Current obligations call for several additional fields that did not exist when it was written.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Field</th><th>Why It Is Needed</th></tr>
                </thead>
                <tbody>
                    <tr><td>System name, purpose, and business owner</td><td>Accountability</td></tr>
                    <tr><td>Type of AI (predictive, generative, agentic)</td><td>Different controls apply to each</td></tr>
                    <tr><td>Organization's role (provider, deployer, or both)</td><td>Determines EU AI Act obligations</td></tr>
                    <tr><td>Risk classification (prohibited, high-risk, transparency, minimal; or internal tier)</td><td>Drives the level of governance required</td></tr>
                    <tr><td>Jurisdictions of deployment and affected people</td><td>Determines which laws apply</td></tr>
                    <tr><td>Vendor and underlying foundation model</td><td>Supply-chain and concentration risk</td></tr>
                    <tr><td>Personal data and special category data used</td><td>Data protection obligations</td></tr>
                    <tr><td>Linked assessments (risk assessment, DPIA, FRIA)</td><td>Evidence of due diligence</td></tr>
                    <tr><td>Human oversight owner</td><td>Article 26(2)-style accountability</td></tr>
                    <tr><td>Last validation date and next review date</td><td>Identifies overdue reviews</td></tr>
                    <tr><td>Registration and transparency status</td><td>EU database, public register, or inventory publication</td></tr>
                    <tr><td>Lifecycle status (development, pilot, production, retired)</td><td>Retired systems still matter for appeals and record retention</td></tr>
                </tbody>
            </table>`
        },
        {
            title: 'Beyond the Book: Finding Shadow AI',
            content: `<p>An inventory is only as good as its completeness. Generative AI has made "shadow AI" - tools adopted without governance - far more common, because many are free, web-based, or embedded in existing software.</p>

            <h3>Discovery Methods</h3>
            <ul>
                <li><strong>Procurement and expense data:</strong> subscriptions and purchases of AI tools, including small card payments.</li>
                <li><strong>Network and security logs:</strong> traffic to known AI service domains.</li>
                <li><strong>Software asset management:</strong> AI features newly enabled within existing products (office suites, CRM, HR systems) - often switched on by vendor updates.</li>
                <li><strong>Surveys and interviews:</strong> asking teams directly what tools they use and for what.</li>
                <li><strong>Amnesty periods:</strong> inviting staff to declare tools without penalty.</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">AI Features Arrive Uninvited</div>
                <p>Vendors increasingly add AI capabilities to software you already own. A product that was not "AI" when procured may become one after an update. Make reviewing vendor release notes for new AI features part of the inventory process.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which NIST AI RMF subcategory calls for mechanisms to inventory AI systems?',
            options: ['GOVERN 1.6', 'MAP 5.1', 'MEASURE 2.11', 'MANAGE 4.3'],
            correct: 0,
            explanation: 'GOVERN 1.6 addresses inventorying AI systems, resourced according to organizational risk priorities.'
        },
        {
            type: 'multiple-choice',
            question: 'Why should an inventory record the organization\'s role (provider or deployer) for each system?',
            options: [
                'It has no practical effect',
                'Because obligations under laws such as the EU AI Act differ substantially by role',
                'To calculate staff salaries',
                'Because only providers need inventories'
            ],
            correct: 1,
            explanation: 'Providers and deployers have very different duties, so role determines what compliance work each system requires.'
        },
        {
            type: 'multiple-choice',
            question: 'Which discovery method helps catch AI features added to existing software by vendor updates?',
            options: [
                'Ignoring release notes',
                'Software asset management and reviewing vendor release notes for new AI capabilities',
                'Only checking new purchases',
                'Waiting for incidents'
            ],
            correct: 1,
            explanation: 'AI is often added to existing products through updates, so release-note review and software asset management are essential.'
        }
    ]
};

// =====================================================================
// CHAPTER 20
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch20'] = {
    sections: [
        {
            title: 'Beyond the Book: A Reference Architecture for Governed AI',
            content: `<p>Enterprise architecture can build governance into the structure of AI systems rather than relying on manual checks alone. A governed AI architecture typically includes these layers:</p>

            <table class="content-table">
                <thead>
                    <tr><th>Layer</th><th>Governance Function</th></tr>
                </thead>
                <tbody>
                    <tr><td>Data layer</td><td>Catalogued, quality-controlled data with lineage, access controls, and retention rules</td></tr>
                    <tr><td>Model layer</td><td>A model registry recording versions, approvals, and evaluation results; only approved models are deployable</td></tr>
                    <tr><td>Orchestration layer</td><td>Prompts, retrieval, and tool connections managed as versioned configuration under change control</td></tr>
                    <tr><td>Guardrail layer</td><td>Input and output filters, policy checks, and rate limits applied consistently across AI applications</td></tr>
                    <tr><td>Identity and access layer</td><td>AI applications and agents receive their own identities and least-privilege permissions</td></tr>
                    <tr><td>Observability layer</td><td>Logging, monitoring, drift detection, and evaluation results feeding governance reporting</td></tr>
                </tbody>
            </table>

            <div class="info-box tip">
                <div class="info-box-title">Platform Over Projects</div>
                <p>When every team builds its own AI stack, every team must re-implement logging, guardrails, and access control - and some won't. A shared, governed AI platform makes the compliant path the easy path.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Architecture for Retrieval and Agents',
            content: `<p>Two architectural patterns that have become common since the book was written carry specific risks that architecture must address.</p>

            <h3>Retrieval-Augmented Generation (RAG)</h3>
            <ul>
                <li><strong>Permission-aware retrieval:</strong> the assistant must only retrieve documents the requesting user is already authorized to see. Otherwise it becomes a route around access controls.</li>
                <li><strong>Source quality:</strong> answers are only as accurate as the documents retrieved; curate and maintain the corpus.</li>
                <li><strong>Citations:</strong> return the sources used, so users can verify answers.</li>
            </ul>

            <h3>AI Agents</h3>
            <ul>
                <li><strong>Tool gateways:</strong> route all agent actions through a controlled gateway that enforces permissions, approval requirements, and logging.</li>
                <li><strong>Least privilege and scoped credentials:</strong> agents should hold only the permissions their task requires, ideally short-lived.</li>
                <li><strong>Sandboxing:</strong> test agents in isolated environments before granting access to live systems.</li>
                <li><strong>Untrusted content handling:</strong> treat any content an agent reads (emails, web pages, documents) as potentially containing malicious instructions - the prompt injection risk catalogued in NIST AI 100-2 and the OWASP Top 10 for LLM Applications.</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">"Excessive Agency"</div>
                <p>The OWASP Top 10 for LLM Applications names excessive agency - giving AI systems more functionality, permissions, or autonomy than needed - as a critical risk. Architecture is the most reliable place to prevent it.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Architecture Decisions as Governance Evidence',
            content: `<p>Architecture decisions are also compliance evidence. The EU AI Act's technical documentation requirements (Annex IV) call for descriptions of system architecture, key design choices with their rationale and assumptions, and the computational resources used.</p>

            <h3>Architecture Decision Records</h3>
            <p>A lightweight practice - the <strong>architecture decision record (ADR)</strong> - captures each significant decision with its context, the options considered, the decision taken, and its consequences. For AI systems, ADRs can record choices such as:</p>
            <ul>
                <li>why a particular model or vendor was selected;</li>
                <li>why retrieval was used instead of fine-tuning;</li>
                <li>which actions an agent may take without approval, and why;</li>
                <li>where data is processed and stored, and why.</li>
            </ul>

            <p>ISO/IEC/IEEE 42010 provides a general standard for architecture descriptions that organizations can use to structure this documentation consistently.</p>

            <div class="info-box tip">
                <div class="info-box-title">Write It When You Decide It</div>
                <p>Design rationale is almost impossible to reconstruct credibly later. Recording decisions as they are made produces the documentation regulators and auditors ask for at little extra cost.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'What is the main purpose of permission-aware retrieval in a RAG system?',
            options: [
                'To make answers longer',
                'To ensure the assistant only retrieves documents the requesting user is already authorized to see',
                'To reduce energy use',
                'To translate documents'
            ],
            correct: 1,
            explanation: 'Without permission-aware retrieval, an AI assistant can surface information to users who could not otherwise access it.'
        },
        {
            type: 'multiple-choice',
            question: 'What does the OWASP Top 10 for LLM Applications mean by "excessive agency"?',
            options: [
                'An AI system that responds too slowly',
                'Giving an AI system more functionality, permissions, or autonomy than it needs',
                'Having too many governance staff',
                'Using too many vendors'
            ],
            correct: 1,
            explanation: 'Excessive agency is granting unnecessary capabilities or autonomy, which increases the damage a malfunction or attack can cause.'
        },
        {
            type: 'multiple-choice',
            question: 'Why are architecture decision records valuable for AI governance?',
            options: [
                'They replace testing',
                'They capture design choices and rationale as they are made, providing evidence for documentation duties such as EU AI Act Annex IV',
                'They are required for CE marking of all software',
                'They eliminate the need for an inventory'
            ],
            correct: 1,
            explanation: 'Annex IV asks for design choices with rationale and assumptions; ADRs record exactly this at the time decisions are made.'
        }
    ]
};

// =====================================================================
// CHAPTER 21
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch21'] = {
    sections: [
        {
            title: 'Beyond the Book: Secure Development Guidance for AI',
            content: `<p>The book's defense-in-depth approach to lifecycle alignment is now supported by specific secure development guidance for AI.</p>

            <table class="content-table">
                <thead>
                    <tr><th>Guidance</th><th>Focus</th></tr>
                </thead>
                <tbody>
                    <tr><td>NIST SP 800-218, Secure Software Development Framework (SSDF)</td><td>Baseline secure development practices for all software</td></tr>
                    <tr><td>NIST SP 800-218A (2024)</td><td>An SSDF community profile adding practices specific to generative AI and dual-use foundation models, such as protecting training data and model weights and evaluating models for vulnerabilities</td></tr>
                    <tr><td>Guidelines for Secure AI System Development (2023)</td><td>Joint guidance led by the UK National Cyber Security Centre and the US Cybersecurity and Infrastructure Security Agency, co-signed by agencies from many countries, covering secure design, development, deployment, and operation</td></tr>
                    <tr><td>NIST AI 100-2</td><td>Taxonomy of adversarial attacks to design and test against</td></tr>
                    <tr><td>OWASP Top 10 for LLM Applications</td><td>Practitioner checklist of critical LLM application risks</td></tr>
                </tbody>
            </table>

            <div class="info-box important">
                <div class="info-box-title">Security Is Part of the Legal Standard</div>
                <p>For high-risk systems, the EU AI Act (Article 15) requires appropriate cybersecurity, including measures against data poisoning, model poisoning, adversarial examples, and attacks on confidentiality. Secure development practice is how that requirement is met.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Evaluation Gates in the Delivery Pipeline',
            content: `<p>Integrating AI governance into the SDLC is most reliable when governance checks are automated in the delivery pipeline, so a non-compliant model or configuration cannot reach production by accident.</p>

            <h3>Typical Automated Gates</h3>
            <ul>
                <li><strong>Performance thresholds:</strong> accuracy, precision, and recall at or above predefined levels - as the EU AI Act requires testing against "prior defined metrics and probabilistic thresholds" (Article 9).</li>
                <li><strong>Fairness thresholds:</strong> subgroup error-rate disparities within approved tolerances.</li>
                <li><strong>Regression tests:</strong> a fixed set of representative cases (or prompts, for generative AI) that must still pass.</li>
                <li><strong>Security tests:</strong> automated checks for known prompt injection patterns and data leakage.</li>
                <li><strong>Documentation completeness:</strong> model card and change record present.</li>
                <li><strong>Approval:</strong> a recorded human sign-off in the model registry.</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">Gates Encode Policy</div>
                <p>A pipeline gate turns a policy statement ("models must be fairness-tested before release") into something that cannot be skipped under deadline pressure. Where a gate must be bypassed in an emergency, log the bypass and review it afterward.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: When Changes Require Fresh Review',
            content: `<p>AI systems keep changing after deployment. Regulators have defined when a change is significant enough to require new review.</p>

            <ul>
                <li><strong>EU AI Act - substantial modification (Article 3(23)):</strong> a change not foreseen in the initial conformity assessment that affects compliance or modifies the intended purpose. A substantially modified high-risk system needs a new conformity assessment (Article 43(4)), and the party making the change can become its provider (Article 25).</li>
                <li><strong>Pre-determined changes:</strong> changes to a system that continues to learn are not substantial modifications if the provider pre-determined them at the initial conformity assessment and documented them in the technical documentation.</li>
                <li><strong>A parallel in US medical devices:</strong> the FDA's December 2024 final guidance on Predetermined Change Control Plans allows manufacturers of AI-enabled device software to pre-authorize planned modifications, with a validation methodology, without a new marketing submission for each change.</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Plan Changes Up Front</div>
                <p>Both regimes reward planning. Define in advance which changes are routine (for example, retraining on new data within set performance and fairness bounds) and which need full review - and record that plan as part of the system's documentation.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'Which NIST publication adds secure development practices specific to generative AI and dual-use foundation models?',
            options: ['NIST SP 800-218A', 'NIST SP 800-53', 'NIST IR 8312', 'NIST SP 1270'],
            correct: 0,
            explanation: 'SP 800-218A is an SSDF community profile for generative AI and dual-use foundation models.'
        },
        {
            type: 'multiple-choice',
            question: 'Under the EU AI Act, against what must testing of high-risk AI systems be carried out?',
            options: [
                'Whatever metrics look best after testing',
                'Prior defined metrics and probabilistic thresholds appropriate to the intended purpose',
                'Only the vendor\'s marketing claims',
                'There is no testing requirement'
            ],
            correct: 1,
            explanation: 'Article 9 requires testing against metrics and thresholds defined in advance - which pipeline gates can enforce.'
        },
        {
            type: 'multiple-choice',
            question: 'Which change to a continuously learning high-risk system is NOT a substantial modification under the EU AI Act?',
            options: [
                'A change that alters the intended purpose',
                'A change pre-determined by the provider at the initial conformity assessment and documented in the technical documentation',
                'An unplanned change affecting compliance',
                'Any change made by a deployer'
            ],
            correct: 1,
            explanation: 'Pre-determined, documented changes are excluded from substantial modification under Article 43(4).'
        }
    ]
};

// =====================================================================
// CHAPTER 22
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch22'] = {
    sections: [
        {
            title: 'Beyond the Book: Ten Questions to Ask About Any AI Proposal',
            content: `<p>Non-technical leaders don't need to understand how models work to govern them well. They need to ask the right questions. These ten cover most of what matters:</p>
            <ol>
                <li><strong>What problem are we solving, and is AI the right tool?</strong> What would we do without it?</li>
                <li><strong>Who is affected, and how could they be harmed?</strong> Who bears the cost of the system's mistakes?</li>
                <li><strong>Is this use lawful, and how is it classified?</strong> Could it be prohibited or high-risk under laws that apply to us?</li>
                <li><strong>How accurate is it on our population, and for which groups is it least accurate?</strong></li>
                <li><strong>What happens when it is wrong?</strong> How will errors be caught, corrected, and remedied?</li>
                <li><strong>Who reviews its outputs, and do they have the time and authority to disagree?</strong></li>
                <li><strong>Can we explain a decision to the person affected?</strong></li>
                <li><strong>What does it depend on?</strong> Which vendors and models, and what happens if they change or disappear?</li>
                <li><strong>What will it really cost over its lifetime</strong>, including monitoring, oversight, and compliance?</li>
                <li><strong>Who owns it, and how will we know if it stops working well?</strong></li>
            </ol>

            <div class="info-box tip">
                <div class="info-box-title">Listen for Vague Answers</div>
                <p>Confident, specific answers suggest a well-governed proposal. Vague answers - "the vendor handles that," "it's very accurate," "we'll monitor it" - signal where more work is needed before approval.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Reading AI Performance Claims',
            content: `<p>Leaders are often shown a single headline accuracy figure. Understanding why that number can mislead is one of the most valuable skills a non-technical leader can have.</p>

            <div class="info-box example">
                <div class="info-box-title">The "97% Accurate" Fraud Model</div>
                <p>Suppose 1 in 100 claims is fraudulent. Out of 10,000 claims, about 100 are fraud. A model catches 90 of them - but also wrongly flags about 290 genuine claims. Overall, it is right 9,700 times out of 10,000: <strong>97% accurate</strong>. Yet of the roughly 380 claims it flags, only about 1 in 4 is actually fraud. If flagged claims are automatically delayed or denied, most of the people harmed are innocent.</p>
            </div>

            <h3>Questions That Cut Through</h3>
            <ul>
                <li>How common is the thing we are trying to detect? (Rare events make "accuracy" misleading.)</li>
                <li>Of the cases it flags, what share are correct? Of the cases it misses, how many are there?</li>
                <li>Was it tested on data like ours, or only on the vendor's benchmark?</li>
                <li>How do error rates differ between groups?</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Ask for Natural Frequencies</div>
                <p>Research on risk communication shows people understand "out of 10,000 cases, about X are wrongly flagged" far better than percentages. Ask your teams to present performance this way.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Leaders\' Accountabilities in 2026',
            content: `<p>Leadership accountability for AI is now written into standards and, in some sectors, into formal requirements.</p>

            <ul>
                <li><strong>ISO/IEC 42001 Clause 5:</strong> top management must demonstrate leadership and commitment to the AI management system, establish the AI policy, and assign responsibilities and authorities.</li>
                <li><strong>ISO/IEC 38507:2022:</strong> guidance for governing bodies on the governance implications of the organization's use of AI - including retaining accountability for decisions delegated to AI and setting risk appetite.</li>
                <li><strong>OMB M-25-21:</strong> US federal agencies must designate a Chief AI Officer and, for larger agencies, an AI governance board of senior leaders.</li>
                <li><strong>EU AI Act:</strong> obligations fall on the organization as provider or deployer, so its leadership is answerable for compliance.</li>
            </ul>

            <div class="info-box warning">
                <div class="info-box-title">Accountability Cannot Be Delegated to the Algorithm</div>
                <p>A leader can delegate tasks to an AI system, and implementation to technical teams, but not accountability for outcomes. "The system decided" is not an acceptable answer to a regulator, a court, or the public.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'A model is described as "97% accurate" at detecting fraud that occurs in 1% of cases. Why might this be misleading?',
            options: [
                '97% is always too low',
                'When the target is rare, a highly "accurate" model can still flag far more innocent cases than true ones',
                'Accuracy cannot be measured for fraud',
                'It means the model is always right'
            ],
            correct: 1,
            explanation: 'With rare events, false positives can greatly outnumber true positives even at high overall accuracy, as the worked example shows.'
        },
        {
            type: 'multiple-choice',
            question: 'Which standard provides guidance to governing bodies on the governance implications of using AI?',
            options: ['ISO/IEC 38507', 'ISO/IEC 27001', 'ISO 14001', 'ISO/IEC 29119-11'],
            correct: 0,
            explanation: 'ISO/IEC 38507:2022 addresses boards and other governing bodies.'
        },
        {
            type: 'multiple-choice',
            question: 'Which answer to "What happens when the system is wrong?" should most concern a leader?',
            options: [
                '"Flagged cases go to trained reviewers, and people can appeal within 30 days."',
                '"The vendor says it is very accurate, so we don\'t expect errors."',
                '"We sample decisions monthly and compare with appeal outcomes."',
                '"Errors trigger our incident process and are reported to the board."'
            ],
            correct: 1,
            explanation: 'Vague reliance on vendor assurances, with no plan for catching or correcting errors, signals the proposal is not ready.'
        }
    ]
};

// =====================================================================
// CHAPTER 23
// =====================================================================
BOOK2_UPDATES.chapters['book2-ch23'] = {
    sections: [
        {
            title: 'Beyond the Book: What Is Driving Demand in 2026',
            content: `<p>The book describes a growing market for AI governance solutions. The drivers behind that demand have become more concrete since publication:</p>
            <ul>
                <li><strong>Fixed regulatory deadlines:</strong> EU AI Act high-risk obligations apply from December 2027 and August 2028, giving organizations a defined window to prepare.</li>
                <li><strong>Certification:</strong> growing interest in ISO/IEC 42001 certification creates demand for implementation support, tooling, and audit.</li>
                <li><strong>Procurement requirements:</strong> public buyers increasingly require AI governance evidence from suppliers - for example through the EU Model Contractual Clauses for AI or US federal acquisition requirements under OMB M-25-22.</li>
                <li><strong>State and local laws:</strong> requirements such as NYC bias audits and state AI laws create recurring compliance work.</li>
                <li><strong>New technology:</strong> generative AI and AI agents create governance needs (evaluation, guardrails, monitoring) that existing tools did not address.</li>
            </ul>

            <div class="info-box important">
                <div class="info-box-title">Anchor the Value Proposition in Specific Obligations</div>
                <p>Buyers respond more to "this helps you meet Article 26 deployer duties by December 2027" than to "this makes your AI responsible." Specificity is both more persuasive and more honest.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Avoiding "AI Washing"',
            content: `<p>Anyone marketing AI or AI governance products must avoid overstating what they do. Regulators have begun enforcing against misleading AI claims.</p>

            <ul>
                <li><strong>US Federal Trade Commission:</strong> in September 2024 the FTC announced "Operation AI Comply," a set of enforcement actions against companies using AI claims to deceive consumers. The FTC has repeatedly stated there is no AI exemption from existing consumer protection law.</li>
                <li><strong>US Securities and Exchange Commission:</strong> in March 2024 the SEC settled charges against two investment advisers for making false and misleading statements about their use of AI - early enforcement against "AI washing."</li>
                <li><strong>EU:</strong> unfair commercial practices law prohibits misleading claims, including about AI capabilities.</li>
            </ul>

            <h3>Claims to Handle With Care</h3>
            <table class="content-table">
                <thead>
                    <tr><th>Risky Claim</th><th>Safer Alternative</th></tr>
                </thead>
                <tbody>
                    <tr><td>"Guarantees EU AI Act compliance"</td><td>"Supports documentation and workflows for specific Articles, including..."</td></tr>
                    <tr><td>"Eliminates bias"</td><td>"Measures and reports subgroup disparities against thresholds you set"</td></tr>
                    <tr><td>"Fully explainable AI"</td><td>"Provides feature-attribution explanations; see limitations in our documentation"</td></tr>
                    <tr><td>"Certified responsible"</td><td>Name the actual certification, issuer, and scope - or don't claim one</td></tr>
                </tbody>
            </table>

            <div class="info-box warning">
                <div class="info-box-title">Practice What You Sell</div>
                <p>A governance vendor caught making unsupported claims loses the credibility its product depends on. Substantiate every claim before publishing it.</p>
            </div>`
        },
        {
            title: 'Beyond the Book: Selling Responsibly to the Public Sector',
            content: `<p>Public buyers face specific constraints and expectations that shape how AI governance solutions should be offered to them.</p>

            <ul>
                <li><strong>Expect evidence requests:</strong> model cards, subgroup test results, security assessments, and, for high-risk systems, conformity documentation and EU database registration.</li>
                <li><strong>Accept standard clauses:</strong> government buyers increasingly use template terms such as the EU Model Contractual Clauses for AI. Vendors that accept audit, documentation, change-notification, and data-protection terms readily stand out.</li>
                <li><strong>Offer testing on the buyer's data:</strong> proofs of concept on representative data, with appropriate safeguards, build trust faster than benchmark claims.</li>
                <li><strong>Be clear about the supply chain:</strong> disclose which foundation models you depend on and where data is processed.</li>
                <li><strong>Support transparency duties:</strong> public bodies must often publish information about the AI they use (public registers, inventories); provide plain-language descriptions they can reuse.</li>
            </ul>

            <div class="info-box tip">
                <div class="info-box-title">Help Buyers Meet Their Obligations</div>
                <p>Public-sector deployers carry their own legal duties - human oversight, impact assessments, informing affected people. Solutions that make those duties easier to meet (oversight interfaces, assessment templates, notice text) offer value beyond the core product.</p>
            </div>`
        }
    ],
    questions: [
        {
            type: 'multiple-choice',
            question: 'What was the FTC\'s "Operation AI Comply"?',
            options: [
                'A certification program for AI vendors',
                'A 2024 set of enforcement actions against companies using AI claims to deceive consumers',
                'An EU regulation',
                'A grant program for AI research'
            ],
            correct: 1,
            explanation: 'Announced in September 2024, it signaled that existing consumer protection law applies fully to AI claims.'
        },
        {
            type: 'multiple-choice',
            question: 'Which marketing claim carries the greatest risk of being misleading?',
            options: [
                '"Measures subgroup disparities against thresholds you set"',
                '"Guarantees full EU AI Act compliance"',
                '"Supports documentation for specific Articles"',
                '"Provides feature-attribution explanations, with documented limitations"'
            ],
            correct: 1,
            explanation: 'No product can guarantee an organization\'s compliance, which depends on how it uses AI; specific, substantiated claims are safer.'
        },
        {
            type: 'multiple-choice',
            question: 'Which vendor behavior is most likely to build trust with a public-sector buyer?',
            options: [
                'Refusing audit rights to protect trade secrets',
                'Accepting standard audit and documentation clauses and offering a proof of concept on the buyer\'s data',
                'Declining to name the underlying foundation model',
                'Relying only on benchmark scores'
            ],
            correct: 1,
            explanation: 'Openness to audit, documentation, and testing on the buyer\'s own data directly addresses public-sector due diligence needs.'
        }
    ]
};

// =====================================================================
// FINAL ASSESSMENT - additional questions on the Beyond the Book material
// =====================================================================
BOOK2_UPDATES.finalTest = [
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Under the EU AI Act, how quickly must a provider report a serious incident involving the death of a person?',
        options: ['Within 2 days', 'Within 10 days', 'Within 90 days', 'No reporting is required'],
        correct: 1,
        explanation: 'Article 73 sets 10 days where death is involved, 2 days for widespread infringements or critical infrastructure disruption, and 15 days otherwise.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Which sources require or expect an AI inventory?',
        options: [
            'None - inventories are optional everywhere',
            'NIST AI RMF GOVERN 1.6, OMB M-25-21, EU AI Act registration duties, and SR 11-7, among others',
            'Only ISO 9001',
            'Only the GDPR'
        ],
        correct: 1,
        explanation: 'Inventories are expected across nearly every major framework.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Under current US Copyright Office guidance, what is required for AI-assisted work to be protected by copyright?',
        options: [
            'Nothing - all AI output is protected',
            'Sufficient human authorship, such as human selection, arrangement, or modification',
            'Registration of the AI system as the author',
            'Use of a particular AI vendor'
        ],
        correct: 1,
        explanation: 'Copyright requires human authorship; prompts alone generally do not suffice.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Which architectural control most directly limits "excessive agency" in AI agents?',
        options: [
            'Larger models',
            'Least-privilege permissions enforced through a tool gateway, with approval for consequential actions',
            'Longer prompts',
            'Removing logging'
        ],
        correct: 1,
        explanation: 'Restricting what an agent can do, and requiring approval for consequential actions, limits the harm from malfunction or attack.'
    },
    {
        type: 'multiple-choice',
        question: '(Beyond the Book) Why can an overall accuracy figure mislead leaders about a fraud-detection model?',
        options: [
            'Accuracy is always overstated by vendors',
            'When fraud is rare, most flagged cases can still be innocent even at high overall accuracy',
            'Accuracy only applies to images',
            'Fraud models are never accurate'
        ],
        correct: 1,
        explanation: 'Low base rates mean false positives can outnumber true positives, which matters greatly for the people flagged.'
    }
];

if (typeof BOOK_COURSE2_DATA !== 'undefined' && typeof applyBookCourseUpdates === 'function') {
    applyBookCourseUpdates(BOOK_COURSE2_DATA, BOOK2_UPDATES);
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { BOOK2_UPDATES };
}
