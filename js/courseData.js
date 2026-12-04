/**
 * AI Governance & Ethics Academy
 * Comprehensive Course Data
 *
 * 5 Main Courses with 6 Sub-Courses Each (30 total)
 * Designed for Government IT Professionals and Line Managers
 */

const COURSE_DATA = {
    courses: [
        // ============================================
        // COURSE 1: AI GOVERNANCE FOUNDATIONS
        // ============================================
        {
            id: 'course-1',
            number: 1,
            title: 'AI Governance Foundations',
            subtitle: 'Introduction to AI Governance & Ethics',
            level: 'Introductory',
            description: 'A comprehensive introduction to AI governance and ethics, providing the foundational knowledge needed to understand responsible AI deployment in government contexts.',
            duration: '8-10 hours',
            lessons: 28,
            icon: 'foundation',
            color: '#3b82f6',
            objectives: [
                'Understand the fundamental concepts of artificial intelligence and machine learning',
                'Recognize the ethical implications of AI systems in public services',
                'Identify key stakeholders in AI governance frameworks',
                'Apply basic risk identification techniques to AI projects',
                'Explain the business case for responsible AI governance'
            ],
            subcourses: [
                {
                    id: 'course-1-1',
                    number: '1.1',
                    title: 'Understanding Artificial Intelligence',
                    description: 'Core concepts of AI, machine learning, and their applications in government',
                    duration: '90 min',
                    lessons: 5,
                    content: {
                        sections: [
                            {
                                title: 'What is Artificial Intelligence?',
                                content: `<p>Artificial Intelligence (AI) refers to computer systems designed to perform tasks that typically require human intelligence. These include learning from experience, understanding natural language, recognizing patterns, making decisions, and solving complex problems.</p>

                                <p>For government professionals, understanding AI is not about becoming technical experts, but about developing sufficient literacy to make informed decisions about AI adoption, oversight, and governance.</p>

                                <div class="info-box important">
                                    <div class="info-box-title">Key Distinction</div>
                                    <p><strong>Narrow AI</strong> (what we have today): Systems designed for specific tasks like image recognition or language translation.</p>
                                    <p><strong>General AI</strong> (theoretical): Systems with human-like reasoning across all domains - this does not yet exist.</p>
                                </div>

                                <h3>Types of AI Systems in Government</h3>
                                <ul>
                                    <li><strong>Rule-Based Systems:</strong> Follow explicit programmed rules (e.g., eligibility checkers)</li>
                                    <li><strong>Machine Learning Systems:</strong> Learn patterns from data (e.g., fraud detection)</li>
                                    <li><strong>Natural Language Processing:</strong> Process human language (e.g., chatbots, document analysis)</li>
                                    <li><strong>Computer Vision:</strong> Analyze images and video (e.g., document scanning, surveillance)</li>
                                    <li><strong>Predictive Analytics:</strong> Forecast outcomes (e.g., resource allocation, risk assessment)</li>
                                </ul>`
                            },
                            {
                                title: 'Machine Learning Fundamentals',
                                content: `<p>Machine Learning (ML) is a subset of AI where systems learn from data rather than being explicitly programmed. Understanding ML basics helps managers ask the right questions about AI systems.</p>

                                <h3>The Three Types of Machine Learning</h3>

                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Type</th>
                                            <th>How It Works</th>
                                            <th>Government Example</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>Supervised Learning</strong></td>
                                            <td>Learns from labeled examples</td>
                                            <td>Predicting benefit eligibility based on historical decisions</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Unsupervised Learning</strong></td>
                                            <td>Finds patterns without labels</td>
                                            <td>Identifying clusters of similar tax return patterns</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Reinforcement Learning</strong></td>
                                            <td>Learns through trial and error</td>
                                            <td>Optimizing traffic light timing sequences</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <div class="info-box tip">
                                    <div class="info-box-title">Manager's Insight</div>
                                    <p>The type of ML used affects the transparency of decisions. Supervised learning models trained on historical data may perpetuate past biases. Always ask: "What data was this model trained on, and what decisions might it be replicating?"</p>
                                </div>`
                            },
                            {
                                title: 'AI in the Public Sector',
                                content: `<p>Governments worldwide are adopting AI to improve service delivery, reduce costs, and enhance decision-making. However, public sector AI deployment comes with unique responsibilities and constraints.</p>

                                <h3>Current Applications</h3>
                                <ul>
                                    <li><strong>Benefits Administration:</strong> Eligibility determination, fraud detection, case prioritization</li>
                                    <li><strong>Healthcare:</strong> Diagnostic support, resource allocation, drug discovery</li>
                                    <li><strong>Law Enforcement:</strong> Predictive policing, facial recognition, case analysis</li>
                                    <li><strong>Revenue Services:</strong> Tax compliance, audit selection, customer service</li>
                                    <li><strong>Transport:</strong> Traffic management, infrastructure maintenance, route optimization</li>
                                    <li><strong>Environment:</strong> Climate modeling, pollution monitoring, resource management</li>
                                </ul>

                                <h3>Why Government AI is Different</h3>
                                <p>Unlike private sector applications, government AI systems:</p>
                                <ul>
                                    <li>Affect citizens who cannot choose alternative providers</li>
                                    <li>Must serve all populations, including vulnerable groups</li>
                                    <li>Are subject to public accountability and transparency requirements</li>
                                    <li>Must comply with administrative law and due process</li>
                                    <li>Handle sensitive personal data with strict protections</li>
                                </ul>

                                <div class="info-box warning">
                                    <div class="info-box-title">Critical Consideration</div>
                                    <p>Government AI decisions can significantly impact citizens' lives - affecting their benefits, freedom, or access to services. This places a higher burden of care on public sector AI governance than commercial applications.</p>
                                </div>`
                            },
                            {
                                title: 'The AI Lifecycle',
                                content: `<p>Understanding the AI lifecycle helps managers identify appropriate governance checkpoints throughout a project.</p>

                                <h3>Phase 1: Problem Definition</h3>
                                <p>Clearly articulating what problem AI will solve and whether AI is the appropriate solution. This phase determines the entire project's direction and ethical implications.</p>

                                <h3>Phase 2: Data Collection & Preparation</h3>
                                <p>Gathering, cleaning, and organizing data for training. This is where many biases enter systems - through data selection, labeling decisions, or missing populations.</p>

                                <h3>Phase 3: Model Development</h3>
                                <p>Building and training the AI model. Technical choices here affect transparency, accuracy, and fairness.</p>

                                <h3>Phase 4: Testing & Validation</h3>
                                <p>Evaluating model performance, including accuracy, fairness across groups, and edge case handling.</p>

                                <h3>Phase 5: Deployment</h3>
                                <p>Releasing the system into production with appropriate safeguards, human oversight, and appeal mechanisms.</p>

                                <h3>Phase 6: Monitoring & Maintenance</h3>
                                <p>Ongoing performance tracking, bias monitoring, and model updates as conditions change.</p>

                                <div class="info-box important">
                                    <div class="info-box-title">Governance Integration</div>
                                    <p>Effective AI governance requires checkpoints at each phase - not just a final review before deployment. The earlier issues are identified, the easier and cheaper they are to address.</p>
                                </div>`
                            },
                            {
                                title: 'Key Terminology for Managers',
                                content: `<p>A working vocabulary of AI terms enables effective communication with technical teams and vendors.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Term</th>
                                            <th>Definition</th>
                                            <th>Why It Matters</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>Algorithm</strong></td>
                                            <td>A set of rules or procedures for solving a problem</td>
                                            <td>The "recipe" that determines how decisions are made</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Training Data</strong></td>
                                            <td>Historical data used to teach an ML model</td>
                                            <td>Quality and representativeness directly impact fairness</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Model</strong></td>
                                            <td>The mathematical representation learned from data</td>
                                            <td>The "brain" that makes predictions or decisions</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Inference</strong></td>
                                            <td>Using a trained model to make predictions on new data</td>
                                            <td>When the AI is actively making decisions</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Black Box</strong></td>
                                            <td>A system whose internal workings are not visible/understandable</td>
                                            <td>Creates accountability and explanation challenges</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Explainability</strong></td>
                                            <td>Ability to understand why a model made a specific decision</td>
                                            <td>Essential for appeals, audits, and public trust</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Bias</strong></td>
                                            <td>Systematic errors that create unfair outcomes</td>
                                            <td>Can perpetuate or amplify discrimination</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Drift</strong></td>
                                            <td>Gradual degradation of model performance over time</td>
                                            <td>Models need ongoing monitoring and updates</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <div class="info-box tip">
                                    <div class="info-box-title">Communication Tip</div>
                                    <p>When speaking with technical teams, don't hesitate to ask for explanations in plain language. Good technologists can explain complex concepts simply - if they can't, that itself is a warning sign about the project's governance.</p>
                                </div>`
                            },
                            {
                                title: 'How the Authorities Actually Define "AI System"',
                                content: `<p>Governance obligations attach to a legal or technical definition, not a vibe - so the precise wording of "what counts as AI" determines what rules apply to a given piece of software. Three authoritative definitions now anchor almost all global AI policy, and they have converged significantly since 2024.</p>

                                <h3>ISO/IEC 22989:2022 - AI Concepts and Terminology</h3>
                                <p>The International Organization for Standardization's foundational AI vocabulary standard defines an <strong>AI system</strong> as an "engineered system that generates outputs such as content, forecasts, recommendations or decisions for a given set of human-defined objectives." This standard underpins the terminology used across the whole ISO/IEC AI standards family, including ISO/IEC 42001 (covered in Course 3).</p>

                                <h3>The EU AI Act's Legal Definition (Article 3(1))</h3>
                                <p>The EU AI Act defines an AI system as "a machine-based system that is designed to operate with varying levels of autonomy and that may exhibit adaptiveness after deployment, and that, for explicit or implicit objectives, infers, from the input it receives, how to generate outputs such as predictions, content, recommendations, or decisions that can influence physical or virtual environments." This wording was deliberately aligned with the OECD's own definition to promote international interoperability - a rare case of a binding law and a voluntary international standard using near-identical language on purpose.</p>

                                <h3>The OECD's Definition</h3>
                                <p>The Organisation for Economic Co-operation and Development, whose 2019 AI Principles were the first intergovernmental AI policy standard (adopted by over 45 countries), updated its own definition in 2024 to match the EU AI Act's wording precisely, cementing this as the closest thing to a global consensus definition.</p>

                                <div class="info-box important">
                                    <div class="info-box-title">Why "Inference" Is the Key Word</div>
                                    <p>Notice that all three definitions center on <em>inference</em> - deriving outputs from inputs toward an objective, rather than following only explicitly pre-programmed steps. This is precisely why simple rule-based "if-then" systems with no learned or inferred behavior generally fall outside AI governance frameworks, while even fairly simple statistical scoring models fall inside them. When in doubt about whether a system needs AI governance applied to it, ask: does it infer a conclusion from patterns in data, or does it simply execute a fixed, human-authored rule?</p>
                                </div>`
                            },
                            {
                                title: 'Foundation Models and General-Purpose AI',
                                content: `<p>Since roughly 2022, a new category of AI system has reshaped the governance landscape: large-scale models trained on broad data that can be adapted to a wide range of downstream tasks, commonly called <strong>foundation models</strong> or, in EU AI Act terminology, <strong>general-purpose AI (GPAI) models</strong>.</p>

                                <h3>What Makes GPAI Different</h3>
                                <ul>
                                    <li><strong>Single model, many uses:</strong> Unlike a model built for one specific task (e.g., one benefits-eligibility model), a single foundation model can power a chatbot, a document summarizer, and a code assistant simultaneously.</li>
                                    <li><strong>Emergent capabilities:</strong> Larger models sometimes exhibit capabilities their developers did not specifically design or test for, complicating pre-deployment risk assessment.</li>
                                    <li><strong>Supply chain governance:</strong> A government agency "building" an AI system is often really fine-tuning or prompting someone else's foundation model, creating a governance relationship with an upstream provider the agency doesn't control (see Course 4's procurement module).</li>
                                </ul>

                                <h3>The EU AI Act's GPAI-Specific Regime</h3>
                                <p>Recognizing this category needed distinct rules, the EU AI Act created obligations specifically for GPAI model providers (Articles 53-55), which became applicable in August 2025 - a year ahead of the (now-postponed) high-risk system rules. These require technical documentation, copyright-compliance policies, and, for the most capable "systemic risk" models, additional model evaluation, adversarial testing, and incident reporting duties.</p>

                                <div class="info-box warning">
                                    <div class="info-box-title">A Governance Trap to Avoid</div>
                                    <p>Don't assume that because your agency merely "uses" a foundation-model-based product rather than training one from scratch, GPAI-specific rules are irrelevant to you. Your agency is still a "deployer" of whatever application sits on top of that model, subject to deployer obligations under the frameworks covered in Course 3 - the GPAI provider's compliance does not substitute for your own.</p>
                                </div>`
                            },
                            {
                                title: 'A Global Snapshot of AI Adoption in Government',
                                content: `<p>Government AI adoption is now a global, tracked phenomenon rather than a scattering of isolated pilots. The OECD's AI Policy Observatory (OECD.AI) and similar national observatories catalog thousands of national AI policy initiatives across member and partner countries, giving managers a frame of reference for how their own agency's AI journey compares.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Region / Country</th><th>Characteristic Approach</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>European Union</td><td>Comprehensive, binding, risk-tiered regulation (the AI Act) layered on existing data protection law (GDPR)</td></tr>
                                        <tr><td>United States</td><td>Sector-specific and state-driven regulation following the 2025 federal policy shift toward deregulation (see Course 3)</td></tr>
                                        <tr><td>United Kingdom</td><td>A "pro-innovation," principles-based approach distributing AI oversight across existing sectoral regulators rather than one new AI law</td></tr>
                                        <tr><td>Singapore</td><td>Voluntary, practical governance frameworks (including early leadership on agentic AI governance - see Course 3) paired with light-touch regulation</td></tr>
                                        <tr><td>Canada</td><td>A federal Directive on Automated Decision-Making specifically for government AI use, with a built-in Algorithmic Impact Assessment tool</td></tr>
                                    </tbody>
                                </table>

                                <div class="info-box tip">
                                    <div class="info-box-title">Practical Tip</div>
                                    <p>Before designing your own agency's AI governance approach from scratch, check whether your jurisdiction already has a government-specific framework (like Canada's Directive, or an equivalent in your own country) - adapting an existing, tested government-specific tool is usually faster and more defensible than building one from first principles.</p>
                                </div>`
                            }
                        ],
                        assessment: {
                            questions: [
                                {
                                    type: 'multiple-choice',
                                    question: 'What word is central to the EU AI Act, ISO/IEC 22989, and the OECD\'s definitions of an "AI system," distinguishing it from a simple rule-based program?',
                                    options: ['Output', 'Inference', 'Hardware', 'Automation'],
                                    correct: 1,
                                    explanation: 'All three authoritative definitions center on a system inferring outputs (predictions, content, recommendations, or decisions) from inputs toward an objective, rather than merely executing fixed, pre-programmed rules - this is the key test for whether AI governance frameworks apply.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Under the EU AI Act, when did obligations specifically for general-purpose AI (GPAI) model providers become applicable, relative to the high-risk system rules?',
                                    options: [
                                        'A year later than high-risk rules',
                                        'A year earlier (August 2025), ahead of the high-risk system rules',
                                        'On exactly the same date',
                                        'GPAI models have no specific obligations'
                                    ],
                                    correct: 1,
                                    explanation: 'GPAI model provider obligations (Articles 53-55) became applicable in August 2025, a full year before the (now-postponed) high-risk system rules were originally due.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Which type of machine learning would be most appropriate for identifying unusual patterns in procurement data without pre-labeled examples of fraud?',
                                    options: [
                                        'Supervised learning',
                                        'Unsupervised learning',
                                        'Reinforcement learning',
                                        'Rule-based systems'
                                    ],
                                    correct: 1,
                                    explanation: 'Unsupervised learning finds patterns without labeled examples, making it suitable for anomaly detection when you don\'t have pre-identified cases.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'At which phase of the AI lifecycle are biases most commonly introduced into systems?',
                                    options: [
                                        'Model deployment',
                                        'Data collection and preparation',
                                        'Monitoring and maintenance',
                                        'Problem definition'
                                    ],
                                    correct: 1,
                                    explanation: 'While bias can enter at any phase, data collection and preparation is where most biases enter - through selection bias, labeling decisions, or missing populations.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Why does government AI deployment carry different responsibilities compared to private sector AI? Provide two specific reasons.',
                                    sampleAnswer: 'Government AI affects citizens who cannot choose alternative providers and must serve all populations including vulnerable groups. Additionally, government AI is subject to public accountability, administrative law, and due process requirements that don\'t apply to private businesses.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Your agency licenses a chatbot built on a third-party foundation model. A colleague says "the vendor handles AI compliance, so we don\'t need to worry about it." Is this correct?',
                                    sampleAnswer: 'No. The vendor, as the GPAI model provider, has its own compliance obligations (technical documentation, copyright policies, and for systemic-risk models, additional testing), but the agency is a separate "deployer" of the chatbot application built on top of that model. Deployer obligations - such as ensuring appropriate use, human oversight, and monitoring - fall on the agency regardless of the vendor\'s own compliance status, so the agency still needs its own governance review before deployment.'
                                }
                            ]
                        }
                    }
                },
                {
                    id: 'course-1-2',
                    number: '1.2',
                    title: 'Ethics in AI: Core Principles',
                    description: 'Foundational ethical principles guiding responsible AI development and deployment',
                    duration: '120 min',
                    lessons: 6,
                    content: {
                        sections: [
                            {
                                title: 'Why AI Ethics Matters',
                                content: `<p>AI systems make or influence decisions that affect people's lives - from loan approvals to criminal justice to healthcare. Unlike traditional software, AI can perpetuate and amplify human biases, make opaque decisions, and operate at scales that affect millions.</p>

                                <p>Ethics in AI is not about philosophical abstraction - it's about practical decisions that determine whether AI systems help or harm the people they're meant to serve.</p>

                                <h3>Real-World Consequences</h3>
                                <ul>
                                    <li><strong>Healthcare algorithms</strong> that underestimated illness severity for Black patients, leading to denied care</li>
                                    <li><strong>Hiring systems</strong> that learned to penalize resumes mentioning "women's" activities</li>
                                    <li><strong>Facial recognition</strong> with significantly higher error rates for darker-skinned individuals</li>
                                    <li><strong>Predictive policing</strong> systems that concentrated enforcement in already over-policed communities</li>
                                    <li><strong>Benefits systems</strong> that incorrectly flagged fraud, causing financial hardship for vulnerable citizens</li>
                                </ul>

                                <div class="info-box warning">
                                    <div class="info-box-title">The Stakes</div>
                                    <p>Each of these cases caused real harm to real people. AI ethics isn't theoretical - it's about preventing concrete damage while enabling AI's benefits.</p>
                                </div>`
                            },
                            {
                                title: 'Core Ethical Principles',
                                content: `<p>While different frameworks use varying terminology, core AI ethics principles have emerged from global consensus:</p>

                                <h3>1. Fairness & Non-Discrimination</h3>
                                <p>AI systems should not create or reinforce unfair bias against individuals or groups. This includes:</p>
                                <ul>
                                    <li>Equal treatment across protected characteristics (race, gender, age, disability)</li>
                                    <li>Equitable outcomes, not just equal inputs</li>
                                    <li>Special attention to historically disadvantaged groups</li>
                                </ul>

                                <h3>2. Transparency & Explainability</h3>
                                <p>People affected by AI decisions should be able to understand how those decisions were made:</p>
                                <ul>
                                    <li>Clear communication that AI is being used</li>
                                    <li>Explanations appropriate to the audience (technical vs. general)</li>
                                    <li>Documentation of system logic and limitations</li>
                                </ul>

                                <h3>3. Accountability</h3>
                                <p>Clear responsibility for AI outcomes must exist:</p>
                                <ul>
                                    <li>Identifiable humans responsible for system decisions</li>
                                    <li>Mechanisms for redress when things go wrong</li>
                                    <li>Audit trails and oversight structures</li>
                                </ul>

                                <h3>4. Privacy & Data Protection</h3>
                                <p>AI must respect individuals' privacy rights:</p>
                                <ul>
                                    <li>Lawful basis for data collection and use</li>
                                    <li>Data minimization - collect only what's needed</li>
                                    <li>Security measures to protect personal information</li>
                                </ul>

                                <h3>5. Safety & Security</h3>
                                <p>AI systems must be robust and secure:</p>
                                <ul>
                                    <li>Reliable performance across expected conditions</li>
                                    <li>Graceful handling of edge cases and errors</li>
                                    <li>Protection against adversarial attacks</li>
                                </ul>

                                <h3>6. Human Oversight</h3>
                                <p>Humans must remain in control of consequential decisions:</p>
                                <ul>
                                    <li>Meaningful human review for high-stakes decisions</li>
                                    <li>Ability to override or shut down AI systems</li>
                                    <li>Clear escalation paths for uncertain cases</li>
                                </ul>`
                            },
                            {
                                title: 'Principle Tensions & Trade-offs',
                                content: `<p>Ethical principles sometimes conflict. Responsible AI governance requires navigating these tensions thoughtfully.</p>

                                <h3>Accuracy vs. Fairness</h3>
                                <p>A model optimized purely for accuracy might perform better for majority groups (more training data) while performing worse for minorities. Equalizing performance across groups may reduce overall accuracy.</p>

                                <div class="info-box example">
                                    <div class="info-box-title">Example</div>
                                    <p>A facial recognition system might achieve 99% accuracy overall, but closer examination reveals 99.5% for lighter skin tones and only 95% for darker skin tones. Adjusting for fairness might reduce overall accuracy to 98%, but equalize error rates.</p>
                                </div>

                                <h3>Transparency vs. Security</h3>
                                <p>Full transparency about how a fraud detection system works might help fraudsters evade it. Some opacity may be necessary for security.</p>

                                <h3>Privacy vs. Performance</h3>
                                <p>More data generally improves AI performance, but collecting more data raises privacy concerns. Finding the right balance requires careful consideration.</p>

                                <h3>Individual vs. Collective Benefit</h3>
                                <p>An AI system might benefit society overall while disadvantaging specific individuals. For example, optimizing traffic flow citywide might increase wait times in certain neighborhoods.</p>

                                <div class="info-box important">
                                    <div class="info-box-title">Resolution Approach</div>
                                    <p>These tensions don't have universal solutions. Resolution requires: (1) Identifying stakeholders affected, (2) Understanding magnitude of impacts, (3) Considering alternatives, (4) Documenting and justifying decisions, (5) Building in review and appeal mechanisms.</p>
                                </div>`
                            },
                            {
                                title: 'Ethical Frameworks Comparison',
                                content: `<p>Various organizations have developed AI ethics frameworks. Understanding their similarities and differences helps navigate the landscape.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Framework</th>
                                            <th>Key Principles</th>
                                            <th>Distinctive Focus</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>OECD AI Principles</strong></td>
                                            <td>Inclusive growth, human-centered values, transparency, robustness, accountability</td>
                                            <td>International consensus, broad applicability</td>
                                        </tr>
                                        <tr>
                                            <td><strong>EU Ethics Guidelines (HLEG)</strong></td>
                                            <td>Human agency, technical robustness, privacy, transparency, diversity, wellbeing, accountability</td>
                                            <td>Comprehensive, tied to EU AI Act</td>
                                        </tr>
                                        <tr>
                                            <td><strong>IEEE Ethically Aligned Design</strong></td>
                                            <td>Human rights, wellbeing, data agency, effectiveness, transparency, accountability, awareness of misuse</td>
                                            <td>Technical implementation guidance</td>
                                        </tr>
                                        <tr>
                                            <td><strong>US Blueprint for an AI Bill of Rights (2022)</strong></td>
                                            <td>Safe systems, non-discrimination, data privacy, notice & explanation, human alternatives</td>
                                            <td>Civil rights focus; non-binding, and no longer reflects US federal policy after the 2025 policy shift (see Course 3) - still a useful reference for its principles</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <div class="info-box tip">
                                    <div class="info-box-title">Practical Application</div>
                                    <p>Rather than choosing one framework, many organizations create their own principles drawing from multiple sources, tailored to their specific context and stakeholders.</p>
                                </div>`
                            },
                            {
                                title: 'Ethics in Practice: A Manager\'s Role',
                                content: `<p>Managers play a crucial role in embedding ethics throughout AI projects. Here's how to operationalize ethical principles:</p>

                                <h3>Before Project Start</h3>
                                <ul>
                                    <li>Question whether AI is the right solution for the problem</li>
                                    <li>Identify potential ethical risks early</li>
                                    <li>Ensure diverse perspectives are included in project teams</li>
                                    <li>Establish clear governance and accountability structures</li>
                                </ul>

                                <h3>During Development</h3>
                                <ul>
                                    <li>Review data sources for potential biases</li>
                                    <li>Require fairness testing across demographic groups</li>
                                    <li>Document key decisions and their rationale</li>
                                    <li>Create channels for raising ethical concerns</li>
                                </ul>

                                <h3>At Deployment</h3>
                                <ul>
                                    <li>Ensure affected parties know AI is being used</li>
                                    <li>Establish human oversight for high-stakes decisions</li>
                                    <li>Create clear appeal and redress mechanisms</li>
                                    <li>Plan for monitoring and incident response</li>
                                </ul>

                                <h3>Ongoing Operations</h3>
                                <ul>
                                    <li>Monitor for performance degradation and emerging biases</li>
                                    <li>Track and respond to complaints and appeals</li>
                                    <li>Conduct periodic ethics reviews</li>
                                    <li>Update systems as understanding evolves</li>
                                </ul>

                                <div class="info-box important">
                                    <div class="info-box-title">Leadership Responsibility</div>
                                    <p>Ethics cannot be delegated entirely to technical teams or compliance functions. Managers must actively champion ethical considerations and create space for ethical concerns to be raised without fear of reprisal.</p>
                                </div>`
                            },
                            {
                                title: 'Building an Ethical Culture',
                                content: `<p>Sustainable AI ethics requires more than policies - it requires culture change that values responsible innovation.</p>

                                <h3>Elements of Ethical AI Culture</h3>

                                <p><strong>Psychological Safety:</strong> Team members must feel safe raising ethical concerns without career consequences. This requires explicit encouragement and visible examples of concerns being taken seriously.</p>

                                <p><strong>Ethics as Enabler:</strong> Frame ethics as enabling sustainable innovation, not blocking progress. Ethical AI builds trust, reduces regulatory risk, and prevents costly failures.</p>

                                <p><strong>Diverse Teams:</strong> Include people with different backgrounds, perspectives, and experiences. Homogeneous teams are more likely to have blind spots.</p>

                                <p><strong>Continuous Learning:</strong> AI ethics is an evolving field. Create opportunities for ongoing education and reflection.</p>

                                <p><strong>External Engagement:</strong> Engage with civil society, affected communities, and external experts. Internal perspectives alone are insufficient.</p>

                                <h3>Warning Signs of Ethical Problems</h3>
                                <ul>
                                    <li>Ethics discussions are discouraged or seen as obstacles</li>
                                    <li>Pressure to deploy quickly without adequate review</li>
                                    <li>No clear ownership for ethical outcomes</li>
                                    <li>Lack of diversity in decision-making</li>
                                    <li>Dismissal of concerns from marginalized communities</li>
                                    <li>"Move fast and break things" mentality</li>
                                </ul>

                                <div class="info-box tip">
                                    <div class="info-box-title">Starting Point</div>
                                    <p>If you're not sure where to start, begin by asking: "Who could be harmed by this system, and how would we know?" This simple question opens space for ethical reflection.</p>
                                </div>`
                            },
                            {
                                title: 'The OECD AI Principles: The First Global Standard',
                                content: `<p>Adopted in May 2019 by OECD member countries (and subsequently endorsed by the G20), the OECD AI Principles were the first intergovernmental standard on AI, and remain the most widely referenced values framework a decade of national AI strategies have built upon. They were substantively updated in May 2024 to address generative AI and broaden their scope.</p>

                                <h3>Five Values-Based Principles</h3>
                                <ol>
                                    <li><strong>Inclusive growth, sustainable development and well-being:</strong> AI should benefit people and the planet.</li>
                                    <li><strong>Human rights and democratic values, including fairness and privacy:</strong> AI should respect the rule of law, human rights, and democratic values throughout its lifecycle.</li>
                                    <li><strong>Transparency and explainability:</strong> There should be transparency and responsible disclosure around AI systems.</li>
                                    <li><strong>Robustness, security and safety:</strong> AI systems should function appropriately and not pose unreasonable safety risks.</li>
                                    <li><strong>Accountability:</strong> Organizations and individuals developing, deploying, or operating AI systems should be held accountable for their proper functioning.</li>
                                </ol>

                                <h3>Five Recommendations for Policymakers</h3>
                                <p>The Principles also set out recommendations directed at governments: investing in AI research and development; fostering a digital ecosystem for AI; shaping an enabling policy environment; building human capacity and preparing for labor market transition; and international co-operation for trustworthy AI.</p>

                                <div class="info-box important">
                                    <div class="info-box-title">Why This Still Matters in 2026</div>
                                    <p>Nearly every binding AI law since 2019 - including the EU AI Act and the frameworks covered in Course 3 - traces its underlying values directly back to these five OECD principles. Learning them gives you a template for interpreting almost any newer, more specific regulation you'll encounter: ask which of the five values a given legal requirement is actually trying to protect.</p>
                                </div>`
                            },
                            {
                                title: 'The UNESCO Recommendation on the Ethics of AI',
                                content: `<p>In November 2021, all 193 UNESCO Member States unanimously adopted the Recommendation on the Ethics of Artificial Intelligence - the first global standard-setting instrument on AI ethics agreed at this scale, and notably broader in geographic reach than the OECD Principles (which cover OECD/G20 members).</p>

                                <h3>Four Core Values</h3>
                                <ul>
                                    <li><strong>Human rights and human dignity:</strong> AI must not undermine fundamental rights or be used in ways incompatible with human dignity.</li>
                                    <li><strong>Living in peaceful, just, and interconnected societies:</strong> AI should not be used to increase societal division or conflict.</li>
                                    <li><strong>Ensuring diversity and inclusiveness:</strong> AI governance must account for the needs of different groups, especially marginalized or vulnerable populations.</li>
                                    <li><strong>Environment and ecosystem flourishing:</strong> AI's environmental footprint (energy and water use in training and operating large models) is treated as a first-order ethical concern, not an afterthought.</li>
                                </ul>

                                <h3>Eleven Policy Action Areas</h3>
                                <p>Beyond values, the Recommendation sets out specific policy areas - including data governance, environment and ecosystems, gender, education and research, health and social well-being, and economy and labor - giving governments a structured checklist for translating ethics into national policy, not just an abstract values statement.</p>

                                <div class="info-box example">
                                    <div class="info-box-title">Distinctive Contribution</div>
                                    <p>Unlike most Western-originated frameworks, UNESCO's Recommendation explicitly foregrounds environmental sustainability and gender equality as core ethical pillars, reflecting its broader and more globally representative membership. When operating in an international or developing-country context, UNESCO's framework is often the more directly relevant reference point than EU- or US-centric guidance.</p>
                                </div>`
                            },
                            {
                                title: 'From Abstract Principles to Binding Obligations',
                                content: `<p>A common critique of ethics principles is that they are aspirational and unenforceable. Increasingly, however, specific binding laws translate these abstract values directly into concrete, auditable legal requirements - understanding this mapping helps you see ethics and compliance as one continuous spectrum rather than two separate activities.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Ethical Principle</th><th>Binding Legal Expression</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Transparency</td><td>EU AI Act Article 13 (information for deployers) and Article 50 (transparency obligations for certain AI systems, including labeling of AI-generated content)</td></tr>
                                        <tr><td>Human oversight</td><td>EU AI Act Article 14; GDPR Article 22's right not to be subject to solely automated decisions</td></tr>
                                        <tr><td>Accountability</td><td>EU AI Act Article 9's risk management system requirement; ISO/IEC 42001's management system clauses (Course 3)</td></tr>
                                        <tr><td>Fairness / non-discrimination</td><td>EU AI Act Article 10's data governance and bias-examination requirements; existing civil rights and equality law</td></tr>
                                        <tr><td>Privacy</td><td>GDPR's full suite of data subject rights and lawful-basis requirements</td></tr>
                                    </tbody>
                                </table>

                                <div class="info-box tip">
                                    <div class="info-box-title">A Practical Habit</div>
                                    <p>When you encounter a specific legal requirement that seems arbitrary or bureaucratic, trace it back to the underlying ethical principle it operationalizes. This almost always reveals the requirement's actual purpose and makes compliance feel like fulfilling a value rather than satisfying a checkbox.</p>
                                </div>`
                            }
                        ],
                        assessment: {
                            questions: [
                                {
                                    type: 'multiple-choice',
                                    question: 'A facial recognition system achieves 99% accuracy overall, but has a 95% accuracy rate for darker-skinned individuals and 99.5% for lighter-skinned individuals. This is primarily a violation of which ethical principle?',
                                    options: [
                                        'Transparency',
                                        'Fairness & Non-discrimination',
                                        'Privacy',
                                        'Human Oversight'
                                    ],
                                    correct: 1,
                                    explanation: 'This is a fairness issue - the system performs significantly worse for certain demographic groups, potentially leading to discriminatory outcomes.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'When ethical principles conflict (such as accuracy vs. fairness), what is the recommended approach?',
                                    options: [
                                        'Always prioritize accuracy as it benefits the most people',
                                        'Always prioritize fairness as it protects minorities',
                                        'Identify stakeholders, assess impacts, document decisions, and build in review mechanisms',
                                        'Defer to technical teams to make the decision'
                                    ],
                                    correct: 2,
                                    explanation: 'There are no universal solutions to ethical tensions. The recommended approach involves stakeholder analysis, impact assessment, documentation, and review mechanisms.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'What distinguishes the UNESCO Recommendation on the Ethics of AI from the OECD AI Principles?',
                                    options: [
                                        'UNESCO\'s Recommendation is legally binding in every country',
                                        'It was adopted by all 193 UNESCO Member States (broader reach than the OECD/G20) and explicitly foregrounds environmental sustainability and gender equality',
                                        'It only applies to private companies, not governments',
                                        'It replaced the OECD Principles entirely'
                                    ],
                                    correct: 1,
                                    explanation: 'UNESCO\'s Recommendation was adopted by all 193 Member States - broader geographic reach than the OECD/G20-focused Principles - and distinctively treats environmental and gender concerns as core ethical pillars.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Choose one of the five OECD AI values-based principles and explain how it is expressed as a specific binding requirement in the EU AI Act.',
                                    sampleAnswer: 'Example: the OECD\'s "transparency and explainability" principle is expressed concretely in EU AI Act Article 13, which requires high-risk AI systems to be accompanied by instructions enabling deployers to understand and correctly use the system, and in Article 50, which requires disclosure when a person is interacting with an AI system or viewing AI-generated content. This shows how an abstract value (transparency) becomes a specific, auditable legal obligation (mandatory disclosure and documentation).'
                                }
                            ]
                        }
                    }
                },
                {
                    id: 'course-1-3',
                    number: '1.3',
                    title: 'The Business Case for AI Governance',
                    description: 'Understanding why AI governance is a strategic advantage, not just a compliance requirement',
                    duration: '90 min',
                    lessons: 5,
                    content: {
                        sections: [
                            {
                                title: 'Beyond Compliance: Strategic Value',
                                content: `<p>Many organizations view AI governance as a compliance burden - another set of rules to follow. This perspective misses the strategic value of responsible AI practices.</p>

                                <p>Effective AI governance is a <strong>competitive advantage</strong> that:</p>
                                <ul>
                                    <li>Builds public trust and social license to operate</li>
                                    <li>Reduces legal and regulatory risks</li>
                                    <li>Improves system quality and reliability</li>
                                    <li>Attracts and retains talent</li>
                                    <li>Enables sustainable innovation</li>
                                </ul>

                                <div class="info-box important">
                                    <div class="info-box-title">Reframe the Conversation</div>
                                    <p>Instead of asking "How do we comply with AI governance requirements?" ask "How does AI governance help us deliver better outcomes for citizens and build lasting public trust?"</p>
                                </div>`
                            },
                            {
                                title: 'Trust as a Strategic Asset',
                                content: `<p>Public trust is essential for government AI adoption. Citizens who don't trust AI systems will resist their use, reducing effectiveness and creating political challenges.</p>

                                <h3>Trust Drivers in Government AI</h3>
                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Trust Factor</th>
                                            <th>What Citizens Want</th>
                                            <th>Governance Response</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>Transparency</strong></td>
                                            <td>Know when AI is being used</td>
                                            <td>Clear disclosure policies</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Fairness</strong></td>
                                            <td>Equal treatment regardless of background</td>
                                            <td>Bias testing and monitoring</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Control</strong></td>
                                            <td>Ability to challenge decisions</td>
                                            <td>Human review and appeals processes</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Security</strong></td>
                                            <td>Protection of personal data</td>
                                            <td>Privacy-by-design practices</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Competence</strong></td>
                                            <td>Systems that work correctly</td>
                                            <td>Rigorous testing and validation</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <div class="info-box example">
                                    <div class="info-box-title">Case Study: Trust Erosion</div>
                                    <p>The Dutch childcare benefits scandal ("toeslagenaffaire") destroyed public trust when AI-driven fraud detection wrongly accused thousands of parents, causing financial ruin. The resulting political crisis brought down the government. Rebuilding trust will take years.</p>
                                </div>`
                            },
                            {
                                title: 'Risk Management Benefits',
                                content: `<p>Proactive AI governance significantly reduces multiple categories of risk:</p>

                                <h3>Legal & Regulatory Risk</h3>
                                <p>Non-compliant AI systems face growing legal exposure:</p>
                                <ul>
                                    <li>EU AI Act penalties up to 7% of global turnover</li>
                                    <li>GDPR fines for automated decision-making violations</li>
                                    <li>Discrimination lawsuits under existing civil rights laws</li>
                                    <li>Judicial review of administrative decisions</li>
                                </ul>

                                <h3>Operational Risk</h3>
                                <p>Poorly governed AI creates operational problems:</p>
                                <ul>
                                    <li>System failures requiring emergency shutdowns</li>
                                    <li>Incorrect decisions requiring manual remediation</li>
                                    <li>Security vulnerabilities enabling attacks</li>
                                    <li>Model drift degrading performance over time</li>
                                </ul>

                                <h3>Reputational Risk</h3>
                                <p>AI failures become public scandals:</p>
                                <ul>
                                    <li>Media coverage of biased or harmful systems</li>
                                    <li>Political pressure and ministerial accountability</li>
                                    <li>Loss of public confidence in digital services</li>
                                    <li>Difficulty recruiting and retaining talent</li>
                                </ul>

                                <div class="info-box tip">
                                    <div class="info-box-title">Cost-Benefit Analysis</div>
                                    <p>The cost of proactive governance is typically a fraction of the cost of remediation after failure. A single high-profile AI scandal can cost more than years of governance investment.</p>
                                </div>`
                            },
                            {
                                title: 'Quality Improvement Effects',
                                content: `<p>Governance disciplines often improve AI system quality, not just compliance:</p>

                                <h3>Data Quality</h3>
                                <p>Governance requirements for data documentation and bias checking often uncover data quality issues that would otherwise degrade model performance.</p>

                                <h3>Testing Rigor</h3>
                                <p>Fairness testing across subgroups frequently reveals edge cases and failure modes that general testing misses.</p>

                                <h3>Documentation</h3>
                                <p>Requirements to document model decisions and limitations create knowledge that helps with maintenance, debugging, and improvements.</p>

                                <h3>Monitoring</h3>
                                <p>Ongoing monitoring for fairness and performance catches degradation earlier than pure accuracy monitoring.</p>

                                <div class="info-box example">
                                    <div class="info-box-title">Example: Google's Cards</div>
                                    <p>Google's Model Cards initiative, designed for transparency, also improved internal understanding of models. Teams reported that creating documentation helped them identify and fix problems they hadn't previously recognized.</p>
                                </div>`
                            },
                            {
                                title: 'Making the Business Case',
                                content: `<p>To secure support and resources for AI governance, you need to make a compelling case to leadership:</p>

                                <h3>Frame Around Outcomes</h3>
                                <p>Connect governance to outcomes leadership cares about:</p>
                                <ul>
                                    <li><strong>For Ministers:</strong> Reduced scandal risk, public trust, delivery success</li>
                                    <li><strong>For Finance:</strong> Lower remediation costs, regulatory penalty avoidance</li>
                                    <li><strong>For Operations:</strong> Better system reliability, fewer manual interventions</li>
                                    <li><strong>For Legal:</strong> Compliance evidence, defensible decision-making</li>
                                </ul>

                                <h3>Use Concrete Examples</h3>
                                <p>Reference specific failures and their costs:</p>
                                <ul>
                                    <li>Dutch benefits scandal: €30,000+ compensation per affected family, government resignation</li>
                                    <li>Michigan unemployment fraud detection: $20 million+ in wrongful penalties, class action lawsuit</li>
                                    <li>UK exam grading algorithm: Immediate reversal, political crisis, minister resignation</li>
                                </ul>

                                <h3>Start Small, Demonstrate Value</h3>
                                <p>If resources are limited, start with pilot governance activities that demonstrate value:</p>
                                <ul>
                                    <li>Risk assessment of one high-profile AI system</li>
                                    <li>Bias audit of a deployed model</li>
                                    <li>Documentation of a decision-making system</li>
                                </ul>

                                <div class="info-box important">
                                    <div class="info-box-title">Key Message</div>
                                    <p>AI governance isn't about slowing down innovation - it's about sustainable innovation that delivers lasting value without creating liability landmines.</p>
                                </div>`
                            },
                            {
                                title: 'Quantifying Governance Return on Investment',
                                content: `<p>Leadership audiences respond best to numbers. While every organization's figures differ, a structured cost comparison makes the business case concrete rather than aspirational.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Cost Category</th><th>Proactive Governance</th><th>Reactive Remediation (Post-Failure)</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Direct financial</td><td>Staff time for risk assessment, testing, documentation</td><td>Compensation payments, legal settlements, regulatory fines (EU AI Act penalties can reach up to 7% of global annual turnover for the most serious infringements)</td></tr>
                                        <tr><td>Operational</td><td>Modest delay to incorporate review checkpoints</td><td>Emergency system shutdown, manual reprocessing of affected cases, crisis-mode overtime</td></tr>
                                        <tr><td>Reputational</td><td>Minimal - governance activity is rarely newsworthy</td><td>Sustained negative media coverage, parliamentary or congressional inquiries, lasting erosion of public trust</td></tr>
                                        <tr><td>Talent</td><td>Attracts staff who want to work responsibly</td><td>Difficulty recruiting after a public scandal; existing staff morale damage</td></tr>
                                    </tbody>
                                </table>

                                <h3>A Framework for Presenting This to Finance</h3>
                                <p>Rather than presenting governance spend as a pure cost center, frame it as risk-adjusted insurance: estimate the probability and cost of a plausible failure scenario for your specific system, and compare that expected cost against the (typically much smaller and one-time) cost of the governance activity that would prevent or substantially mitigate it.</p>

                                <div class="info-box tip">
                                    <div class="info-box-title">Practical Tip</div>
                                    <p>Keep a running internal log of "near misses" - cases where a governance check caught a problem before it reached production. These are your best evidence for renewal of governance budget, since the counterfactual cost (what would have happened without the check) is concrete and specific to your own organization.</p>
                                </div>`
                            },
                            {
                                title: 'International Case Studies: Patterns Across Jurisdictions',
                                content: `<p>Examining AI governance failures across different countries reveals recurring patterns that transcend any single legal system - useful evidence when making the business case to leaders who might otherwise assume "that couldn't happen here."</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Case</th><th>Country</th><th>Root Cause Pattern</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Childcare benefits fraud detection ("toeslagenaffaire")</td><td>Netherlands</td><td>Discriminatory proxy variables (dual nationality) combined with no effective human appeal process</td></tr>
                                        <tr><td>Unemployment fraud detection (MiDAS system)</td><td>United States (Michigan)</td><td>Automated fraud determination with no human review before penalties were issued, despite a 93% error rate</td></tr>
                                        <tr><td>Exam grading algorithm</td><td>United Kingdom</td><td>A statistical model that systematically downgraded high-performing students from lower-resourced schools, deployed without adequate public consultation</td></tr>
                                        <tr><td>Robodebt automated debt recovery</td><td>Australia</td><td>Unlawful reversal of the burden of proof onto citizens, later found by a Royal Commission to have caused significant harm, including loss of life</td></tr>
                                    </tbody>
                                </table>

                                <div class="info-box warning">
                                    <div class="info-box-title">The Common Thread</div>
                                    <p>Notice that none of these four failures, across four different legal systems and continents, were caused primarily by a technical model error. Each involved a governance failure: missing human oversight, no meaningful appeal mechanism, inadequate consultation, or data proxies for protected characteristics. This is the single strongest argument that AI governance - not just AI engineering - is what prevents real-world harm.</p>
                                </div>`
                            }
                        ],
                        assessment: {
                            questions: [
                                {
                                    type: 'multiple-choice',
                                    question: 'What is the primary strategic value of AI governance beyond compliance?',
                                    options: [
                                        'It creates more paperwork to justify staff positions',
                                        'It builds public trust and enables sustainable innovation',
                                        'It slows down projects to reduce workload',
                                        'It transfers responsibility to external auditors'
                                    ],
                                    correct: 1,
                                    explanation: 'AI governance builds the trust necessary for public acceptance and creates conditions for sustainable, long-term AI success.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Describe two ways that governance disciplines can actually improve AI system quality (not just compliance).',
                                    sampleAnswer: 'First, data governance requirements for documentation and bias checking often uncover data quality issues that would degrade model performance. Second, fairness testing across subgroups frequently reveals edge cases and failure modes that general accuracy testing misses, leading to more robust systems.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Comparing the Dutch childcare benefits scandal, Michigan\'s MiDAS system, the UK exam grading algorithm, and Australia\'s Robodebt program, what is the common root cause pattern across all four, despite occurring in four different legal systems?',
                                    options: [
                                        'All four involved the exact same vendor and software product',
                                        'Each involved a governance failure (missing human oversight, no appeal mechanism, inadequate consultation, or improper proxy data) rather than primarily a technical model error',
                                        'All four systems used the same machine learning algorithm',
                                        'None of the four caused any real-world harm to citizens'
                                    ],
                                    correct: 1,
                                    explanation: 'Across all four cases, the proximate cause of serious harm was a governance gap - not a technical bug - reinforcing that governance, not just engineering quality, is what prevents real-world damage.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'How would you frame AI governance spending to a finance director who sees it purely as a cost center?',
                                    sampleAnswer: 'Frame governance spend as risk-adjusted insurance rather than pure overhead: estimate the probability and cost of a plausible failure scenario specific to the system in question (including potential regulatory penalties, remediation costs, and reputational damage), then compare that expected cost against the smaller, one-time cost of the governance activities that would prevent or substantially reduce it. Supporting this with a log of documented "near misses" - cases where governance review caught a real problem before deployment - turns an abstract argument into concrete, organization-specific evidence.'
                                }
                            ]
                        }
                    }
                },
                {
                    id: 'course-1-4',
                    number: '1.4',
                    title: 'Stakeholder Mapping for AI Projects',
                    description: 'Identifying and engaging all parties affected by AI systems',
                    duration: '75 min',
                    lessons: 4,
                    content: {
                        sections: [
                            {
                                title: 'Why Stakeholder Mapping Matters',
                                content: `<p>AI systems affect more people than just their direct users. Comprehensive stakeholder mapping ensures you consider all parties who might be impacted by or have influence over your AI project.</p>

                                <h3>Common Stakeholder Blind Spots</h3>
                                <ul>
                                    <li><strong>Affected but not consulted:</strong> Citizens whose benefits, services, or rights are determined by AI</li>
                                    <li><strong>Indirect impacts:</strong> Communities affected by aggregate AI decisions (e.g., policing patterns)</li>
                                    <li><strong>Future stakeholders:</strong> Those affected by precedents set today</li>
                                    <li><strong>Non-users:</strong> People who can't or won't use AI systems but are still affected</li>
                                </ul>

                                <div class="info-box warning">
                                    <div class="info-box-title">Critical Insight</div>
                                    <p>The people most affected by AI systems are often the least represented in their design. Low-income citizens, people with disabilities, non-native speakers, and elderly populations frequently bear the greatest risks from AI errors while having the least input.</p>
                                </div>`
                            },
                            {
                                title: 'Stakeholder Categories',
                                content: `<p>A comprehensive stakeholder map includes:</p>

                                <h3>Internal Stakeholders</h3>
                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Stakeholder</th>
                                            <th>Interest</th>
                                            <th>Influence</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Executive leadership</td>
                                            <td>Strategic outcomes, risk management</td>
                                            <td>High - approve projects and budgets</td>
                                        </tr>
                                        <tr>
                                            <td>IT/Technical teams</td>
                                            <td>Feasibility, maintenance</td>
                                            <td>High - implement systems</td>
                                        </tr>
                                        <tr>
                                            <td>Operations staff</td>
                                            <td>Workability, job impact</td>
                                            <td>Medium - can enable or resist adoption</td>
                                        </tr>
                                        <tr>
                                            <td>Legal/Compliance</td>
                                            <td>Regulatory compliance</td>
                                            <td>High - can block non-compliant systems</td>
                                        </tr>
                                        <tr>
                                            <td>Communications</td>
                                            <td>Public perception</td>
                                            <td>Medium - manage messaging</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <h3>External Stakeholders</h3>
                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Stakeholder</th>
                                            <th>Interest</th>
                                            <th>Influence</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Citizens/Service users</td>
                                            <td>Fair treatment, service quality</td>
                                            <td>Low individually, high collectively</td>
                                        </tr>
                                        <tr>
                                            <td>Advocacy groups</td>
                                            <td>Rights protection</td>
                                            <td>Medium - can mobilize public opinion</td>
                                        </tr>
                                        <tr>
                                            <td>Regulators</td>
                                            <td>Compliance, public protection</td>
                                            <td>High - enforcement powers</td>
                                        </tr>
                                        <tr>
                                            <td>Media</td>
                                            <td>Public interest stories</td>
                                            <td>High - can create public pressure</td>
                                        </tr>
                                        <tr>
                                            <td>Vendors/Partners</td>
                                            <td>Commercial relationship</td>
                                            <td>Medium - technical dependencies</td>
                                        </tr>
                                    </tbody>
                                </table>`
                            },
                            {
                                title: 'Engagement Strategies',
                                content: `<p>Different stakeholders require different engagement approaches:</p>

                                <h3>High Power, High Interest</h3>
                                <p><strong>Strategy: Manage Closely</strong></p>
                                <p>Regular engagement, involve in key decisions, address concerns promptly. These stakeholders can make or break your project.</p>

                                <h3>High Power, Low Interest</h3>
                                <p><strong>Strategy: Keep Satisfied</strong></p>
                                <p>Keep informed without overwhelming detail. Ensure no surprises that might trigger intervention.</p>

                                <h3>Low Power, High Interest</h3>
                                <p><strong>Strategy: Keep Informed</strong></p>
                                <p>Regular communications, opportunities to provide input. These stakeholders can become allies or critics.</p>

                                <h3>Low Power, Low Interest</h3>
                                <p><strong>Strategy: Monitor</strong></p>
                                <p>Basic awareness. Circumstances may change their interest or power.</p>

                                <div class="info-box tip">
                                    <div class="info-box-title">Special Consideration</div>
                                    <p>Citizens affected by AI decisions are often categorized as "low power, high interest" - but this underestimates their collective influence through advocacy, media, and political channels. Treat citizen engagement as a priority, not an afterthought.</p>
                                </div>`
                            },
                            {
                                title: 'Practical Stakeholder Engagement',
                                content: `<p>Effective engagement requires appropriate methods for each stakeholder group:</p>

                                <h3>For Affected Citizens</h3>
                                <ul>
                                    <li>Public consultations on AI use policies</li>
                                    <li>User research and testing with diverse groups</li>
                                    <li>Citizen panels and advisory groups</li>
                                    <li>Clear channels for complaints and feedback</li>
                                </ul>

                                <h3>For Advocacy Groups</h3>
                                <ul>
                                    <li>Proactive outreach before public announcements</li>
                                    <li>Transparent sharing of impact assessments</li>
                                    <li>Invitation to participate in governance processes</li>
                                    <li>Formal response mechanisms for concerns raised</li>
                                </ul>

                                <h3>For Operations Staff</h3>
                                <ul>
                                    <li>Early involvement in design to ensure workability</li>
                                    <li>Training on new systems and responsibilities</li>
                                    <li>Clear guidance on human oversight requirements</li>
                                    <li>Channels to escalate concerns</li>
                                </ul>

                                <div class="info-box important">
                                    <div class="info-box-title">Documentation Requirement</div>
                                    <p>Document your stakeholder mapping and engagement activities. This demonstrates due diligence and helps with regulatory compliance, particularly under frameworks like the EU AI Act that require stakeholder consideration.</p>
                                </div>`
                            },
                            {
                                title: 'Fundamental Rights Impact Assessments: Stakeholder Identification as a Legal Requirement',
                                content: `<p>Stakeholder mapping is not only good practice - under the EU AI Act, it is a specific legal obligation for certain deployers of high-risk AI systems. Article 27 requires deployers that are bodies governed by public law (which includes most government agencies) to conduct a Fundamental Rights Impact Assessment (FRIA) before putting a high-risk AI system into use.</p>

                                <h3>What a FRIA Must Identify</h3>
                                <ul>
                                    <li>A description of the deployer's processes for using the system, and the intended purpose</li>
                                    <li>The categories of natural persons and groups likely to be affected by the system's use in the specific context</li>
                                    <li>The specific risks of harm to the fundamental rights of those affected persons or groups</li>
                                    <li>A description of the human oversight measures to be implemented</li>
                                    <li>The measures to be taken in case the risks materialize</li>
                                </ul>

                                <div class="info-box important">
                                    <div class="info-box-title">Note on Timing (Updated for 2026)</div>
                                    <p>As covered in Course 3, the Digital Omnibus simplification package postponed the EU AI Act's high-risk system obligations (including the FRIA requirement) to December 2, 2027. This gives public bodies additional lead time to build FRIA capability now, rather than scrambling once the obligation becomes legally enforceable - early FRIA practice is also simply good stakeholder governance regardless of the specific compliance deadline.</p>
                                </div>

                                <p>Notice how directly Article 27's required content overlaps with the stakeholder mapping taught in this module: "categories of natural persons and groups likely to be affected" is precisely the stakeholder identification exercise, now elevated to a specific, auditable legal deliverable rather than an optional best practice.</p>`
                            },
                            {
                                title: 'Participatory Design: Moving Beyond Consultation',
                                content: `<p>Traditional stakeholder engagement often means informing or consulting affected groups after key design decisions are already made. Participatory and co-design methods go further, involving affected communities directly in shaping the system itself.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Approach</th><th>Level of Involvement</th><th>Best Suited For</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Inform</td><td>One-way communication after decisions are made</td><td>Low-risk systems with minimal differential impact</td></tr>
                                        <tr><td>Consult</td><td>Seek feedback on a proposed design before finalizing</td><td>Medium-risk systems, standard public consultation requirements</td></tr>
                                        <tr><td>Involve / Collaborate</td><td>Affected groups participate in working sessions shaping requirements</td><td>High-risk systems affecting a specific, identifiable community</td></tr>
                                        <tr><td>Co-design</td><td>Affected individuals are full design partners from the outset, including problem framing</td><td>Systems deeply affecting a historically marginalized or vulnerable population</td></tr>
                                    </tbody>
                                </table>

                                <div class="info-box example">
                                    <div class="info-box-title">Why This Matters Practically</div>
                                    <p>A disability benefits eligibility system designed via co-design with disabled citizens' advisory groups is far more likely to correctly anticipate edge cases (unusual application patterns, accessibility needs in the review interface) than one designed purely by technical teams and reviewed afterward by the same groups. The deepest level of engagement doesn't just build trust - it produces a better-functioning system.</p>
                                </div>`
                            }
                        ],
                        assessment: {
                            questions: [
                                {
                                    type: 'multiple-choice',
                                    question: 'Which stakeholder group is most commonly overlooked in AI governance?',
                                    options: [
                                        'Executive leadership',
                                        'Technical teams',
                                        'Citizens affected by AI decisions',
                                        'Legal/Compliance teams'
                                    ],
                                    correct: 2,
                                    explanation: 'Citizens affected by AI decisions are often the most impacted but least consulted stakeholders, particularly vulnerable populations.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Your agency is deploying an AI system to prioritize social services cases. Identify three external stakeholder groups and describe their likely interests.',
                                    sampleAnswer: 'Service users (fair prioritization of their cases, understanding of decisions), advocacy groups (protection of vulnerable populations, non-discrimination), regulators (compliance with data protection and administrative law). Each has different interests in how the system operates and different engagement needs.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Under the EU AI Act, which deployers are specifically required to conduct a Fundamental Rights Impact Assessment (Article 27) before using a high-risk AI system?',
                                    options: [
                                        'Only private technology companies',
                                        'Bodies governed by public law (which includes most government agencies), among other specified deployers',
                                        'No deployers - only providers have documentation obligations',
                                        'Only deployers operating outside the EU'
                                    ],
                                    correct: 1,
                                    explanation: 'Article 27 specifically obligates deployers that are bodies governed by public law - covering most government agencies - to conduct a FRIA before putting a high-risk AI system into use (an obligation now scheduled to apply from December 2027 per the Digital Omnibus timeline).'
                                },
                                {
                                    type: 'free-text',
                                    question: 'What is the key difference between "consulting" affected stakeholders and genuinely "co-designing" a system with them?',
                                    sampleAnswer: 'Consultation seeks feedback on a design that has largely already been decided, giving stakeholders a voice but limited influence over fundamental choices. Co-design makes affected individuals full partners from the outset, including in how the problem itself is framed - not just reacting to proposed solutions. Co-design tends to surface edge cases and real-world needs (such as accessibility requirements) that a purely technical team reviewing a near-final design would likely miss, producing a better-functioning system as well as a more trusted one.'
                                }
                            ]
                        }
                    }
                },
                {
                    id: 'course-1-5',
                    number: '1.5',
                    title: 'Introduction to AI Risk Assessment',
                    description: 'Basic framework for identifying and categorizing AI-related risks',
                    duration: '90 min',
                    lessons: 5,
                    content: {
                        sections: [
                            {
                                title: 'Why Risk Assessment First?',
                                content: `<p>Risk assessment should be the starting point for AI governance - not an afterthought before deployment. Early risk identification shapes appropriate governance measures throughout the project.</p>

                                <h3>The Cost of Late Discovery</h3>
                                <p>Risks discovered late in development are exponentially more expensive to address:</p>
                                <ul>
                                    <li><strong>Design phase:</strong> Addressing risks might require adjusting problem framing</li>
                                    <li><strong>Development phase:</strong> May require changes to data sources or model architecture</li>
                                    <li><strong>Testing phase:</strong> Might require redesign and redevelopment</li>
                                    <li><strong>Deployment:</strong> Could require pulling the system entirely</li>
                                    <li><strong>Post-deployment:</strong> Remediation plus reputation damage plus potential legal liability</li>
                                </ul>

                                <div class="info-box important">
                                    <div class="info-box-title">Key Principle</div>
                                    <p>The purpose of risk assessment is not to prevent all AI use, but to ensure risks are understood and appropriately managed. Many AI projects with significant risks can proceed with proper safeguards.</p>
                                </div>`
                            },
                            {
                                title: 'Categories of AI Risk',
                                content: `<p>AI risks can be categorized in multiple ways. Understanding categories helps ensure comprehensive assessment:</p>

                                <h3>By Impact Type</h3>
                                <table class="content-table">
                                    <thead>
                                        <tr>
                                            <th>Category</th>
                                            <th>Examples</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td><strong>Individual Rights</strong></td>
                                            <td>Discrimination, privacy violations, unfair treatment, denial of due process</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Safety</strong></td>
                                            <td>Physical harm, health impacts, psychological harm</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Economic</strong></td>
                                            <td>Financial loss, denial of benefits, employment impacts</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Social</strong></td>
                                            <td>Community impacts, social division, democratic processes</td>
                                        </tr>
                                        <tr>
                                            <td><strong>Organizational</strong></td>
                                            <td>Legal liability, reputation damage, operational disruption</td>
                                        </tr>
                                    </tbody>
                                </table>

                                <h3>By Source</h3>
                                <ul>
                                    <li><strong>Data risks:</strong> Bias in training data, privacy concerns, data quality issues</li>
                                    <li><strong>Model risks:</strong> Accuracy limitations, lack of explainability, adversarial vulnerability</li>
                                    <li><strong>Deployment risks:</strong> Inappropriate use, lack of human oversight, inadequate monitoring</li>
                                    <li><strong>Context risks:</strong> Changing conditions, misalignment with intended purpose</li>
                                </ul>`
                            },
                            {
                                title: 'Risk Factors in Government AI',
                                content: `<p>Certain factors increase risk levels for government AI systems:</p>

                                <h3>High-Risk Indicators</h3>

                                <p><strong>Decision Consequence:</strong> Does the AI affect significant life decisions?</p>
                                <ul>
                                    <li>Access to benefits or services</li>
                                    <li>Criminal justice outcomes</li>
                                    <li>Employment or education opportunities</li>
                                    <li>Health or safety determinations</li>
                                </ul>

                                <p><strong>Affected Population:</strong> Who bears the impact?</p>
                                <ul>
                                    <li>Vulnerable groups (children, elderly, disabled, low-income)</li>
                                    <li>Those with limited alternatives to government services</li>
                                    <li>Groups historically subject to discrimination</li>
                                </ul>

                                <p><strong>Reversibility:</strong> Can errors be corrected?</p>
                                <ul>
                                    <li>Permanent records or histories</li>
                                    <li>Time-sensitive decisions</li>
                                    <li>Cascading effects (one decision affecting others)</li>
                                </ul>

                                <p><strong>Transparency:</strong> Can affected parties understand and challenge decisions?</p>
                                <ul>
                                    <li>Explainability of the AI system</li>
                                    <li>Availability of human review</li>
                                    <li>Existence of appeal mechanisms</li>
                                </ul>

                                <div class="info-box warning">
                                    <div class="info-box-title">High-Risk Combinations</div>
                                    <p>The highest risks occur when multiple factors combine: consequential decisions affecting vulnerable populations with limited reversibility and low transparency. These situations require the most rigorous governance.</p>
                                </div>`
                            },
                            {
                                title: 'Basic Risk Assessment Process',
                                content: `<p>A structured approach to risk assessment ensures consistency and completeness:</p>

                                <h3>Step 1: Define the AI System</h3>
                                <ul>
                                    <li>What problem does it solve?</li>
                                    <li>What decisions does it make or influence?</li>
                                    <li>What data does it use?</li>
                                    <li>Who are the users and affected parties?</li>
                                </ul>

                                <h3>Step 2: Identify Potential Harms</h3>
                                <ul>
                                    <li>What could go wrong?</li>
                                    <li>Who could be harmed and how?</li>
                                    <li>What are the worst-case scenarios?</li>
                                    <li>What are similar systems' failure modes?</li>
                                </ul>

                                <h3>Step 3: Assess Likelihood and Severity</h3>
                                <ul>
                                    <li>How likely is each harm to occur?</li>
                                    <li>How severe would the impact be?</li>
                                    <li>How many people could be affected?</li>
                                    <li>Are some groups disproportionately at risk?</li>
                                </ul>

                                <h3>Step 4: Determine Risk Level</h3>
                                <ul>
                                    <li>Combine likelihood and severity assessments</li>
                                    <li>Consider risk tolerance for the context</li>
                                    <li>Classify risk level (minimal, limited, high, unacceptable)</li>
                                </ul>

                                <h3>Step 5: Identify Mitigations</h3>
                                <ul>
                                    <li>What measures could reduce risks?</li>
                                    <li>Are mitigations feasible and effective?</li>
                                    <li>What residual risk remains after mitigation?</li>
                                </ul>`
                            },
                            {
                                title: 'Documenting Risk Assessments',
                                content: `<p>Proper documentation is essential for accountability and continuous improvement:</p>

                                <h3>What to Document</h3>
                                <ul>
                                    <li>System description and purpose</li>
                                    <li>Identified risks and their analysis</li>
                                    <li>Risk classification rationale</li>
                                    <li>Planned mitigations</li>
                                    <li>Residual risks accepted</li>
                                    <li>Review and approval decisions</li>
                                    <li>Planned review schedule</li>
                                </ul>

                                <h3>Who Should Be Involved</h3>
                                <ul>
                                    <li>Technical team members who understand the system</li>
                                    <li>Domain experts who understand the context</li>
                                    <li>Legal/compliance for regulatory perspective</li>
                                    <li>Stakeholder representatives where possible</li>
                                    <li>Senior decision-maker for final approval</li>
                                </ul>

                                <div class="info-box tip">
                                    <div class="info-box-title">Living Document</div>
                                    <p>Risk assessments should be living documents, updated as the system evolves, new risks emerge, or circumstances change. Schedule regular reviews and update triggers.</p>
                                </div>

                                <h3>Common Pitfalls to Avoid</h3>
                                <ul>
                                    <li>Treating risk assessment as a one-time checkbox</li>
                                    <li>Underestimating risks due to optimism bias</li>
                                    <li>Ignoring risks because they're hard to quantify</li>
                                    <li>Failing to consider cumulative or systemic effects</li>
                                    <li>Assessing in isolation without stakeholder input</li>
                                </ul>`
                            },
                            {
                                title: 'Grounding Your Process in the NIST AI Risk Management Framework',
                                content: `<p>The five-step process in this module deliberately mirrors the structure of the U.S. National Institute of Standards and Technology's AI Risk Management Framework (AI RMF 1.0), covered in full in Course 3. Understanding this connection now means you're already learning an internationally recognized framework, not just an in-house method.</p>

                                <h3>How This Module Maps to the NIST AI RMF's "Map" Function</h3>
                                <p>The NIST AI RMF's <strong>Map</strong> function is specifically about establishing context before measuring or managing risk - precisely what Steps 1 and 2 of this module's process do. Within Map, NIST defines specific categories, including:</p>
                                <ul>
                                    <li><strong>MAP 1:</strong> Context is established and understood (your Step 1 - defining the AI system)</li>
                                    <li><strong>MAP 2:</strong> Categorization of the AI system is performed (matching risk factors to system type)</li>
                                    <li><strong>MAP 5:</strong> Impacts to individuals, groups, communities, organizations, and society are characterized (your Step 2 - identifying potential harms)</li>
                                </ul>

                                <div class="info-box tip">
                                    <div class="info-box-title">Why Learn the NIST Codes Now</div>
                                    <p>If your organization later adopts NIST AI RMF terminology formally (common when working with US federal agencies or vendors), you'll already recognize that "establishing context" and "identifying potential harms" are not generic good practice invented in-house - they are the same activities NIST's internationally referenced framework names MAP 1 and MAP 5.</p>
                                </div>`
                            },
                            {
                                title: 'The EU AI Act\'s Annex III: A Concrete High-Risk Checklist',
                                content: `<p>Rather than leaving "high risk" as a vague judgment call, the EU AI Act's Annex III provides a specific, enumerated list of use cases automatically classified as high-risk when certain conditions are met - an excellent real-world checklist for your own risk classification step, even outside the EU.</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Annex III Category</th><th>Example Government Use</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>Biometric identification and categorization</td><td>Facial recognition for identity verification at border control</td></tr>
                                        <tr><td>Critical infrastructure management</td><td>AI safety components in water, energy, or transport systems</td></tr>
                                        <tr><td>Education and vocational training</td><td>Automated exam scoring or admission decisions</td></tr>
                                        <tr><td>Employment and worker management</td><td>AI-assisted recruitment or performance evaluation for civil servants</td></tr>
                                        <tr><td>Access to essential private and public services</td><td>Benefits eligibility determination, credit scoring for public loan programs</td></tr>
                                        <tr><td>Law enforcement</td><td>Risk assessment tools for policing or crime prediction</td></tr>
                                        <tr><td>Migration, asylum, and border control</td><td>Automated visa or asylum application assessment</td></tr>
                                        <tr><td>Administration of justice and democratic processes</td><td>AI tools assisting judicial research or decision-making</td></tr>
                                    </tbody>
                                </table>

                                <div class="info-box important">
                                    <div class="info-box-title">Use This List Even If You're Not in the EU</div>
                                    <p>Even organizations entirely outside EU jurisdiction can use Annex III as a practical, field-tested starting checklist for "does this system need our highest level of risk scrutiny?" - it represents years of expert deliberation about which categories of AI use carry the greatest potential for serious harm, independent of whether EU law technically applies to your organization.</p>
                                </div>`
                            }
                        ],
                        assessment: {
                            questions: [
                                {
                                    type: 'multiple-choice',
                                    question: 'When in the AI project lifecycle should risk assessment begin?',
                                    options: [
                                        'After model development is complete',
                                        'During the testing phase',
                                        'At the earliest stages, before development begins',
                                        'Just before deployment'
                                    ],
                                    correct: 2,
                                    explanation: 'Risk assessment should begin at the earliest stages to inform design decisions. Late discovery of risks is exponentially more expensive to address.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Which combination represents the highest risk scenario?',
                                    options: [
                                        'Low-consequence decisions affecting general population with easy reversibility',
                                        'Medium-consequence decisions with good explainability',
                                        'High-consequence decisions affecting vulnerable populations with limited reversibility and low transparency',
                                        'Automated decisions with human oversight'
                                    ],
                                    correct: 2,
                                    explanation: 'The highest risks occur when multiple factors combine: consequential decisions, vulnerable populations, irreversibility, and low transparency.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Which NIST AI RMF function is primarily concerned with establishing context and identifying potential impacts - the same activities as Steps 1 and 2 of this module\'s risk assessment process?',
                                    options: ['Govern', 'Map', 'Measure', 'Manage'],
                                    correct: 1,
                                    explanation: 'The Map function (including categories MAP 1 and MAP 5) establishes context and characterizes potential impacts to individuals, groups, and society - directly paralleling this module\'s Steps 1 and 2.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Even if your organization operates entirely outside the EU, why might the EU AI Act\'s Annex III list still be a useful practical tool for your own risk classification process?',
                                    sampleAnswer: 'Annex III represents years of expert deliberation about which categories of AI use (biometric identification, essential services access, law enforcement, education, employment, etc.) carry the greatest potential for serious harm to individuals. Using it as a checklist - even without any legal obligation to do so - gives an organization a field-tested, specific starting point for deciding which of its own AI systems deserve the most rigorous risk scrutiny, rather than relying purely on internal judgment calls that might miss an important risk category.'
                                }
                            ]
                        }
                    }
                },
                {
                    id: 'course-1-6',
                    number: '1.6',
                    title: 'Module Assessment & Certification',
                    description: 'Comprehensive assessment and practical application exercises',
                    duration: '60 min',
                    lessons: 3,
                    content: {
                        sections: [
                            {
                                title: 'Course Summary',
                                content: `<p>This foundational module has equipped you with essential knowledge for AI governance:</p>

                                <h3>Key Takeaways</h3>
                                <ul>
                                    <li><strong>AI Fundamentals:</strong> Understanding different AI types and the AI lifecycle enables informed governance decisions</li>
                                    <li><strong>Ethical Principles:</strong> Core principles of fairness, transparency, accountability, privacy, safety, and human oversight guide responsible AI</li>
                                    <li><strong>Business Case:</strong> AI governance is a strategic asset, not just a compliance burden</li>
                                    <li><strong>Stakeholder Focus:</strong> Comprehensive stakeholder mapping ensures all affected parties are considered</li>
                                    <li><strong>Risk Assessment:</strong> Early, structured risk assessment is essential for appropriate governance</li>
                                </ul>

                                <h3>Next Steps</h3>
                                <p>With this foundation, you're ready to proceed to:</p>
                                <ul>
                                    <li><strong>Course 2:</strong> Technical AI Ethics & Safety - deeper dive into technical aspects of responsible AI</li>
                                    <li><strong>Course 3:</strong> Regulatory Compliance & Risk Management - detailed regulatory requirements</li>
                                </ul>`
                            },
                            {
                                title: 'Where to Go Deeper: An Authoritative Reading Map',
                                content: `<p>This module introduced several authoritative frameworks by name. As a quick-reference map for further reading, here is where each one sits and what it's primarily good for:</p>

                                <table class="content-table">
                                    <thead>
                                        <tr><th>Source</th><th>Nature</th><th>Best Used For</th></tr>
                                    </thead>
                                    <tbody>
                                        <tr><td>OECD AI Principles (2019, updated 2024)</td><td>Intergovernmental values statement</td><td>Understanding the "why" behind almost every subsequent binding law</td></tr>
                                        <tr><td>UNESCO Recommendation on the Ethics of AI (2021)</td><td>Globally adopted (193 states) ethics instrument</td><td>International and development-context work; environmental and gender dimensions</td></tr>
                                        <tr><td>EU AI Act (2024, as amended 2026)</td><td>Binding law (EU and extraterritorial reach)</td><td>Specific, enforceable compliance obligations - detailed in Course 3</td></tr>
                                        <tr><td>NIST AI RMF 1.0 (2023)</td><td>Voluntary US-origin framework</td><td>A practical, widely-adopted risk management process structure - detailed in Course 3</td></tr>
                                        <tr><td>ISO/IEC 42001 (2023)</td><td>Certifiable management system standard</td><td>Building and demonstrating an organizational AI management system - detailed in Course 3</td></tr>
                                        <tr><td>ISO/IEC 22989 (2022)</td><td>Terminology standard</td><td>Precise, shared vocabulary when writing policy or contracts</td></tr>
                                    </tbody>
                                </table>

                                <div class="info-box tip">
                                    <div class="info-box-title">A Study Habit Worth Building</div>
                                    <p>When you next read a news story or vendor claim about "ethical AI" or "responsible AI," try to identify which specific authoritative framework (if any) the claim is actually grounded in. Vague claims that can't be traced to a specific standard or legal requirement deserve more scrutiny, not less.</p>
                                </div>`
                            }
                        ],
                        assessment: {
                            questions: [
                                {
                                    type: 'multiple-choice',
                                    question: 'A government agency is deploying an AI system to prioritize housing benefit applications. Which type of machine learning is most likely being used?',
                                    options: [
                                        'Unsupervised learning',
                                        'Supervised learning',
                                        'Reinforcement learning',
                                        'Rule-based systems only'
                                    ],
                                    correct: 1,
                                    explanation: 'Supervised learning, which learns from labeled historical decisions, is most commonly used for prioritization based on past patterns.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Under the principle of accountability, which of the following is required?',
                                    options: [
                                        'AI systems must be 100% accurate',
                                        'Identifiable humans must be responsible for system decisions',
                                        'All AI systems must be fully explainable',
                                        'Citizens must approve all AI deployments'
                                    ],
                                    correct: 1,
                                    explanation: 'Accountability requires clear human responsibility for AI outcomes, with mechanisms for redress when things go wrong.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'What is the primary strategic value of AI governance?',
                                    options: [
                                        'Creating employment for compliance officers',
                                        'Slowing down dangerous innovation',
                                        'Building public trust and enabling sustainable innovation',
                                        'Meeting minimum legal requirements'
                                    ],
                                    correct: 2,
                                    explanation: 'AI governance builds the trust necessary for public acceptance and creates conditions for sustainable, long-term AI success.'
                                },
                                {
                                    type: 'multiple-choice',
                                    question: 'Which authoritative source is a certifiable management system standard, distinct from the purely voluntary frameworks and values statements also covered in this course?',
                                    options: ['OECD AI Principles', 'UNESCO Recommendation on the Ethics of AI', 'ISO/IEC 42001', 'NIST AI RMF'],
                                    correct: 2,
                                    explanation: 'ISO/IEC 42001 is a certifiable AI management system standard - an organization can be formally audited and certified against it, unlike the voluntary OECD Principles, UNESCO Recommendation, or NIST AI RMF.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Your agency wants to deploy an AI system to detect potential fraud in social benefits applications. Identify three key risks that should be assessed and one mitigation for each.',
                                    sampleAnswer: '1) Bias risk - the system might disproportionately flag applications from certain demographic groups based on biased historical data. Mitigation: Conduct fairness testing across demographic groups before deployment. 2) False positive risk - legitimate applications flagged as fraudulent could cause hardship for vulnerable citizens. Mitigation: Require human review before any negative action is taken. 3) Transparency risk - affected citizens may not understand why their application was flagged. Mitigation: Provide clear explanations of factors contributing to fraud flags and establish an appeals process.'
                                },
                                {
                                    type: 'free-text',
                                    question: 'Name one authoritative framework introduced in this course and explain, in your own words, what it is for and who it is primarily aimed at.',
                                    sampleAnswer: 'Example: the EU AI Act is a binding regulation adopted by the European Union that classifies AI systems by risk level and imposes legal obligations (documentation, risk management, human oversight, and more) scaled to that risk level. It is aimed at both providers (developers) and deployers (organizations using AI systems, including government agencies) operating in or affecting the EU market, regardless of where they are physically based.'
                                }
                            ]
                        }
                    }
                }
            ]
        },

        // ============================================
        // COURSE 2: TECHNICAL AI ETHICS & SAFETY
        // ============================================
        {
            id: 'course-2',
            number: 2,
            title: 'Technical AI Ethics & Safety',
            subtitle: 'Deep Dive into Responsible AI Implementation',
            level: 'Intermediate',
            description: 'Technical foundations of AI ethics including bias detection, fairness metrics, explainability, and safety measures. Essential for IT professionals overseeing AI systems.',
            duration: '12-15 hours',
            lessons: 35,
            icon: 'technical',
            color: '#0d9488',
            objectives: [
                'Apply multiple fairness metrics and understand their trade-offs',
                'Implement bias detection and mitigation techniques',
                'Evaluate and deploy explainability methods appropriate to context',
                'Design robust testing protocols for AI systems',
                'Implement privacy-preserving techniques in AI development'
            ],
            subcourses: [
                {
                    id: 'course-2-1',
                    number: '2.1',
                    title: 'Understanding Algorithmic Bias',
                    description: 'Sources, types, and detection of bias in AI systems',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-2-2',
                    number: '2.2',
                    title: 'Fairness Metrics & Measurement',
                    description: 'Mathematical definitions of fairness and their practical application',
                    duration: '180 min',
                    lessons: 8
                },
                {
                    id: 'course-2-3',
                    number: '2.3',
                    title: 'Explainability & Interpretability',
                    description: 'Techniques for understanding and explaining AI decisions',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-2-4',
                    number: '2.4',
                    title: 'Privacy-Preserving AI',
                    description: 'Protecting personal data while enabling AI capabilities',
                    duration: '120 min',
                    lessons: 5
                },
                {
                    id: 'course-2-5',
                    number: '2.5',
                    title: 'Testing & Validation for AI',
                    description: 'Comprehensive testing approaches for AI system quality',
                    duration: '120 min',
                    lessons: 5
                },
                {
                    id: 'course-2-6',
                    number: '2.6',
                    title: 'Technical Assessment & Certification',
                    description: 'Comprehensive technical assessment and hands-on exercises',
                    duration: '90 min',
                    lessons: 3
                }
            ]
        },

        // ============================================
        // COURSE 3: REGULATORY COMPLIANCE & RISK
        // ============================================
        {
            id: 'course-3',
            number: 3,
            title: 'Regulatory Compliance & Risk Management',
            subtitle: 'Navigating the Global AI Regulatory Landscape',
            level: 'Intermediate-Advanced',
            description: 'Comprehensive coverage of AI regulations worldwide, compliance frameworks, and risk management strategies for government AI deployments.',
            duration: '15-18 hours',
            lessons: 38,
            icon: 'regulatory',
            color: '#7c3aed',
            objectives: [
                'Navigate EU AI Act requirements and risk classification',
                'Apply NIST AI Risk Management Framework principles',
                'Implement data protection requirements for AI systems',
                'Design compliance documentation and audit trails',
                'Develop organizational risk management strategies'
            ],
            subcourses: [
                {
                    id: 'course-3-1',
                    number: '3.1',
                    title: 'EU AI Act Deep Dive',
                    description: 'Comprehensive guide to EU AI Act requirements and implementation',
                    duration: '180 min',
                    lessons: 8
                },
                {
                    id: 'course-3-2',
                    number: '3.2',
                    title: 'NIST AI Risk Management Framework',
                    description: 'Implementing the NIST AI RMF in government contexts',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-3-3',
                    number: '3.3',
                    title: 'Data Protection & AI',
                    description: 'GDPR, privacy laws, and AI-specific data requirements',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-3-4',
                    number: '3.4',
                    title: 'Global Regulatory Landscape',
                    description: 'AI regulations across jurisdictions and their implications',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-3-5',
                    number: '3.5',
                    title: 'Compliance Documentation & Auditing',
                    description: 'Creating and maintaining compliance evidence',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-3-6',
                    number: '3.6',
                    title: 'Regulatory Assessment & Certification',
                    description: 'Comprehensive regulatory compliance assessment',
                    duration: '90 min',
                    lessons: 3
                }
            ]
        },

        // ============================================
        // COURSE 4: AI IMPLEMENTATION & OPERATIONS
        // ============================================
        {
            id: 'course-4',
            number: 4,
            title: 'AI Implementation & Operations',
            subtitle: 'Practical Governance in AI Deployment',
            level: 'Advanced',
            description: 'Hands-on guidance for implementing AI governance throughout the system lifecycle, from procurement to retirement.',
            duration: '12-15 hours',
            lessons: 35,
            icon: 'implementation',
            color: '#ea580c',
            objectives: [
                'Design governance checkpoints throughout the AI lifecycle',
                'Implement effective human oversight mechanisms',
                'Establish monitoring and incident response processes',
                'Manage AI vendor relationships with appropriate governance',
                'Handle AI system updates, changes, and retirement'
            ],
            subcourses: [
                {
                    id: 'course-4-1',
                    number: '4.1',
                    title: 'AI Procurement & Vendor Management',
                    description: 'Governance requirements for acquiring AI systems',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-4-2',
                    number: '4.2',
                    title: 'Human Oversight Design',
                    description: 'Creating effective human-in-the-loop systems',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-4-3',
                    number: '4.3',
                    title: 'Monitoring & Performance Management',
                    description: 'Ongoing oversight of deployed AI systems',
                    duration: '150 min',
                    lessons: 7
                },
                {
                    id: 'course-4-4',
                    number: '4.4',
                    title: 'Incident Response & Remediation',
                    description: 'Handling AI failures and adverse events',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-4-5',
                    number: '4.5',
                    title: 'Change Management & System Updates',
                    description: 'Governance for AI system evolution',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-4-6',
                    number: '4.6',
                    title: 'Operations Assessment & Certification',
                    description: 'Practical implementation assessment',
                    duration: '90 min',
                    lessons: 3
                }
            ]
        },

        // ============================================
        // COURSE 5: STRATEGIC LEADERSHIP & GOVERNANCE
        // ============================================
        {
            id: 'course-5',
            number: 5,
            title: 'Strategic Leadership & Governance',
            subtitle: 'Executive Perspectives on AI Governance',
            level: 'Professional',
            description: 'Strategic and leadership aspects of AI governance for senior managers and executives responsible for organizational AI strategy.',
            duration: '10-12 hours',
            lessons: 32,
            icon: 'leadership',
            color: '#dc2626',
            objectives: [
                'Develop organizational AI governance strategies',
                'Build AI governance structures and accountability',
                'Lead cultural change for responsible AI',
                'Communicate AI governance to diverse stakeholders',
                'Anticipate and prepare for emerging AI governance challenges'
            ],
            subcourses: [
                {
                    id: 'course-5-1',
                    number: '5.1',
                    title: 'Building AI Governance Structures',
                    description: 'Organizational frameworks for AI oversight',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-5-2',
                    number: '5.2',
                    title: 'Leading Ethical AI Culture',
                    description: 'Cultural transformation for responsible AI',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-5-3',
                    number: '5.3',
                    title: 'Stakeholder Communication',
                    description: 'Communicating AI governance to diverse audiences',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-5-4',
                    number: '5.4',
                    title: 'Strategic AI Risk Management',
                    description: 'Enterprise-level AI risk governance',
                    duration: '120 min',
                    lessons: 6
                },
                {
                    id: 'course-5-5',
                    number: '5.5',
                    title: 'Future of AI Governance',
                    description: 'Emerging challenges and preparation strategies',
                    duration: '90 min',
                    lessons: 5
                },
                {
                    id: 'course-5-6',
                    number: '5.6',
                    title: 'Leadership Assessment & Certification',
                    description: 'Strategic governance assessment and capstone',
                    duration: '90 min',
                    lessons: 3
                }
            ]
        }
    ]
};

// Make available globally
if (typeof window !== 'undefined') {
    window.COURSE_DATA = COURSE_DATA;
}

// Export for module systems
if (typeof module !== 'undefined' && module.exports) {
    module.exports = COURSE_DATA;
}
