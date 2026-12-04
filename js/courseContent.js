/**
 * AI Governance & Ethics Academy
 * Detailed Course Content for Courses 2-5
 */

// Extended content for Course 2: Technical AI Ethics & Safety
const COURSE_2_CONTENT = {
    'course-2-1': {
        title: 'Understanding Algorithmic Bias',
        sections: [
            {
                title: 'What is Algorithmic Bias?',
                content: `<p>Algorithmic bias refers to systematic and repeatable errors in computer systems that create unfair outcomes, such as privileging one group over another. In AI systems, bias can emerge from multiple sources and manifest in various harmful ways.</p>

                <h3>Types of Algorithmic Bias</h3>
                <ul>
                    <li><strong>Historical Bias:</strong> When training data reflects past discrimination or societal inequities</li>
                    <li><strong>Representation Bias:</strong> When certain groups are underrepresented in training data</li>
                    <li><strong>Measurement Bias:</strong> When the features or labels used don't accurately capture the concepts they're meant to represent</li>
                    <li><strong>Aggregation Bias:</strong> When a single model is used for groups with different characteristics</li>
                    <li><strong>Evaluation Bias:</strong> When the benchmark data used to evaluate models doesn't represent all populations</li>
                    <li><strong>Deployment Bias:</strong> When a system is used in ways different from how it was designed</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Critical Understanding</div>
                    <p>Bias is not always intentional - it can emerge from seemingly neutral technical choices. This makes proactive detection essential.</p>
                </div>`
            },
            {
                title: 'Sources of Bias in AI Systems',
                content: `<p>Understanding where bias originates helps in preventing and mitigating it:</p>

                <h3>Data Collection Stage</h3>
                <table class="content-table">
                    <thead>
                        <tr>
                            <th>Source</th>
                            <th>Example</th>
                            <th>Government Context</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Selection bias</td>
                            <td>Training only on easily available data</td>
                            <td>Using only digitized historical records, missing older cases</td>
                        </tr>
                        <tr>
                            <td>Sampling bias</td>
                            <td>Non-representative sample of population</td>
                            <td>Survey data from regions with better internet access</td>
                        </tr>
                        <tr>
                            <td>Labeling bias</td>
                            <td>Subjective or inconsistent labels</td>
                            <td>Different officers labeling similar incidents differently</td>
                        </tr>
                    </tbody>
                </table>

                <h3>Model Development Stage</h3>
                <ul>
                    <li><strong>Feature selection:</strong> Choosing proxies that correlate with protected characteristics</li>
                    <li><strong>Algorithm choice:</strong> Some algorithms amplify certain patterns more than others</li>
                    <li><strong>Optimization targets:</strong> Optimizing for accuracy alone may sacrifice fairness</li>
                </ul>

                <h3>Deployment Stage</h3>
                <ul>
                    <li><strong>Context mismatch:</strong> Model deployed in different context than training</li>
                    <li><strong>Feedback loops:</strong> Predictions influence future data, reinforcing patterns</li>
                    <li><strong>User interpretation:</strong> How outputs are interpreted and acted upon</li>
                </ul>`
            },
            {
                title: 'Detecting Bias: Practical Methods',
                content: `<p>IT professionals need practical tools to detect bias in AI systems:</p>

                <h3>Statistical Disparity Analysis</h3>
                <p>Compare outcomes across demographic groups:</p>
                <ul>
                    <li><strong>Positive rate comparison:</strong> Are approval rates similar across groups?</li>
                    <li><strong>Error rate comparison:</strong> Are false positive/negative rates similar?</li>
                    <li><strong>Score distribution:</strong> Are confidence scores distributed similarly?</li>
                </ul>

                <h3>Subgroup Analysis</h3>
                <p>Evaluate model performance for different segments:</p>
                <ul>
                    <li>Performance metrics by demographic group</li>
                    <li>Performance at intersections (e.g., age AND gender)</li>
                    <li>Performance for edge cases and minority groups</li>
                </ul>

                <h3>Feature Analysis</h3>
                <ul>
                    <li>Examine feature importance for different groups</li>
                    <li>Identify proxy variables that correlate with protected characteristics</li>
                    <li>Test model behavior when proxy variables are changed</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Use established fairness toolkits like IBM's AI Fairness 360, Google's What-If Tool, or Microsoft's Fairlearn to automate bias detection.</p>
                </div>`
            },
            {
                title: 'NIST\'s Three-Category Taxonomy of AI Bias',
                content: `<p>NIST Special Publication 1270, "Towards a Standard for Identifying and Managing Bias in Artificial Intelligence," provides a widely cited taxonomy that goes beyond the technical bias types already covered - it recognizes that bias in AI is not purely a data science problem.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Description</th><th>Example</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Systemic bias</strong></td><td>Bias embedded in institutions, practices, and societal norms that AI systems inherit from historical data</td><td>Policing data reflecting historically over-policed neighborhoods</td></tr>
                        <tr><td><strong>Statistical / computational bias</strong></td><td>Bias arising from data sampling, measurement, and algorithmic choices (the technical sources covered earlier in this module)</td><td>Non-representative training samples</td></tr>
                        <tr><td><strong>Human / cognitive bias</strong></td><td>Bias introduced by the humans who design, label, test, interpret, or act on the system's outputs</td><td>A reviewer trusting an AI recommendation more than their own judgment (automation bias - see Course 4)</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Why This Taxonomy Matters</div>
                    <p>NIST's framing is important because it shows that fixing statistical/computational bias alone - the part most technical bias-testing tools address - cannot solve systemic or human bias. A technically "debiased" model deployed into a system with discriminatory institutional practices, or interpreted by reviewers with strong automation bias, can still produce unfair outcomes. Comprehensive bias management requires addressing all three categories.</p>
                </div>`
            },
            {
                title: 'Legal Doctrines: Disparate Treatment vs. Disparate Impact',
                content: `<p>Understanding the legal concepts that define "discrimination" helps translate statistical bias findings into legally meaningful terms when discussing AI systems with legal counsel or compliance teams.</p>

                <h3>Disparate Treatment</h3>
                <p>Intentional discrimination - treating individuals differently because of a protected characteristic. This is relatively rare in AI systems, since most AI bias is unintentional, but can occur if a protected characteristic (or an obvious proxy) is deliberately included as a model feature.</p>

                <h3>Disparate Impact (US) / Indirect Discrimination (EU)</h3>
                <p>A facially neutral practice that disproportionately disadvantages a protected group, regardless of intent. This is the primary legal doctrine relevant to most AI bias cases: a model can be built with no discriminatory intent whatsoever and still produce legally actionable disparate impact if its outcomes disproportionately disadvantage a protected group and the practice cannot be justified as necessary and proportionate.</p>

                <div class="info-box warning">
                    <div class="info-box-title">A Common Misconception</div>
                    <p>"We didn't intend to discriminate" is not a defense against disparate impact claims. Most real-world AI discrimination cases - including several covered in this course - involved systems with no deliberate intent to discriminate, built by teams who did not set out to cause harm. Legal liability under disparate impact doctrine turns on the outcome, not the intent.</p>
                </div>`
            },
            {
                title: 'Building a Bias Risk Register',
                content: `<p>Rather than treating bias detection as a one-time pre-launch test, mature organizations maintain a living bias risk register for each deployed AI system, integrating with the broader AI risk register introduced in Course 5.</p>

                <ul>
                    <li><strong>Known proxy variables:</strong> Document any feature identified as a potential proxy for a protected characteristic, and the justification for its continued use if retained.</li>
                    <li><strong>Subgroup performance baseline:</strong> Record performance metrics by demographic subgroup at launch, to detect future degradation.</li>
                    <li><strong>Bias testing cadence:</strong> Define how often bias re-testing occurs (see Course 4's monitoring module) and who is accountable for it.</li>
                    <li><strong>Escalation trigger:</strong> Define the specific disparity threshold that triggers mandatory review or remediation, agreed in advance rather than decided reactively.</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Involve legal counsel in setting the escalation threshold, not just technical teams - "how much disparity is acceptable before action is required" is as much a legal and ethical risk-tolerance decision as a statistical one.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'A benefits eligibility model is trained on historical decisions. The historical data shows that certain neighborhoods had lower approval rates. This is an example of:',
                    options: ['Measurement bias', 'Historical bias', 'Aggregation bias', 'Deployment bias'],
                    correct: 1,
                    explanation: 'Historical bias occurs when training data reflects past discrimination or societal inequities.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Using zip code as a feature in a lending model might be problematic because:',
                    options: [
                        'Zip codes are not numeric data',
                        'Zip code can serve as a proxy for race due to residential segregation',
                        'Zip codes change too frequently',
                        'Zip codes are not available for all applicants'
                    ],
                    correct: 1,
                    explanation: 'Zip code can correlate strongly with race due to historical residential segregation, making it a proxy variable that could enable discrimination.'
                },
                {
                    type: 'multiple-choice',
                    question: 'According to NIST SP 1270\'s three-category bias taxonomy, which category would "a case worker trusting an AI recommendation over their own independent judgment" fall under?',
                    options: ['Systemic bias', 'Statistical / computational bias', 'Human / cognitive bias', 'Measurement bias'],
                    correct: 2,
                    explanation: 'NIST categorizes bias introduced by the humans who interpret or act on a system\'s outputs - including automation bias - as human/cognitive bias, distinct from systemic bias (institutional/historical) and statistical/computational bias (data and algorithmic sources).'
                },
                {
                    type: 'free-text',
                    question: 'Why is "we never intended to discriminate" not a valid legal defense for an AI system that produces disparate outcomes across demographic groups?',
                    sampleAnswer: 'Under disparate impact doctrine (US) / indirect discrimination doctrine (EU), liability turns on the outcome of a facially neutral practice, not the intent behind it. A model can be built by a well-intentioned team with no discriminatory purpose and still create legally actionable harm if it disproportionately disadvantages a protected group and the practice cannot be justified as necessary and proportionate. This is why proactive bias testing matters regardless of how carefully or fairly a team believes it built the system.'
                }
            ]
        }
    },
    'course-2-2': {
        title: 'Fairness Metrics & Measurement',
        sections: [
            {
                title: 'The Challenge of Defining Fairness',
                content: `<p>Fairness seems like a simple concept, but mathematically defining it reveals significant complexity. Different definitions of fairness can be mutually exclusive.</p>

                <h3>Key Insight: Impossibility Results</h3>
                <p>Research has shown that certain fairness criteria cannot be satisfied simultaneously (except in trivial cases). This means trade-offs are inevitable.</p>

                <div class="info-box important">
                    <div class="info-box-title">The Fundamental Trade-off</div>
                    <p>If different groups have different base rates (e.g., different rates of loan default), you generally cannot achieve equal false positive rates, equal false negative rates, AND equal positive predictive values simultaneously.</p>
                </div>

                <p>This doesn't mean fairness is impossible - it means you must make deliberate choices about which type of fairness matters most for your specific context.</p>`
            },
            {
                title: 'Group Fairness Metrics',
                content: `<p>Group fairness focuses on equal treatment or outcomes across defined groups:</p>

                <h3>Demographic Parity (Statistical Parity)</h3>
                <p><strong>Definition:</strong> The probability of a positive prediction should be the same across groups.</p>
                <p><strong>Formula:</strong> P(Y&#770;=1|A=0) = P(Y&#770;=1|A=1)</p>
                <p><strong>Use when:</strong> You want equal selection rates regardless of underlying differences.</p>
                <p><strong>Limitation:</strong> Ignores whether predictions are actually correct.</p>

                <h3>Equal Opportunity</h3>
                <p><strong>Definition:</strong> True positive rates should be equal across groups.</p>
                <p><strong>Formula:</strong> P(Y&#770;=1|Y=1,A=0) = P(Y&#770;=1|Y=1,A=1)</p>
                <p><strong>Use when:</strong> False negatives are the primary concern (e.g., denying benefits to eligible people).</p>

                <h3>Equalized Odds</h3>
                <p><strong>Definition:</strong> Both true positive AND false positive rates should be equal across groups.</p>
                <p><strong>Use when:</strong> Both types of errors are equally concerning.</p>

                <h3>Predictive Parity</h3>
                <p><strong>Definition:</strong> Positive predictive value should be equal across groups.</p>
                <p><strong>Use when:</strong> You want positive predictions to be equally reliable across groups.</p>

                <table class="content-table">
                    <thead>
                        <tr>
                            <th>Metric</th>
                            <th>What it Equalizes</th>
                            <th>Government Example</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Demographic Parity</td>
                            <td>Selection rates</td>
                            <td>Equal hiring rates across demographics</td>
                        </tr>
                        <tr>
                            <td>Equal Opportunity</td>
                            <td>True positive rates</td>
                            <td>Equal approval rates for qualified applicants</td>
                        </tr>
                        <tr>
                            <td>Equalized Odds</td>
                            <td>Both TPR and FPR</td>
                            <td>Balanced error rates in fraud detection</td>
                        </tr>
                        <tr>
                            <td>Predictive Parity</td>
                            <td>Precision</td>
                            <td>Equal reliability of risk scores</td>
                        </tr>
                    </tbody>
                </table>`
            },
            {
                title: 'Choosing the Right Metric',
                content: `<p>The choice of fairness metric should be driven by the specific context and harms you're trying to prevent:</p>

                <h3>Decision Framework</h3>
                <ol>
                    <li><strong>Identify the primary harm:</strong> What is the worst outcome of unfairness?</li>
                    <li><strong>Consider stakeholder perspectives:</strong> What would affected communities prioritize?</li>
                    <li><strong>Assess base rate differences:</strong> Do groups have legitimately different rates?</li>
                    <li><strong>Evaluate legal requirements:</strong> Are there mandated fairness standards?</li>
                </ol>

                <div class="case-study">
                    <div class="case-study-header">
                        <div class="case-study-icon">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <circle cx="12" cy="12" r="10"/>
                                <path d="M12 6v6l4 2"/>
                            </svg>
                        </div>
                        <h4>Scenario: Child Welfare Risk Scoring</h4>
                    </div>
                    <div class="case-study-content">
                        <h5>Context</h5>
                        <p>A system scores families for child welfare risk to prioritize investigations.</p>

                        <h5>Analysis</h5>
                        <p><strong>Primary harm of false positives:</strong> Unnecessary investigation of innocent families - traumatic and invasive.</p>
                        <p><strong>Primary harm of false negatives:</strong> Failing to investigate actual abuse - potentially life-threatening.</p>

                        <h5>Recommendation</h5>
                        <p>Equal Opportunity may be most appropriate - ensuring children at genuine risk are equally likely to be identified regardless of demographic group. However, false positive rates should also be monitored to prevent over-investigation of certain communities.</p>
                    </div>
                </div>`
            },
            {
                title: 'The Impossibility Result in Practice: The COMPAS Debate',
                content: `<p>The abstract claim that fairness criteria conflict became concrete public controversy through the COMPAS recidivism risk tool, used in US criminal courts to inform bail and sentencing decisions. It remains the single most cited case in fairness research and is essential context for any governance professional.</p>

                <h3>What Happened</h3>
                <ul>
                    <li>In 2016, ProPublica's "Machine Bias" investigation found that Black defendants who did <em>not</em> go on to reoffend were nearly twice as likely as white defendants to be misclassified as higher risk (roughly 45% vs. 23% false positive rates).</li>
                    <li>The tool's developer responded that COMPAS was fair by a different standard: among defendants given the same risk score, reoffense rates were similar across racial groups - the scores were <strong>calibrated</strong> (predictive parity).</li>
                    <li>Subsequent academic work (Kleinberg, Mullainathan &amp; Raghavan, 2016; Chouldechova, 2017) proved mathematically that when base rates differ between groups, a risk score <em>cannot</em> simultaneously be calibrated and have equal false positive and false negative rates across groups.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">The Governance Lesson</div>
                    <p>Both sides were "right" by their own chosen metric. The real failure was that the choice of fairness definition - a profound value judgment about whose errors matter most in a criminal justice context - was never made explicitly, transparently, or with input from those affected. The impossibility result means this choice <em>cannot</em> be avoided; governance exists to ensure it is made deliberately, documented, and defensible rather than defaulted into by whichever metric a vendor happened to optimize.</p>
                </div>`
            },
            {
                title: 'Beyond Group Metrics: Individual and Counterfactual Fairness',
                content: `<p>All the metrics covered so far are <strong>group fairness</strong> metrics: they compare statistics across demographic groups. Two further families of definition address limitations of the group approach.</p>

                <h3>Individual Fairness</h3>
                <p>Formalized by Dwork and colleagues in "Fairness Through Awareness" (2012), individual fairness requires that <em>similar individuals receive similar outcomes</em>. A system can satisfy every group metric while still treating two nearly identical applicants very differently - individual fairness catches this. Its practical difficulty is defining "similar" in a principled, non-discriminatory way, which itself requires domain judgment.</p>

                <h3>Counterfactual Fairness</h3>
                <p>Introduced by Kusner and colleagues (2017), counterfactual fairness asks: <em>would this individual's outcome have been the same if their protected characteristic had been different, with everything causally downstream of it adjusted accordingly?</em> This approach uses causal modeling to separate legitimate predictive factors from pathways that carry the influence of a protected characteristic - for example, distinguishing a zip code's genuine relevance from its role as a proxy for race.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Approach</th><th>Core Question</th><th>Main Limitation</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Group fairness</td><td>Are statistical outcomes balanced across groups?</td><td>Can hide unfair treatment of individuals within groups</td></tr>
                        <tr><td>Individual fairness</td><td>Are similar people treated similarly?</td><td>Requires a defensible definition of "similar"</td></tr>
                        <tr><td>Counterfactual fairness</td><td>Would the outcome change if the protected attribute changed?</td><td>Requires a causal model of the world, which may be contested</td></tr>
                    </tbody>
                </table>`
            },
            {
                title: 'Legal Thresholds: The Four-Fifths Rule',
                content: `<p>One of the few quantitative fairness thresholds with a long regulatory history comes from US employment law. The Uniform Guidelines on Employee Selection Procedures (1978, codified at 29 CFR 1607.4(D)) state that a selection rate for any race, sex, or ethnic group which is less than <strong>four-fifths (80%)</strong> of the rate for the group with the highest rate will generally be regarded as evidence of adverse impact.</p>

                <div class="info-box example">
                    <div class="info-box-title">Worked Example</div>
                    <p>An AI resume-screening tool advances 50% of male applicants and 35% of female applicants. The ratio is 35 / 50 = 0.70, which is below 0.80 - so the four-fifths rule flags potential adverse impact requiring investigation and justification.</p>
                </div>

                <h3>Important Caveats</h3>
                <ul>
                    <li>The four-fifths rule is a <strong>rule of thumb for flagging</strong>, not a safe harbor. Passing it does not prove a system is lawful, and failing it does not automatically prove illegality.</li>
                    <li>It is a demographic-parity-style ratio, so it inherits that metric's limitations: it says nothing about whether selections were accurate.</li>
                    <li>With small sample sizes, the ratio can fluctuate dramatically by chance; statistical significance testing should accompany it.</li>
                    <li>It originates in US employment law. Other jurisdictions and domains use different tests - never assume it applies outside its original context without legal advice.</li>
                </ul>`
            },
            {
                title: 'Intersectional Fairness: The Gender Shades Findings',
                content: `<p>Checking fairness one attribute at a time - by gender, then by race - can miss severe harms concentrated at the <em>intersection</em> of attributes. The landmark demonstration of this is the "Gender Shades" study (Buolamwini &amp; Gebru, 2018), which audited commercial facial-analysis systems.</p>

                <h3>Key Findings</h3>
                <ul>
                    <li>Error rates for lighter-skinned men were below 1%.</li>
                    <li>Error rates for darker-skinned women reached up to roughly 35% on some commercial systems.</li>
                    <li>Separate single-attribute analyses (gender alone, or skin type alone) substantially understated the disparity faced by the intersectional group.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Governance Implication</div>
                    <p>Fairness testing plans should explicitly require evaluation at meaningful intersections (e.g., age &times; disability, ethnicity &times; gender), not only along single attributes. The practical constraint is sample size: intersectional subgroups can be small, so testing plans should state the minimum sample needed for reliable conclusions and document where data is too thin to draw them.</p>
                </div>

                <p>The study also had real-world governance impact: several of the audited vendors materially improved their systems after publication, and the work fed directly into later moratoria and restrictions on government use of facial recognition in multiple jurisdictions - a demonstration of how rigorous independent auditing can change industry practice.</p>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'A hiring algorithm has a 20% selection rate for men and 20% selection rate for women. This satisfies:',
                    options: [
                        'Equal Opportunity',
                        'Equalized Odds',
                        'Demographic Parity',
                        'Predictive Parity'
                    ],
                    correct: 2,
                    explanation: 'Demographic Parity requires equal selection rates across groups, regardless of whether the selections are accurate.'
                },
                {
                    type: 'free-text',
                    question: 'Why might demographic parity be inappropriate for a medical screening AI, even if it seems intuitively fair?',
                    sampleAnswer: 'Demographic parity requires equal positive prediction rates regardless of actual disease prevalence. If one group has genuinely higher disease rates, enforcing equal positive rates would mean under-detecting disease in the high-prevalence group (causing missed diagnoses) or over-detecting in the low-prevalence group (causing unnecessary treatment). A better metric might be Equal Opportunity, ensuring those with the condition are equally likely to be detected regardless of group.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In the COMPAS debate, the developer argued the tool was fair because it was calibrated, while ProPublica showed unequal false positive rates. What did subsequent research establish?',
                    options: [
                        'ProPublica\'s analysis contained a calculation error',
                        'When base rates differ between groups, a score cannot simultaneously be calibrated and have equal error rates - both claims could be true at once',
                        'Calibration is always the legally required fairness metric',
                        'The tool satisfied every fairness definition simultaneously'
                    ],
                    correct: 1,
                    explanation: 'Kleinberg et al. (2016) and Chouldechova (2017) proved that with differing base rates, calibration and equal error rates are mutually incompatible - so the real governance failure was never explicitly choosing which fairness definition should govern.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An AI screening tool advances 60% of applicants from Group A and 42% from Group B. Under the four-fifths rule, what is the result?',
                    options: [
                        'No adverse impact - the ratio is 0.90',
                        'Potential adverse impact flagged - the ratio is 0.70, below the 0.80 threshold',
                        'The rule cannot be applied to AI systems',
                        'Adverse impact is legally proven'
                    ],
                    correct: 1,
                    explanation: '42 / 60 = 0.70, which falls below 0.80, so the four-fifths rule flags potential adverse impact for investigation. It is a flag, not legal proof - the result requires further statistical and legal analysis.'
                },
                {
                    type: 'free-text',
                    question: 'Explain why testing fairness separately by gender and then separately by skin tone might fail to detect a serious problem, using the Gender Shades study as your example.',
                    sampleAnswer: 'Single-attribute testing averages across the other attribute, which can hide harm concentrated at an intersection. In Gender Shades, error rates for lighter-skinned men were below 1% while those for darker-skinned women reached roughly 35% on some systems. Looking only at "women vs. men" or only at "darker vs. lighter skin" diluted this disparity because each group contained a mix of better- and worse-served subgroups. Testing at the intersection revealed the true severity, which is why fairness plans should require intersectional evaluation where sample sizes allow.'
                }
            ]
        }
    },
    'course-2-3': {
        title: 'Explainability & Interpretability',
        sections: [
            {
                title: 'Why Explainability Matters',
                content: `<p>Explainability is the ability to describe, in terms a human can understand, why an AI system produced a particular output. It sits alongside but is distinct from interpretability - the degree to which a model's internal mechanics can be understood directly, without a separate explanation layer.</p>

                <h3>The Legal and Ethical Drivers</h3>
                <ul>
                    <li><strong>GDPR Article 22:</strong> Individuals subject to solely automated decisions with legal or similarly significant effects have a right to "meaningful information about the logic involved."</li>
                    <li><strong>EU AI Act Article 13:</strong> High-risk AI systems must be designed to allow deployers to interpret system output and use it appropriately, with instructions for use covering the system's characteristics and limitations.</li>
                    <li><strong>Administrative law:</strong> Government decisions generally must be justified and open to challenge - a decision citizens cannot understand is one they cannot meaningfully appeal.</li>
                </ul>

                <h3>Interpretable vs. Explainable</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Approach</th><th>Description</th><th>Trade-off</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Intrinsically interpretable</strong></td><td>Simple models (linear/logistic regression, decision trees, rule lists) whose logic can be read directly</td><td>Easy to audit, often lower predictive accuracy on complex data</td></tr>
                        <tr><td><strong>Post-hoc explainable</strong></td><td>Complex "black box" models (deep neural networks, gradient-boosted ensembles) paired with a separate explanation technique</td><td>Higher accuracy, but explanations are approximations of the model's true reasoning, not the reasoning itself</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">A Critical Caveat</div>
                    <p>Post-hoc explanation techniques describe correlations the explanation method found, not necessarily the actual causal logic the model used. Two different explanation methods can plausibly disagree about the same prediction. Treat post-hoc explanations as useful evidence, not ground truth.</p>
                </div>`
            },
            {
                title: 'Explainability Techniques in Practice',
                content: `<p>IT professionals overseeing AI systems should be familiar with the major families of explanation technique, even without implementing them personally.</p>

                <h3>Feature Importance Methods</h3>
                <ul>
                    <li><strong>SHAP (SHapley Additive exPlanations):</strong> Assigns each input feature a contribution value for a specific prediction, grounded in cooperative game theory. Widely used because it provides both local (single-prediction) and global (whole-model) explanations.</li>
                    <li><strong>LIME (Local Interpretable Model-agnostic Explanations):</strong> Approximates a complex model's behavior near a single prediction with a simple, interpretable local model.</li>
                    <li><strong>Permutation importance:</strong> Measures how much a model's performance degrades when a feature's values are randomly shuffled, indicating how much the model relies on that feature overall.</li>
                </ul>

                <h3>Counterfactual Explanations</h3>
                <p>Rather than describing why a decision was made, counterfactuals describe what would need to change for a different outcome: "Your application would have been approved if your reported income had been $4,000 higher." These are often the most useful explanation for an affected citizen, since they point directly to actionable next steps.</p>

                <h3>Example-Based Explanations</h3>
                <p>Showing similar past cases and their outcomes ("this application was treated similarly to these three prior cases") can build trust and aid review without requiring any technical explanation of the model itself.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Open-source libraries such as SHAP, LIME, and Google's What-If Tool implement these techniques and integrate with common ML frameworks, making explanation generation accessible without building custom tooling.</p>
                </div>`
            },
            {
                title: 'Matching Explanations to the Audience',
                content: `<p>A single technical explanation rarely serves everyone who needs one. Effective explainability programs tailor the form of explanation to who is asking.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Audience</th><th>What They Need</th><th>Appropriate Format</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Affected citizen</td><td>Why did this happen to me, and what can I do about it?</td><td>Plain-language summary + counterfactual ("what would change the outcome")</td></tr>
                        <tr><td>Case worker / reviewer</td><td>Enough detail to judge whether to override the recommendation</td><td>Top contributing factors with confidence level</td></tr>
                        <tr><td>Auditor / regulator</td><td>Evidence the system behaves as documented and without prohibited bias</td><td>Full technical documentation, aggregate feature importance, subgroup performance</td></tr>
                        <tr><td>Developer / data scientist</td><td>Debugging information to diagnose and fix issues</td><td>Detailed model internals, training data lineage, error analysis</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Governance Checkpoint</div>
                    <p>Before deployment, confirm that every audience who will legitimately ask "why did the system decide this?" has an explanation format designed for them - not just whatever technical output the development team happened to produce for their own debugging purposes.</p>
                </div>`
            },
            {
                title: 'NIST\'s Four Principles of Explainable AI',
                content: `<p>NIST Interagency Report 8312, "Four Principles of Explainable Artificial Intelligence" (2021), provides a concise, authoritative standard for judging whether an AI system's explanations are adequate. It is useful as an acceptance checklist when evaluating vendor claims of "explainability."</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Principle</th><th>Requirement</th><th>Governance Question to Ask</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Explanation</strong></td><td>The system delivers or is accompanied by evidence or reasons for its outputs</td><td>Does the system produce any explanation at all, for every consequential output?</td></tr>
                        <tr><td><strong>Meaningful</strong></td><td>Explanations are understandable to the individual user they are intended for</td><td>Has the explanation been tested with real members of each intended audience?</td></tr>
                        <tr><td><strong>Explanation Accuracy</strong></td><td>The explanation correctly reflects the reason the system generated the output</td><td>How do we know the explanation reflects the model's true reasoning, not a plausible story?</td></tr>
                        <tr><td><strong>Knowledge Limits</strong></td><td>The system only operates under conditions for which it was designed, or when it reaches sufficient confidence</td><td>Does the system signal when it is outside its competence or uncertain?</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">The Most Overlooked Principle</div>
                    <p>"Knowledge Limits" is the principle vendors most often fail to address. A system that confidently produces an explanation for an input far outside its training distribution is more dangerous than one that says "I am not reliable for this case." Ask vendors specifically how their system detects and communicates out-of-scope inputs.</p>
                </div>`
            },
            {
                title: 'Explainability as a Legal Right',
                content: `<p>Explainability has moved from good practice to legal entitlement in several regimes. Understanding exactly what is required prevents both under-compliance and wasted effort on explanations no law actually requires.</p>

                <h3>EU AI Act Article 86 - Right to Explanation of Individual Decision-Making</h3>
                <p>Any person subject to a decision taken by a deployer on the basis of output from a high-risk AI system listed in Annex III, which produces legal effects or similarly significantly affects them in a way they consider adverse to their health, safety, or fundamental rights, has the right to obtain from the deployer <strong>clear and meaningful explanations of the role of the AI system in the decision-making procedure and the main elements of the decision taken</strong>.</p>

                <h3>GDPR Articles 13-15 and 22</h3>
                <p>Where automated decision-making within Article 22 occurs, data subjects must be given "meaningful information about the logic involved, as well as the significance and the envisaged consequences" of the processing. In February 2025, the Court of Justice of the EU (Case C-203/22, <em>Dun &amp; Bradstreet Austria</em>) clarified that this requires explaining the procedure and principles actually applied in a way the person can understand - not merely disclosing an algorithm or providing a complex mathematical formula.</p>

                <h3>Administrative Law Duties to Give Reasons</h3>
                <p>Many jurisdictions' administrative law independently requires public bodies to give reasons for decisions affecting individuals. These duties apply regardless of whether AI is involved - and an agency cannot escape them by pointing to an inscrutable model.</p>

                <div class="info-box warning">
                    <div class="info-box-title">What "Meaningful" Rules Out</div>
                    <p>Handing an affected person a list of 200 feature weights, or the model's source code, does not satisfy a legal duty to explain in plain terms. The legal standard is comprehension by the affected person, which is why the audience-tailoring approach earlier in this module is a compliance requirement, not merely good user experience.</p>
                </div>`
            },
            {
                title: 'Transparency Documentation: Model Cards and Datasheets',
                content: `<p>Explanations of individual decisions are only one layer of transparency. System-level documentation explains what a model is, what it was trained on, and where it should and should not be used. Two formats originating in research have become de facto industry standards.</p>

                <h3>Model Cards (Mitchell et al., 2019)</h3>
                <p>A short, structured document accompanying a trained model, covering:</p>
                <ul>
                    <li>Model details (developer, version, type, date)</li>
                    <li>Intended use and explicitly out-of-scope uses</li>
                    <li>Factors considered (demographic and environmental groups relevant to performance)</li>
                    <li>Metrics used and performance broken down across those factors</li>
                    <li>Training and evaluation data descriptions</li>
                    <li>Ethical considerations, caveats, and recommendations</li>
                </ul>

                <h3>Datasheets for Datasets (Gebru et al., 2018/2021)</h3>
                <p>A structured questionnaire documenting a dataset's motivation, composition, collection process, preprocessing, intended uses, distribution, and maintenance - modeled on the datasheets that accompany electronic components.</p>

                <div class="info-box important">
                    <div class="info-box-title">Connection to Binding Law</div>
                    <p>These voluntary formats map closely onto legal documentation duties: the EU AI Act's Annex IV technical documentation requirements and Article 10 data governance obligations ask for substantially the same information. Organizations that adopt model cards and datasheets as standard practice will find much of their future regulatory documentation already drafted.</p>
                </div>`
            },
            {
                title: 'The Special Challenge of Explaining Generative AI',
                content: `<p>The techniques in this module were developed mainly for predictive models with defined input features. Large language models and other generative systems pose distinct explainability challenges that governance professionals should understand candidly.</p>

                <ul>
                    <li><strong>No fixed feature set:</strong> Inputs are free-form text, so feature-attribution methods like SHAP are far less informative than for tabular models.</li>
                    <li><strong>Self-explanations are not guaranteed faithful:</strong> When a language model produces step-by-step reasoning or explains its own answer, research has shown that this stated reasoning does not always reflect the computation that actually produced the output. It should not be treated as an audit trail.</li>
                    <li><strong>Non-determinism:</strong> The same prompt can produce different outputs, complicating reproduction of a specific decision for later review.</li>
                    <li><strong>Mechanistic interpretability is still research:</strong> Techniques that attempt to identify the internal mechanisms of large models are advancing quickly but are not yet mature enough to serve as routine compliance evidence.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Practical Implication for Consequential Decisions</div>
                    <p>Where a decision must be explainable to an affected person or reviewable on appeal, prefer architectures where a generative model drafts or assists, but the decision itself rests on documented criteria a human applies - and log the inputs, outputs, and model version used. Do not rely on a model's own narrative explanation as the official reasons for a consequential decision.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'A citizen denied a benefit wants to know what they could do differently to be approved. Which explanation type directly answers this?',
                    options: ['Global feature importance', 'Counterfactual explanation', 'Model architecture diagram', 'Permutation importance'],
                    correct: 1,
                    explanation: 'Counterfactual explanations describe what would need to change for a different outcome, directly answering "what could I do differently."'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why should post-hoc explanations (like SHAP or LIME) be treated as evidence rather than ground truth?',
                    options: [
                        'They are always inaccurate',
                        'They describe correlations the explanation method found, which may approximate but not equal the model\'s actual internal reasoning',
                        'They only work for simple linear models',
                        'They cannot be used for regulatory compliance'
                    ],
                    correct: 1,
                    explanation: 'Post-hoc methods approximate a complex model\'s behavior; different methods can produce differing explanations for the same prediction, so they should be treated as useful evidence, not definitive proof of the model\'s reasoning.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which of NIST\'s Four Principles of Explainable AI requires that a system signal when it is operating outside the conditions it was designed for?',
                    options: ['Explanation', 'Meaningful', 'Explanation Accuracy', 'Knowledge Limits'],
                    correct: 3,
                    explanation: 'Knowledge Limits requires that a system only operate under the conditions it was designed for, or when it reaches sufficient confidence - and it is the principle most often neglected by vendors.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An agency responds to a GDPR request for "meaningful information about the logic involved" by sending the applicant the model\'s full source code. Is this adequate?',
                    options: [
                        'Yes - source code is the most complete explanation possible',
                        'No - the standard is an explanation the person can actually understand, not raw technical artifacts',
                        'Yes - provided the code is well commented',
                        'No - agencies are never required to explain automated decisions'
                    ],
                    correct: 1,
                    explanation: 'The CJEU (Case C-203/22, 2025) confirmed that the explanation must convey the procedure and principles applied in a way the person can understand; disclosing code or complex formulas does not satisfy this.'
                },
                {
                    type: 'free-text',
                    question: 'A team proposes using a large language model to decide benefit appeals, citing that "it explains its reasoning step by step, so it is fully explainable." What concerns would you raise?',
                    sampleAnswer: 'A language model\'s self-generated reasoning is not guaranteed to faithfully reflect the computation that actually produced its output, so it cannot be treated as the official reasons for a decision or as an audit trail. Outputs may also be non-deterministic, making specific decisions hard to reproduce on appeal. For a consequential decision subject to a legal duty to give reasons (and potentially EU AI Act Article 86 or GDPR Article 22), I would recommend the model only assist - for example, summarizing the file - while a human applies documented criteria and records the actual reasons, with inputs, outputs, and model version logged.'
                }
            ]
        }
    },
    'course-2-4': {
        title: 'Privacy-Preserving AI',
        sections: [
            {
                title: 'Privacy Risks Unique to AI Systems',
                content: `<p>AI systems create privacy risks that go beyond traditional data storage and access concerns, because trained models can themselves leak information about the data used to train them.</p>

                <h3>AI-Specific Privacy Risks</h3>
                <ul>
                    <li><strong>Membership inference:</strong> An attacker determines whether a specific individual's data was used to train a model, which can itself be sensitive (e.g., confirming someone was a patient in a specific treatment program).</li>
                    <li><strong>Model inversion:</strong> An attacker reconstructs approximations of training data (such as a face associated with a name) by repeatedly querying a model.</li>
                    <li><strong>Training data memorization:</strong> Large models can memorize and later reproduce verbatim snippets of training data, including personal information that was never meant to be disclosed.</li>
                    <li><strong>Re-identification:</strong> Combining "anonymized" outputs with other available datasets can re-identify individuals thought to be protected by anonymization.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Anonymization Is Not Foolproof</div>
                    <p>Removing direct identifiers (name, ID number) is often insufficient. Research has repeatedly shown that supposedly anonymized datasets can be re-identified by cross-referencing with other public data sources. Genuine privacy protection requires stronger techniques than simple field removal.</p>
                </div>`
            },
            {
                title: 'Privacy-Enhancing Technologies',
                content: `<p>A growing toolkit of techniques allows AI systems to learn from data while formally limiting what can be inferred about any individual in that data.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Technique</th><th>How It Works</th><th>Government Use Case</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Differential privacy</strong></td><td>Adds calibrated statistical noise to data or model outputs, providing a mathematical guarantee limiting what can be learned about any single individual</td><td>Publishing aggregate census or statistical data</td></tr>
                        <tr><td><strong>Federated learning</strong></td><td>Trains a shared model across decentralized devices or servers without the raw data ever leaving its source</td><td>Training models across hospitals or agencies without centralizing sensitive records</td></tr>
                        <tr><td><strong>Synthetic data</strong></td><td>Generates artificial data that preserves the statistical properties of real data without corresponding to real individuals</td><td>Sharing realistic datasets with researchers or vendors for testing</td></tr>
                        <tr><td><strong>Secure multi-party computation</strong></td><td>Multiple parties jointly compute a result over their combined data without any party seeing the others' raw inputs</td><td>Cross-agency fraud detection without full data sharing</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">No Silver Bullet</div>
                    <p>Each technique involves trade-offs between privacy protection, model accuracy, and computational cost. Differential privacy's noise can reduce accuracy for smaller subgroups; federated learning adds engineering complexity. Select techniques based on the specific risk profile of the data and use case.</p>
                </div>`
            },
            {
                title: 'Privacy by Design in Government AI',
                content: `<p>Beyond specific technologies, privacy-preserving AI requires embedding privacy considerations throughout the system lifecycle.</p>

                <h3>Core Principles</h3>
                <ul>
                    <li><strong>Data minimization:</strong> Collect and retain only the data genuinely necessary for the stated purpose - not everything that might one day be useful.</li>
                    <li><strong>Purpose limitation:</strong> Use data only for the purpose it was collected for; repurposing citizen data for a new AI application typically requires fresh legal basis and, often, a new Data Protection Impact Assessment (DPIA).</li>
                    <li><strong>Storage limitation:</strong> Define and enforce retention periods; don't keep training data indefinitely "just in case."</li>
                    <li><strong>Access control:</strong> Limit who can query models and access outputs, particularly for systems where model inversion or membership inference is a realistic risk.</li>
                </ul>

                <h3>Data Protection Impact Assessments (DPIAs)</h3>
                <p>Most data protection regimes (including GDPR) require a DPIA before deploying AI systems that involve high-risk processing of personal data. A thorough DPIA for an AI system should document: the data used and its source, the privacy risks specific to the AI technique employed, mitigations applied, and residual risk accepted by an accountable owner.</p>

                <div class="info-box example">
                    <div class="info-box-title">Case in Point</div>
                    <p>A revenue agency building a fraud-detection model should ask: does the training set include data from taxpayers who were never suspected of fraud, and if so, is that use within the original purpose for which their data was collected? Building the model may require a new legal basis and citizen notice, not just technical safeguards.</p>
                </div>`
            },
            {
                title: 'Differential Privacy in Depth: Epsilon and the Privacy Budget',
                content: `<p>Differential privacy (DP) is the only widely deployed privacy technique that offers a <em>mathematically provable</em> guarantee, which is why it deserves deeper treatment than other methods.</p>

                <h3>The Core Guarantee</h3>
                <p>An algorithm is differentially private if its output is almost equally likely whether or not any single individual's data is included in the input. An observer seeing the output therefore learns almost nothing about whether a particular person was in the dataset.</p>

                <h3>Epsilon (&epsilon;): The Privacy-Loss Parameter</h3>
                <ul>
                    <li><strong>Smaller &epsilon;</strong> means stronger privacy but more noise and lower accuracy.</li>
                    <li><strong>Larger &epsilon;</strong> means better accuracy but weaker privacy.</li>
                    <li>Every query or analysis on the data consumes part of a finite <strong>privacy budget</strong>. Once spent, further releases weaken the overall guarantee - so the budget must be allocated deliberately.</li>
                </ul>

                <div class="info-box example">
                    <div class="info-box-title">Government in Practice: The 2020 US Census</div>
                    <p>The US Census Bureau adopted differential privacy for the 2020 Census disclosure avoidance system after internal research showed that traditional techniques could allow reconstruction of individual records from published tables. The decision was controversial: some data users reported that the added noise reduced accuracy for small geographic areas and small populations. It illustrates the central DP trade-off governance teams must decide explicitly - and the importance of consulting data users before setting the privacy budget.</p>
                </div>

                <h3>Authoritative Guidance</h3>
                <p>NIST Special Publication 800-226, "Guidelines for Evaluating Differential Privacy Guarantees" (finalized 2025), helps practitioners assess vendor DP claims, including the "privacy hazards" that commonly undermine real-world implementations - such as unbounded budgets, poorly justified &epsilon; values, or implementation bugs in the noise mechanism.</p>

                <div class="info-box warning">
                    <div class="info-box-title">Red Flag</div>
                    <p>A vendor claiming "we use differential privacy" without stating the &epsilon; value, how the budget is managed across queries, and whether the implementation has been independently reviewed is making a marketing claim, not a privacy guarantee.</p>
                </div>`
            },
            {
                title: 'Pseudonymization vs. Anonymization: Why the Legal Distinction Matters',
                content: `<p>Whether data is legally "personal data" determines whether data protection law applies at all - so the distinction between pseudonymized and anonymized data is one of the most consequential classifications an AI project makes.</p>

                <table class="content-table">
                    <thead>
                        <tr><th></th><th>Pseudonymized Data</th><th>Anonymized Data</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Definition</td><td>Identifiers replaced, but re-identification possible using additional information kept separately (GDPR Article 4(5))</td><td>Information that cannot reasonably be linked to an identified or identifiable person (GDPR Recital 26)</td></tr>
                        <tr><td>Still personal data?</td><td><strong>Yes</strong> - GDPR fully applies</td><td><strong>No</strong> - outside GDPR's scope</td></tr>
                        <tr><td>Value</td><td>A recognized security safeguard that reduces risk</td><td>Removes legal obligations, but the bar is very high</td></tr>
                    </tbody>
                </table>

                <h3>Recent Authoritative Clarifications</h3>
                <ul>
                    <li><strong>EDPB Guidelines 01/2025 on Pseudonymisation</strong> set out how controllers should apply pseudonymization as a safeguard and emphasize it does not take data outside GDPR.</li>
                    <li><strong>CJEU, <em>EDPS v SRB</em> (C-413/23 P, 2025)</strong> held that whether pseudonymized data is personal data can be assessed from the perspective of the party holding it: for a recipient with no reasonable means to re-identify, it may not be personal data - while it remains personal data for the original controller who holds the key.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Practical Rule</div>
                    <p>Assume your AI training data is personal data, and that GDPR (or your equivalent law) applies, unless a documented, expert-reviewed assessment concludes otherwise. Re-identification risk must be judged against all means reasonably likely to be used - including linkage with other datasets and the inference capabilities of modern AI itself.</p>
                </div>`
            },
            {
                title: 'Is a Trained Model Itself Personal Data?',
                content: `<p>A question with major practical consequences: once a model has been trained on personal data, does the model itself contain personal data? If it does, data subject rights - access, erasure, objection - may apply to the model, not just the training set.</p>

                <h3>EDPB Opinion 28/2024</h3>
                <p>In December 2024 the European Data Protection Board adopted Opinion 28/2024 on data protection aspects of AI models. Its key positions:</p>
                <ul>
                    <li>An AI model trained on personal data <strong>cannot automatically be considered anonymous</strong>. Anonymity must be demonstrated case by case, showing that personal data cannot be extracted from the model and cannot be obtained through queries, with likelihood "insignificant."</li>
                    <li>Legitimate interest can in principle serve as a legal basis for developing and deploying AI models, but only after a rigorous three-step test (legitimate purpose, necessity, and balancing against data subjects' interests and reasonable expectations).</li>
                    <li>If a model was developed with unlawfully processed personal data, this can affect the lawfulness of its later deployment - unless the model has been properly anonymized.</li>
                </ul>

                <h3>Machine Unlearning and the Right to Erasure</h3>
                <p>GDPR Article 17 gives individuals a right to erasure. Deleting a record from a training database is straightforward; removing its influence from an already-trained model is not. "Machine unlearning" research aims to do this efficiently, but for many model types the only fully reliable method remains retraining without the data - which can be costly.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Design for Erasure From the Start</div>
                    <p>Plan before training how erasure requests will be honored: keep training data lineage records, define a retraining cadence that incorporates erasure requests, and prefer architectures (such as retrieval-based systems that look up records at query time) where personal data can be removed without retraining the whole model.</p>
                </div>`
            },
            {
                title: 'Generative AI and Everyday Privacy Leakage',
                content: `<p>Some of the most common privacy failures with AI in government do not involve sophisticated attacks at all - they involve staff using public generative AI tools for routine work.</p>

                <h3>Common Leakage Pathways</h3>
                <ul>
                    <li><strong>Pasting personal data into public chatbots:</strong> Staff summarizing a case file or drafting a letter may paste citizen details into a consumer AI service whose terms permit using inputs for model training or retain them for review.</li>
                    <li><strong>Training data memorization:</strong> Large models can reproduce fragments of their training data verbatim when prompted in particular ways.</li>
                    <li><strong>Prompt injection and data exfiltration:</strong> AI assistants connected to internal documents or email can be manipulated by malicious content in those documents into disclosing information they can access.</li>
                    <li><strong>Over-broad retrieval access:</strong> An internal AI assistant given access to an entire document store may surface records to staff who would not otherwise be authorized to see them.</li>
                </ul>

                <h3>Governance Controls</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Control</th><th>Purpose</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Approved-tools list and acceptable use policy</td><td>Directs staff to vetted tools and states plainly which data may never be entered into which tools</td></tr>
                        <tr><td>Enterprise agreements with no-training and retention terms</td><td>Contractually prevents vendors from training on or retaining agency inputs</td></tr>
                        <tr><td>Data loss prevention (DLP) controls</td><td>Technically detects or blocks sensitive data leaving the network to AI services</td></tr>
                        <tr><td>Permission-aware retrieval</td><td>Ensures AI assistants only retrieve documents the requesting user is already authorized to see</td></tr>
                        <tr><td>Staff training</td><td>Builds awareness that "just asking the chatbot" can be a data disclosure</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">Banning Is Not a Strategy on Its Own</div>
                    <p>Blanket bans on generative AI without providing an approved alternative tend to drive use underground ("shadow AI"), where it is invisible to governance. Pairing a clear policy with a sanctioned, properly contracted tool is generally more effective than prohibition alone.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'What privacy risk allows an attacker to determine whether a specific person\'s data was used to train a model?',
                    options: ['Model inversion', 'Membership inference', 'Data minimization failure', 'Purpose limitation breach'],
                    correct: 1,
                    explanation: 'Membership inference attacks determine whether specific individuals\' data was part of a model\'s training set, which can itself reveal sensitive information.'
                },
                {
                    type: 'free-text',
                    question: 'Why is removing names and ID numbers from a dataset often insufficient to protect privacy?',
                    sampleAnswer: 'Simple field removal does not prevent re-identification through cross-referencing with other available datasets - research has repeatedly shown that combinations of seemingly innocuous fields (like birth date, zip code, and gender) can uniquely identify individuals. Genuine protection requires stronger techniques like differential privacy that provide formal mathematical guarantees rather than relying on the absence of obvious identifiers.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In differential privacy, what is the effect of choosing a smaller epsilon (&epsilon;) value?',
                    options: [
                        'Weaker privacy and higher accuracy',
                        'Stronger privacy but more noise and lower accuracy',
                        'No effect on either privacy or accuracy',
                        'It removes the need for a privacy budget'
                    ],
                    correct: 1,
                    explanation: 'A smaller epsilon means less privacy loss is permitted, which requires more noise - strengthening privacy at the cost of accuracy.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under GDPR, data in which names have been replaced with codes, with the key held separately by the same organization, is:',
                    options: [
                        'Anonymous data, outside GDPR\'s scope',
                        'Pseudonymized data, which is still personal data subject to GDPR',
                        'Exempt from GDPR if used for AI training',
                        'Only regulated if it includes health information'
                    ],
                    correct: 1,
                    explanation: 'Under GDPR Article 4(5), pseudonymized data remains personal data for an organization that holds the means to re-identify it. Pseudonymization is a safeguard, not an exit from the law.'
                },
                {
                    type: 'free-text',
                    question: 'According to EDPB Opinion 28/2024, can an agency assume that an AI model trained on personal data is anonymous and therefore outside data protection law? Explain.',
                    sampleAnswer: 'No. The EDPB states that a model trained on personal data cannot automatically be considered anonymous. Anonymity must be demonstrated case by case by showing that the likelihood of extracting personal data from the model, or obtaining it through queries, is insignificant. Until that is demonstrated, the agency should treat the model as potentially containing personal data, which means data subject rights such as erasure may need to be addressed at the model level - for example through retraining or architectures that allow removal.'
                }
            ]
        }
    },
    'course-2-5': {
        title: 'Testing & Validation for AI',
        sections: [
            {
                title: 'Why Traditional Software Testing Falls Short',
                content: `<p>Conventional software testing verifies that code behaves according to a fixed specification: given input X, the program should produce output Y. AI systems break this model in several important ways.</p>

                <h3>What Makes AI Testing Different</h3>
                <ul>
                    <li><strong>No fixed specification:</strong> A model's behavior is learned from data, not written as explicit rules - there is no single "correct" line of code to inspect for a given decision.</li>
                    <li><strong>Statistical, not deterministic, correctness:</strong> A model that is 92% accurate is not "broken" for the 8% of cases it gets wrong - the question is whether errors are acceptable, evenly distributed, and safely handled.</li>
                    <li><strong>Distributional dependence:</strong> A model tested as accurate on historical data can degrade sharply when real-world conditions shift (model drift), even with no code changes at all.</li>
                    <li><strong>Emergent failure modes:</strong> Complex models can fail in ways developers never anticipated or explicitly tested for, especially on inputs unlike anything in the training data.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Reframing the Question</div>
                    <p>Traditional testing asks "does the code do what we specified?" AI testing must ask a broader question: "does the system behave acceptably across the full range of situations it will actually encounter, including ones we didn't anticipate?"</p>
                </div>`
            },
            {
                title: 'A Multi-Layered Testing Framework',
                content: `<p>Comprehensive AI testing combines several complementary layers, each catching different classes of problems.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Testing Layer</th><th>Purpose</th><th>Example</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Functional testing</strong></td><td>Confirms overall accuracy/performance meets targets on held-out data</td><td>Overall accuracy, precision, recall on a test set</td></tr>
                        <tr><td><strong>Subgroup performance testing</strong></td><td>Confirms performance is consistent across demographic and use-case subgroups</td><td>Comparing false-negative rates across age groups</td></tr>
                        <tr><td><strong>Robustness / adversarial testing</strong></td><td>Confirms the system resists deliberate attempts to manipulate its output</td><td>Testing whether small, deliberate input changes flip a decision</td></tr>
                        <tr><td><strong>Edge-case / scenario testing</strong></td><td>Confirms sensible behavior on rare or unusual inputs</td><td>Testing behavior on incomplete applications or unusual family structures</td></tr>
                        <tr><td><strong>Red-teaming</strong></td><td>A dedicated team actively tries to find failure modes before deployment</td><td>Attempting to trick a chatbot into giving prohibited advice</td></tr>
                        <tr><td><strong>Integration testing</strong></td><td>Confirms the model behaves correctly within the full surrounding system</td><td>Testing that human review triggers correctly for flagged cases</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Budget testing effort proportionally to risk. A high-stakes system affecting benefits eligibility warrants all six layers; a low-stakes internal tool may only need functional and integration testing.</p>
                </div>`
            },
            {
                title: 'Validation Doesn\'t Stop at Deployment',
                content: `<p>Pre-deployment testing establishes a baseline, but AI systems require ongoing validation because their operating environment keeps changing after launch.</p>

                <h3>Post-Deployment Validation Practices</h3>
                <ul>
                    <li><strong>Drift monitoring:</strong> Continuously compare the statistical properties of live input data against training data to detect when the world has changed enough to affect model accuracy.</li>
                    <li><strong>Shadow testing:</strong> Run a new or updated model alongside the production model on live data without acting on its outputs, comparing results before fully switching over.</li>
                    <li><strong>Canary releases:</strong> Roll out model updates to a small percentage of cases first, monitoring closely before expanding to full production traffic.</li>
                    <li><strong>Periodic re-validation:</strong> Schedule regular reassessment of fairness and accuracy metrics, not just a one-time pre-launch check, since real-world populations and behaviors shift over time.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Common Pitfall</div>
                    <p>Treating the pre-deployment test report as a permanent certificate of correctness is one of the most common AI governance failures. A model validated as fair and accurate at launch can become biased or inaccurate within months as populations, behaviors, or upstream data sources change - ongoing validation is not optional.</p>
                </div>`
            },
            {
                title: 'Adversarial Machine Learning: The NIST AI 100-2 Taxonomy',
                content: `<p>Robustness testing must be organized around the attacks a system will actually face. NIST AI 100-2, "Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations" (2025 edition), is the authoritative reference vocabulary, covering both traditional predictive AI and generative AI.</p>

                <h3>Attacks on Predictive AI</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Attack Class</th><th>What the Attacker Does</th><th>Government Example</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Evasion</strong></td><td>Crafts inputs at deployment time that cause incorrect outputs</td><td>Structuring a fraudulent claim to slip under a detection model's threshold</td></tr>
                        <tr><td><strong>Poisoning</strong></td><td>Corrupts training data or the model to implant errors or hidden "backdoors"</td><td>Submitting manipulated records into a dataset later used for retraining</td></tr>
                        <tr><td><strong>Privacy attacks</strong></td><td>Extracts information about training data or the model itself</td><td>Membership inference or model extraction through repeated querying (see Module 2.4)</td></tr>
                    </tbody>
                </table>

                <h3>Attacks Specific to Generative AI</h3>
                <ul>
                    <li><strong>Direct prompt injection ("jailbreaking"):</strong> A user crafts inputs to override the system's instructions or safety restrictions.</li>
                    <li><strong>Indirect prompt injection:</strong> Malicious instructions are hidden in content the AI processes - a web page, email, or uploaded document - and executed without the user's knowledge. This is especially serious for AI assistants and agents with access to tools or data.</li>
                    <li><strong>Abuse and misuse:</strong> Using a system's legitimate capabilities to produce harmful content or assist harmful activity.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">No Complete Defense Yet</div>
                    <p>NIST is explicit that many of these attacks lack complete, reliable mitigations. Governance should therefore assume some attacks will succeed and limit the damage they can do - for example by restricting what an AI system is permitted to access or do, and keeping humans in the loop for consequential actions.</p>
                </div>`
            },
            {
                title: 'Red-Teaming: Structure, Scope, and Legal Requirements',
                content: `<p>Red-teaming is structured adversarial testing in which a team deliberately attempts to make a system fail or behave harmfully. It has moved from optional practice to explicit regulatory expectation for the most capable systems.</p>

                <h3>Where Red-Teaming Is Required or Expected</h3>
                <ul>
                    <li><strong>EU AI Act Article 55:</strong> Providers of general-purpose AI models with systemic risk must perform model evaluation, including conducting and documenting adversarial testing, to identify and mitigate systemic risks.</li>
                    <li><strong>NIST AI 600-1 (Generative AI Profile):</strong> Recommends red-teaming as a core practice for measuring generative AI risks.</li>
                </ul>

                <h3>Designing an Effective Red-Team Exercise</h3>
                <ol>
                    <li><strong>Define scope and harms:</strong> Which failure modes matter for this use case (harmful advice, data leakage, discriminatory outputs, instruction bypass)?</li>
                    <li><strong>Assemble diverse testers:</strong> Include domain experts (for example, benefits caseworkers), security specialists, and people with lived experience of the affected population - not only engineers.</li>
                    <li><strong>Test realistically:</strong> Use the deployed configuration, including system prompts, retrieval sources, and tool access.</li>
                    <li><strong>Record systematically:</strong> Log every successful attack with the exact inputs, so it can be reproduced and turned into a regression test.</li>
                    <li><strong>Close the loop:</strong> Assign each finding an owner and a remediation decision (fix, mitigate, or formally accept the risk).</li>
                </ol>

                <div class="info-box tip">
                    <div class="info-box-title">Red-Teaming Is Not a Pass/Fail Certificate</div>
                    <p>A red-team exercise that finds few problems may reflect limited tester time or creativity rather than a safe system. Report findings as evidence about specific risks, with an honest description of coverage and limitations.</p>
                </div>`
            },
            {
                title: 'Statistical Rigor: Avoiding Misleading Test Results',
                content: `<p>A test report is only as trustworthy as the methodology behind it. Several common statistical errors make AI systems look better than they are - governance reviewers should know how to spot them.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Error</th><th>What Goes Wrong</th><th>Question to Ask</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Data leakage</strong></td><td>Information from the test set leaks into training, inflating measured performance</td><td>How was the test set separated, and when was it created?</td></tr>
                        <tr><td><strong>Unrepresentative test data</strong></td><td>The test set does not resemble the population the system will actually serve</td><td>How does the test population compare to our actual users?</td></tr>
                        <tr><td><strong>No confidence intervals</strong></td><td>A single accuracy figure hides how uncertain the estimate is, especially for small subgroups</td><td>What is the margin of error for each reported metric?</td></tr>
                        <tr><td><strong>Benchmark contamination</strong></td><td>For large language models, public benchmark questions may have appeared in training data</td><td>Has performance been tested on fresh, task-specific data we control?</td></tr>
                        <tr><td><strong>Metric shopping</strong></td><td>Only favorable metrics are reported</td><td>Were the evaluation metrics defined before testing began?</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Pre-Register Your Metrics</div>
                    <p>Defining acceptance metrics and thresholds <em>before</em> testing begins is the single most effective protection against misleading results. It is also what the EU AI Act requires for high-risk systems (see the next section).</p>
                </div>`
            },
            {
                title: 'Testing Obligations in Law and Standards',
                content: `<p>For high-risk systems, testing is a documented legal obligation, not an engineering preference.</p>

                <h3>EU AI Act Requirements</h3>
                <ul>
                    <li><strong>Article 9(6)-(8):</strong> High-risk AI systems must be tested to identify the most appropriate risk management measures. Testing must be performed throughout development and before placing on the market or putting into service, <strong>against prior defined metrics and probabilistic thresholds</strong> appropriate to the intended purpose. Testing in real-world conditions is permitted under specified safeguards.</li>
                    <li><strong>Article 15:</strong> High-risk systems must achieve appropriate levels of accuracy, robustness, and cybersecurity, and the levels of accuracy and relevant metrics must be <strong>declared in the instructions for use</strong> provided to deployers.</li>
                    <li><strong>Article 10:</strong> Training, validation, and testing datasets must be relevant, sufficiently representative, and - to the best extent possible - free of errors and complete in view of the intended purpose.</li>
                </ul>

                <h3>Standards</h3>
                <ul>
                    <li><strong>ISO/IEC TR 29119-11:2020</strong> - guidelines on testing AI-based systems, extending the established ISO/IEC 29119 software testing family with AI-specific concerns such as non-determinism, test oracles, and data quality.</li>
                    <li><strong>NIST AI RMF "Measure" function</strong> - specifies that AI systems are evaluated for trustworthy characteristics using documented test sets, metrics, and processes (detailed in Course 3).</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Deployer Takeaway</div>
                    <p>As a deployer, insist that vendors provide the declared accuracy metrics from their instructions for use, and verify them on your own population before go-live. A vendor's published accuracy on its own benchmark is not evidence of accuracy on your citizens' cases.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Why is traditional software testing insufficient on its own for AI systems?',
                    options: [
                        'AI systems never contain bugs',
                        'AI behavior is learned from data and can degrade due to real-world distributional shifts, not just code defects',
                        'AI systems cannot be tested at all',
                        'Traditional testing is too expensive for AI'
                    ],
                    correct: 1,
                    explanation: 'AI systems learn behavior from data rather than following a fixed specification, and can degrade due to model drift even without any code changes - something traditional testing approaches don\'t account for.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What is "shadow testing" in the context of AI system validation?',
                    options: [
                        'Testing a model in a completely dark room',
                        'Running a new model alongside the production model on live data without acting on its outputs, to compare results before switching over',
                        'Testing only with synthetic data',
                        'A form of adversarial attack on the model'
                    ],
                    correct: 1,
                    explanation: 'Shadow testing runs a candidate model in parallel with the live production model, comparing outputs on real data without letting the candidate model\'s outputs affect any actual decisions, reducing deployment risk.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An AI assistant that reads incoming emails is tricked by hidden text in one email into forwarding confidential files. Under NIST AI 100-2, this is:',
                    options: ['Data poisoning', 'Indirect prompt injection', 'Model inversion', 'Evasion of a classifier'],
                    correct: 1,
                    explanation: 'Indirect prompt injection hides malicious instructions in content the AI processes (here, an email), which the system then executes without the user\'s knowledge.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under EU AI Act Article 9, testing of high-risk AI systems must be carried out against:',
                    options: [
                        'Whatever metrics produce the best results after testing',
                        'Prior defined metrics and probabilistic thresholds appropriate to the intended purpose',
                        'Only the vendor\'s internal benchmarks',
                        'Metrics chosen by end users after deployment'
                    ],
                    correct: 1,
                    explanation: 'Article 9 requires testing against metrics and probabilistic thresholds defined in advance, which also guards against selectively reporting favorable results.'
                },
                {
                    type: 'free-text',
                    question: 'A vendor reports 97% accuracy for its document-classification model. List three questions you would ask before accepting this figure as evidence the model will perform well for your agency.',
                    sampleAnswer: '1) How representative was the test data of our actual documents and population - was it tested on data like ours, or only on the vendor\'s own benchmark? 2) How was the test set kept separate from training data, and what are the confidence intervals, particularly for smaller subgroups or document types? 3) What does performance look like broken down by subgroup and by error type (false positives vs. false negatives), and were the metrics defined before testing began? I would also ask to validate performance on a sample of our own data before go-live.'
                }
            ]
        }
    },
    'course-2-6': {
        title: 'Technical Assessment & Certification',
        sections: [
            {
                title: 'Course Summary',
                content: `<p>This technical module has equipped you with the practical knowledge IT professionals need to evaluate and oversee AI systems from an ethics and safety perspective:</p>

                <h3>Key Takeaways</h3>
                <ul>
                    <li><strong>Algorithmic Bias:</strong> Bias enters AI systems through historical, representation, measurement, aggregation, evaluation, and deployment pathways - and requires deliberate detection, not just good intentions.</li>
                    <li><strong>Fairness Metrics:</strong> Different mathematical fairness definitions (demographic parity, equal opportunity, equalized odds, predictive parity) can conflict, requiring deliberate, documented choices based on context.</li>
                    <li><strong>Explainability:</strong> Different audiences need different types of explanation - a technically accurate SHAP plot means little to an affected citizen who needs a plain-language counterfactual.</li>
                    <li><strong>Privacy-Preserving AI:</strong> AI introduces privacy risks beyond traditional data storage, including membership inference and model inversion, requiring purpose-built privacy-enhancing technologies.</li>
                    <li><strong>Testing & Validation:</strong> AI systems require multi-layered testing (functional, subgroup, robustness, edge-case, red-team) and continuous post-deployment validation, not a one-time pre-launch check.</li>
                </ul>

                <h3>Next Steps</h3>
                <p>With this technical foundation, you're ready to proceed to:</p>
                <ul>
                    <li><strong>Course 3:</strong> Regulatory Compliance & Risk Management - how these technical practices map to specific legal requirements</li>
                    <li><strong>Course 4:</strong> AI Implementation & Operations - operationalizing these practices throughout the system lifecycle</li>
                </ul>`
            },
            {
                title: 'Capstone Tool: A Pre-Deployment Technical Review Checklist',
                content: `<p>The following checklist consolidates this course into a single review instrument you can adapt for your agency's technical gate before any consequential AI system goes live. Each item references the authority it derives from.</p>

                <h3>Data and Bias</h3>
                <ul>
                    <li>Training, validation, and test data are documented (datasheet) and assessed for representativeness of the served population - <em>EU AI Act Art. 10</em></li>
                    <li>Candidate proxy variables for protected characteristics identified and justified or removed - <em>Module 2.1</em></li>
                    <li>Bias assessed across systemic, statistical, and human categories - <em>NIST SP 1270</em></li>
                </ul>

                <h3>Fairness</h3>
                <ul>
                    <li>Fairness metric(s) chosen explicitly, with written rationale for the choice and acknowledged trade-offs - <em>Module 2.2</em></li>
                    <li>Performance reported by subgroup and at key intersections, with confidence intervals</li>
                    <li>Adverse-impact screening (e.g., four-fifths rule where applicable) completed with legal input</li>
                </ul>

                <h3>Explainability</h3>
                <ul>
                    <li>Explanation formats designed and tested for each audience - <em>NIST IR 8312</em></li>
                    <li>Process exists to meet individual explanation rights - <em>EU AI Act Art. 86; GDPR Arts. 13-15, 22</em></li>
                    <li>Model card completed - <em>Mitchell et al.</em></li>
                </ul>

                <h3>Privacy</h3>
                <ul>
                    <li>DPIA completed; lawful basis and purpose compatibility confirmed - <em>GDPR Arts. 6, 35</em></li>
                    <li>Model's status as personal data assessed - <em>EDPB Opinion 28/2024</em></li>
                    <li>Erasure-request handling designed; generative AI acceptable-use controls in place</li>
                </ul>

                <h3>Testing and Robustness</h3>
                <ul>
                    <li>Acceptance metrics and thresholds defined before testing - <em>EU AI Act Art. 9</em></li>
                    <li>Adversarial threats assessed against the relevant attack classes - <em>NIST AI 100-2</em></li>
                    <li>Red-team findings logged, assigned, and converted into regression tests</li>
                    <li>Monitoring and re-validation plan agreed before go-live - <em>Module 2.5; Course 4</em></li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">How to Use This Checklist</div>
                    <p>Scale depth to risk: a high-risk system should satisfy every item with documented evidence, while a low-risk internal tool may justifiably mark several items "not applicable" with a brief reason. The discipline is in recording <em>why</em> an item does or doesn't apply, not just ticking boxes.</p>
                </div>`
            },
            {
                title: 'Authoritative Technical References from This Course',
                content: `<table class="content-table">
                    <thead>
                        <tr><th>Reference</th><th>Issuer</th><th>Topic</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>SP 1270 - Towards a Standard for Identifying and Managing Bias in AI</td><td>NIST</td><td>Bias taxonomy</td></tr>
                        <tr><td>IR 8312 - Four Principles of Explainable AI</td><td>NIST</td><td>Explainability standards</td></tr>
                        <tr><td>AI 100-2 - Adversarial Machine Learning Taxonomy</td><td>NIST</td><td>Attacks and mitigations</td></tr>
                        <tr><td>AI 600-1 - Generative AI Profile</td><td>NIST</td><td>Generative AI risks, including red-teaming</td></tr>
                        <tr><td>SP 800-226 - Evaluating Differential Privacy Guarantees</td><td>NIST</td><td>Differential privacy</td></tr>
                        <tr><td>ISO/IEC TR 24027 - Bias in AI systems and AI-aided decision making</td><td>ISO/IEC</td><td>Bias sources and assessment</td></tr>
                        <tr><td>ISO/IEC TR 29119-11 - Testing of AI-based systems</td><td>ISO/IEC</td><td>AI testing</td></tr>
                        <tr><td>Opinion 28/2024 on AI models; Guidelines 01/2025 on pseudonymisation</td><td>European Data Protection Board</td><td>Privacy and AI models</td></tr>
                        <tr><td>EU AI Act Articles 9, 10, 15, 55, 86</td><td>European Union</td><td>Binding testing, data, robustness, and explanation duties</td></tr>
                    </tbody>
                </table>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'A model shows a 20% approval rate for both men and women, satisfying demographic parity. However, closer analysis shows the model approves genuinely qualified women at a much lower rate than genuinely qualified men. Which metric would have revealed this problem?',
                    options: ['Demographic parity', 'Equal opportunity (true positive rate parity)', 'Overall accuracy', 'Total approval count'],
                    correct: 1,
                    explanation: 'Equal opportunity specifically checks whether true positive rates (qualified individuals correctly approved) are equal across groups - a check demographic parity alone does not provide.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which technique allows a model to be trained across multiple hospitals\' data without the raw patient records ever leaving each hospital?',
                    options: ['SHAP', 'Federated learning', 'LIME', 'Permutation importance'],
                    correct: 1,
                    explanation: 'Federated learning trains a shared model across decentralized data sources without centralizing the raw data, which is why it is well suited to sensitive, siloed government and healthcare data.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which NIST publication provides the authoritative taxonomy of attacks such as evasion, poisoning, and prompt injection?',
                    options: ['NIST SP 1270', 'NIST IR 8312', 'NIST AI 100-2', 'NIST SP 800-226'],
                    correct: 2,
                    explanation: 'NIST AI 100-2 is the adversarial machine learning taxonomy covering attacks on both predictive and generative AI. SP 1270 covers bias, IR 8312 explainability, and SP 800-226 differential privacy.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under the EU AI Act, where must the accuracy levels and metrics of a high-risk AI system be declared?',
                    options: [
                        'Only in the provider\'s internal records',
                        'In the instructions for use accompanying the system',
                        'Nowhere - accuracy is not regulated',
                        'Only on the provider\'s marketing website'
                    ],
                    correct: 1,
                    explanation: 'Article 15 requires accuracy levels and relevant metrics to be declared in the instructions for use, so deployers can verify them.'
                },
                {
                    type: 'free-text',
                    question: 'Your agency\'s fraud-detection model passed all pre-deployment fairness and accuracy tests six months ago. A colleague asks why you still recommend an ongoing monitoring budget. What would you tell them?',
                    sampleAnswer: 'Pre-deployment testing only certifies performance against conditions that existed at launch. Real-world populations, behaviors, and data sources shift over time (model drift), which can silently degrade accuracy or introduce new fairness problems even without any code changes. Ongoing monitoring - drift detection, periodic fairness re-testing, and tracking override patterns - is the only way to catch this degradation before it causes harm, rather than discovering it only after a complaint or audit.'
                },
                {
                    type: 'free-text',
                    question: 'Pick any three items from the pre-deployment technical review checklist and explain, for a high-risk benefits eligibility system, what evidence you would expect to see for each.',
                    sampleAnswer: 'Example: (1) Fairness metric chosen explicitly - I would expect a written memo naming the metric (e.g., equal opportunity, because wrongly denying eligible applicants is the primary harm), the trade-offs accepted, and sign-off from legal and policy owners. (2) Performance by subgroup with confidence intervals - a table of false-negative rates by age, disability, ethnicity, and key intersections, each with a margin of error and a note where samples were too small for reliable conclusions. (3) Individual explanation process - a tested plain-language explanation template plus a documented procedure for responding to EU AI Act Article 86 or GDPR requests within required timescales.'
                }
            ]
        }
    }
};

// Extended content for Course 3: Regulatory Compliance
const COURSE_3_CONTENT = {
    'course-3-1': {
        title: 'EU AI Act Deep Dive',
        sections: [
            {
                title: 'EU AI Act Overview',
                content: `<p>The EU AI Act (Regulation (EU) 2024/1689) is the world's first comprehensive, horizontal legal framework for artificial intelligence. It takes a risk-based approach: the heavier the potential harm an AI system could cause, the stricter the obligations on those who build and use it. Like the GDPR, it has extraterritorial reach and is already shaping AI law and procurement practice well beyond the EU's borders.</p>

                <h3>Key Dates (as amended in 2026)</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Date</th><th>What Applies</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>1 August 2024</td><td>Entry into force</td></tr>
                        <tr><td>2 February 2025</td><td>Article 5 prohibited practices banned; Article 4 AI literacy provisions</td></tr>
                        <tr><td>2 August 2025</td><td>General-purpose AI (GPAI) model obligations; governance structure (AI Office, AI Board); penalty regime</td></tr>
                        <tr><td>2 August 2026</td><td>General date of application for remaining provisions not otherwise deferred, including Article 50 transparency duties</td></tr>
                        <tr><td>2 December 2026</td><td>Article 50(2) duty on providers to mark AI-generated content in a machine-readable format, after a short deferral granted by the 2026 amendment</td></tr>
                        <tr><td><strong>2 December 2027</strong></td><td>High-risk obligations for stand-alone systems listed in Annex III (postponed from August 2026)</td></tr>
                        <tr><td><strong>2 August 2028</strong></td><td>High-risk obligations for AI embedded in products regulated under Annex I legislation (e.g., medical devices, machinery)</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">The 2026 "Digital Omnibus" Amendment</div>
                    <p>In November 2025 the European Commission proposed a "Digital Omnibus on AI" simplification package, citing industry concerns and the slow development of the harmonised technical standards that high-risk providers need to demonstrate compliance. Parliament and Council agreed the package in mid-2026 and the amendment entered into force on <strong>27 July 2026</strong>. Its main effects were to:</p>
                    <ul>
                        <li>postpone the high-risk obligations to 2 December 2027 (Annex III) and 2 August 2028 (Annex I);</li>
                        <li>add new prohibited practices targeting AI systems used to generate non-consensual intimate imagery and child sexual abuse material;</li>
                        <li>soften the Article 4 AI literacy requirement; and</li>
                        <li>briefly defer the Article 50(2) machine-readable marking duty to 2 December 2026.</li>
                    </ul>
                    <p>As of December 2026, the prohibitions, GPAI rules, governance and penalty provisions, and transparency duties are in force. The detailed high-risk requirements described in this module are <em>not yet</em> legally enforceable - but they are fixed in law with known deadlines, so agencies should treat them as the target state to build toward now.</p>
                </div>

                <div class="info-box important">
                    <div class="info-box-title">Scope</div>
                    <p>The Act applies to providers placing AI systems on the EU market or putting them into service there, to deployers located in the EU, and to providers and deployers outside the EU where the system's output is used in the EU. Government agencies that use AI systems are "deployers" with their own specific obligations, and can become "providers" in certain circumstances (see "Roles and Obligations" below).</p>
                </div>`
            },
            {
                title: 'Risk Classification System',
                content: `<p>The EU AI Act categorizes AI systems into four risk levels, plus a separate regime for general-purpose AI models.</p>

                <h3>Unacceptable Risk: Prohibited Practices (Article 5)</h3>
                <p>The following are banned outright, regardless of who uses them:</p>
                <ol>
                    <li>Subliminal, manipulative, or deceptive techniques that materially distort behavior and cause or are likely to cause significant harm</li>
                    <li>Exploiting vulnerabilities due to age, disability, or a specific social or economic situation to materially distort behavior, causing significant harm</li>
                    <li>Social scoring - by public <em>or</em> private actors - that leads to detrimental treatment in unrelated contexts or treatment disproportionate to the behavior</li>
                    <li>Assessing the risk that a person will commit a criminal offence based solely on profiling or personality traits</li>
                    <li>Untargeted scraping of facial images from the internet or CCTV to create or expand facial recognition databases</li>
                    <li>Emotion recognition in workplaces and educational institutions, except for medical or safety reasons</li>
                    <li>Biometric categorization to infer race, political opinions, trade union membership, religious or philosophical beliefs, sex life, or sexual orientation</li>
                    <li>Real-time remote biometric identification in publicly accessible spaces for law enforcement, subject to narrow, authorized exceptions</li>
                    <li>Practices added by the 2026 amendment: AI systems used to generate non-consensual intimate imagery and child sexual abuse material</li>
                </ol>

                <h3>High-Risk</h3>
                <p>Systems subject to strict requirements before market placement:</p>
                <ul>
                    <li>Biometric identification and categorization</li>
                    <li>Safety components of critical infrastructure</li>
                    <li>Education access and assessment</li>
                    <li>Employment, worker management, recruitment</li>
                    <li>Access to essential services (credit, benefits)</li>
                    <li>Law enforcement applications</li>
                    <li>Migration, asylum, border control</li>
                    <li>Administration of justice</li>
                </ul>

                <h3>Limited Risk</h3>
                <p>Systems with transparency obligations:</p>
                <ul>
                    <li>Chatbots and conversational AI</li>
                    <li>Emotion recognition systems</li>
                    <li>Deepfakes and synthetic media</li>
                </ul>

                <h3>Minimal Risk</h3>
                <p>No specific requirements (AI-enabled games, spam filters, etc.)</p>

                <table class="content-table">
                    <thead>
                        <tr>
                            <th>Government Function</th>
                            <th>Likely Classification</th>
                            <th>Key Obligations</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Benefits eligibility</td>
                            <td>High-Risk</td>
                            <td>Full conformity assessment, documentation, human oversight</td>
                        </tr>
                        <tr>
                            <td>Public chatbot</td>
                            <td>Limited Risk</td>
                            <td>Disclosure that user is interacting with AI</td>
                        </tr>
                        <tr>
                            <td>Spam filtering</td>
                            <td>Minimal Risk</td>
                            <td>None specific</td>
                        </tr>
                        <tr>
                            <td>Social scoring</td>
                            <td>Unacceptable</td>
                            <td>Prohibited</td>
                        </tr>
                    </tbody>
                </table>`
            },
            {
                title: 'High-Risk AI Requirements',
                content: `<p>High-risk AI systems must meet extensive requirements:</p>

                <h3>Risk Management System</h3>
                <ul>
                    <li>Continuous risk identification and analysis throughout lifecycle</li>
                    <li>Estimation and evaluation of risks</li>
                    <li>Adoption of risk management measures</li>
                    <li>Testing to ensure appropriate risk levels</li>
                </ul>

                <h3>Data Governance</h3>
                <ul>
                    <li>Training, validation, and testing data must be relevant, representative, and free of errors</li>
                    <li>Appropriate data governance practices</li>
                    <li>Examination for possible biases</li>
                </ul>

                <h3>Technical Documentation</h3>
                <ul>
                    <li>Detailed technical documentation enabling conformity assessment</li>
                    <li>Description of system, development process, and monitoring</li>
                    <li>Must be kept up-to-date</li>
                </ul>

                <h3>Record-Keeping</h3>
                <ul>
                    <li>Automatic logging of events</li>
                    <li>Traceability throughout lifecycle</li>
                    <li>Logs must enable monitoring</li>
                </ul>

                <h3>Transparency</h3>
                <ul>
                    <li>Clear information for deployers</li>
                    <li>Instructions for use</li>
                    <li>Human oversight capabilities</li>
                </ul>

                <h3>Human Oversight</h3>
                <ul>
                    <li>Systems must enable human oversight</li>
                    <li>Humans must be able to understand capabilities and limitations</li>
                    <li>Ability to intervene, override, or stop the system</li>
                </ul>

                <h3>Accuracy, Robustness, Cybersecurity</h3>
                <ul>
                    <li>Appropriate levels of accuracy</li>
                    <li>Resilience against errors and inconsistencies</li>
                    <li>Protection against unauthorized access</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Deployer Obligations</div>
                    <p>Government agencies deploying high-risk AI must: use systems according to instructions, ensure human oversight, monitor performance, report incidents, and conduct fundamental rights impact assessments.</p>
                </div>`
            },
            {
                title: 'The Article 6(3) Filter: When an Annex III System Is NOT High-Risk',
                content: `<p>A system falling within an Annex III area is not automatically high-risk. Article 6(3) provides a filter: an Annex III system is <em>not</em> considered high-risk where it does not pose a significant risk of harm to health, safety, or fundamental rights, including by not materially influencing the outcome of decision-making. This applies where the system is intended to:</p>
                <ul>
                    <li>perform a <strong>narrow procedural task</strong> (e.g., converting unstructured documents into structured data);</li>
                    <li><strong>improve the result of a previously completed human activity</strong> (e.g., polishing the language of a letter a caseworker already drafted);</li>
                    <li><strong>detect decision-making patterns or deviations</strong> from prior patterns, without replacing or influencing the previously completed human assessment absent proper human review; or</li>
                    <li>perform a <strong>preparatory task</strong> to an assessment relevant to an Annex III use case.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">The Profiling Override</div>
                    <p>An Annex III system that performs <strong>profiling of natural persons</strong> is <em>always</em> considered high-risk, regardless of the filter. Most eligibility, risk-scoring, and prioritization systems that evaluate individuals involve profiling - so government agencies should be cautious about relying on Article 6(3).</p>
                </div>

                <p>A provider relying on the filter must document its assessment before placing the system on the market and register the system in the EU database. The Commission has issued guidelines with practical examples of high-risk and non-high-risk use cases to support consistent classification.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Treat an Article 6(3) "not high-risk" conclusion as a decision requiring the same rigor and sign-off as any risk classification: record the reasoning, the specific condition relied on, why no profiling occurs, and who approved it. Regulators can challenge the classification.</p>
                </div>`
            },
            {
                title: 'Roles and Obligations: Provider, Deployer, and Becoming a Provider',
                content: `<p>Obligations under the Act depend on your <strong>role</strong> in relation to a given AI system. The two roles that matter most for government agencies are defined in Article 3:</p>
                <ul>
                    <li><strong>Provider:</strong> the body that develops an AI system (or has it developed) and places it on the market or puts it into service under its own name or trademark.</li>
                    <li><strong>Deployer:</strong> a body using an AI system under its authority, except for purely personal, non-professional activity.</li>
                </ul>
                <p>The Act also defines importers, distributors, and authorized representatives, each with their own duties in the supply chain.</p>

                <h3>Deployer Obligations for High-Risk Systems (Article 26)</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Obligation</th><th>What It Means in Practice</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Use according to instructions</td><td>Implement technical and organizational measures to use the system as the provider's instructions specify</td></tr>
                        <tr><td>Competent human oversight</td><td>Assign oversight to people with the necessary competence, training, authority, and support</td></tr>
                        <tr><td>Input data quality</td><td>Where the deployer controls input data, ensure it is relevant and sufficiently representative for the intended purpose</td></tr>
                        <tr><td>Monitoring and suspension</td><td>Monitor operation; inform the provider and suspend use if the system presents a risk; report serious incidents</td></tr>
                        <tr><td>Log retention</td><td>Keep automatically generated logs under the deployer's control for at least six months, unless other law requires otherwise</td></tr>
                        <tr><td>Informing workers</td><td>Inform workers' representatives and affected workers before using a high-risk system in the workplace</td></tr>
                        <tr><td>Registration (public authorities)</td><td>Public-authority deployers must register their use in the EU database and must not use a high-risk system that is not registered</td></tr>
                        <tr><td>Informing affected persons</td><td>Inform natural persons that they are subject to the use of a high-risk system when it makes or assists decisions about them</td></tr>
                        <tr><td>DPIA support</td><td>Use the provider's information to carry out any required GDPR Data Protection Impact Assessment</td></tr>
                    </tbody>
                </table>

                <p>Public bodies must additionally conduct a <strong>Fundamental Rights Impact Assessment</strong> under Article 27 before first use (see Course 1, Module 1.4).</p>

                <h3>When a Deployer Becomes a Provider (Article 25)</h3>
                <p>A deployer, distributor, or importer is treated as a provider - taking on the full provider obligations - if it:</p>
                <ul>
                    <li>puts its own name or trademark on a high-risk system already on the market;</li>
                    <li>makes a <strong>substantial modification</strong> to a high-risk system such that it remains high-risk; or</li>
                    <li>modifies the intended purpose of a system that was not high-risk in a way that makes it high-risk.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Why This Matters for Agencies</div>
                    <p>An agency that takes a vendor's general-purpose tool and repurposes it to score benefit applicants, or significantly retrains a procured high-risk model, may become the <em>provider</em> - and inherit obligations for risk management, technical documentation, conformity assessment, and CE marking. Assess role changes before modifying or repurposing any procured AI system.</p>
                </div>`
            },
            {
                title: 'Conformity Assessment, Standards, and the EU Database',
                content: `<p>Before a high-risk system can be placed on the market or put into service, its provider must demonstrate that it meets the Act's requirements.</p>

                <h3>The Compliance Chain</h3>
                <ol>
                    <li><strong>Meet the Chapter III, Section 2 requirements</strong> (Articles 8-15): risk management, data governance, technical documentation, record-keeping, transparency, human oversight, and accuracy/robustness/cybersecurity.</li>
                    <li><strong>Operate a quality management system</strong> (Article 17).</li>
                    <li><strong>Undergo conformity assessment</strong> (Article 43). For most Annex III systems this is an internal-control procedure performed by the provider; certain biometric systems require assessment by an independent notified body. Systems under Annex I follow the conformity route of their sectoral product legislation.</li>
                    <li><strong>Draw up an EU declaration of conformity</strong> (Article 47) and <strong>affix the CE marking</strong> (Article 48).</li>
                    <li><strong>Register</strong> the system in the EU database (Article 49).</li>
                </ol>

                <h3>Harmonised Standards and the Presumption of Conformity</h3>
                <p>Under Article 40, systems complying with harmonised standards published in the Official Journal are presumed to conform with the requirements those standards cover. European standards bodies CEN and CENELEC (through Joint Technical Committee 21) are developing these standards. Their slow progress was a key reason for the 2026 postponement of high-risk obligations - and as of late 2026, providers should check the Official Journal for which harmonised standards, if any, have actually been cited before relying on a presumption of conformity. Where standards are lacking, Article 41 allows the Commission to adopt common specifications.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Deployer Due Diligence</div>
                    <p>When procuring a high-risk system, request the EU declaration of conformity, evidence of CE marking, the EU database registration, and the instructions for use. Absence of these after the applicable deadline is a serious compliance red flag.</p>
                </div>`
            },
            {
                title: 'Post-Market Monitoring and Serious Incident Reporting',
                content: `<p>Compliance does not end at launch. The Act requires continuous oversight of high-risk systems once they are in use.</p>

                <h3>Post-Market Monitoring (Article 72)</h3>
                <p>Providers must establish and document a post-market monitoring system proportionate to the risks, actively and systematically collecting and analyzing data on the system's performance throughout its lifetime, based on a post-market monitoring plan that forms part of the technical documentation.</p>

                <h3>Serious Incident Reporting (Article 73)</h3>
                <p>A "serious incident" includes an incident or malfunction leading to death or serious harm to health, serious and irreversible disruption of critical infrastructure, infringement of obligations protecting fundamental rights, or serious harm to property or the environment. Providers must report to the market surveillance authority:</p>
                <table class="content-table">
                    <thead>
                        <tr><th>Situation</th><th>Reporting Deadline</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>General rule</td><td>Immediately after establishing a causal link (or its reasonable likelihood), and no later than <strong>15 days</strong> after becoming aware</td></tr>
                        <tr><td>Widespread infringement or serious disruption of critical infrastructure</td><td>No later than <strong>2 days</strong></td></tr>
                        <tr><td>Death of a person</td><td>No later than <strong>10 days</strong></td></tr>
                    </tbody>
                </table>
                <p>Deployers that identify a serious incident must immediately inform the provider (Article 26(5)), and the relevant authorities where required.</p>

                <div class="info-box important">
                    <div class="info-box-title">Build the Reporting Path Before You Need It</div>
                    <p>A two-day deadline leaves no time to work out who reports, to whom, and with what information. Agencies should pre-agree incident triage criteria, a named reporting owner, and contact routes with each high-risk system's provider (see Course 4, Module 4.4).</p>
                </div>`
            },
            {
                title: 'Governance, Enforcement, and Penalties',
                content: `<h3>Who Enforces the Act</h3>
                <ul>
                    <li><strong>The AI Office</strong> (within the European Commission) supervises and enforces the GPAI model rules, and supports consistent application across the EU.</li>
                    <li><strong>National market surveillance authorities</strong> designated by each Member State enforce the rules on AI systems within their territory.</li>
                    <li><strong>The European AI Board</strong>, composed of Member State representatives, coordinates and advises.</li>
                    <li>A <strong>scientific panel of independent experts</strong> supports enforcement, including by alerting the AI Office to systemic risks from GPAI models.</li>
                    <li>The <strong>European Data Protection Supervisor</strong> acts as the authority for EU institutions, bodies, and agencies.</li>
                </ul>

                <h3>Administrative Fines (Article 99)</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Infringement</th><th>Maximum Fine</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Prohibited practices (Article 5)</td><td>EUR 35 million or 7% of total worldwide annual turnover, whichever is higher</td></tr>
                        <tr><td>Most other obligations (e.g., provider, deployer, transparency duties)</td><td>EUR 15 million or 3% of worldwide annual turnover</td></tr>
                        <tr><td>Supplying incorrect, incomplete, or misleading information to authorities</td><td>EUR 7.5 million or 1% of worldwide annual turnover</td></tr>
                    </tbody>
                </table>
                <p>For SMEs and start-ups, each cap is the <em>lower</em> of the two amounts. Fines on GPAI model providers are set separately under Article 101. Member States decide whether and to what extent fines apply to their own public authorities - so the exposure of a national agency depends on national implementing law, but its obligations under the Act apply regardless.</p>

                <div class="info-box warning">
                    <div class="info-box-title">Fines Are Not the Only Consequence</div>
                    <p>Authorities can also order corrective action, restrict or withdraw a system from the market, and - for public bodies - non-compliance can undermine the lawfulness of decisions made with the system, opening them to legal challenge by affected individuals.</p>
                </div>`
            },
            {
                title: 'General-Purpose AI Models and the GPAI Code of Practice',
                content: `<p>Since 2 August 2025, providers of general-purpose AI models have had specific obligations under Articles 53-55.</p>

                <h3>All GPAI Model Providers (Article 53)</h3>
                <ul>
                    <li>Maintain technical documentation of the model, including training and testing processes</li>
                    <li>Provide information and documentation to downstream providers integrating the model into their AI systems</li>
                    <li>Put in place a policy to comply with EU copyright law, including respecting text-and-data-mining opt-outs</li>
                    <li>Publish a sufficiently detailed summary of the content used for training, using the AI Office's template</li>
                </ul>

                <h3>GPAI Models with Systemic Risk (Article 55)</h3>
                <p>Models with high-impact capabilities - presumed where cumulative training compute exceeds 10<sup>25</sup> floating-point operations, or designated by the Commission - must additionally perform model evaluations including adversarial testing, assess and mitigate systemic risks, report serious incidents to the AI Office, and ensure adequate cybersecurity.</p>

                <h3>The GPAI Code of Practice</h3>
                <p>Published in July 2025 and assessed as adequate by the Commission and the AI Board, the voluntary Code of Practice gives providers a recognized way to demonstrate compliance. It has three chapters: <strong>Transparency</strong> (including a model documentation form), <strong>Copyright</strong>, and <strong>Safety and Security</strong> (applicable only to systemic-risk models). Most major model providers have signed all or part of it.</p>

                <div class="info-box tip">
                    <div class="info-box-title">What This Means for Government Buyers</div>
                    <p>When procuring products built on foundation models, ask which model underlies the product, whether its provider has signed the Code of Practice, and request the downstream documentation Article 53 requires the provider to make available. This documentation directly supports your own deployer risk assessment.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Under the EU AI Act, an AI system used to determine eligibility for social benefits would be classified as:',
                    options: ['Minimal Risk', 'Limited Risk', 'High-Risk', 'Unacceptable Risk'],
                    correct: 2,
                    explanation: 'Systems that determine access to essential public services like benefits are classified as high-risk under the EU AI Act.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which of the following is a prohibited AI practice under the EU AI Act?',
                    options: [
                        'Using AI for weather prediction',
                        'Using AI for social scoring by public authorities',
                        'Using AI for spam filtering',
                        'Using AI for document translation'
                    ],
                    correct: 1,
                    explanation: 'Social scoring leading to detrimental or disproportionate treatment is prohibited under Article 5 - whether carried out by public authorities or private actors.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An Annex III system ranks benefit applicants by predicted fraud risk based on their personal characteristics. Can the provider rely on the Article 6(3) filter to classify it as not high-risk?',
                    options: [
                        'Yes - any system can opt out of high-risk status',
                        'No - a system that performs profiling of natural persons is always considered high-risk',
                        'Yes - provided a human reviews some of the cases',
                        'Only if the agency is outside the EU'
                    ],
                    correct: 1,
                    explanation: 'Article 6(3) states that an Annex III system performing profiling of natural persons is always high-risk, regardless of the filter conditions.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An agency buys a general-purpose AI tool and substantially retrains it to score housing applicants. Under Article 25, what is the likely consequence?',
                    options: [
                        'None - the original vendor remains solely responsible',
                        'The agency may be treated as the provider of a high-risk system and take on full provider obligations',
                        'The tool becomes exempt from the Act',
                        'Only the agency\'s data protection officer is affected'
                    ],
                    correct: 1,
                    explanation: 'Modifying a system\'s intended purpose so that it becomes high-risk, or substantially modifying a high-risk system, can make the deployer a provider under Article 25.'
                },
                {
                    type: 'multiple-choice',
                    question: 'A provider learns that its high-risk system caused a serious and irreversible disruption to critical infrastructure. What is the maximum reporting deadline under Article 73?',
                    options: ['2 days', '10 days', '15 days', '30 days'],
                    correct: 0,
                    explanation: 'Widespread infringements and serious disruption of critical infrastructure must be reported no later than 2 days after awareness; death within 10 days; other serious incidents within 15 days.'
                },
                {
                    type: 'free-text',
                    question: 'As of December 2026, a colleague says "the EU AI Act doesn\'t apply yet because it was delayed." Explain what is and is not currently in force.',
                    sampleAnswer: 'Only the high-risk system obligations were postponed - to 2 December 2027 for Annex III systems and 2 August 2028 for AI embedded in regulated products. Much of the Act already applies: the Article 5 prohibitions (since February 2025), GPAI model obligations and the governance and penalty provisions (since August 2025), and the general provisions including Article 50 transparency duties (since August 2026, with the machine-readable marking duty applying from 2 December 2026). The high-risk requirements are fixed in law with known deadlines, so agencies should be preparing for them now.'
                }
            ]
        }
    },
    'course-3-2': {
        title: 'NIST AI Risk Management Framework',
        sections: [
            {
                title: 'Overview of the NIST AI RMF',
                content: `<p>Published in January 2023 by the U.S. National Institute of Standards and Technology, the AI Risk Management Framework (AI RMF 1.0) is a voluntary framework for managing risks throughout the AI lifecycle. Unlike the EU AI Act, it carries no direct legal force - but it has become one of the most widely referenced AI governance frameworks globally, including by organizations outside the United States, because it is detailed, practical, and framework-agnostic.</p>

                <h3>Why It Matters Even Where It Isn't Mandatory</h3>
                <ul>
                    <li>Many procurement contracts and vendor questionnaires now reference NIST AI RMF alignment as an evidence baseline.</li>
                    <li>It maps cleanly onto other frameworks (ISO/IEC 42001, EU AI Act risk management requirements), making it a useful "Rosetta Stone" for organizations operating across jurisdictions.</li>
                    <li>Its outcome-focused structure works for organizations at any AI maturity level, from first pilot to enterprise-wide deployment.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Trustworthy AI Characteristics</div>
                    <p>The NIST AI RMF defines trustworthy AI as: valid and reliable, safe, secure and resilient, accountable and transparent, explainable and interpretable, privacy-enhanced, and fair with harmful bias managed. These characteristics underpin every function of the framework.</p>
                </div>`
            },
            {
                title: 'The Four Core Functions',
                content: `<p>The framework organizes AI risk management activities into four functions, intended to be applied continuously rather than sequentially.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Function</th><th>Purpose</th><th>Example Activities</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Govern</strong></td><td>Cultivate a culture of risk management and establish accountability structures</td><td>Policies, roles, risk tolerance statements, oversight committees</td></tr>
                        <tr><td><strong>Map</strong></td><td>Establish context and identify risks specific to the AI system and its use case</td><td>Documenting intended purpose, stakeholders, and potential impacts before development</td></tr>
                        <tr><td><strong>Measure</strong></td><td>Analyze and assess identified risks using appropriate methods</td><td>Fairness testing, robustness testing, performance benchmarking</td></tr>
                        <tr><td><strong>Manage</strong></td><td>Prioritize and act on risks based on their measured impact</td><td>Mitigation planning, monitoring, incident response, resource allocation</td></tr>
                    </tbody>
                </table>

                <p><strong>Govern</strong> is deliberately positioned as cross-cutting - it underpins and connects the other three functions rather than being a one-time first step.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Organizations often adopt Map-Measure-Manage as the technical risk assessment cycle for individual AI systems, while Govern operates at the organizational level, setting the policies and risk appetite that the other three functions operate within.</p>
                </div>`
            },
            {
                title: 'Beyond the Core: Profiles for Specific Contexts',
                content: `<p>NIST has extended the core AI RMF with "profiles" that apply the framework's functions to specific technologies and sectors, since generic guidance often needs translation for particular risk contexts.</p>

                <h3>The Generative AI Profile (NIST AI 600-1)</h3>
                <p>Published in mid-2024, this profile addresses risks specific to generative AI systems: confabulation ("hallucination"), data privacy in large training corpora, dangerous or violent content generation, intellectual property concerns, and the risk of over-reliance on generated content without verification.</p>

                <h3>Emerging Profiles</h3>
                <ul>
                    <li><strong>Cyber AI Profile (draft, NIST IR 8596):</strong> Addresses risks at the intersection of AI and cybersecurity, including AI-enabled attacks and securing AI systems themselves against compromise.</li>
                    <li><strong>Critical infrastructure profile work:</strong> Concept-stage guidance applying AI RMF functions to the heightened stakes of AI use in critical infrastructure sectors (energy, water, transportation).</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Stay Current</div>
                    <p>NIST guidance in this area continues to evolve rapidly. Treat this section as a snapshot rather than an exhaustive or permanent list, and check nist.gov/itl/ai-risk-management-framework directly before citing a specific document in a compliance filing.</p>
                </div>`
            },
            {
                title: 'Inside the Govern Function: Categories GOVERN 1-6',
                content: `<p>Each of the four functions is broken into numbered <strong>categories</strong>, and each category into more specific <strong>subcategories</strong> (e.g., GOVERN 1.1). Knowing the categories lets you read NIST-aligned policies, vendor attestations, and audit reports fluently.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Outcome</th><th>Example Evidence</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>GOVERN 1</strong></td><td>Policies, processes, procedures, and practices for mapping, measuring, and managing AI risk are in place, transparent, and implemented effectively</td><td>Approved AI policy; documented risk tolerance; AI system inventory</td></tr>
                        <tr><td><strong>GOVERN 2</strong></td><td>Accountability structures empower appropriate teams and individuals, who are responsible and trained</td><td>Named system owners; RACI charts; role-specific training records</td></tr>
                        <tr><td><strong>GOVERN 3</strong></td><td>Workforce diversity, equity, inclusion, and accessibility processes are prioritized in AI risk management</td><td>Diverse review panels; accessibility considered in design reviews</td></tr>
                        <tr><td><strong>GOVERN 4</strong></td><td>Organizational teams are committed to a culture that considers and communicates AI risk</td><td>Safe escalation channels; documented "critical thinking" practices</td></tr>
                        <tr><td><strong>GOVERN 5</strong></td><td>Processes exist for robust engagement with relevant AI actors</td><td>Mechanisms to collect and act on feedback from affected communities</td></tr>
                        <tr><td><strong>GOVERN 6</strong></td><td>Policies address AI risks and benefits arising from third-party software, data, and supply chain</td><td>Vendor due diligence; contractual audit rights (see Course 4)</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Note GOVERN 1.6</div>
                    <p>Subcategory GOVERN 1.6 calls for mechanisms to inventory AI systems, resourced according to organizational risk priorities. An AI inventory is the foundation of almost every other governance activity: you cannot assess, monitor, or report on systems you do not know you have.</p>
                </div>`
            },
            {
                title: 'Map, Measure, and Manage: The Full Category Structure',
                content: `<h3>MAP - Establish Context and Identify Risks</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Outcome</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>MAP 1</td><td>Context is established and understood (intended purpose, users, deployment setting, legal requirements)</td></tr>
                        <tr><td>MAP 2</td><td>Categorization of the AI system is performed (tasks, methods, knowledge limits)</td></tr>
                        <tr><td>MAP 3</td><td>AI capabilities, targeted usage, goals, and expected benefits and costs are understood against appropriate benchmarks</td></tr>
                        <tr><td>MAP 4</td><td>Risks and benefits are mapped for all components, including third-party software and data</td></tr>
                        <tr><td>MAP 5</td><td>Impacts to individuals, groups, communities, organizations, and society are characterized</td></tr>
                    </tbody>
                </table>

                <h3>MEASURE - Analyze and Assess</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Outcome</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>MEASURE 1</td><td>Appropriate methods and metrics are identified and applied</td></tr>
                        <tr><td>MEASURE 2</td><td>AI systems are evaluated for trustworthy characteristics (validity, safety, security, fairness, privacy, explainability, and more)</td></tr>
                        <tr><td>MEASURE 3</td><td>Mechanisms for tracking identified AI risks over time are in place</td></tr>
                        <tr><td>MEASURE 4</td><td>Feedback about the efficacy of measurement is gathered and assessed</td></tr>
                    </tbody>
                </table>

                <h3>MANAGE - Prioritize and Act</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Outcome</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>MANAGE 1</td><td>Risks identified through Map and Measure are prioritized, responded to, and managed (including the decision whether to proceed at all)</td></tr>
                        <tr><td>MANAGE 2</td><td>Strategies to maximize benefits and minimize negative impacts are planned, implemented, and documented with input from relevant AI actors</td></tr>
                        <tr><td>MANAGE 3</td><td>AI risks and benefits from third-party entities are managed</td></tr>
                        <tr><td>MANAGE 4</td><td>Risk treatments, including response, recovery, and communication plans, are documented and monitored regularly</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">MANAGE 1 Includes "Don't Deploy"</div>
                    <p>A frequently overlooked point: MANAGE 1 explicitly contemplates a determination of whether the AI system achieves its intended purpose and whether development or deployment should proceed. Declining to deploy is a legitimate - sometimes the correct - risk management outcome.</p>
                </div>`
            },
            {
                title: 'Putting the Framework to Work: Playbook, Profiles, and Crosswalks',
                content: `<p>The AI RMF is intentionally outcome-focused; it says <em>what</em> to achieve, not exactly <em>how</em>. NIST provides companion resources that make it actionable.</p>

                <h3>The AI RMF Playbook</h3>
                <p>An online companion listing suggested actions, documentation, and references for every subcategory. Teams typically use it to translate an outcome like "MEASURE 2.11: fairness and bias are evaluated" into concrete tasks.</p>

                <h3>Profiles: Current State vs. Target State</h3>
                <p>A <strong>profile</strong> applies the framework to a specific context. Organizations build:</p>
                <ul>
                    <li>a <strong>Current Profile</strong> describing which outcomes they achieve today;</li>
                    <li>a <strong>Target Profile</strong> describing the outcomes they need given their risk tolerance and obligations; and</li>
                    <li>a prioritized plan to close the gap.</li>
                </ul>
                <p>Use-case profiles (for example, for benefits administration or hiring) and cross-sectoral profiles (such as the Generative AI Profile) adapt the framework to particular settings.</p>

                <h3>Crosswalks</h3>
                <p>NIST and others publish crosswalks mapping AI RMF categories to ISO/IEC 42001, the EU AI Act, and the OECD Principles. These let an organization implement one integrated control set and show compliance across multiple frameworks, rather than running parallel programs.</p>

                <div class="info-box example">
                    <div class="info-box-title">Worked Example</div>
                    <p>An agency's current profile shows it meets MAP 1 (context documented) but not MEASURE 2.11 (no subgroup fairness testing) or GOVERN 1.6 (no AI inventory). Its target profile, driven by an upcoming high-risk deployment, requires all three. The resulting plan prioritizes building the inventory first, because every other activity depends on knowing what systems exist.</p>
                </div>`
            },
            {
                title: 'US Federal Agencies: OMB Requirements and the Institutional Landscape',
                content: `<p>For US federal agencies, AI governance is not voluntary. Office of Management and Budget (OMB) memoranda set binding requirements, and they reference NIST practices heavily.</p>

                <h3>OMB Memorandum M-25-21 (April 2025)</h3>
                <p>"Accelerating Federal Use of AI through Innovation, Governance, and Public Trust" replaced the earlier M-24-10. Key requirements include:</p>
                <ul>
                    <li>Each agency designates a <strong>Chief AI Officer</strong> and maintains an AI governance board (for larger agencies).</li>
                    <li>Agencies publish AI strategies and maintain public <strong>AI use case inventories</strong>.</li>
                    <li>For <strong>"high-impact AI"</strong> - AI whose output serves as a principal basis for decisions with legal, material, binding, or significant effects on rights or safety - agencies must implement minimum risk management practices, including pre-deployment testing, AI impact assessments, ongoing monitoring, human oversight and intervention, and offering remedies or appeals. Non-compliant high-impact AI must be discontinued until it complies.</li>
                </ul>
                <p>A companion memorandum, <strong>M-25-22</strong>, addresses efficient and responsible acquisition of AI by federal agencies.</p>

                <h3>Institutional Changes</h3>
                <ul>
                    <li>In June 2025, the US AI Safety Institute at NIST was reorganized as the <strong>Center for AI Standards and Innovation (CAISI)</strong>, with an emphasis on standards, voluntary industry agreements, and security-related evaluation.</li>
                    <li>In May 2026, the associated industry consortium was renamed the <strong>NIST AI Consortium</strong>.</li>
                    <li>The AI RMF itself remains at version 1.0; NIST has extended it through profiles rather than a full revision.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Relevance Outside the US Federal Government</div>
                    <p>Even for non-federal or non-US organizations, OMB's "high-impact AI" minimum practices are a useful, concrete benchmark for what a government considers the floor of responsible practice for rights- and safety-affecting AI.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Which NIST AI RMF function is described as cross-cutting, underpinning the other three rather than being a one-time first step?',
                    options: ['Map', 'Measure', 'Manage', 'Govern'],
                    correct: 3,
                    explanation: 'Govern establishes the culture, policies, and accountability structures that the Map, Measure, and Manage functions operate within on an ongoing basis.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Unlike the EU AI Act, the NIST AI RMF is:',
                    options: [
                        'Legally binding only in the United States',
                        'A voluntary framework with no direct legal force, though widely referenced in procurement and other frameworks',
                        'Mandatory for all AI systems sold internationally',
                        'Only applicable to generative AI systems'
                    ],
                    correct: 1,
                    explanation: 'The NIST AI RMF is voluntary and carries no direct legal force, but has become a widely referenced practical baseline, including in procurement requirements and cross-framework mapping.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which NIST AI RMF category addresses risks arising from third-party software, data, and supply chains at the policy level?',
                    options: ['GOVERN 6', 'MAP 1', 'MEASURE 4', 'MANAGE 2'],
                    correct: 0,
                    explanation: 'GOVERN 6 requires policies and procedures to address AI risks and benefits from third-party software, data, and supply chain issues. MAP 4 and MANAGE 3 address third-party risk at the system level.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In the NIST AI RMF, what is the purpose of comparing a "Current Profile" with a "Target Profile"?',
                    options: [
                        'To certify the organization against ISO/IEC 42001',
                        'To identify the gap between outcomes achieved today and those required, and prioritize actions to close it',
                        'To calculate regulatory fines',
                        'To replace the need for risk assessment'
                    ],
                    correct: 1,
                    explanation: 'Profiles describe current and desired states of AI risk management; the gap between them drives a prioritized improvement plan.'
                },
                {
                    type: 'free-text',
                    question: 'Under OMB M-25-21, what makes an AI use case "high-impact," and name three minimum practices required for such systems.',
                    sampleAnswer: 'AI is high-impact when its output serves as a principal basis for decisions or actions with legal, material, binding, or significant effects on individuals\' rights or safety. Required minimum practices include pre-deployment testing, an AI impact assessment, ongoing monitoring, human oversight and intervention capability, and providing remedies or appeals for affected people. A high-impact use case that cannot meet these practices must be discontinued until it does.'
                }
            ]
        }
    },
    'course-3-3': {
        title: 'Data Protection & AI',
        sections: [
            {
                title: 'GDPR and AI: Key Intersections',
                content: `<p>The General Data Protection Regulation (GDPR) predates most AI-specific legislation but applies directly whenever an AI system processes personal data - which is true of the large majority of consequential government AI systems.</p>

                <h3>Key GDPR Requirements for AI Systems</h3>
                <ul>
                    <li><strong>Lawful basis:</strong> Every use of personal data in training or operating an AI system needs an identified legal basis (such as consent, legal obligation, or public task) - "we already had the data" is not sufficient justification for a new AI use.</li>
                    <li><strong>Article 22 - automated decision-making:</strong> Individuals have the right not to be subject to a decision based solely on automated processing that produces legal or similarly significant effects, subject to limited exceptions, and have a right to meaningful information about the logic involved plus the ability to contest the decision.</li>
                    <li><strong>Data Protection Impact Assessments (DPIAs):</strong> Required before processing likely to result in high risk to individuals' rights - most consequential public-sector AI systems meet this threshold.</li>
                    <li><strong>Data subject rights:</strong> Access, rectification, and erasure rights apply to data used in AI systems, which raises hard technical questions about how to honor an erasure request against an already-trained model.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">"Solely Automated" Is a Narrower Category Than It Sounds</div>
                    <p>Article 22's strongest protections apply to decisions made <em>without meaningful human involvement</em>. A human reviewer who merely rubber-stamps an AI recommendation without genuine engagement may not satisfy the "meaningful human involvement" test - see the Human Oversight Design module in Course 4 for what genuine human review requires.</p>
                </div>`
            },
            {
                title: 'Applying Core Data Protection Principles to AI',
                content: `<p>GDPR's foundational principles translate into specific engineering and governance obligations when applied to AI systems.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Principle</th><th>AI-Specific Application</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Purpose limitation</td><td>Data collected for one program (e.g., benefits administration) cannot be repurposed for a new AI use (e.g., fraud risk scoring) without a fresh legal basis</td></tr>
                        <tr><td>Data minimization</td><td>Training sets should exclude fields not genuinely needed for the model's purpose, even if convenient to include "in case they're useful"</td></tr>
                        <tr><td>Accuracy</td><td>Extends to the accuracy of the model's inferences about individuals, not just the underlying stored data</td></tr>
                        <tr><td>Storage limitation</td><td>Training data and model artifacts need defined retention schedules, not indefinite retention</td></tr>
                        <tr><td>Accountability</td><td>Organizations must be able to demonstrate compliance, not merely assert it - documentation is not optional</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Involve your data protection officer or privacy team at the design stage of an AI project, not just before launch. Retrofitting purpose limitation or data minimization into an already-trained model is far more costly than designing for it from the outset.</p>
                </div>`
            },
            {
                title: 'A Global Patchwork of Data Protection Regimes',
                content: `<p>GDPR is the most detailed and influential data protection regime, but it is far from the only one relevant to AI governance. Organizations operating across jurisdictions must navigate an increasingly complex patchwork.</p>

                <ul>
                    <li><strong>Sector-specific US privacy law:</strong> The United States has no single federal equivalent to GDPR; instead, sector-specific laws (health data, financial data) and a growing set of state privacy and AI-specific statutes apply, covered in depth in the Global Regulatory Landscape module.</li>
                    <li><strong>UK GDPR:</strong> A near-identical regime to EU GDPR following Brexit, with the UK Information Commissioner's Office issuing its own AI-specific guidance.</li>
                    <li><strong>Emerging AI-specific data provisions:</strong> Newer AI laws increasingly embed their own data-related obligations (such as training data transparency requirements) alongside, rather than replacing, general data protection law.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Don't Assume One Regime Covers Everything</div>
                    <p>An AI system built for a single national deployment can still trigger foreign data protection obligations - for example, if it processes data belonging to residents of another jurisdiction, or if a cloud vendor stores or processes data across borders. Map data flows carefully rather than assuming your home jurisdiction's law is the only one that applies.</p>
                </div>`
            },
            {
                title: 'Choosing a Lawful Basis Under GDPR Article 6',
                content: `<p>Every processing operation in an AI system's lifecycle - collecting training data, training, validating, and using the model on live cases - needs a lawful basis under Article 6(1). The six bases are: consent, contract, legal obligation, vital interests, public task, and legitimate interests.</p>

                <h3>The Bases That Matter Most for Government</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Basis</th><th>Relevance to Public-Sector AI</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Public task</strong> - Art. 6(1)(e)</td><td>The usual basis for agencies. Under Art. 6(3) the task must be laid down in law, and the processing must be necessary and proportionate to it. "Necessary" is a real test: if the task can reasonably be performed without the AI processing, the basis may not hold.</td></tr>
                        <tr><td><strong>Legal obligation</strong> - Art. 6(1)(c)</td><td>Applies where a specific law requires the processing.</td></tr>
                        <tr><td><strong>Legitimate interests</strong> - Art. 6(1)(f)</td><td>Expressly <em>not available</em> to public authorities for processing carried out in performance of their tasks.</td></tr>
                        <tr><td><strong>Consent</strong> - Art. 6(1)(a)</td><td>Generally unsuitable where there is a clear imbalance of power between citizen and authority (Recital 43), since consent must be freely given.</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Separate Purposes, Separate Assessments</div>
                    <p>Training a model and using it to make decisions are different processing purposes. An agency may have a clear public-task basis for deciding benefit claims, but must still assess separately whether using historical claim files to <em>train</em> a model is necessary for that task and compatible with the purpose for which the data was originally collected (Art. 6(4)).</p>
                </div>`
            },
            {
                title: 'Special Category Data and the AI Act\'s Bias-Detection Exception',
                content: `<p>GDPR Article 9 prohibits processing "special categories" of personal data unless a specific exception applies. These categories are: racial or ethnic origin, political opinions, religious or philosophical beliefs, trade union membership, genetic data, biometric data used for identification, health data, and data concerning sex life or sexual orientation.</p>

                <h3>The Inference Problem</h3>
                <p>AI systems can <em>infer</em> special category information from seemingly ordinary data - for example, predicting health conditions from purchasing patterns, or ethnicity from names and postcodes. Regulators and courts increasingly treat such inferences as special category data in their own right, so a model that infers sensitive characteristics may bring Article 9 into play even if no sensitive data was collected directly.</p>

                <h3>The Bias Paradox and EU AI Act Article 10(5)</h3>
                <p>To check whether a system discriminates by ethnicity, you generally need ethnicity data - which Article 9 restricts. The AI Act addresses this: to the extent <strong>strictly necessary for detecting and correcting bias</strong> in high-risk AI systems, providers may exceptionally process special category data, subject to safeguards including:</p>
                <ul>
                    <li>bias detection cannot be effectively achieved with other data, including synthetic or anonymized data;</li>
                    <li>technical limits on re-use, plus state-of-the-art security and privacy measures such as pseudonymization;</li>
                    <li>strict access controls and documentation of who can access the data;</li>
                    <li>no transfer to third parties; and</li>
                    <li>deletion once the bias has been corrected or the retention period ends, with records explaining why the processing was strictly necessary.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Narrow and Documented</div>
                    <p>Article 10(5) is not a general license to collect sensitive data. It must be strictly necessary, used only for bias detection and correction, and documented. Treat any use as requiring legal sign-off and a recorded justification.</p>
                </div>`
            },
            {
                title: 'Conducting a DPIA for an AI System (Articles 35-36)',
                content: `<p>A Data Protection Impact Assessment is mandatory where processing is likely to result in a high risk to individuals' rights and freedoms. Article 35(3) names three cases that always require one, the first of which captures most consequential public-sector AI: <strong>systematic and extensive evaluation of personal aspects based on automated processing, including profiling, on which decisions producing legal or similarly significant effects are based.</strong></p>

                <h3>Minimum Contents (Article 35(7))</h3>
                <ol>
                    <li>A systematic description of the processing and its purposes</li>
                    <li>An assessment of the necessity and proportionality of the processing</li>
                    <li>An assessment of the risks to the rights and freedoms of data subjects</li>
                    <li>The measures envisaged to address those risks, including safeguards and security measures</li>
                </ol>

                <h3>AI-Specific Questions a Good DPIA Should Answer</h3>
                <ul>
                    <li>What data is used for training versus operation, and is each use lawful and compatible?</li>
                    <li>Could the model memorize or leak personal data, or infer special category data?</li>
                    <li>What is the error rate, and what happens to people who are wrongly assessed?</li>
                    <li>How will individuals exercise access, rectification, objection, and erasure rights - including against the model itself?</li>
                    <li>Is the human review genuine enough to take decisions outside "solely automated" Article 22 territory?</li>
                </ul>

                <h3>Prior Consultation (Article 36)</h3>
                <p>If the DPIA concludes that high risk remains after mitigation, the controller must consult the supervisory authority before processing begins.</p>

                <div class="info-box tip">
                    <div class="info-box-title">DPIA and FRIA Together</div>
                    <p>For public bodies deploying high-risk AI, the EU AI Act's Fundamental Rights Impact Assessment (Article 27) is designed to <em>complement</em> the DPIA, not duplicate it. Where a DPIA already covers some FRIA elements, the FRIA builds on it. Running them as a single coordinated exercise saves effort and produces a more coherent risk picture.</p>
                </div>`
            },
            {
                title: 'Automated Decisions in the Courts: The SCHUFA Judgment',
                content: `<p>The Court of Justice of the EU has significantly clarified how far Article 22 reaches.</p>

                <h3>Case C-634/21, <em>SCHUFA Holding (Scoring)</em> (December 2023)</h3>
                <p>A German credit reference agency produced probability scores of individuals' creditworthiness, which banks then used to decide on loans. The agency argued it made no "decision" - the bank did. The Court disagreed: generating a probability value constitutes an automated individual decision under Article 22 where a third party <strong>draws strongly on</strong> that value to establish, implement, or terminate a contractual relationship with the person.</p>

                <h3>Implications for Government AI</h3>
                <ul>
                    <li><strong>Upstream scoring is not a safe harbor.</strong> A risk score produced by one unit or vendor and relied on heavily by another can itself fall within Article 22.</li>
                    <li><strong>"A human signs off" is not enough.</strong> If the human decision-maker draws strongly on the score in practice, the protections apply.</li>
                    <li><strong>Article 22(3) safeguards follow:</strong> the right to obtain human intervention, to express one's point of view, and to contest the decision - plus the explanation duties clarified in Case C-203/22 (see Course 2, Module 2.3).</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Jurisdictional Divergence</div>
                    <p>The UK's Data (Use and Access) Act 2025 reformed its version of Article 22, permitting automated decision-making more broadly provided safeguards are in place, while keeping tighter limits where special category data is involved. Organizations operating in both the EU and UK should not assume identical automated-decision rules (see Module 3.4).</p>
                </div>`
            },
            {
                title: 'International Data Transfers When Using AI Services',
                content: `<p>Many AI tools - hosted models, APIs, cloud machine-learning platforms - process data outside the country where it was collected. Under GDPR Chapter V, personal data may only be transferred outside the European Economic Area where an appropriate transfer mechanism exists.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Mechanism</th><th>How It Works</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Adequacy decision (Art. 45)</td><td>The Commission recognizes a country's protection as essentially equivalent. The EU-US Data Privacy Framework (adequacy decision of July 2023) covers transfers to US organizations that self-certify; a legal challenge to it was dismissed by the EU General Court in September 2025.</td></tr>
                        <tr><td>Standard Contractual Clauses (Art. 46)</td><td>Commission-approved contract terms, accompanied by a transfer impact assessment of the destination country's laws.</td></tr>
                        <tr><td>Binding Corporate Rules (Art. 47)</td><td>Approved intra-group rules for multinational organizations.</td></tr>
                    </tbody>
                </table>

                <h3>Practical Questions for Any AI Service</h3>
                <ul>
                    <li>Where is data processed and stored, including for logging, abuse monitoring, and support?</li>
                    <li>Which sub-processors are involved, and in which countries?</li>
                    <li>Which transfer mechanism applies, and is it documented in the contract?</li>
                    <li>Can processing be restricted to a specific region if required?</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Check the Whole Chain</div>
                    <p>An AI application vendor may be based in your country while the underlying foundation model is hosted elsewhere. Transfer analysis must follow the data through every layer of the AI supply chain, not stop at the vendor you signed with.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Under GDPR Article 22, individuals have the right not to be subject to a decision based solely on automated processing when the decision:',
                    options: [
                        'Involves any use of AI whatsoever',
                        'Produces legal or similarly significant effects on them, subject to limited exceptions',
                        'Is made by a private company rather than government',
                        'Costs the organization more than a specified threshold'
                    ],
                    correct: 1,
                    explanation: 'Article 22 protections apply specifically to solely automated decisions with legal or similarly significant effects, such as benefit denials or employment decisions.'
                },
                {
                    type: 'free-text',
                    question: 'Why might a human reviewer who "rubber-stamps" AI recommendations fail to satisfy GDPR\'s requirement for meaningful human involvement?',
                    sampleAnswer: 'Article 22\'s protections against solely automated decisions require genuine human engagement with the decision, not just nominal sign-off. A reviewer who habitually approves AI recommendations without independently evaluating the case - often due to automation bias or time pressure - is not exercising meaningful oversight, which means the decision remains effectively "solely automated" in substance even though a human technically clicked approve.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which GDPR lawful basis is generally NOT available to a public authority for processing carried out in performance of its tasks?',
                    options: ['Public task', 'Legal obligation', 'Legitimate interests', 'Vital interests'],
                    correct: 2,
                    explanation: 'Article 6(1) states that legitimate interests does not apply to processing carried out by public authorities in the performance of their tasks; public task is usually the appropriate basis.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In the SCHUFA judgment (C-634/21), what did the CJEU decide about a credit agency\'s probability score?',
                    options: [
                        'It is never covered by Article 22 because a bank makes the final decision',
                        'Generating the score is an automated decision under Article 22 where a third party draws strongly on it to make its decision',
                        'Credit scores are banned under GDPR',
                        'Scores are only regulated if they use special category data'
                    ],
                    correct: 1,
                    explanation: 'The Court held that producing the score itself falls within Article 22 when the downstream decision-maker relies strongly on it - so upstream scoring is not a safe harbor.'
                },
                {
                    type: 'free-text',
                    question: 'An agency wants to test its eligibility model for ethnic bias but does not hold ethnicity data. Explain the legal tension and how the EU AI Act addresses it.',
                    sampleAnswer: 'Detecting ethnic bias generally requires ethnicity data, but ethnicity is special category data whose processing GDPR Article 9 prohibits unless an exception applies. For high-risk AI systems, EU AI Act Article 10(5) allows providers to exceptionally process special category data to the extent strictly necessary for detecting and correcting bias, where this cannot be achieved with other data such as synthetic or anonymized data, and subject to safeguards: pseudonymization and security measures, strict access controls, no onward transfer, deletion once the bias is corrected, and documentation of why the processing was strictly necessary.'
                }
            ]
        }
    },
    'course-3-4': {
        title: 'Global Regulatory Landscape',
        sections: [
            {
                title: 'The United States: A Shifting Federal Approach',
                content: `<p>US federal AI policy has changed direction sharply since 2023. Government professionals working with US vendors, data, or operations need to track the current posture rather than relying on older reference material - including much material published before 2025.</p>

                <h3>Timeline of Federal Policy</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Date</th><th>Development</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>October 2023</td><td>Executive Order 14110, "Safe, Secure, and Trustworthy AI," establishes reporting and safety-testing expectations for advanced models</td></tr>
                        <tr><td>20 January 2025</td><td>EO 14110 rescinded on the new administration's first day</td></tr>
                        <tr><td>23 January 2025</td><td>"Removing Barriers to American Leadership in AI" reorients policy toward reducing regulatory barriers to AI development</td></tr>
                        <tr><td>April 2025</td><td>OMB memoranda M-25-21 (federal AI use and governance) and M-25-22 (AI acquisition) set binding requirements for federal agencies, including minimum practices for "high-impact AI" (see Module 3.2)</td></tr>
                        <tr><td>July 2025</td><td>"America's AI Action Plan" published, accompanied by executive orders on federal procurement of AI models, data center permitting, and export of US AI technology</td></tr>
                        <tr><td>December 2025</td><td>Executive order establishing a Department of Justice AI Litigation Task Force to challenge state AI laws viewed as conflicting with federal policy (active from January 2026)</td></tr>
                        <tr><td>June 2026</td><td>Executive order "Promoting Advanced AI Innovation and Security" establishes voluntary pre-release federal evaluation of advanced models, bars agencies from imposing licensing or pre-clearance requirements on AI products, and creates an AI cybersecurity clearinghouse</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">No Federal Preemption Statute</div>
                    <p>Despite the stated goal of a unified national approach, no federal statute preempting state AI laws exists as of December 2026. A 2025 attempt to attach a ten-year moratorium on state AI regulation to a broader federal bill was stripped out by a 99-1 Senate vote. Federal pressure on state laws is currently being pursued through litigation and executive action, not legislation - so state law remains the primary source of binding AI-specific obligations in the US, alongside existing federal anti-discrimination, consumer protection, and sector-specific law, which continue to apply to AI.</p>
                </div>`
            },
            {
                title: 'US State and Local Laws: An Active, Fragmented Patchwork',
                content: `<p>With no comprehensive federal AI statute, states and cities have become the primary source of binding AI-specific rules - and the picture changes month to month.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Jurisdiction</th><th>Law</th><th>Key Requirements</th><th>Status (Dec 2026)</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Colorado</td><td>SB 26-189 (replacing the 2024 Colorado AI Act)</td><td>Narrower than the original: focuses on transparency and disclosure; drops the original's broad risk-management and impact-assessment mandates; Attorney General enforcement only</td><td>Signed 14 May 2026; effective 1 January 2027. The original Act was challenged in federal court with DOJ intervention in 2026 - check the current litigation status before relying on Colorado obligations.</td></tr>
                        <tr><td>Texas</td><td>Texas Responsible AI Governance Act (TRAIGA)</td><td>Prohibits developing or deploying AI with intent to unlawfully discriminate or to cause certain harms; requires government agencies to disclose to consumers when they are interacting with AI; creates a regulatory sandbox and AI council; Attorney General enforcement</td><td>In force since 1 January 2026</td></tr>
                        <tr><td>California</td><td>SB 53, Transparency in Frontier AI Act</td><td>Large frontier model developers must publish safety frameworks and transparency reports, report critical safety incidents to the state, and protect whistleblowers</td><td>In force since 1 January 2026</td></tr>
                        <tr><td>California</td><td>AB 2013</td><td>Developers of generative AI systems must publish documentation about training data</td><td>In force since 1 January 2026</td></tr>
                        <tr><td>California</td><td>SB 942, AI Transparency Act (as amended by AB 853)</td><td>Covered providers must offer AI-content detection tools and embed disclosures in AI-generated content</td><td>Applicable from 2 August 2026</td></tr>
                        <tr><td>California</td><td>Civil Rights Council employment regulations; CPPA automated decision-making technology (ADMT) regulations</td><td>Apply anti-discrimination law explicitly to automated decision systems in employment; require notices, opt-out rights, and risk assessments for significant ADMT decisions</td><td>Employment rules in force since October 2025; ADMT obligations phase in from 1 January 2027</td></tr>
                        <tr><td>Illinois</td><td>Human Rights Act amendment (HB 3773)</td><td>Prohibits employers using AI in ways that discriminate against protected classes, and requires notice of AI use in employment decisions</td><td>In force since 1 January 2026</td></tr>
                        <tr><td>New York City</td><td>Local Law 144</td><td>Automated employment decision tools require an annual independent bias audit, public summary of results, and candidate notice</td><td>Enforced since July 2023</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Practical Implication</div>
                    <p>Organizations operating across US states cannot rely on a single compliance posture. Track each jurisdiction where a system is deployed or where affected individuals reside, and expect frequent change: state AI legislation, federal challenges to it, and court rulings are among the fastest-moving areas of the field. Note that employment is the domain with the densest existing rules, so HR-related AI deserves particular care.</p>
                </div>`
            },
            {
                title: 'The United Kingdom: Principles Through Existing Regulators',
                content: `<p>The UK has chosen not to enact a single horizontal AI statute comparable to the EU AI Act. Instead, it applies a principles-based approach through existing sectoral regulators.</p>

                <h3>The Five Cross-Sectoral Principles</h3>
                <p>Set out in the government's 2023 "pro-innovation" white paper and implemented by regulators such as the Information Commissioner's Office, Financial Conduct Authority, and Competition and Markets Authority within their existing remits:</p>
                <ol>
                    <li>Safety, security, and robustness</li>
                    <li>Appropriate transparency and explainability</li>
                    <li>Fairness</li>
                    <li>Accountability and governance</li>
                    <li>Contestability and redress</li>
                </ol>

                <h3>Key Developments</h3>
                <ul>
                    <li><strong>AI Opportunities Action Plan (January 2025):</strong> prioritizes AI adoption and infrastructure across the economy and public services.</li>
                    <li><strong>AI Security Institute (renamed February 2025):</strong> refocused on security risks such as cyber misuse and serious crime.</li>
                    <li><strong>Data (Use and Access) Act 2025:</strong> reformed UK GDPR's automated decision-making rules, permitting automated decisions more broadly provided safeguards (information, the ability to make representations, human intervention, and contestation) are in place, with stricter limits for special category data.</li>
                    <li><strong>Algorithmic Transparency Recording Standard (ATRS):</strong> central government departments are required to publish records describing the algorithmic tools they use in decision-making - a model of public-sector transparency other governments can adapt.</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">For Public-Sector Readers</div>
                    <p>The ATRS template is publicly available and is a practical starting point for any government wanting a consistent format for publishing information about its algorithmic tools, regardless of jurisdiction.</p>
                </div>`
            },
            {
                title: 'Asia-Pacific and the Americas',
                content: `<table class="content-table">
                    <thead>
                        <tr><th>Jurisdiction</th><th>Approach and Key Instruments</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>China</strong></td><td>Targeted, binding regulations by technology: algorithm recommendation rules and a public algorithm registry; deep synthesis rules; Interim Measures for Generative AI Services (2023); mandatory Measures for Labeling AI-Generated Synthetic Content (in force since September 2025); amendments to the Cybersecurity Law effective January 2026 adding AI-related security provisions.</td></tr>
                        <tr><td><strong>South Korea</strong></td><td>The AI Basic Act (Framework Act on AI), in force since January 2026 - the second comprehensive AI law after the EU's. It imposes obligations for "high-impact" AI and generative AI, including risk management, transparency and labeling, and a domestic representative requirement for some foreign providers.</td></tr>
                        <tr><td><strong>Japan</strong></td><td>The AI Promotion Act (2025): a light-touch, promotion-oriented framework establishing a government AI strategy headquarters and relying on guidance and cooperation rather than penalties.</td></tr>
                        <tr><td><strong>Singapore</strong></td><td>Voluntary but influential frameworks: the Model AI Governance Framework, a Generative AI framework (2024), the AI Verify testing toolkit, and the world's first government framework for agentic AI (2026).</td></tr>
                        <tr><td><strong>Canada</strong></td><td>The proposed Artificial Intelligence and Data Act lapsed when Parliament was prorogued in January 2025. For government use, the federal Directive on Automated Decision-Making remains binding, requiring an Algorithmic Impact Assessment scaled to impact level.</td></tr>
                        <tr><td><strong>Brazil</strong></td><td>A comprehensive, risk-based AI bill (PL 2338/2023), modeled partly on the EU approach, passed the Senate in December 2024 and continues through the legislative process.</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Three Broad Models</div>
                    <p>Globally, jurisdictions fall roughly into three models: <strong>comprehensive risk-based statutes</strong> (EU, South Korea, proposed in Brazil); <strong>targeted technology-specific rules</strong> (China, many US states); and <strong>principles-based or promotional approaches through existing regulators and voluntary frameworks</strong> (UK, Japan, Singapore, US federal level). Recognizing which model a jurisdiction follows tells you where to look for obligations.</p>
                </div>`
            },
            {
                title: 'International Treaties and Coordination',
                content: `<h3>Council of Europe Framework Convention on AI</h3>
                <p>Adopted in May 2024 and opened for signature in September 2024, the Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law is the <strong>first legally binding international treaty on AI</strong>. Its signatories include the EU, the UK, the US, and numerous other states. It requires parties to ensure AI activities respect human rights, democracy, and the rule of law, with obligations around transparency, accountability, non-discrimination, privacy, and access to remedies - applying fully to public authorities. It enters into force once the required number of ratifications is reached; check its current ratification status for a given country.</p>

                <h3>G7 Hiroshima AI Process</h3>
                <p>The G7's International Guiding Principles and Code of Conduct for organizations developing advanced AI systems (October 2023) are supported by an OECD-hosted reporting framework, through which participating companies publish reports on their risk-management practices.</p>

                <h3>United Nations</h3>
                <ul>
                    <li>The <strong>Global Digital Compact</strong> (September 2024) included commitments on AI governance.</li>
                    <li>In 2025 the UN General Assembly established an <strong>Independent International Scientific Panel on AI</strong> and a <strong>Global Dialogue on AI Governance</strong>.</li>
                </ul>

                <h3>The Summit Series</h3>
                <p>The international AI summits have progressed from Bletchley Park (2023) and Seoul (2024) to the Paris AI Action Summit (February 2025), which shifted emphasis from "safety" toward adoption and economic opportunity, and the India AI Impact Summit (2026), the first hosted in the Global South.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Why International Instruments Matter to Agencies</div>
                    <p>Even where not directly enforceable against an agency, ratified treaties shape national law, and international codes shape vendor practice. A vendor's published Hiroshima Process report, for example, can be useful evidence during procurement due diligence.</p>
                </div>`
            },
            {
                title: 'Agentic AI Governance: The Newest Frontier',
                content: `<p>Autonomous AI "agents" that plan multi-step tasks, use tools, and take actions with limited human intervention introduce risks that earlier frameworks - written when AI systems mainly produced a single output for a human to act on - do not fully address.</p>

                <h3>Distinctive Agentic Risks</h3>
                <ul>
                    <li><strong>Unauthorized actions and privilege escalation:</strong> an agent acquires or uses access beyond what its task requires.</li>
                    <li><strong>Goal drift:</strong> pursuing an objective in unintended or harmful ways.</li>
                    <li><strong>Cascading errors:</strong> mistakes compound across many automated steps before a human notices.</li>
                    <li><strong>Hijacking via prompt injection:</strong> malicious content in a document or web page redirects what the agent does (see Course 2, Module 2.5).</li>
                    <li><strong>Accountability gaps:</strong> difficulty tracing which agent, acting on whose authority, took a particular action.</li>
                </ul>

                <h3>Emerging Frameworks (as of December 2026)</h3>
                <ul>
                    <li><strong>Singapore IMDA, Model AI Governance Framework for Agentic AI:</strong> launched in January 2026 and updated to version 1.5 by mid-2026. Singapore describes it as a living document; accompanying testing guidance is still being developed.</li>
                    <li><strong>UC Berkeley Center for Long-Term Cybersecurity, Agentic AI Risk-Management Standards Profile</strong> (February 2026): extends NIST AI RMF practices to agent behaviors.</li>
                    <li><strong>IEEE standards in development:</strong> projects including P3709 (agentic AI) and P1968 (autonomous agent governance) are underway but not yet published. No ISO/IEC standard specific to agentic AI exists yet.</li>
                </ul>

                <h3>Controls Common Across These Frameworks</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Control</th><th>Purpose</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Least-privilege tool and data access</td><td>Limit what an agent can touch to what its task strictly needs</td></tr>
                        <tr><td>Human approval gates</td><td>Require explicit human sign-off before consequential or irreversible actions</td></tr>
                        <tr><td>Action logging and agent identity</td><td>Record every action with the agent's identity and the authority it acted under</td></tr>
                        <tr><td>Interruptibility</td><td>Ensure agents can be paused or stopped reliably, at any point</td></tr>
                        <tr><td>Sandboxed testing</td><td>Test agents in isolated environments before granting real-world access</td></tr>
                        <tr><td>Bounded autonomy</td><td>Define explicitly which decisions an agent may take alone and which it must escalate</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">A Genuine Gap in Most Organizations</div>
                    <p>If your organization is piloting agentic AI, do not assume existing AI policies - likely written for single-output, human-in-the-loop systems - cover the distinct risks of autonomous, tool-using AI. Until your own policies catch up, err toward conservative human oversight and narrow permissions.</p>
                </div>`
            },
            {
                title: 'Building a Multi-Jurisdiction Compliance Strategy',
                content: `<p>Few organizations can afford a separate compliance program for every jurisdiction. A practical strategy combines a strong common baseline with targeted local additions.</p>

                <ol>
                    <li><strong>Build an AI inventory</strong> recording, for each system, where it is deployed and where affected individuals are located.</li>
                    <li><strong>Choose a demanding baseline.</strong> Many organizations use the EU AI Act's requirements, implemented through an ISO/IEC 42001 management system and the NIST AI RMF process, as a common core. Meeting a stringent baseline once tends to satisfy much of what less demanding regimes require.</li>
                    <li><strong>Maintain a jurisdiction register</strong> listing additional local obligations (for example, NYC bias audits, Texas disclosure duties, or Chinese labeling rules) layered on top of the baseline.</li>
                    <li><strong>Assign horizon scanning</strong> to a named owner who tracks new laws, amendments, court decisions, and guidance (see Course 5, Module 5.5).</li>
                    <li><strong>Review on a cadence</strong> - at least quarterly in the current environment - because the landscape described in this module will continue to change.</li>
                </ol>

                <div class="info-box important">
                    <div class="info-box-title">Accuracy Note</div>
                    <p>This module reflects the regulatory landscape as of December 2026. Court cases, implementing guidance, and new legislation can change obligations quickly. Always confirm the current status of a specific law with primary sources or legal counsel before relying on it for a compliance decision.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'What happened to Executive Order 14110 (the Biden administration\'s AI executive order)?',
                    options: [
                        'It remains in full force today',
                        'It was rescinded on January 20, 2025, and replaced with a deregulation-focused order',
                        'It was upheld by the Supreme Court',
                        'It became a binding international treaty'
                    ],
                    correct: 1,
                    explanation: 'EO 14110 was rescinded on January 20, 2025 and replaced by "Removing Barriers to American Leadership in AI," with subsequent executive actions continuing the deregulatory direction.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why do agentic AI systems (autonomous, multi-step, tool-using AI agents) pose governance challenges that many older frameworks don\'t fully address?',
                    options: [
                        'They are always less accurate than traditional AI systems',
                        'They can take real-world actions with limited human intervention, raising risks like unauthorized privilege escalation and goal drift that single-output, human-reviewed systems don\'t present',
                        'They only exist in theoretical research and are not deployed in practice',
                        'They are fully covered by the original NIST AI RMF core functions with no modification needed'
                    ],
                    correct: 1,
                    explanation: 'Agentic AI\'s capacity for autonomous multi-step action introduces risks - like unintended goal pursuit and resistance to correction - that frameworks designed around a human reviewing a single AI output do not fully anticipate, driving the emergence of dedicated agentic AI governance frameworks in 2026.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which international instrument is the first legally binding treaty on artificial intelligence?',
                    options: [
                        'The OECD AI Principles',
                        'The G7 Hiroshima Code of Conduct',
                        'The Council of Europe Framework Convention on AI and Human Rights, Democracy and the Rule of Law',
                        'The UNESCO Recommendation on the Ethics of AI'
                    ],
                    correct: 2,
                    explanation: 'The Council of Europe Framework Convention, opened for signature in September 2024, is the first legally binding international AI treaty. The others are non-binding principles, codes, or recommendations.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which of these jurisdictions has a comprehensive, risk-based AI statute in force as of December 2026, alongside the EU?',
                    options: ['Japan', 'South Korea', 'Canada', 'The United Kingdom'],
                    correct: 1,
                    explanation: 'South Korea\'s AI Basic Act took effect in January 2026. Japan\'s law is promotional and light-touch, Canada\'s proposed AIDA lapsed, and the UK relies on principles applied by existing regulators.'
                },
                {
                    type: 'multiple-choice',
                    question: 'A city agency uses an AI tool to screen job applicants for roles based in New York City. Which local requirement applies?',
                    options: [
                        'No requirement - only federal law applies',
                        'NYC Local Law 144: an annual independent bias audit, a public summary of results, and notice to candidates',
                        'A mandatory EU conformity assessment',
                        'Registration in China\'s algorithm registry'
                    ],
                    correct: 1,
                    explanation: 'NYC Local Law 144 requires automated employment decision tools to undergo annual independent bias audits, publish a summary, and notify candidates.'
                },
                {
                    type: 'free-text',
                    question: 'Your agency is piloting an AI agent that can read case files, draft letters, and send them to citizens. Identify three agentic-specific risks and a control for each.',
                    sampleAnswer: '1) Unauthorized or erroneous actions - the agent could send an incorrect or harmful letter without anyone noticing. Control: require human approval before any letter is sent. 2) Prompt injection - a malicious document in a case file could redirect the agent, for example to disclose another person\'s data. Control: least-privilege access so the agent can only read the current case, plus content filtering and sandboxed testing. 3) Accountability gaps - it may be unclear who authorized a given action. Control: log every action with the agent\'s identity and the human authority it acted under, and ensure the agent can be paused or stopped at any time.'
                }
            ]
        }
    },
    'course-3-5': {
        title: 'Compliance Documentation & Auditing',
        sections: [
            {
                title: 'Building a Compliance Documentation Trail',
                content: `<p>Across every framework covered in this course, one requirement is universal: organizations must be able to <em>demonstrate</em> compliance, not merely assert it. Documentation is the evidence base that makes this possible.</p>

                <h3>Core Documentation Artifacts</h3>
                <ul>
                    <li><strong>Technical documentation:</strong> System purpose, architecture, training data sources and characteristics, performance metrics, and known limitations.</li>
                    <li><strong>Impact assessments:</strong> Data Protection Impact Assessments (DPIAs) and, where applicable, Fundamental Rights Impact Assessments (FRIAs) required for high-risk systems under some frameworks.</li>
                    <li><strong>Model cards:</strong> Concise, standardized summaries of a model's intended use, performance across subgroups, and limitations - popularized by industry but increasingly expected as baseline practice.</li>
                    <li><strong>Decision logs:</strong> Records of individual automated decisions sufficient to support later audit, appeal, or investigation.</li>
                    <li><strong>Governance records:</strong> Risk assessments, review board approvals, and sign-offs demonstrating that governance processes described in policy were actually followed in practice.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">The Core Test</div>
                    <p>A useful test for any compliance document: if a regulator, journalist, or court asked to see evidence that your AI system was properly governed, would this document actually answer their question - or does it just describe what your policy says should happen, without evidence it happened?</p>
                </div>`
            },
            {
                title: 'Internal and External Auditing',
                content: `<p>Documentation is only valuable if it is periodically tested through structured auditing, not simply filed away.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Audit Type</th><th>Who Performs It</th><th>Value</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>First-party (internal)</td><td>Your own compliance/audit function</td><td>Frequent, low-cost, builds internal capability</td></tr>
                        <tr><td>Second-party</td><td>A customer, partner, or contracting authority auditing a vendor</td><td>Verifies vendor claims before or during a contract</td></tr>
                        <tr><td>Third-party (independent)</td><td>An accredited external auditor or certification body</td><td>Highest credibility; required for certain certifications and increasingly expected for high-risk systems</td></tr>
                    </tbody>
                </table>

                <h3>Certification Against ISO/IEC 42001</h3>
                <p>ISO/IEC 42001:2023, the AI Management System standard, can be certified by accredited bodies in the same manner as ISO 9001 (quality) or ISO 27001 (information security). Certification does not by itself guarantee legal compliance with any specific AI law, but provides externally verified evidence of a functioning AI management system - increasingly requested in procurement processes. Related standards worth tracking include ISO/IEC 42005 (AI system impact assessment guidance, published 2025) and ISO/IEC 42006 (requirements for bodies certifying AI management systems).</p>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Even organizations not pursuing formal ISO 42001 certification can use its control structure as an internal audit checklist - it provides a comprehensive, independently developed baseline of what a mature AI management system should include.</p>
                </div>`
            },
            {
                title: 'Preparing for Regulatory Examination',
                content: `<p>When a regulator, oversight body, or legislative committee requests information about an AI system, preparation determines whether the response is a routine formality or a crisis.</p>

                <h3>Readiness Checklist</h3>
                <ul>
                    <li>Can you produce, within days rather than weeks, the technical documentation and risk assessment for any specific deployed AI system?</li>
                    <li>Can you demonstrate - with dated records, not recollection - that required approvals were obtained before deployment?</li>
                    <li>Do you have a designated point of contact and escalation process for regulatory inquiries, so requests don't stall while staff figure out who should respond?</li>
                    <li>Have you conducted a mock audit or tabletop exercise recently, rather than only discovering documentation gaps during a real examination?</li>
                </ul>

                <div class="info-box example">
                    <div class="info-box-title">The Cost of Being Unprepared</div>
                    <p>Organizations that scramble to reconstruct documentation after a regulatory request often find gaps that look far worse under scrutiny than they would have if disclosed proactively during routine internal audit. Regulators generally respond more favorably to organizations that can show ongoing, systematic governance than to those producing polished documentation only after being asked.</p>
                </div>`
            },
            {
                title: 'EU AI Act Annex IV: Technical Documentation in Detail',
                content: `<p>Article 11 requires providers of high-risk AI systems to draw up technical documentation <em>before</em> the system is placed on the market, keep it up to date, and make it available to authorities. Annex IV specifies the minimum contents. Even where the Act does not apply, Annex IV is an excellent template for what "complete" AI documentation looks like.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Annex IV Element</th><th>What It Covers</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>1. General description</td><td>Intended purpose, provider, version, interaction with other hardware and software, forms of distribution, user interface, and instructions for use</td></tr>
                        <tr><td>2. Development process</td><td>Methods and steps, including use of pre-trained models and third-party tools; design specifications and key design choices with rationale; system architecture; data requirements and datasheets (provenance, scope, selection, labeling, cleaning); human oversight measures; validation and testing procedures with metrics and signed, dated test reports; cybersecurity measures</td></tr>
                        <tr><td>3. Monitoring, functioning, and control</td><td>Capabilities and limitations, accuracy for specific persons or groups, foreseeable unintended outcomes and risk sources, and input data specifications</td></tr>
                        <tr><td>4. Performance metrics</td><td>Why the chosen metrics are appropriate for this system</td></tr>
                        <tr><td>5. Risk management system</td><td>A detailed description of the Article 9 risk management system</td></tr>
                        <tr><td>6. Lifecycle changes</td><td>Relevant changes made by the provider throughout the lifecycle</td></tr>
                        <tr><td>7. Standards applied</td><td>Harmonised standards used, or a description of the solutions adopted to meet requirements where none apply</td></tr>
                        <tr><td>8. Declaration of conformity</td><td>A copy of the EU declaration of conformity</td></tr>
                        <tr><td>9. Post-market evaluation</td><td>The system for evaluating performance after deployment, including the post-market monitoring plan</td></tr>
                    </tbody>
                </table>

                <p>Under Article 18, providers must keep the technical documentation, quality management system documentation, and declaration of conformity available to national authorities for <strong>ten years</strong> after the system is placed on the market or put into service.</p>

                <div class="info-box tip">
                    <div class="info-box-title">Build It As You Go</div>
                    <p>Annex IV calls for signed, dated test reports and documented design rationale. These are nearly impossible to reconstruct credibly after the fact. Require teams to produce documentation as a by-product of each development stage, not as a pre-launch writing exercise.</p>
                </div>`
            },
            {
                title: 'Record-Keeping and Logging',
                content: `<p>Logs are the evidence trail that lets an organization reconstruct what an AI system did, investigate incidents, and respond to appeals.</p>

                <h3>EU AI Act Requirements</h3>
                <ul>
                    <li><strong>Article 12:</strong> High-risk systems must technically allow automatic recording of events over their lifetime, enabling identification of situations that may present a risk or lead to substantial modification, supporting post-market monitoring, and allowing deployers to monitor operation. Remote biometric identification systems have additional minimum logging requirements (period of use, reference database, matched input data, and the identity of the people who verified results).</li>
                    <li><strong>Article 19</strong> (providers) and <strong>Article 26(6)</strong> (deployers): keep automatically generated logs under their control for at least <strong>six months</strong>, unless other law requires otherwise.</li>
                </ul>

                <h3>What a Useful Decision Log Records</h3>
                <ul>
                    <li>A unique identifier for the case and timestamp</li>
                    <li>The model and version used</li>
                    <li>Inputs relied on (or a secure reference to them)</li>
                    <li>The system's output, score, and confidence</li>
                    <li>The human reviewer, their decision, and any override with reasons</li>
                    <li>The explanation provided to the affected person</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Balance Logging With Data Protection</div>
                    <p>Logs are themselves personal data. Apply data minimization, access controls, and defined retention periods - long enough to meet legal and appeal requirements, but not indefinite.</p>
                </div>`
            },
            {
                title: 'ISO/IEC 42001: Clause Structure and Annex A Controls',
                content: `<p>ISO/IEC 42001:2023 specifies requirements for an <strong>AI Management System (AIMS)</strong>. It follows the same high-level structure as ISO 9001 and ISO/IEC 27001, so organizations with existing quality or information security management systems can integrate it.</p>

                <h3>The Requirements Clauses (4-10)</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Clause</th><th>Topic</th><th>Key Requirements</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>4</td><td>Context of the organization</td><td>Understand internal and external issues, stakeholder needs, the organization's role regarding AI, and the AIMS scope</td></tr>
                        <tr><td>5</td><td>Leadership</td><td>Top management commitment, an AI policy, and assigned roles and authorities</td></tr>
                        <tr><td>6</td><td>Planning</td><td>AI risk assessment, AI risk treatment, AI system impact assessment, and AI objectives</td></tr>
                        <tr><td>7</td><td>Support</td><td>Resources, competence, awareness, communication, and documented information</td></tr>
                        <tr><td>8</td><td>Operation</td><td>Operational planning and control; performing risk assessments, risk treatment, and impact assessments</td></tr>
                        <tr><td>9</td><td>Performance evaluation</td><td>Monitoring and measurement, internal audit, and management review</td></tr>
                        <tr><td>10</td><td>Improvement</td><td>Continual improvement, nonconformity, and corrective action</td></tr>
                    </tbody>
                </table>

                <h3>Annex A Control Objectives</h3>
                <p>Annex A contains 38 reference controls grouped under nine objectives: A.2 Policies related to AI; A.3 Internal organization; A.4 Resources for AI systems; A.5 Assessing impacts of AI systems; A.6 AI system life cycle; A.7 Data for AI systems; A.8 Information for interested parties; A.9 Use of AI systems; A.10 Third-party and customer relationships. Organizations produce a <strong>Statement of Applicability</strong> justifying which controls they apply and why any are excluded.</p>

                <h3>The Supporting Family of Standards</h3>
                <ul>
                    <li><strong>ISO/IEC 23894:2023</strong> - guidance on AI risk management, adapting ISO 31000</li>
                    <li><strong>ISO/IEC 42005:2025</strong> - guidance on AI system impact assessment</li>
                    <li><strong>ISO/IEC 42006:2025</strong> - requirements for bodies that audit and certify AI management systems</li>
                    <li><strong>ISO/IEC 22989:2022</strong> - AI concepts and terminology</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">How Certification Works</div>
                    <p>Certification typically follows a three-year cycle: an initial two-stage audit (documentation review, then implementation audit), annual surveillance audits, and recertification. ISO/IEC 42006 now sets requirements for the competence and impartiality of certification bodies, which improves confidence that a 42001 certificate means the same thing regardless of who issued it.</p>
                </div>`
            },
            {
                title: 'Audit Methods and Auditor Independence',
                content: `<p>"AI audit" can mean very different things. Being precise about the type of audit avoids over-reliance on a report that tested less than its title suggests.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Audit Type</th><th>Question Answered</th><th>Typical Evidence</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Governance / process audit</strong></td><td>Are the right processes designed and actually followed?</td><td>Policies, approvals, risk assessments, meeting records</td></tr>
                        <tr><td><strong>Technical / outcome audit</strong></td><td>Does the system actually perform accurately and fairly?</td><td>Independent testing of outputs, subgroup analysis, robustness tests</td></tr>
                        <tr><td><strong>Documentation audit</strong></td><td>Is required documentation complete and accurate?</td><td>Technical documentation, model cards, datasheets</td></tr>
                        <tr><td><strong>Compliance audit</strong></td><td>Does the system meet a specific legal or contractual requirement?</td><td>Mapping of evidence to each requirement</td></tr>
                    </tbody>
                </table>

                <h3>Access Levels</h3>
                <p>Auditors may have <strong>black-box</strong> access (inputs and outputs only), <strong>grey-box</strong> access (plus documentation and some internals), or <strong>white-box</strong> access (full access to code, data, and model). Conclusions should be read in light of the access the auditor actually had.</p>

                <h3>Independence and the Three Lines Model</h3>
                <p>The Institute of Internal Auditors' Three Lines Model places AI system owners and operations in the first line, risk and compliance functions in the second, and internal audit - providing independent assurance to the governing body - in the third. Some laws require formal independence: NYC Local Law 144, for example, requires bias audits by an independent auditor with no involvement in developing or using the tool and no material financial interest in it. ISO 19011 provides general guidance on auditing management systems.</p>

                <div class="info-box warning">
                    <div class="info-box-title">Read the Scope Line First</div>
                    <p>A report titled "AI Audit" that only reviewed policies tells you nothing about whether the system discriminates in practice. Always check what was tested, what access the auditor had, and what was explicitly excluded.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'What is the key difference between second-party and third-party AI audits?',
                    options: [
                        'Second-party audits are always more thorough',
                        'Second-party audits are performed by a customer or partner, while third-party audits are performed by an independent accredited body',
                        'Third-party audits are always free of charge',
                        'There is no meaningful difference'
                    ],
                    correct: 1,
                    explanation: 'Second-party audits involve a direct business relationship (e.g., a contracting authority auditing its vendor), while third-party audits use an independent accredited body, generally carrying the highest credibility.'
                },
                {
                    type: 'free-text',
                    question: 'A colleague says "we don\'t need to worry about ISO 42001 certification since it isn\'t legally required in our jurisdiction." How would you respond?',
                    sampleAnswer: 'While ISO 42001 certification may not be a legal mandate, it provides an externally verified, independently developed structure for AI management that is increasingly requested in procurement and can serve as strong evidence of due diligence if the organization faces regulatory scrutiny or litigation. Even without pursuing formal certification, using its control framework as an internal benchmark helps identify governance gaps before they become compliance failures - the value isn\'t limited to the certificate itself.'
                },
                {
                    type: 'multiple-choice',
                    question: 'For how long must a deployer of a high-risk AI system keep the automatically generated logs under its control, under EU AI Act Article 26(6)?',
                    options: ['At least 30 days', 'At least six months, unless other law requires otherwise', 'Exactly ten years', 'Logs need not be kept'],
                    correct: 1,
                    explanation: 'Deployers (Art. 26(6)) and providers (Art. 19) must keep logs for at least six months, unless other applicable law provides otherwise. Ten years applies to the provider\'s technical documentation under Article 18.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In ISO/IEC 42001, what is the purpose of the Statement of Applicability?',
                    options: [
                        'To certify that an AI system is legally compliant',
                        'To record which Annex A controls the organization applies and justify any exclusions',
                        'To list every AI vendor the organization uses',
                        'To replace the AI risk assessment'
                    ],
                    correct: 1,
                    explanation: 'The Statement of Applicability documents which of the Annex A reference controls are applied and why any are excluded, linking risk treatment decisions to controls.'
                },
                {
                    type: 'free-text',
                    question: 'A vendor provides an "AI Audit Report" to support its bid. What would you check before relying on it?',
                    sampleAnswer: 'I would check the audit\'s type and scope - whether it was a governance/process review or a technical test of actual outputs, including subgroup fairness. I would check the auditor\'s access level (black-box, grey-box, or white-box) and independence from the vendor, including any financial relationship. I would also check the date and system version audited, the standards or criteria used, and anything explicitly excluded. A policy-only review should not be treated as evidence that the system performs fairly in practice.'
                }
            ]
        }
    },
    'course-3-6': {
        title: 'Regulatory Assessment & Certification',
        sections: [
            {
                title: 'Course Summary',
                content: `<p>This regulatory module has built your capability to navigate the complex, fast-moving global AI compliance landscape. The key takeaways, current as of December 2026:</p>

                <h3>Key Takeaways</h3>
                <ul>
                    <li><strong>EU AI Act:</strong> A risk-tiered regulation. The Article 5 prohibitions (expanded in 2026), GPAI model rules, governance and penalty provisions, and Article 50 transparency duties are in force. Following the 2026 Digital Omnibus amendment, high-risk obligations apply from 2 December 2027 (Annex III) and 2 August 2028 (Annex I). Public bodies face specific deployer duties, including registration, informing affected persons, and the Fundamental Rights Impact Assessment.</li>
                    <li><strong>NIST AI RMF:</strong> A voluntary but globally influential framework organized around Govern, Map, Measure, and Manage, each with numbered categories, extended through profiles. For US federal agencies, OMB M-25-21 makes minimum practices for high-impact AI mandatory.</li>
                    <li><strong>Data Protection:</strong> GDPR applies directly to most consequential AI: a lawful basis for each purpose, special category limits (with the AI Act's narrow bias-detection exception), DPIAs, Article 22 protections as broadened by the SCHUFA judgment, and transfer rules for AI services.</li>
                    <li><strong>Global Landscape:</strong> US federal policy is deregulatory and pursues state-law challenges through litigation, while state and city laws (Texas, California, Colorado, Illinois, NYC) impose binding duties. South Korea has a comprehensive AI law in force; the UK, Japan, and Singapore favor principles and voluntary frameworks; the Council of Europe Convention is the first binding AI treaty. Agentic AI governance is a new and maturing frontier.</li>
                    <li><strong>Documentation & Auditing:</strong> Compliance must be demonstrable: Annex IV technical documentation, logging, ISO/IEC 42001 management systems, and audits whose scope and independence are clearly understood.</li>
                </ul>

                <h3>Next Steps</h3>
                <p>With this regulatory foundation, you're ready to proceed to:</p>
                <ul>
                    <li><strong>Course 4:</strong> AI Implementation & Operations - translating these compliance requirements into day-to-day operational practice</li>
                    <li><strong>Course 5:</strong> Strategic Leadership & Governance - building organizational structures that sustain compliance over time</li>
                </ul>`
            },
            {
                title: 'A Compliance Roadmap for 2027-2028',
                content: `<p>The EU's high-risk deadlines are fixed and approaching. A public body that uses high-risk AI should be working through a roadmap like the following now, rather than in late 2027.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Phase</th><th>Target Window</th><th>Key Activities</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>1. Discover</strong></td><td>Immediately</td><td>Build or complete the AI inventory; identify each system's role (provider or deployer) and jurisdictions; check for any use that could fall under the Article 5 prohibitions, which already apply</td></tr>
                        <tr><td><strong>2. Classify</strong></td><td>Early 2027</td><td>Classify each system against Annex III and Annex I; document any Article 6(3) "not high-risk" conclusions; flag systems that involve profiling</td></tr>
                        <tr><td><strong>3. Gap assessment</strong></td><td>Early-mid 2027</td><td>Compare current practice to deployer obligations (Article 26), FRIA requirements (Article 27), and GDPR duties; for systems where the agency may be a provider, compare against Articles 8-17 and Annex IV</td></tr>
                        <tr><td><strong>4. Engage vendors</strong></td><td>Mid 2027</td><td>Request vendors' conformity plans, instructions for use, and target dates for CE marking and registration; amend contracts where needed (see Course 4)</td></tr>
                        <tr><td><strong>5. Implement</strong></td><td>Mid-late 2027</td><td>Assign and train human oversight staff; set up logging and log retention; prepare FRIAs and DPIAs; build processes for informing affected persons and handling explanation requests; register uses in the EU database</td></tr>
                        <tr><td><strong>6. Assure</strong></td><td>Before 2 December 2027</td><td>Internal audit of readiness; incident-reporting drills; board-level sign-off</td></tr>
                        <tr><td><strong>7. Sustain</strong></td><td>Ongoing</td><td>Monitoring, periodic reassessment, and horizon scanning; extend the approach to Annex I systems ahead of 2 August 2028</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">One Program, Many Frameworks</div>
                    <p>Implementing this roadmap through an ISO/IEC 42001 management system, with NIST AI RMF categories as the working risk vocabulary, lets the same evidence serve EU compliance, procurement requests, national requirements, and internal audit - rather than running separate efforts for each.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'As of December 2026, which EU AI Act obligations are actually in force, given the 2026 Digital Omnibus amendment?',
                    options: [
                        'Full high-risk system conformity assessment requirements',
                        'The prohibited practices, GPAI model rules, governance and penalty provisions, and Article 50 transparency duties - high-risk obligations apply from December 2027 and August 2028',
                        'Nothing - the entire Act has been repealed',
                        'Only requirements for systems developed after 2027'
                    ],
                    correct: 1,
                    explanation: 'The amendment postponed Annex III high-risk obligations to 2 December 2027 and Annex I embedded systems to 2 August 2028, but the prohibitions, GPAI rules, governance and penalty provisions, and transparency duties already apply.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In the absence of comprehensive US federal AI legislation, what is the primary source of binding AI-specific obligations for organizations operating in the United States?',
                    options: [
                        'International treaties',
                        'State and local laws such as those in Texas, California, Colorado, Illinois, and New York City',
                        'Federal executive orders alone',
                        'Industry self-regulation with no legal force'
                    ],
                    correct: 1,
                    explanation: 'With no federal preemption statute, state and local laws are the primary binding AI-specific obligations in the US, alongside existing federal anti-discrimination, consumer protection, and sector-specific law.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which pairing of framework and purpose is correct?',
                    options: [
                        'ISO/IEC 42001 - a binding EU regulation',
                        'NIST AI RMF - a certifiable management system standard',
                        'ISO/IEC 42001 - a certifiable AI management system standard; NIST AI RMF - a voluntary risk management framework',
                        'GDPR - applies only to AI systems'
                    ],
                    correct: 2,
                    explanation: 'ISO/IEC 42001 is certifiable; the NIST AI RMF is a voluntary framework; the EU AI Act is binding law; GDPR applies to all processing of personal data, including by AI.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In the roadmap, why should agencies check for Article 5 prohibited practices immediately rather than waiting until the high-risk deadline?',
                    options: [
                        'Because Article 5 prohibitions have applied since February 2025 and were expanded in 2026',
                        'Because prohibited practices only apply to private companies',
                        'Because Article 5 is optional',
                        'Because the prohibitions start in 2028'
                    ],
                    correct: 0,
                    explanation: 'The prohibitions have applied since 2 February 2025 - they were not delayed - so any prohibited use must already have stopped.'
                },
                {
                    type: 'free-text',
                    question: 'Your organization is piloting an autonomous AI agent that can independently query systems and take corrective actions without a human approving each step. Which governance gap from this course is most directly relevant, and what would you recommend?',
                    sampleAnswer: 'This is the agentic AI governance gap: most existing frameworks and internal policies were designed around systems that produce a single output for human review, not autonomous multi-step action. I would recommend conservative controls until the organization\'s policies are updated: least-privilege access, human approval before any action with real-world effect, logging of every action with the agent\'s identity and authority, reliable interruptibility, and sandboxed testing - using emerging references such as Singapore IMDA\'s agentic AI framework and the UC Berkeley Agentic AI Risk-Management Standards Profile.'
                },
                {
                    type: 'free-text',
                    question: 'Outline the first three phases of the compliance roadmap for a public body using several AI systems, and explain why their order matters.',
                    sampleAnswer: 'Phase 1, Discover: build a complete AI inventory and identify the agency\'s role (provider or deployer) and the jurisdictions involved for each system, and check for prohibited practices. Phase 2, Classify: classify each system against Annex III and Annex I, documenting any Article 6(3) conclusions and flagging profiling. Phase 3, Gap assessment: compare current practice to the applicable obligations. The order matters because each phase depends on the one before: you cannot classify systems you have not found, and you cannot assess gaps until you know which obligations apply to which system.'
                }
            ]
        }
    }
};

// Extended content for Course 4: Implementation
const COURSE_4_CONTENT = {
    'course-4-1': {
        title: 'AI Procurement & Vendor Management',
        sections: [
            {
                title: 'Why AI Procurement Needs Special Governance',
                content: `<p>Most government AI systems are not built in-house - they are purchased or licensed from vendors. This makes procurement one of the most consequential and most overlooked AI governance checkpoints: decisions made before a contract is signed determine how much visibility and control the organization will have for the entire life of the system.</p>

                <h3>How AI Procurement Differs from Traditional IT Procurement</h3>
                <ul>
                    <li><strong>Opaque internals:</strong> Vendors often treat model architecture and training data as proprietary, resisting the transparency needed for governance and audit.</li>
                    <li><strong>Shifting behavior:</strong> Unlike static software, a vendor's AI system can change behavior after contract signing through retraining or underlying model updates, without a traditional "new version" release.</li>
                    <li><strong>Liability ambiguity:</strong> When an AI system causes harm, responsibility can be genuinely unclear between vendor and deploying agency unless the contract explicitly allocates it.</li>
                    <li><strong>Data entanglement:</strong> Vendor AI systems often require access to sensitive government data, and some vendors use customer data to improve their broader product - a practice that may be unacceptable for public-sector data.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">The Governance Gap Starts at Procurement</div>
                    <p>An agency cannot govern what it cannot see. If procurement doesn't secure the contractual right to documentation, audit, and incident notification up front, no amount of governance effort after signing can fully compensate.</p>
                </div>`
            },
            {
                title: 'Key Contractual Protections',
                content: `<p>Effective AI procurement builds specific protections into the contract itself, not just into internal policy.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Protection</th><th>What It Ensures</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Documentation rights</td><td>Access to technical documentation sufficient to support the agency's own risk assessments and regulatory obligations</td></tr>
                        <tr><td>Audit rights</td><td>The ability for the agency (or an independent third party) to audit the system's performance, fairness, and security - not just take the vendor's word for it</td></tr>
                        <tr><td>Performance and fairness SLAs</td><td>Contractually binding thresholds for accuracy and subgroup performance, with remedies if not met</td></tr>
                        <tr><td>Incident notification</td><td>A defined, prompt timeline for the vendor to notify the agency of security incidents, model changes, or discovered flaws</td></tr>
                        <tr><td>Data rights and exit provisions</td><td>Clear terms on data ownership, deletion on contract termination, and the ability to transition away from a vendor without losing historical data or continuity of service</td></tr>
                        <tr><td>Change notification</td><td>Advance notice before the vendor materially changes the underlying model or system, so the agency can re-validate before the change affects production</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Negotiate Before, Not After</div>
                    <p>These protections are far easier to negotiate before a contract is signed, when the vendor is competing for the business, than to add later once the agency is operationally dependent on the system.</p>
                </div>`
            },
            {
                title: 'Vendor Due Diligence Checklist',
                content: `<p>Before selecting a vendor, procurement and technical teams should jointly work through a structured due diligence process.</p>

                <h3>Questions to Ask Every AI Vendor</h3>
                <ul>
                    <li>What data was the system trained on, and can you provide evidence of its representativeness for our population?</li>
                    <li>What fairness and bias testing has been conducted, and can we review the results?</li>
                    <li>What explainability capabilities does the system offer, and at what level of detail?</li>
                    <li>What is your security posture, and has the system undergone independent security assessment?</li>
                    <li>Do you use subcontractors or "fourth-party" AI providers (e.g., building on another company's foundation model), and what does that mean for our data and liability exposure?</li>
                    <li>What happens to our data if we terminate the contract?</li>
                    <li>How and how often is the underlying model updated, and will we be notified before changes reach production?</li>
                </ul>

                <div class="info-box example">
                    <div class="info-box-title">Red Flag</div>
                    <p>A vendor who cannot answer basic questions about their training data or refuses any form of independent audit access is signaling a governance risk that should factor heavily into the procurement decision - regardless of how compelling the product demo looks.</p>
                </div>`
            },
            {
                title: 'Authoritative Public-Sector AI Procurement Instruments',
                content: `<p>Agencies do not need to draft AI contract terms from scratch. Several governments have published tested instruments.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Instrument</th><th>Issuer</th><th>What It Provides</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>EU Model Contractual Clauses for AI (MCC-AI)</strong></td><td>European Commission's public buyers community; updated in 2025 to align with the AI Act</td><td>Ready-made clauses in two versions - for high-risk and for non-high-risk systems - covering risk management, data governance, documentation, transparency, human oversight, accuracy and robustness, and audit. Designed to be attached to a public contract as a schedule.</td></tr>
                        <tr><td><strong>OMB Memorandum M-25-22</strong> (April 2025)</td><td>US Office of Management and Budget</td><td>Binding requirements for US federal AI acquisition, including protecting government data and intellectual property, preventing vendors from using non-public government data to train commercial models without consent, avoiding vendor lock-in, and building in performance monitoring for high-impact uses.</td></tr>
                        <tr><td><strong>Directive on Automated Decision-Making</strong></td><td>Government of Canada</td><td>Requirements for federal procurement and use of automated decision systems, including the Algorithmic Impact Assessment and source-code access provisions.</td></tr>
                        <tr><td><strong>Guidelines for AI Procurement</strong></td><td>UK Government</td><td>Principles for buying AI responsibly, emphasizing problem definition, data assessment, and multidisciplinary evaluation teams.</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>The EU MCC-AI are freely usable outside the EU. Even if the AI Act does not apply to you, they are a well-drafted, expert-reviewed baseline you can adapt to your own contract law rather than starting with a blank page.</p>
                </div>`
            },
            {
                title: 'Writing Governance Into the Tender',
                content: `<p>Contract terms protect you after award; the tender determines which vendor you award to. Governance needs to shape the competition itself.</p>

                <h3>Requirements</h3>
                <ul>
                    <li><strong>Specify outcomes and constraints, not technology:</strong> describe the problem, the population served, required accuracy and fairness thresholds, explainability needs, and oversight constraints.</li>
                    <li><strong>State the risk classification</strong> you expect (for example, "this system is likely high-risk under Annex III point 5") so bidders price compliance into their offer.</li>
                    <li><strong>Require evidence, not assurances:</strong> model cards, subgroup test results, security assessments, and conformity documentation where applicable.</li>
                </ul>

                <h3>Evaluation</h3>
                <ul>
                    <li>Give governance criteria explicit weighting in scoring - not a pass/fail tick box that every bidder claims to meet.</li>
                    <li>Include a <strong>proof of concept on the agency's own data</strong> (with appropriate data protection safeguards) so performance is measured on your population, not the vendor's benchmark.</li>
                    <li>Include people with domain expertise and lived experience of the affected population on the evaluation panel, not only IT and procurement staff.</li>
                </ul>

                <h3>Contract Structure</h3>
                <p>Consider staged contracts - pilot, limited rollout, full deployment - with go/no-go decision points tied to measured performance and fairness results. This keeps the option to stop if the system does not perform as promised.</p>`
            },
            {
                title: 'Lock-In, Pricing, and Exit',
                content: `<p>AI services create dependencies that are easy to enter and hard to leave. Planning the exit at the start is a core governance responsibility.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Lock-In Risk</th><th>Mitigation</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Proprietary data formats</td><td>Require export of all agency data, outputs, and logs in open, documented formats</td></tr>
                        <tr><td>Model dependency</td><td>Clarify ownership of any model fine-tuned on agency data, and whether it can be transferred or replicated</td></tr>
                        <tr><td>Usage-based pricing</td><td>Model costs under realistic and peak volumes; include price caps or review mechanisms - per-query pricing can escalate quickly as adoption grows</td></tr>
                        <tr><td>Embedded workflows</td><td>Require transition assistance and a reasonable notice period on termination</td></tr>
                        <tr><td>Vendor failure or exit</td><td>Business continuity plans, escrow for critical components where appropriate, and a documented manual fallback process</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">Keep the Manual Process Alive</div>
                    <p>If an AI system fully replaces a manual process, the agency can lose the skills and capacity to operate without it - leaving no fallback if the system must be suspended after an incident. Maintain a documented, periodically tested manual process for critical services.</p>
                </div>`
            },
            {
                title: 'Fourth-Party Risk: Foundation Model Supply Chains',
                content: `<p>Many AI products are built on a foundation model supplied by a different company. The agency contracts with the application vendor, but critical behavior depends on a "fourth party" it has no direct relationship with.</p>

                <h3>What This Means in Practice</h3>
                <ul>
                    <li>The underlying model can change, be deprecated, or have its terms altered by the foundation model provider - affecting your system without any action by your vendor.</li>
                    <li>Data you send to your vendor may flow onward to the model provider for processing.</li>
                    <li>Documentation about the model's training and limitations sits with the model provider.</li>
                </ul>

                <h3>Managing It</h3>
                <ul>
                    <li><strong>Require disclosure</strong> of which foundation models are used, by whom they are provided, and where data is processed.</li>
                    <li><strong>Flow-down obligations:</strong> require your vendor to impose equivalent data protection, security, and no-training terms on its own suppliers.</li>
                    <li><strong>Use the GPAI documentation duty:</strong> under EU AI Act Article 53, GPAI model providers must make documentation available to downstream providers integrating their models - ask your vendor for it.</li>
                    <li><strong>Map to frameworks:</strong> NIST AI RMF GOVERN 6, MAP 4, and MANAGE 3, and ISO/IEC 42001 Annex A.10, all address third-party and supply-chain risk.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Ask the Question Directly</div>
                    <p>"Which foundation model does your product use, who provides it, where is our data processed, and what happens to our service if that model is changed or withdrawn?" A vendor unable to answer clearly has not managed its own supply-chain risk - and therefore cannot manage yours.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Why is procurement considered one of the most consequential AI governance checkpoints?',
                    options: [
                        'Because it is the cheapest phase of an AI project',
                        'Because contractual terms negotiated before signing determine how much visibility and control the agency will have for the life of the system',
                        'Because procurement staff are AI experts',
                        'Because it happens after deployment'
                    ],
                    correct: 1,
                    explanation: 'Rights to documentation, audit, and incident notification are far easier to secure before a contract is signed than after the agency becomes operationally dependent on a vendor system.'
                },
                {
                    type: 'free-text',
                    question: 'A vendor\'s AI product looks excellent in the demo, but they decline to share any information about their training data or allow any independent audit. What would you recommend, and why?',
                    sampleAnswer: 'I would treat this as a significant red flag that should weigh heavily against selecting this vendor, regardless of demo performance. Without visibility into training data and independent audit rights, the agency cannot conduct its own risk or fairness assessments, cannot meet its own regulatory documentation obligations, and has no way to verify vendor claims about performance. I would push to make documentation and audit rights a contractual requirement before proceeding, and if the vendor still refuses, recommend evaluating alternative vendors willing to provide these protections.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What are the EU Model Contractual Clauses for AI (MCC-AI)?',
                    options: [
                        'A binding regulation replacing the AI Act',
                        'Ready-made contract clauses, in high-risk and non-high-risk versions, that public buyers can attach to AI contracts',
                        'A certification scheme for vendors',
                        'Clauses usable only by EU institutions'
                    ],
                    correct: 1,
                    explanation: 'The MCC-AI are template clauses for public procurement of AI, updated in 2025 to align with the AI Act. They are voluntary and can be adapted by buyers anywhere.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which tender design choice best ensures a vendor\'s accuracy claims will hold for your population?',
                    options: [
                        'Accepting the vendor\'s published benchmark results',
                        'A proof of concept run on the agency\'s own data, with appropriate safeguards',
                        'Choosing the lowest-priced bid',
                        'Requiring the vendor to sign a statement of accuracy'
                    ],
                    correct: 1,
                    explanation: 'Performance on a vendor\'s benchmark may not transfer to your population; testing on representative agency data during the tender is the most reliable evidence.'
                },
                {
                    type: 'free-text',
                    question: 'Your vendor\'s chatbot is built on a foundation model from another company. Identify two risks this creates and a contractual or procedural control for each.',
                    sampleAnswer: '1) The foundation model provider may change or withdraw the model, altering the chatbot\'s behavior without warning. Control: require disclosure of the underlying model and advance notice of model changes, plus regression testing after any change. 2) Agency data may flow to the foundation model provider and be retained or used for training. Control: require flow-down of data protection and no-training terms to all sub-suppliers, with disclosure of where data is processed.'
                }
            ]
        }
    },
    'course-4-2': {
        title: 'Human Oversight Design',
        sections: [
            {
                title: 'Why Human Oversight Matters',
                content: `<p>Human oversight is a cornerstone of responsible AI deployment. It ensures that humans remain in control of consequential decisions and can intervene when AI systems fail or produce harmful outcomes.</p>

                <h3>Legal Requirements</h3>
                <p>Multiple frameworks require human oversight:</p>
                <ul>
                    <li><strong>EU AI Act:</strong> High-risk systems must enable human oversight</li>
                    <li><strong>GDPR Article 22:</strong> Right not to be subject to solely automated decisions</li>
                    <li><strong>Administrative law:</strong> Decisions must be made by accountable humans</li>
                </ul>

                <h3>Practical Benefits</h3>
                <ul>
                    <li>Catches AI errors before they cause harm</li>
                    <li>Provides accountability for decisions</li>
                    <li>Enables appeal and redress mechanisms</li>
                    <li>Builds public trust in AI systems</li>
                    <li>Allows contextual judgment AI cannot provide</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Automation Bias Warning</div>
                    <p>Research shows humans tend to over-rely on automated recommendations. Effective oversight design must actively counter this bias.</p>
                </div>`
            },
            {
                title: 'Levels of Human Oversight',
                content: `<p>Human oversight exists on a spectrum from minimal to maximal human involvement:</p>

                <h3>Human-in-the-Loop (HITL)</h3>
                <p>Human must approve or modify every AI decision before action.</p>
                <ul>
                    <li><strong>When to use:</strong> High-stakes, irreversible decisions</li>
                    <li><strong>Example:</strong> Human reviews every benefits denial before sending</li>
                    <li><strong>Trade-off:</strong> Maximum safety, lowest efficiency</li>
                </ul>

                <h3>Human-on-the-Loop (HOTL)</h3>
                <p>AI acts autonomously but human monitors and can intervene.</p>
                <ul>
                    <li><strong>When to use:</strong> Medium-stakes, volume too high for review</li>
                    <li><strong>Example:</strong> Fraud detection flags cases, human reviews alerts</li>
                    <li><strong>Trade-off:</strong> Balanced safety and efficiency</li>
                </ul>

                <h3>Human-out-of-the-Loop</h3>
                <p>AI acts fully autonomously with periodic human auditing.</p>
                <ul>
                    <li><strong>When to use:</strong> Low-stakes, easily reversible decisions</li>
                    <li><strong>Example:</strong> Spam filtering with periodic review</li>
                    <li><strong>Trade-off:</strong> Maximum efficiency, requires robust monitoring</li>
                </ul>

                <table class="content-table">
                    <thead>
                        <tr>
                            <th>Decision Type</th>
                            <th>Recommended Level</th>
                            <th>Rationale</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Benefits denial</td>
                            <td>Human-in-the-loop</td>
                            <td>Significant impact, due process required</td>
                        </tr>
                        <tr>
                            <td>Case prioritization</td>
                            <td>Human-on-the-loop</td>
                            <td>Influences but doesn't determine outcomes</td>
                        </tr>
                        <tr>
                            <td>Document routing</td>
                            <td>Human-out-of-loop</td>
                            <td>Low stakes, easy correction</td>
                        </tr>
                    </tbody>
                </table>`
            },
            {
                title: 'Designing Effective Oversight',
                content: `<p>Human oversight only works if it's designed to be genuinely effective:</p>

                <h3>Counter Automation Bias</h3>
                <ul>
                    <li><strong>Don't show AI recommendation first:</strong> Have humans form initial judgment before seeing AI output</li>
                    <li><strong>Require justification:</strong> Make humans explain why they agree or disagree with AI</li>
                    <li><strong>Show confidence levels:</strong> Display uncertainty, not just predictions</li>
                    <li><strong>Include counter-evidence:</strong> Show factors that argue against the AI's recommendation</li>
                </ul>

                <h3>Enable Meaningful Review</h3>
                <ul>
                    <li>Provide sufficient information to understand the case</li>
                    <li>Explain what factors drove the AI recommendation</li>
                    <li>Allow adequate time for review</li>
                    <li>Provide tools to dig deeper when needed</li>
                </ul>

                <h3>Support Override Decisions</h3>
                <ul>
                    <li>Make it easy to override AI recommendations</li>
                    <li>Document override reasons for learning</li>
                    <li>Don't penalize staff for appropriate overrides</li>
                    <li>Track override patterns to identify AI issues</li>
                </ul>

                <div class="info-box example">
                    <div class="info-box-title">Good Design Example</div>
                    <p><strong>Benefits Review Interface:</strong> Shows applicant's full case file first. Human makes preliminary decision. Then shows AI recommendation with explanation. Human confirms or overrides, documenting reasoning. Override patterns are analyzed monthly.</p>
                </div>`
            },
            {
                title: 'EU AI Act Article 14: Human Oversight in Detail',
                content: `<p>Article 14 is the most detailed legal specification of human oversight anywhere, and a useful design brief even outside the EU. High-risk AI systems must be designed so that they can be effectively overseen by natural persons, with oversight measures <strong>commensurate with the risks, level of autonomy, and context of use</strong>.</p>

                <h3>What Overseers Must Be Enabled To Do (Article 14(4))</h3>
                <p>As appropriate and proportionate, the people assigned to oversight must be able to:</p>
                <ol>
                    <li><strong>Understand</strong> the system's relevant capacities and limitations and properly monitor its operation, including detecting and addressing anomalies, dysfunctions, and unexpected performance;</li>
                    <li><strong>Remain aware</strong> of the possible tendency to automatically rely or over-rely on the output (automation bias), especially for systems providing information or recommendations for decisions;</li>
                    <li><strong>Correctly interpret</strong> the system's output, taking into account available interpretation tools and methods;</li>
                    <li><strong>Decide</strong>, in any particular situation, not to use the system or to otherwise disregard, override, or reverse its output; and</li>
                    <li><strong>Intervene</strong> in the operation of the system or interrupt it through a "stop" button or similar procedure that allows it to come to a halt in a safe state.</li>
                </ol>

                <h3>The Two-Person Rule for Remote Biometric Identification (Article 14(5))</h3>
                <p>For remote biometric identification systems, no action or decision may be taken on the basis of an identification unless it has been separately verified and confirmed by <strong>at least two natural persons</strong> with the necessary competence, training, and authority - subject to limited exceptions in law enforcement, migration, border control, or asylum where national or EU law considers this disproportionate.</p>

                <div class="info-box important">
                    <div class="info-box-title">Shared Responsibility</div>
                    <p>Providers must build oversight capability into the system (Article 14), and deployers must assign oversight to people with the competence, training, authority, and support to exercise it (Article 26(2)). A well-designed "override" button is worthless if the staff using it lack the authority or time to press it.</p>
                </div>`
            },
            {
                title: 'What the Research Says About Automation Bias',
                content: `<p>Decades of research in aviation, medicine, and other safety-critical domains show that humans supervising automated systems behave in predictable ways that oversight design must account for.</p>

                <h3>Key Findings</h3>
                <ul>
                    <li><strong>Commission and omission errors:</strong> People both follow incorrect automated advice (commission) and fail to notice problems the automation did not flag (omission). A widely cited review by Parasuraman and Manzey (2010) found that automation bias affects both novices and experts and is not eliminated simply by training.</li>
                    <li><strong>Higher reliability can increase complacency:</strong> The more reliable a system usually is, the less carefully people check it - so its rare errors are more likely to pass unnoticed.</li>
                    <li><strong>Workload amplifies over-reliance:</strong> Under time pressure, people defer to automated recommendations more.</li>
                    <li><strong>The opposite failure exists too:</strong> "Algorithm aversion" describes people distrusting and ignoring a system after seeing it err, even when it outperforms them overall. Good oversight calibrates trust; it doesn't simply maximize skepticism.</li>
                </ul>

                <h3>The "Moral Crumple Zone"</h3>
                <p>Researcher Madeleine Clare Elish described how, in automated systems, responsibility for failures tends to collapse onto the nearest human operator - like a car's crumple zone absorbing impact - even when that person had little real ability to control the outcome. Oversight designs that place a human "in the loop" without genuine information, time, or authority risk creating exactly this: someone to blame rather than someone able to prevent harm.</p>

                <div class="info-box warning">
                    <div class="info-box-title">Design Implication</div>
                    <p>A human reviewer is a safeguard only if the conditions for meaningful review exist. Before claiming human oversight as a mitigation in a risk assessment, verify that reviewers have the information, time, training, and authority the task demands.</p>
                </div>`
            },
            {
                title: 'Staffing, Training, and Workload for Real Oversight',
                content: `<p>Oversight fails most often not through bad interface design but through operational pressure: too many cases, too little time, and incentives that reward speed over scrutiny.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Factor</th><th>Good Practice</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Workload</td><td>Set case volumes that allow genuine review, measured against the time a careful assessment actually takes; avoid quotas that make override effectively impossible</td></tr>
                        <tr><td>Training</td><td>Train reviewers on the system's limitations, typical error patterns, and automation bias specifically - not just on how to use the interface</td></tr>
                        <tr><td>Authority</td><td>Give reviewers clear, documented authority to override, with no penalty for justified disagreement with the system</td></tr>
                        <tr><td>Escalation</td><td>Provide a quick route to escalate uncertain or unusual cases to senior staff</td></tr>
                        <tr><td>Feedback</td><td>Tell reviewers what happened to cases they reviewed (for example, appeal outcomes) so they learn where the system and their own judgment were right or wrong</td></tr>
                        <tr><td>Calibration</td><td>Run periodic exercises where reviewers assess the same cases and compare results, to surface inconsistency</td></tr>
                    </tbody>
                </table>

                <div class="info-box example">
                    <div class="info-box-title">Warning Sign</div>
                    <p>If reviewers are measured primarily on throughput, and overriding a recommendation takes three times longer than accepting it because of extra documentation, the system is designed to produce rubber-stamping - whatever the policy says.</p>
                </div>`
            },
            {
                title: 'Measuring Whether Oversight Actually Works',
                content: `<p>Oversight is a control, and controls should be tested. Several metrics indicate whether human review is genuine.</p>

                <ul>
                    <li><strong>Override rate:</strong> Near-zero overrides over a long period may indicate rubber-stamping rather than a perfect system. Very high override rates may indicate a poor model. Track trends by case type and reviewer.</li>
                    <li><strong>Time on decision:</strong> Review times far shorter than a careful assessment requires suggest superficial review.</li>
                    <li><strong>Override quality:</strong> When reviewers override, are they more often right than the system? Appeal outcomes and quality audits answer this.</li>
                    <li><strong>Reviewer consistency:</strong> Do different reviewers reach similar decisions on similar cases?</li>
                    <li><strong>Seeded test cases:</strong> Some organizations insert known cases with deliberately incorrect recommendations into the review queue to test vigilance. If used, this must be transparent to staff as a quality practice and handled so no real person is affected.</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Report It Upward</div>
                    <p>Include oversight effectiveness metrics in regular governance reporting (see Course 5). Boards should know not only how a system performs, but whether the human safeguards around it are working.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'What is automation bias?',
                    options: [
                        'When AI systems favor certain groups',
                        'When humans over-rely on automated recommendations',
                        'When automated systems run faster than expected',
                        'When bias is introduced during automation of processes'
                    ],
                    correct: 1,
                    explanation: 'Automation bias is the human tendency to over-rely on automated recommendations, potentially accepting AI outputs without adequate critical evaluation.'
                },
                {
                    type: 'free-text',
                    question: 'Describe two interface design choices that could help counter automation bias in a benefits eligibility system.',
                    sampleAnswer: '1) Have the reviewer make a preliminary eligibility determination based on the application before showing the AI recommendation - this forces independent judgment rather than just confirming AI output. 2) Display not just the AI recommendation but also the top factors arguing against that recommendation, forcing reviewers to consider counter-evidence rather than just confirming the suggested decision.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under EU AI Act Article 14(5), what is required before acting on an identification made by a remote biometric identification system (outside the limited exceptions)?',
                    options: [
                        'Approval by the system provider',
                        'Separate verification and confirmation by at least two competent natural persons',
                        'A court order in every case',
                        'Nothing beyond the system\'s own confidence score'
                    ],
                    correct: 1,
                    explanation: 'Article 14(5) requires verification by at least two natural persons with the necessary competence, training, and authority, subject to narrow exceptions.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What does the "moral crumple zone" concept describe?',
                    options: [
                        'A safe testing environment for AI',
                        'Responsibility for automated-system failures collapsing onto the nearest human operator, even when they had little real control',
                        'A legal exemption for AI vendors',
                        'The point at which a model stops learning'
                    ],
                    correct: 1,
                    explanation: 'Elish\'s concept warns that placing a human in the loop without genuine control can create someone to blame rather than a real safeguard.'
                },
                {
                    type: 'free-text',
                    question: 'Over twelve months, reviewers overrode an AI fraud-flagging system in only 0.2% of cases, spending an average of 40 seconds per case. What might this indicate, and what would you investigate?',
                    sampleAnswer: 'An extremely low override rate combined with very short review times suggests reviewers may be rubber-stamping recommendations rather than exercising genuine judgment - possibly due to automation bias, workload pressure, or incentives favoring throughput. I would compare review time with the time a careful assessment requires, check workload and performance targets, examine whether overriding is harder than accepting, review appeal outcomes for flagged cases, and consider transparent seeded test cases to measure vigilance. If review is not meaningful, the system may in practice be making solely automated decisions, with legal implications under GDPR Article 22.'
                }
            ]
        }
    },
    'course-4-3': {
        title: 'Monitoring & Performance Management',
        sections: [
            {
                title: 'Why Deployed AI Needs Continuous Monitoring',
                content: `<p>An AI system that performed well at launch is not guaranteed to keep performing well. Monitoring is the practice of continuously watching a deployed system to catch degradation before it causes harm, rather than discovering it during an incident or complaint investigation.</p>

                <h3>Why Performance Changes After Deployment</h3>
                <ul>
                    <li><strong>Data drift:</strong> The statistical properties of real-world input data gradually diverge from the training data, degrading accuracy.</li>
                    <li><strong>Concept drift:</strong> The real-world relationship the model is trying to predict changes over time - for example, fraud patterns evolve as fraudsters adapt to detection methods.</li>
                    <li><strong>Population changes:</strong> The population a system serves shifts (demographically, behaviorally, economically), which can differentially affect subgroup performance even if overall accuracy looks stable.</li>
                    <li><strong>Upstream changes:</strong> Changes to data sources, feeder systems, or vendor-side models can silently alter a system's inputs or behavior.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">The Core Principle</div>
                    <p>Pre-deployment testing establishes a baseline. Monitoring is what confirms that baseline still holds a month, a quarter, and a year later - it is not optional follow-up, it is a core, ongoing governance obligation for any consequential AI system.</p>
                </div>`
            },
            {
                title: 'What to Monitor',
                content: `<p>A comprehensive monitoring program tracks several categories of signal, not just overall accuracy.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>What to Track</th><th>Why It Matters</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Technical performance</td><td>Accuracy, precision, recall against ground truth as it becomes available</td><td>Detects overall model degradation</td></tr>
                        <tr><td>Fairness metrics</td><td>Performance broken out by demographic and use-case subgroup</td><td>Catches disparate degradation that aggregate metrics hide</td></tr>
                        <tr><td>Input data characteristics</td><td>Statistical distribution of incoming data vs. training data</td><td>Early warning of drift before it shows up in outcome metrics</td></tr>
                        <tr><td>Usage patterns</td><td>Volume, unusual spikes, unexpected use cases</td><td>Flags misuse or use outside the system's intended and validated scope</td></tr>
                        <tr><td>Human override rates</td><td>How often and why human reviewers override AI recommendations</td><td>Rising override rates often signal declining model quality before formal metrics catch it</td></tr>
                        <tr><td>Complaints and appeals</td><td>Volume and nature of citizen complaints or appeals related to the system</td><td>A direct signal of real-world harm, not just statistical performance</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Override rate trends are one of the most underused monitoring signals. A steadily rising override rate for a specific case type often surfaces a genuine model problem well before it would appear in a quarterly accuracy report.</p>
                </div>`
            },
            {
                title: 'Building a Monitoring Program',
                content: `<p>Effective monitoring requires more than collecting metrics - it requires a structured program with clear ownership and response paths.</p>

                <h3>Program Components</h3>
                <ul>
                    <li><strong>Defined thresholds:</strong> Specific, pre-agreed thresholds that trigger review (e.g., a subgroup false-negative rate rising more than a defined percentage above baseline).</li>
                    <li><strong>Alerting:</strong> Automated alerts when thresholds are breached, rather than relying on someone remembering to check a dashboard.</li>
                    <li><strong>Regular review cadence:</strong> Scheduled reviews (monthly or quarterly, depending on risk level) even when no alert has fired, since some degradation is gradual rather than sudden.</li>
                    <li><strong>Clear escalation paths:</strong> A defined process for what happens when a threshold is breached - who is notified, who decides whether to pause the system, and how quickly a decision must be made.</li>
                    <li><strong>Accountable ownership:</strong> A named owner responsible for the monitoring program itself, not just for the underlying AI system.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Common Failure Mode</div>
                    <p>Many organizations build monitoring dashboards that nobody is accountable for actually watching. A dashboard without a named owner, a review cadence, and an escalation process is not a monitoring program - it's a screen that data flows past unnoticed.</p>
                </div>`
            },
            {
                title: 'Detecting Drift: Statistical Methods Explained',
                content: `<p>Governance professionals don't need to compute drift statistics themselves, but they should understand what the numbers on a monitoring dashboard mean and what thresholds trigger action.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Method</th><th>What It Measures</th><th>How It's Read</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Population Stability Index (PSI)</strong></td><td>How much the distribution of a variable or score has shifted from a baseline</td><td>A common industry rule of thumb: below 0.1 little change; 0.1-0.25 moderate change worth investigating; above 0.25 significant shift requiring action</td></tr>
                        <tr><td><strong>Kolmogorov-Smirnov test</strong></td><td>Whether two samples plausibly come from the same distribution</td><td>A small p-value suggests the live data differs from the training data</td></tr>
                        <tr><td><strong>Jensen-Shannon / KL divergence</strong></td><td>Distance between two probability distributions</td><td>Higher values indicate greater divergence; thresholds are set per system</td></tr>
                        <tr><td><strong>Performance metrics on labeled samples</strong></td><td>Actual accuracy, precision, recall, and subgroup error rates</td><td>The most direct signal, but depends on obtaining true outcomes</td></tr>
                    </tbody>
                </table>

                <h3>The Label Delay Problem</h3>
                <p>For many government decisions, the true outcome is only known much later - whether a flagged claim was really fraudulent may take months of investigation. Until then, accuracy can't be measured directly. Monitoring programs therefore combine <strong>leading indicators</strong> (input drift, score distribution shifts, override rates) with <strong>lagging indicators</strong> (measured accuracy once outcomes are known).</p>

                <div class="info-box tip">
                    <div class="info-box-title">Thresholds Are Governance Decisions</div>
                    <p>Rule-of-thumb thresholds like PSI 0.25 are starting points, not standards. The level of drift that should trigger action depends on the consequences of errors for the people affected - a decision for system owners and governance, documented in advance.</p>
                </div>`
            },
            {
                title: 'Monitoring Generative AI Systems',
                content: `<p>Generative AI - chatbots, drafting assistants, summarization tools - requires different monitoring, because outputs are open-ended text rather than a single score that can be compared to a known outcome.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>What to Monitor</th><th>How</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Factual accuracy ("hallucination")</td><td>Regular human review of a random sample of outputs against source material; checks that cited sources exist and support the claims</td></tr>
                        <tr><td>Harmful or inappropriate content</td><td>Automated content classifiers plus human review of flagged cases</td></tr>
                        <tr><td>Attempted misuse</td><td>Detection and logging of jailbreak and prompt injection attempts</td></tr>
                        <tr><td>Scope adherence</td><td>Whether the system stays within its intended purpose (e.g., a benefits chatbot giving legal or medical advice)</td></tr>
                        <tr><td>User feedback</td><td>Ratings and complaints, analyzed for patterns</td></tr>
                        <tr><td>Disparities</td><td>Quality differences across languages, dialects, or user groups</td></tr>
                        <tr><td>Cost and latency</td><td>Usage-based costs can rise sharply; slow responses degrade service</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">Caution With "AI Judging AI"</div>
                    <p>Using one language model to grade another's outputs scales review cheaply, but the grading model has its own errors and biases. Treat automated grading as triage that prioritizes what humans review, and periodically check it against human judgment - not as a replacement for human evaluation.</p>
                </div>`
            },
            {
                title: 'Monitoring Obligations in Law and Standards',
                content: `<p>Monitoring is increasingly a formal obligation rather than an optional good practice.</p>

                <ul>
                    <li><strong>EU AI Act Article 72:</strong> providers of high-risk systems must run a documented post-market monitoring system based on a post-market monitoring plan, actively collecting and analyzing performance data throughout the system's lifetime.</li>
                    <li><strong>EU AI Act Article 26(5):</strong> deployers must monitor the operation of high-risk systems on the basis of the instructions for use, inform the provider of risks, suspend use where necessary, and report serious incidents.</li>
                    <li><strong>NIST AI RMF MEASURE 3 and MANAGE 4:</strong> mechanisms for tracking identified risks over time, and documented, regularly monitored risk treatments and response plans.</li>
                    <li><strong>ISO/IEC 42001 Clause 9.1:</strong> the organization must determine what needs to be monitored and measured, the methods, when monitoring is performed, and when results are analyzed and evaluated.</li>
                    <li><strong>OMB M-25-21 (US federal agencies):</strong> ongoing monitoring is one of the minimum practices for high-impact AI.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Divide Responsibilities Explicitly</div>
                    <p>For vendor-supplied systems, the provider monitors across all its customers while the deployer monitors its own use. Agree in the contract what data flows in each direction - for example, the deployer reporting anomalies and the provider sharing performance trends - so nothing falls between the two.</p>
                </div>`
            },
            {
                title: 'Model Retirement and Decommissioning',
                content: `<p>Every AI system eventually reaches the end of its life. Retirement is a lifecycle stage that governance frameworks - including ISO/IEC 42001's life-cycle controls - expect organizations to plan for.</p>

                <h3>Triggers for Retirement</h3>
                <ul>
                    <li>Performance has degraded beyond what retraining can fix</li>
                    <li>The underlying policy or legal basis has changed</li>
                    <li>A better or safer alternative is available</li>
                    <li>The vendor withdraws support or the underlying model is deprecated</li>
                    <li>Risks identified through monitoring or incidents cannot be adequately mitigated</li>
                </ul>

                <h3>A Retirement Checklist</h3>
                <ol>
                    <li>Plan the transition to the replacement or manual process, and test it before switching off</li>
                    <li>Communicate the change to staff and, where relevant, to affected members of the public</li>
                    <li>Decide which data, logs, and model artifacts must be retained - for example, the technical documentation retention required of providers under EU AI Act Article 18, and records needed for pending appeals</li>
                    <li>Securely delete data and models that no longer need to be kept, consistent with data protection retention rules</li>
                    <li>Update the AI inventory and close out risk register entries</li>
                </ol>

                <div class="info-box tip">
                    <div class="info-box-title">Don't Lose the Ability to Explain Past Decisions</div>
                    <p>People affected by decisions made while a system was live may appeal long after it is retired. Keep enough documentation, logs, and model version information to explain and review past decisions for as long as challenges remain possible.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'What is "concept drift" as distinct from "data drift"?',
                    options: [
                        'They are the same thing',
                        'Concept drift is a change in the real-world relationship being predicted (e.g., evolving fraud patterns), while data drift is a change in the statistical properties of input data',
                        'Concept drift only affects rule-based systems',
                        'Concept drift is a type of security vulnerability'
                    ],
                    correct: 1,
                    explanation: 'Data drift refers to input data distributions changing; concept drift refers to the underlying real-world relationship a model is trying to predict changing, such as fraudsters adapting their methods over time.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which underused monitoring signal often reveals model quality decline before formal accuracy metrics do?',
                    options: ['Server uptime', 'Human override rate trends', 'Number of code deployments', 'Marketing spend'],
                    correct: 1,
                    explanation: 'A rising rate of human reviewers overriding AI recommendations for a specific case type is often an early, practical signal of declining model quality, well before quarterly accuracy reports would reveal it.'
                },
                {
                    type: 'multiple-choice',
                    question: 'A monitoring dashboard shows a Population Stability Index of 0.31 for the model\'s main input variable. Under the common rule of thumb, this indicates:',
                    options: [
                        'No meaningful change',
                        'A significant shift from the baseline that warrants action',
                        'That the model is perfectly accurate',
                        'That the model has been hacked'
                    ],
                    correct: 1,
                    explanation: 'Values above about 0.25 are conventionally treated as a significant distribution shift. The actual action threshold should be set by governance according to the impact of errors.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why do monitoring programs combine leading indicators (like input drift) with lagging indicators (like measured accuracy)?',
                    options: [
                        'Because regulators require exactly two indicators',
                        'Because true outcomes are often known only much later, so early warning signals are needed in the meantime',
                        'Because lagging indicators are always wrong',
                        'Because leading indicators measure accuracy directly'
                    ],
                    correct: 1,
                    explanation: 'The label delay problem means accuracy may not be measurable for months; leading indicators give earlier warning of likely problems.'
                },
                {
                    type: 'free-text',
                    question: 'Your agency plans to use one language model to automatically grade the accuracy of a citizen-facing chatbot\'s answers, and to stop human review. What would you advise?',
                    sampleAnswer: 'Automated grading is useful for scaling review and prioritizing which outputs humans look at, but the grading model has its own errors and biases and can miss the same kinds of mistakes as the system it grades. I would advise keeping regular human review of a random sample of answers, using the automated grader for triage, periodically comparing the grader\'s judgments with human assessments to measure its reliability, and continuing to track complaints and feedback - rather than removing human review entirely.'
                }
            ]
        }
    },
    'course-4-4': {
        title: 'Incident Response & Remediation',
        sections: [
            {
                title: 'What Counts as an AI Incident',
                content: `<p>AI incident response extends beyond traditional IT security incidents to cover a broader range of AI-specific failure modes, many of which don't involve any malicious actor at all.</p>

                <h3>Categories of AI Incidents</h3>
                <ul>
                    <li><strong>Discriminatory or unfair outcomes:</strong> The system produces systematically worse outcomes for a protected group, discovered through monitoring, audit, or complaints.</li>
                    <li><strong>Security incidents:</strong> Unauthorized access to the model, training data, or a successful adversarial attack causing incorrect outputs.</li>
                    <li><strong>Harmful or inappropriate content:</strong> Particularly relevant for generative AI systems producing offensive, false, or dangerous content.</li>
                    <li><strong>Unexpected behavior:</strong> The system behaves in ways not anticipated during design or testing, even without a clear "bug" to point to.</li>
                    <li><strong>Cascading errors:</strong> A single model error propagates through downstream systems or decisions before being caught.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">A Broader Definition Than "Security Breach"</div>
                    <p>Many AI incidents involve no hacking or malicious actor at all - a model can cause serious harm simply by behaving exactly as it was trained to, on data or in a context nobody anticipated. AI incident response processes must be built to catch and respond to both.</p>
                </div>`
            },
            {
                title: 'An AI Incident Response Lifecycle',
                content: `<p>Traditional cybersecurity incident response provides a useful starting structure, adapted for AI-specific characteristics.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Phase</th><th>AI-Specific Considerations</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Detect</strong></td><td>Relies heavily on monitoring signals (Module 4.3) and complaint channels, since many AI incidents have no obvious external trigger like a system outage</td></tr>
                        <tr><td><strong>Contain</strong></td><td>May mean pausing the system, reverting to a previous model version, or routing decisions to human review rather than a traditional network isolation response</td></tr>
                        <tr><td><strong>Assess</strong></td><td>Requires determining scope (how many decisions were affected, over what time period) and severity (what harm resulted), often requiring re-analysis of historical decisions</td></tr>
                        <tr><td><strong>Remediate</strong></td><td>May require correcting past decisions retroactively (e.g., reprocessing wrongly denied applications), not just fixing the system going forward</td></tr>
                        <tr><td><strong>Report</strong></td><td>May trigger regulatory reporting obligations (see below) in addition to internal escalation</td></tr>
                        <tr><td><strong>Learn</strong></td><td>Feed findings back into risk assessment, testing, and monitoring practices to prevent recurrence</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Establish AI incident response procedures and clear ownership before an incident occurs. Deciding who has authority to pause a production AI system, in the middle of an active incident, is far riskier than agreeing that authority in advance.</p>
                </div>`
            },
            {
                title: 'Remediation and Disclosure',
                content: `<p>Responding to the technical failure is only part of incident response - remediation must also address the people affected and any regulatory reporting obligations.</p>

                <h3>Remediating Harm to Affected Individuals</h3>
                <ul>
                    <li>Identify everyone plausibly affected, not just those who complained - many people affected by an AI error never realize the cause or file a complaint.</li>
                    <li>Correct the underlying decision where possible (reprocessing a wrongly denied application), not just the system going forward.</li>
                    <li>Communicate clearly and proactively with affected individuals rather than waiting for them to discover the error themselves.</li>
                </ul>

                <h3>Regulatory Reporting Obligations</h3>
                <p>Increasingly, AI-specific law creates affirmative reporting duties. For example, the EU AI Act requires providers of high-risk AI systems to report serious incidents to market surveillance authorities. Government agencies should map which incident categories trigger which reporting obligations under the frameworks applicable to their jurisdiction, well before an incident occurs, so the reporting clock doesn't start with confusion about whether or how to report.</p>

                <div class="info-box example">
                    <div class="info-box-title">Case in Point</div>
                    <p>An agency discovers that a benefits eligibility model incorrectly denied a subset of applications for three months due to an unnoticed data pipeline error. Full remediation means: identifying every affected application (not just those appealed), reprocessing them, proactively notifying affected citizens, assessing whether this meets any regulatory incident-reporting threshold, and updating monitoring to catch this failure mode earlier next time.</p>
                </div>`
            },
            {
                title: 'Shared Definitions and Learning From Others\' Incidents',
                content: `<p>Effective incident management starts with shared vocabulary. The OECD has published internationally agreed definitions that are increasingly used in policy and reporting frameworks:</p>
                <ul>
                    <li><strong>AI incident:</strong> an event where the development, use, or malfunction of one or more AI systems directly or indirectly leads to actual harm - including injury to health, disruption of critical infrastructure, violations of human rights or legal obligations, or harm to property, communities, or the environment.</li>
                    <li><strong>AI hazard:</strong> an event where the development, use, or malfunction of AI systems <em>could plausibly</em> lead to an AI incident - a "near miss" or latent risk.</li>
                </ul>

                <h3>Incident Repositories</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Resource</th><th>What It Offers</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>AI Incident Database (AIID)</strong></td><td>A public, crowd-sourced database of thousands of documented AI harms, searchable by sector, technology, and harm type</td></tr>
                        <tr><td><strong>OECD AI Incidents and Hazards Monitor (AIM)</strong></td><td>Tracks AI incidents reported in global news media, supporting trend analysis; the OECD has also proposed a common reporting framework so incidents are recorded consistently across jurisdictions</td></tr>
                        <tr><td><strong>Sector-specific reporting</strong></td><td>Existing channels such as medical device adverse-event reporting, which increasingly capture AI-related failures</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Pre-Mortem Using Others' Failures</div>
                    <p>Before deploying a new system, search incident databases for failures of similar systems in similar contexts. The most valuable risk assessments are informed by what has actually gone wrong elsewhere - not only by what the project team can imagine.</p>
                </div>`
            },
            {
                title: 'Severity Classification and Triage',
                content: `<p>Not every AI problem is a crisis, and treating every glitch as one exhausts response capacity. A predefined severity scheme enables fast, consistent triage.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Severity</th><th>Typical Criteria</th><th>Example Response</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Critical</strong></td><td>Death or serious harm; serious disruption of critical infrastructure; large-scale rights violations; likely to meet a legal serious-incident threshold</td><td>Immediate containment (suspend or revert); executive notification; regulatory reporting clock starts</td></tr>
                        <tr><td><strong>High</strong></td><td>Significant harm to individuals (e.g., wrongful denials of essential services); discriminatory pattern; personal data breach</td><td>Containment within hours; legal and data protection review; plan to identify all affected people</td></tr>
                        <tr><td><strong>Medium</strong></td><td>Degraded performance or limited harm that is reversible and contained</td><td>Investigation and fix within days; increased monitoring</td></tr>
                        <tr><td><strong>Low</strong></td><td>Minor issues with no meaningful harm</td><td>Log, fix in the normal change process, track for patterns</td></tr>
                    </tbody>
                </table>

                <h3>Factors in Severity Assessment</h3>
                <ul>
                    <li><strong>Impact:</strong> how serious is the harm to each affected person?</li>
                    <li><strong>Scope:</strong> how many people, over what period?</li>
                    <li><strong>Reversibility:</strong> can the harm be undone?</li>
                    <li><strong>Vulnerability:</strong> are affected people in vulnerable situations?</li>
                    <li><strong>Ongoing exposure:</strong> is harm still occurring while the system runs?</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">When in Doubt, Escalate</div>
                    <p>Early in an incident, scope is usually unknown and tends to grow. Classify at the higher plausible level and downgrade once the facts are clear - not the reverse, which risks missing legal reporting deadlines.</p>
                </div>`
            },
            {
                title: 'Overlapping Notification Duties',
                content: `<p>A single AI incident can trigger several different legal notification obligations, each with its own recipient, threshold, and deadline. Mapping them in advance is essential.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Obligation</th><th>Trigger</th><th>Deadline</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>EU AI Act Article 73 (serious incident, by provider)</td><td>Serious incident involving a high-risk AI system</td><td>2, 10, or 15 days depending on the type of incident (see Course 3, Module 3.1)</td></tr>
                        <tr><td>EU AI Act Article 26(5) (deployer)</td><td>Deployer identifies a serious incident or risk</td><td>Immediately inform the provider, and authorities as required</td></tr>
                        <tr><td>GDPR Article 33 (to supervisory authority)</td><td>Personal data breach - for example, an AI assistant disclosing one person's data to another</td><td>Without undue delay and, where feasible, within <strong>72 hours</strong> of becoming aware, unless the breach is unlikely to result in risk</td></tr>
                        <tr><td>GDPR Article 34 (to individuals)</td><td>Personal data breach likely to result in high risk to individuals</td><td>Without undue delay</td></tr>
                        <tr><td>Sectoral and cybersecurity rules</td><td>For example, NIS2 incident reporting for essential and important entities in the EU</td><td>Per the relevant regime</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">The 72-Hour Clock Is Often the First to Expire</div>
                    <p>AI incidents involving personal data - prompt injection that leaks records, a chatbot revealing case details, training data extraction - are personal data breaches as well as AI incidents. The GDPR 72-hour deadline will frequently fall before the AI Act deadlines, so data protection officers must be part of the AI incident response team from the first hour.</p>
                </div>`
            },
            {
                title: 'Blameless Post-Incident Review',
                content: `<p>The "Learn" phase is where incident response pays off - but only if people speak honestly about what happened. Blameless review, adopted from aviation safety and site reliability engineering, focuses on systems and conditions rather than individual fault.</p>

                <h3>A Structured Review</h3>
                <ol>
                    <li><strong>Timeline:</strong> reconstruct what happened, when, and who knew what, from logs and interviews.</li>
                    <li><strong>Contributing factors:</strong> examine technical (model, data, integration), process (testing, monitoring, change control), and human factors (workload, training, incentives) - incidents rarely have a single cause.</li>
                    <li><strong>Detection analysis:</strong> why wasn't this caught earlier, and what signal could have caught it?</li>
                    <li><strong>Corrective actions:</strong> specific, owned, time-bound actions - tracked to completion, not just recorded.</li>
                    <li><strong>Sharing:</strong> communicate lessons across the organization and, where appropriate, contribute to incident databases.</li>
                </ol>

                <div class="info-box tip">
                    <div class="info-box-title">Blameless Is Not Accountability-Free</div>
                    <p>Blameless review does not excuse negligence or misconduct. It recognizes that most failures arise from conditions that made errors likely - unrealistic workloads, missing monitoring, unclear ownership - and that fixing those conditions prevents recurrence far more reliably than disciplining the person who happened to be on duty (recall the "moral crumple zone" in Module 4.2).</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Which of the following would qualify as an AI incident, even without any malicious actor involved?',
                    options: [
                        'None - incidents require a hacker or attacker',
                        'A model behaving exactly as trained but producing systematically unfair outcomes on real-world data nobody anticipated',
                        'Only server downtime counts as an incident',
                        'Only incidents reported by the media count'
                    ],
                    correct: 1,
                    explanation: 'Many serious AI incidents involve no malicious actor at all - a model can cause real harm simply by behaving as trained in a context or on data nobody anticipated during design.'
                },
                {
                    type: 'free-text',
                    question: 'Why is it important to identify all individuals plausibly affected by an AI incident, not just those who filed a complaint?',
                    sampleAnswer: 'Many people affected by an AI error never realize the AI system was the cause, or don\'t know how to file a complaint, or may face barriers (language, digital access, awareness of appeal rights) that prevent them from complaining even if they suspect something is wrong. Limiting remediation to complainants only would leave many affected individuals without redress and would understate the true scope and severity of the incident, undermining both fairness and any regulatory obligation to assess and report the incident\'s actual scope.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under the OECD definitions, what distinguishes an "AI hazard" from an "AI incident"?',
                    options: [
                        'Hazards involve hardware; incidents involve software',
                        'An incident involves actual harm; a hazard is an event that could plausibly lead to harm',
                        'Hazards are always more serious than incidents',
                        'There is no difference'
                    ],
                    correct: 1,
                    explanation: 'The OECD defines an AI incident by actual harm and an AI hazard as an event that could plausibly lead to an incident - effectively a near miss or latent risk.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An internal AI assistant reveals one citizen\'s case details to another member of the public. Which deadline is likely to expire first?',
                    options: [
                        'The GDPR Article 33 notification to the supervisory authority, generally within 72 hours',
                        'A 30-day internal review deadline',
                        'An annual audit',
                        'None - this is not reportable'
                    ],
                    correct: 0,
                    explanation: 'This is a personal data breach as well as an AI incident; GDPR requires notification to the supervisory authority without undue delay and where feasible within 72 hours, unless the breach is unlikely to result in risk.'
                },
                {
                    type: 'free-text',
                    question: 'After an AI incident, a manager proposes disciplining the caseworker who approved the affected decisions. Using the concept of blameless review, how would you respond?',
                    sampleAnswer: 'I would recommend a blameless review first, focused on the conditions that made the error likely: whether the caseworker had the information, time, training, and authority to catch the problem, what their workload and performance targets were, whether monitoring should have detected the issue, and whether the system was presented in a way that encouraged over-reliance. Most incidents arise from these systemic factors; disciplining the person on duty risks creating a "moral crumple zone" while leaving the real causes in place. Blameless review does not excuse genuine negligence or misconduct, but those conclusions should follow evidence rather than precede it.'
                }
            ]
        }
    },
    'course-4-5': {
        title: 'Change Management & System Updates',
        sections: [
            {
                title: 'Why AI Changes Are Different',
                content: `<p>Traditional software change management assumes that a specific code change produces a predictable, testable effect. AI systems complicate this assumption in ways that require adapted change management practice.</p>

                <h3>What Makes AI Change Management Different</h3>
                <ul>
                    <li><strong>Retraining changes behavior unpredictably:</strong> Updating a model with new training data can shift behavior across the board in ways that are hard to fully predict or scope in advance, unlike a targeted code fix.</li>
                    <li><strong>"Silent" vendor-side updates:</strong> When using a vendor's hosted AI service or API, the underlying model can change without the deploying agency initiating or even being clearly notified of the change.</li>
                    <li><strong>Non-obvious change triggers:</strong> Changes to upstream data sources, feature definitions, or thresholds can meaningfully alter system behavior even when no one describes it as a "system change."</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">The Governance Risk</div>
                    <p>An organization can have rigorous initial validation and still suffer serious AI failures if it doesn't extend the same rigor to changes made after deployment - especially changes it didn't initiate itself, such as a vendor silently updating an underlying model.</p>
                </div>`
            },
            {
                title: 'A Change Management Framework for AI',
                content: `<p>Effective AI change management classifies changes by type and risk, applying proportional re-validation to each.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Change Type</th><th>Example</th><th>Re-validation Needed</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Data refresh / retrain on new data</td><td>Periodic retraining on the latest year of data</td><td>Full performance and fairness re-testing across subgroups</td></tr>
                        <tr><td>Threshold adjustment</td><td>Changing the score cutoff for flagging a case</td><td>Re-testing precision/recall trade-offs and downstream volume impact</td></tr>
                        <tr><td>Feature change</td><td>Adding or removing an input feature</td><td>Full re-validation, including bias/proxy analysis of the new feature</td></tr>
                        <tr><td>Full model replacement</td><td>Switching to a new model architecture or vendor</td><td>Treat as a new system: complete risk assessment and validation cycle</td></tr>
                        <tr><td>Underlying vendor model update</td><td>A SaaS AI vendor upgrades their model version</td><td>Regression testing against your specific use cases before and after, regardless of vendor assurances</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Maintain a fixed regression test set specific to your use case - real (or representative) cases with known correct outcomes - that you can re-run against any model version, old or new, to quickly detect behavioral changes regardless of what triggered them.</p>
                </div>`
            },
            {
                title: 'Managing Vendor-Side Model Changes',
                content: `<p>The hardest change management challenge is often the one least within an organization's direct control: changes a vendor makes to a hosted or API-based AI system.</p>

                <h3>Practical Safeguards</h3>
                <ul>
                    <li><strong>Contractual change notification:</strong> Negotiate advance notice of material model changes as a procurement requirement (see Module 4.1), even if the vendor cannot give the agency approval rights over the change itself.</li>
                    <li><strong>Independent regression testing:</strong> Run your own fixed test set against the vendor's system periodically, and specifically after any known update, rather than relying solely on vendor assurances that "nothing changed."</li>
                    <li><strong>Version pinning where offered:</strong> Some vendors allow pinning to a specific model version rather than auto-upgrading to the latest - use this where risk tolerance requires stability, understanding it may mean forgoing improvements too.</li>
                    <li><strong>Fallback plans:</strong> Maintain the ability to revert to human-only processing or a prior model version quickly if a vendor update degrades performance in production.</li>
                </ul>

                <div class="info-box example">
                    <div class="info-box-title">Case in Point</div>
                    <p>An agency using a vendor's document-classification API notices a shift in classification patterns following an unannounced vendor model update. Because the agency maintained its own regression test set, it detected the shift within days rather than months, and had contractual grounds (from Module 4.1's change-notification clause) to require the vendor to investigate and remediate.</p>
                </div>`
            },
            {
                title: '"Substantial Modification" and Predetermined Change Plans',
                content: `<p>Regulators recognize that AI systems change, and have created specific concepts for deciding when a change is significant enough to require fresh regulatory review.</p>

                <h3>EU AI Act: Substantial Modification</h3>
                <p>Article 3(23) defines a <strong>substantial modification</strong> as a change to an AI system after it is placed on the market or put into service that was not foreseen or planned in the provider's initial conformity assessment and that affects the system's compliance with the high-risk requirements, or modifies its intended purpose. Consequences:</p>
                <ul>
                    <li>A substantially modified high-risk system must undergo a <strong>new conformity assessment</strong> (Article 43(4)).</li>
                    <li>A deployer or other party who makes a substantial modification can <strong>become the provider</strong>, with full provider obligations (Article 25 - see Course 3, Module 3.1).</li>
                    <li>However, changes to a system that continues to learn after deployment are <strong>not</strong> substantial modifications if they were <strong>pre-determined by the provider</strong> at the initial conformity assessment and documented in the technical documentation.</li>
                </ul>

                <h3>A Parallel: FDA Predetermined Change Control Plans</h3>
                <p>In the US, the Food and Drug Administration finalized guidance in December 2024 allowing manufacturers of AI-enabled medical device software to submit a <strong>Predetermined Change Control Plan (PCCP)</strong>: a description of planned modifications, the methodology for developing and validating them, and an assessment of their impact. Changes made within an authorized PCCP do not require a new marketing submission.</p>

                <div class="info-box important">
                    <div class="info-box-title">The Shared Principle</div>
                    <p>Both regimes reward planning: changes that are anticipated, bounded, and governed by a documented validation method up front can proceed efficiently; unplanned changes trigger fresh review. Agencies can apply the same idea internally by pre-approving categories of change - for example, routine retraining on new data within defined performance and fairness bounds - while requiring full review for anything outside them.</p>
                </div>`
            },
            {
                title: 'MLOps Controls That Make Change Governable',
                content: `<p>Change management depends on technical infrastructure that records exactly what changed and allows reversal. "MLOps" (machine learning operations) practices provide this.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Control</th><th>Governance Value</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Model registry</strong></td><td>A single record of every model version, its status (development, approved, production, retired), and its approval history</td></tr>
                        <tr><td><strong>Versioning of data, code, and configuration</strong></td><td>Ability to reproduce exactly which data and settings produced a given model - essential for investigating incidents and answering appeals</td></tr>
                        <tr><td><strong>Lineage tracking</strong></td><td>Traceability from a production prediction back to the model version and training data behind it</td></tr>
                        <tr><td><strong>Automated evaluation gates</strong></td><td>Deployment pipelines that block promotion unless accuracy, subgroup fairness, and regression tests meet predefined thresholds</td></tr>
                        <tr><td><strong>Approval workflow</strong></td><td>Required human sign-off, recorded in the registry, before production deployment</td></tr>
                        <tr><td><strong>Rollback capability</strong></td><td>Ability to revert quickly to the last approved version if problems emerge</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Governance Asks, Engineering Answers</div>
                    <p>You don't need to choose MLOps tools. Ask the technical team: "For any production decision, can we identify the exact model version and training data used? Can a model reach production without passing the agreed fairness tests? How fast can we roll back?" Clear answers indicate change is governable; vague answers indicate risk.</p>
                </div>`
            },
            {
                title: 'Designing the Change Approval Process',
                content: `<p>A proportionate change approval process routes each change to the right level of scrutiny without creating bottlenecks for routine updates.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Change Category</th><th>Example</th><th>Approver</th><th>Evidence Required</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Pre-approved routine</td><td>Scheduled retraining within predefined bounds</td><td>System owner</td><td>Automated gate results within bounds</td></tr>
                        <tr><td>Standard</td><td>Threshold adjustment; new feature</td><td>System owner plus risk/compliance review</td><td>Re-validation report, including fairness and downstream impact</td></tr>
                        <tr><td>Major</td><td>New model architecture; new use or population</td><td>AI governance board</td><td>Updated risk assessment, DPIA/FRIA review, full validation</td></tr>
                        <tr><td>Emergency</td><td>Rollback or suspension after an incident</td><td>Designated on-call authority</td><td>Retrospective review within an agreed period</td></tr>
                    </tbody>
                </table>

                <p>Every change record should state what changed, why, who approved it, which tests were run and their results, and the rollback plan. These records become the "description of relevant changes" that technical documentation must contain (EU AI Act Annex IV) and evidence for ISO/IEC 42001's planning-of-changes and life-cycle controls.</p>`
            },
            {
                title: 'Generative AI: Configuration Is Change',
                content: `<p>With generative AI systems, behavior can change substantially without anyone retraining a model. These configuration elements should be under the same change control as code:</p>
                <ul>
                    <li><strong>System prompts and instructions:</strong> a one-sentence edit to a chatbot's instructions can alter tone, scope, refusal behavior, and accuracy.</li>
                    <li><strong>Retrieval sources:</strong> adding, removing, or updating documents in a retrieval-augmented system changes what answers the system can give and how accurate they are.</li>
                    <li><strong>Tool and permission settings:</strong> granting an assistant or agent access to a new system or action materially changes its risk profile (see Module 3.4 on agentic AI).</li>
                    <li><strong>Underlying model version:</strong> switching to a newer model from the same provider can change behavior in ways that don't show up in general benchmarks.</li>
                    <li><strong>Safety filters and parameters:</strong> changes to content filters or generation settings affect what the system will produce.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Build an Evaluation Set Before Launch</div>
                    <p>Maintain a fixed set of representative prompts - including difficult, adversarial, and out-of-scope ones - with expected or acceptable responses. Re-run it after every configuration change, and require review when results change. Without this, prompt tweaks made to fix one problem can silently create others.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Why is a vendor\'s "silent" model update a governance risk even if the agency made no changes of its own?',
                    options: [
                        'It isn\'t a risk - vendors always test changes thoroughly',
                        'The underlying system behavior can change without the deploying agency\'s knowledge or re-validation, potentially degrading performance or fairness undetected',
                        'Vendor updates only ever improve performance',
                        'This scenario cannot occur with cloud-based AI services'
                    ],
                    correct: 1,
                    explanation: 'When a vendor updates an underlying hosted model, the deploying agency\'s system behavior can shift without any change on the agency\'s side, making detection dependent on the agency\'s own monitoring and regression testing rather than an internal change log.'
                },
                {
                    type: 'free-text',
                    question: 'What is the value of maintaining a fixed, organization-specific regression test set for an AI system?',
                    sampleAnswer: 'A fixed regression test set - representative cases with known correct outcomes specific to your actual use case - lets you quickly detect behavioral changes in a model regardless of what triggered them, whether an internal retrain, a threshold change, or an unannounced vendor-side update. Without it, an organization has to rely on vendor assurances or wait for problems to surface through complaints or monitoring alerts, both of which are slower and less reliable than proactively re-running a known test set after any change.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under the EU AI Act, which change to a continuously learning high-risk system is NOT a substantial modification?',
                    options: [
                        'Any change made after deployment',
                        'A change pre-determined by the provider at the initial conformity assessment and documented in the technical documentation',
                        'A change to the system\'s intended purpose',
                        'An unplanned change affecting compliance with the high-risk requirements'
                    ],
                    correct: 1,
                    explanation: 'Article 43(4) provides that pre-determined, documented changes to systems that continue to learn are not substantial modifications; unplanned changes affecting compliance or intended purpose are.'
                },
                {
                    type: 'multiple-choice',
                    question: 'A team edits the system prompt of a public-facing chatbot to make it more concise. Under good change management for generative AI, this should be:',
                    options: [
                        'Exempt from change control because no code changed',
                        'Treated as a change, with the evaluation set re-run and results reviewed before release',
                        'Approved only by the vendor',
                        'Applied directly in production and monitored afterward'
                    ],
                    correct: 1,
                    explanation: 'System prompts are configuration that can significantly alter behavior, so edits should go through change control with evaluation before release.'
                },
                {
                    type: 'free-text',
                    question: 'Design a simple, proportionate change approval scheme for an AI eligibility system, explaining which changes require which level of approval.',
                    sampleAnswer: 'Pre-approved routine changes, such as scheduled retraining on new data, can be approved by the system owner if automated gates confirm accuracy and subgroup fairness remain within predefined bounds. Standard changes, such as adjusting the decision threshold or adding a feature, need system-owner approval plus risk and compliance review supported by a re-validation report. Major changes, such as a new model architecture or extending the system to a new population, go to the AI governance board with an updated risk assessment, DPIA/FRIA review, and full validation. Emergency changes like rollback after an incident can be made by an on-call authority, with retrospective review. Every change is recorded with rationale, approver, test results, and a rollback plan.'
                }
            ]
        }
    },
    'course-4-6': {
        title: 'Operations Assessment & Certification',
        sections: [
            {
                title: 'Course Summary',
                content: `<p>This operations module has equipped you with practical guidance for governing AI systems throughout deployment, not just before launch:</p>

                <h3>Key Takeaways</h3>
                <ul>
                    <li><strong>Procurement:</strong> Contractual protections (documentation, audit, and change-notification rights) negotiated before signing determine how much governance visibility an agency retains for the life of a vendor AI system.</li>
                    <li><strong>Human Oversight:</strong> Effective oversight must be actively designed to counter automation bias, not simply inserted as a rubber-stamp approval step.</li>
                    <li><strong>Monitoring:</strong> Deployed AI requires continuous monitoring across technical performance, fairness, and override-rate signals - a one-time launch validation is not sufficient.</li>
                    <li><strong>Incident Response:</strong> AI incidents extend well beyond security breaches to include discriminatory outcomes and unexpected behavior, often with no malicious actor involved, and may trigger regulatory reporting duties.</li>
                    <li><strong>Change Management:</strong> AI changes - including vendor-initiated ones outside an agency's direct control - require proportional re-validation, not just traditional software release testing.</li>
                </ul>

                <h3>Next Steps</h3>
                <p>With this operational foundation, you're ready to proceed to:</p>
                <ul>
                    <li><strong>Course 5:</strong> Strategic Leadership & Governance - building the organizational structures that sustain these operational practices over time</li>
                </ul>`
            },
            {
                title: 'Capstone Tool: An Operational Governance Runbook',
                content: `<p>This runbook consolidates the course into lifecycle stages. Adapt it as the operating procedure for any consequential AI system your agency acquires or runs.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Stage</th><th>Key Activities</th><th>Authority / Reference</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Acquire</strong></td><td>Outcome-based tender; governance criteria weighted in evaluation; proof of concept on agency data; documentation, audit, change-notification, data, no-training, and exit clauses; foundation model disclosure and flow-down terms</td><td>EU MCC-AI; OMB M-25-22; NIST GOVERN 6, MANAGE 3; ISO/IEC 42001 A.10</td></tr>
                        <tr><td><strong>Prepare</strong></td><td>Assign and train oversight staff; set realistic workloads; design the review interface against automation bias; give documented override authority</td><td>EU AI Act Arts. 14, 26(2)</td></tr>
                        <tr><td><strong>Launch</strong></td><td>Confirm logging and retention; inform affected persons; register uses where required; agree provider/deployer monitoring split; build the evaluation or regression set</td><td>EU AI Act Arts. 12, 26; GDPR</td></tr>
                        <tr><td><strong>Monitor</strong></td><td>Drift, subgroup performance, override rates, complaints; for generative AI, sampled human review; thresholds and named owners; regular review cadence</td><td>EU AI Act Arts. 26(5), 72; NIST MEASURE 3; ISO/IEC 42001 Clause 9.1</td></tr>
                        <tr><td><strong>Respond</strong></td><td>Severity triage; containment; parallel AI Act and GDPR notifications; identify all affected people; remediate past decisions; blameless review</td><td>EU AI Act Art. 73; GDPR Arts. 33-34; OECD incident definitions</td></tr>
                        <tr><td><strong>Change</strong></td><td>Classify changes; re-validate proportionately; substantial-modification check; change control for prompts, retrieval, tools, and model versions</td><td>EU AI Act Arts. 3(23), 25, 43(4)</td></tr>
                        <tr><td><strong>Retire</strong></td><td>Tested transition; retention of records needed for appeals; secure deletion; inventory update</td><td>EU AI Act Art. 18; GDPR storage limitation</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">The Thread Running Through Every Stage</div>
                    <p>Every stage depends on two things: a <strong>named owner</strong> and a <strong>record</strong>. Most operational AI failures in this course trace back to activity nobody owned (an unwatched dashboard) or decisions nobody recorded (an undocumented change). If you implement nothing else, assign owners and keep records.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'An agency\'s AI vendor updates their underlying model without prior notice, and the agency only discovers the change through its own regression testing weeks later. What procurement-stage protection would have most directly prevented this gap?',
                    options: [
                        'A lower contract price',
                        'A contractual change-notification requirement giving advance notice of material model updates',
                        'A longer contract term',
                        'A requirement that the vendor use open-source software'
                    ],
                    correct: 1,
                    explanation: 'Change-notification clauses, negotiated during procurement, are specifically designed to close this gap by requiring vendors to notify the agency before material model changes reach production.'
                },
                {
                    type: 'multiple-choice',
                    question: 'A steadily increasing rate of human reviewers overriding an AI system\'s recommendations for a specific case type is best understood as:',
                    options: [
                        'Irrelevant operational noise',
                        'A useful early monitoring signal that often reveals declining model quality before formal accuracy metrics do',
                        'Proof that human reviewers are performing poorly',
                        'A sign that human oversight should be removed'
                    ],
                    correct: 1,
                    explanation: 'Rising override rates are a valuable, underused monitoring signal that frequently surfaces model degradation earlier than periodic formal accuracy reporting would.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which EU AI Act article sets out what human overseers of high-risk systems must be enabled to do, including overriding output and stopping the system?',
                    options: ['Article 5', 'Article 14', 'Article 50', 'Article 99'],
                    correct: 1,
                    explanation: 'Article 14 specifies the human oversight capabilities high-risk systems must support; Article 26(2) requires deployers to assign competent, trained, and authorized people to exercise them.'
                },
                {
                    type: 'multiple-choice',
                    question: 'According to the runbook, which two elements underpin every stage of operational AI governance?',
                    options: [
                        'A large budget and an external consultant',
                        'A named owner and a record',
                        'A vendor guarantee and an insurance policy',
                        'A chatbot and a dashboard'
                    ],
                    correct: 1,
                    explanation: 'Most operational failures trace back to activities nobody owned or decisions nobody recorded; assigning owners and keeping records underpins every stage.'
                },
                {
                    type: 'free-text',
                    question: 'Your agency discovers that a fraud-detection model has been producing biased outcomes against a specific demographic group for the past two months, caused by an undetected retraining issue. Walk through how the incident response, remediation, and change management practices from this course would apply.',
                    sampleAnswer: 'Incident response: treat this as an AI incident even though no malicious actor was involved - classify severity (likely high, given discriminatory harm), contain by reverting to the last validated model version, and assess scope over the two months. Check notification duties in parallel: a possible EU AI Act serious incident if fundamental rights obligations were infringed, and GDPR if personal data was mishandled. Remediation: identify everyone plausibly affected, not just complainants, correct wrongly flagged cases, and notify affected individuals. Then run a blameless review. Change management: the cause was a retraining change that bypassed fairness re-validation, so retraining should be gated by automated subgroup fairness tests in the deployment pipeline, recorded in the model registry with approval, and monitoring should track subgroup error rates so drift is caught within days.'
                }
            ]
        }
    }
};

// Extended content for Course 5: Leadership
const COURSE_5_CONTENT = {
    'course-5-1': {
        title: 'Building AI Governance Structures',
        sections: [
            {
                title: 'Organizational Models for AI Governance',
                content: `<p>Effective AI governance requires appropriate organizational structures. There's no one-size-fits-all model - the right approach depends on organizational size, AI maturity, and risk profile.</p>

                <h3>Common Models</h3>

                <h4>Centralized Model</h4>
                <p>A single AI governance body oversees all AI activities.</p>
                <ul>
                    <li><strong>Pros:</strong> Consistent standards, clear accountability, efficient expertise use</li>
                    <li><strong>Cons:</strong> Can become bottleneck, may lack domain expertise</li>
                    <li><strong>Best for:</strong> Smaller organizations, early AI adoption</li>
                </ul>

                <h4>Federated Model</h4>
                <p>Central body sets standards; business units implement with oversight.</p>
                <ul>
                    <li><strong>Pros:</strong> Combines consistency with domain expertise, scales better</li>
                    <li><strong>Cons:</strong> Requires coordination, potential for inconsistency</li>
                    <li><strong>Best for:</strong> Larger organizations, mature AI programs</li>
                </ul>

                <h4>Embedded Model</h4>
                <p>Governance responsibilities distributed across existing structures.</p>
                <ul>
                    <li><strong>Pros:</strong> Integrates with existing processes, empowers teams</li>
                    <li><strong>Cons:</strong> Risk of inconsistency, harder to oversee</li>
                    <li><strong>Best for:</strong> Organizations with strong existing governance</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Key Success Factor</div>
                    <p>Regardless of model, AI governance needs executive sponsorship, clear authority, and adequate resourcing. Without these, governance becomes advisory rather than effective.</p>
                </div>`
            },
            {
                title: 'Key Governance Roles',
                content: `<p>Effective AI governance requires clear roles and responsibilities:</p>

                <h3>Executive Sponsor</h3>
                <ul>
                    <li>Sets strategic direction for responsible AI</li>
                    <li>Ensures adequate resources and authority</li>
                    <li>Champions governance at leadership level</li>
                    <li>Accountable for overall AI governance</li>
                </ul>

                <h3>AI Governance Lead / AI Ethics Officer</h3>
                <ul>
                    <li>Day-to-day leadership of governance function</li>
                    <li>Develops and maintains policies and standards</li>
                    <li>Coordinates governance activities</li>
                    <li>Reports to executive sponsor</li>
                </ul>

                <h3>AI Ethics Board / Review Committee</h3>
                <ul>
                    <li>Reviews high-risk AI projects</li>
                    <li>Provides ethical guidance on edge cases</li>
                    <li>Includes diverse perspectives (technical, legal, ethical, domain)</li>
                    <li>May include external members</li>
                </ul>

                <h3>Project-Level Roles</h3>
                <ul>
                    <li><strong>AI Project Lead:</strong> Responsible for governance compliance in their project</li>
                    <li><strong>Data Steward:</strong> Ensures data governance requirements are met</li>
                    <li><strong>Technical Reviewer:</strong> Assesses technical aspects (bias, security)</li>
                </ul>

                <table class="content-table">
                    <thead>
                        <tr>
                            <th>Role</th>
                            <th>Authority</th>
                            <th>Accountability</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>Executive Sponsor</td>
                            <td>Approve/halt major AI initiatives</td>
                            <td>Overall AI governance outcomes</td>
                        </tr>
                        <tr>
                            <td>Governance Lead</td>
                            <td>Require compliance activities</td>
                            <td>Governance processes functioning</td>
                        </tr>
                        <tr>
                            <td>Ethics Board</td>
                            <td>Approve/reject high-risk projects</td>
                            <td>Review quality and consistency</td>
                        </tr>
                        <tr>
                            <td>Project Lead</td>
                            <td>Project-level decisions</td>
                            <td>Project compliance</td>
                        </tr>
                    </tbody>
                </table>`
            },
            {
                title: 'Governance Processes',
                content: `<p>Structures need processes to be effective. Key governance processes include:</p>

                <h3>AI Project Intake</h3>
                <ul>
                    <li>Initial assessment of proposed AI projects</li>
                    <li>Risk classification</li>
                    <li>Determination of governance requirements</li>
                    <li>Resource allocation</li>
                </ul>

                <h3>Risk Assessment</h3>
                <ul>
                    <li>Systematic evaluation of AI risks</li>
                    <li>Documented analysis and mitigation plans</li>
                    <li>Appropriate approval based on risk level</li>
                    <li>Periodic reassessment</li>
                </ul>

                <h3>Ethics Review</h3>
                <ul>
                    <li>Evaluation of ethical implications</li>
                    <li>Stakeholder impact assessment</li>
                    <li>Guidance on ethical gray areas</li>
                    <li>Documentation of decisions</li>
                </ul>

                <h3>Deployment Approval</h3>
                <ul>
                    <li>Pre-deployment checklist completion</li>
                    <li>Sign-off from required parties</li>
                    <li>Documentation for audit trail</li>
                    <li>Monitoring plan activation</li>
                </ul>

                <h3>Ongoing Monitoring</h3>
                <ul>
                    <li>Performance and fairness monitoring</li>
                    <li>Incident tracking and response</li>
                    <li>Periodic governance reviews</li>
                    <li>Continuous improvement</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Integration Tip</div>
                    <p>Don't create parallel processes - integrate AI governance into existing project management, procurement, and IT governance frameworks wherever possible.</p>
                </div>`
            },
            {
                title: 'What the Standards Require of Leadership',
                content: `<p>International standards place explicit, auditable duties on top management and governing bodies - AI governance cannot be fully delegated to a technical team.</p>

                <h3>ISO/IEC 42001 Clause 5: Leadership</h3>
                <ul>
                    <li><strong>5.1 Leadership and commitment:</strong> top management must demonstrate commitment by ensuring the AI policy and objectives are established and compatible with strategic direction, integrating AI management system requirements into business processes, ensuring resources are available, communicating the importance of effective AI management, and directing and supporting people to contribute.</li>
                    <li><strong>5.2 AI policy:</strong> top management must establish an AI policy that is appropriate to the organization's purpose, provides a framework for setting AI objectives, and includes commitments to meet applicable requirements and to continual improvement.</li>
                    <li><strong>5.3 Roles, responsibilities, and authorities:</strong> top management must assign and communicate responsibilities and authorities for relevant roles.</li>
                </ul>

                <h3>ISO/IEC 38507:2022 - Governance of AI for Governing Bodies</h3>
                <p>Where ISO/IEC 42001 addresses management systems, ISO/IEC 38507 is written for <strong>governing bodies</strong> - boards, councils, and their equivalents in public bodies. It explains the governance implications of using AI, including maintaining accountability when decisions are delegated to AI systems, setting the organization's risk appetite for AI, and ensuring appropriate oversight of AI use across the organization.</p>

                <div class="info-box important">
                    <div class="info-box-title">Accountability Cannot Be Automated</div>
                    <p>A recurring theme across these standards: an organization can delegate tasks to AI systems, but its governing body remains accountable for the outcomes. "The algorithm decided" is never an acceptable answer to a board, a regulator, or a court.</p>
                </div>`
            },
            {
                title: 'The Chief AI Officer Role',
                content: `<p>A dedicated senior leader for AI has become common in large organizations and, for US federal agencies, mandatory: OMB Memorandum M-25-21 requires each agency to designate a <strong>Chief AI Officer (CAIO)</strong>.</p>

                <h3>Typical CAIO Responsibilities</h3>
                <ul>
                    <li>Leading the organization's AI strategy and promoting responsible adoption</li>
                    <li>Coordinating AI governance, including the AI inventory and risk management practices</li>
                    <li>Overseeing compliance with applicable AI law and policy</li>
                    <li>Advising leadership on AI risks and opportunities</li>
                    <li>Building AI capability and literacy across the workforce</li>
                </ul>

                <h3>Relationships With Other Senior Roles</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Role</th><th>Shared Territory With the CAIO</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Chief Information Officer</td><td>Infrastructure, platforms, and technology architecture</td></tr>
                        <tr><td>Chief Data Officer</td><td>Data quality, data governance, and training data</td></tr>
                        <tr><td>Chief Information Security Officer</td><td>AI security, adversarial threats, and AI-related incidents</td></tr>
                        <tr><td>Data Protection Officer</td><td>DPIAs, lawful basis, and data subject rights</td></tr>
                        <tr><td>General Counsel</td><td>Regulatory compliance, liability, and contracts</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">A Title Without Authority</div>
                    <p>A CAIO who can promote AI but cannot pause a non-compliant system has only half a role. Define clearly whether the CAIO can block or suspend deployments, and how disagreements with business owners are escalated.</p>
                </div>`
            },
            {
                title: 'Board and Governing Body Oversight of AI',
                content: `<p>Boards and governing bodies do not need technical expertise in AI, but they do need enough literacy and information to exercise genuine oversight.</p>

                <h3>Questions Every Governing Body Should Be Able to Answer</h3>
                <ol>
                    <li>What AI systems does the organization use, and which are high-risk or high-impact?</li>
                    <li>What is our risk appetite for AI, and has it been formally approved?</li>
                    <li>Who is accountable for each significant AI system?</li>
                    <li>What AI incidents or near misses have occurred, and what was learned?</li>
                    <li>Which laws and regulatory deadlines apply to our AI, and are we on track?</li>
                    <li>How do we know our human oversight arrangements actually work?</li>
                    <li>What is our dependence on external AI providers, and what happens if one fails?</li>
                </ol>

                <h3>Structural Choices</h3>
                <ul>
                    <li><strong>Where AI oversight sits:</strong> an existing risk or audit committee, a technology committee, or the full board - with a clear statement of which.</li>
                    <li><strong>Competence:</strong> board training on AI, and in some cases recruiting members with relevant expertise or appointing external advisers.</li>
                    <li><strong>Reporting cadence:</strong> regular AI risk reporting (see Module 5.4), plus immediate escalation criteria for serious incidents.</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>If board members cannot answer question 1 - what AI the organization uses - every other governance activity is built on sand. An inventory, reported to the board, is often the single highest-value first step.</p>
                </div>`
            },
            {
                title: 'Policy Architecture: From Principles to Procedures',
                content: `<p>Effective governance needs a coherent hierarchy of documents, each with a different purpose and audience. Many organizations stall at a statement of AI principles without building the layers beneath it.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Layer</th><th>Purpose</th><th>Example</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Principles</strong></td><td>High-level values</td><td>"We will use AI in ways that are fair, transparent, and accountable."</td></tr>
                        <tr><td><strong>Policy</strong></td><td>Mandatory rules and accountabilities, approved by leadership</td><td>AI Policy: all AI systems must be inventoried, risk-classified, and approved before use</td></tr>
                        <tr><td><strong>Standards</strong></td><td>Specific, measurable requirements</td><td>Risk classification standard; minimum testing standard for high-risk systems</td></tr>
                        <tr><td><strong>Procedures</strong></td><td>Step-by-step processes</td><td>AI project intake procedure; incident response procedure</td></tr>
                        <tr><td><strong>Guidelines</strong></td><td>Recommended practice and help</td><td>Guidance on writing plain-language explanations</td></tr>
                    </tbody>
                </table>

                <h3>Policies Most Organizations Need</h3>
                <ul>
                    <li>An overarching AI policy (required as the ISO/IEC 42001 Clause 5.2 AI policy)</li>
                    <li>A generative AI acceptable use policy for staff</li>
                    <li>An AI risk classification and approval standard</li>
                    <li>AI procurement requirements (see Course 4)</li>
                    <li>An AI incident response procedure</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">The Principles Trap</div>
                    <p>Publishing principles without policy, standards, and procedures is a common form of "ethics washing": it signals commitment without changing behavior. Ask of any principle, "which mandatory rule and which procedure put this into practice?"</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'In a federated AI governance model:',
                    options: [
                        'A single body makes all AI decisions',
                        'Central body sets standards while business units implement with oversight',
                        'Each business unit creates its own governance independently',
                        'External auditors provide all governance'
                    ],
                    correct: 1,
                    explanation: 'A federated model combines centralized standard-setting with distributed implementation, balancing consistency with domain expertise.'
                },
                {
                    type: 'free-text',
                    question: 'Why is executive sponsorship considered essential for AI governance success?',
                    sampleAnswer: 'Executive sponsorship provides the authority and resources that governance functions need to be effective rather than merely advisory. Without executive backing, governance bodies lack the power to require compliance, resolve disputes, or stop problematic projects. Executives also signal organizational priority and help embed governance into culture.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which standard is written specifically for governing bodies (boards and their equivalents) on the governance implications of using AI?',
                    options: ['ISO/IEC 42001', 'ISO/IEC 38507', 'ISO/IEC 22989', 'ISO/IEC 29119-11'],
                    correct: 1,
                    explanation: 'ISO/IEC 38507:2022 addresses governing bodies; ISO/IEC 42001 specifies the management system; 22989 covers terminology; 29119-11 covers testing.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An organization has published AI principles but has no AI policy, standards, or procedures. What risk does this create?',
                    options: [
                        'No risk - principles are sufficient',
                        '"Ethics washing": signaling commitment without mechanisms that change behavior',
                        'Violation of ISO 9001',
                        'Automatic EU AI Act penalties'
                    ],
                    correct: 1,
                    explanation: 'Principles alone do not create mandatory rules, measurable requirements, or processes, so they rarely change how AI is actually built and used.'
                },
                {
                    type: 'free-text',
                    question: 'You are briefing a new board on AI oversight. Which three questions would you prioritize, and why?',
                    sampleAnswer: 'First, "What AI systems do we use, and which are high-risk?" - because without an inventory no other oversight is possible. Second, "What is our approved risk appetite for AI, and who is accountable for each significant system?" - because accountability and tolerance must be set by the governing body, not left implicit. Third, "What AI incidents or near misses have occurred and what did we learn?" - because incident reporting is the clearest evidence of whether governance works in practice. Together these establish visibility, accountability, and feedback.'
                }
            ]
        }
    },
    'course-5-2': {
        title: 'Leading Ethical AI Culture',
        sections: [
            {
                title: 'Culture: The Foundation Structures Alone Can\'t Provide',
                content: `<p>An organization can have a perfectly designed governance structure - clear roles, a well-staffed ethics board, comprehensive policies - and still produce harmful AI outcomes if the underlying culture doesn't genuinely value raising concerns. Structure defines what should happen; culture determines what actually does.</p>

                <h3>Signs Culture Is Working</h3>
                <ul>
                    <li>Staff raise concerns about a project's ethics or fairness without being explicitly asked to, and without fear of being seen as obstructive.</li>
                    <li>Delivery deadlines are adjusted, not just noted, when a legitimate governance concern is raised late in a project.</li>
                    <li>Leaders visibly credit and reward people who caught problems before launch, not just people who shipped features on time.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">The Leadership Test</div>
                    <p>Ask any team building or deploying AI: "Has anyone here ever delayed or stopped a project over an ethics concern, and what happened to them afterward?" The answer reveals more about your actual governance culture than any policy document.</p>
                </div>`
            },
            {
                title: 'Practices That Build Ethical AI Culture',
                content: `<p>Culture change is not achieved through a single training session or a values poster - it requires sustained, deliberate leadership practice.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Practice</th><th>What It Looks Like</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Psychological safety</td><td>Leaders explicitly and repeatedly invite dissent, and respond to raised concerns with genuine engagement rather than defensiveness</td></tr>
                        <tr><td>Incentive alignment</td><td>Performance reviews and promotion decisions credit people for catching problems, not solely for shipping fast</td></tr>
                        <tr><td>Storytelling</td><td>Sharing internal (and external) case studies of AI failures and near-misses, including the organization's own, as learning opportunities rather than embarrassments to bury</td></tr>
                        <tr><td>Leadership modeling</td><td>Senior leaders visibly ask hard ethical questions themselves in reviews, rather than delegating all ethical scrutiny downward</td></tr>
                        <tr><td>Accessible escalation</td><td>Multiple, genuinely safe channels to raise concerns, including ones that bypass a potentially resistant direct manager</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Culture is built more by what leaders do in the moment a real concern is raised than by any stated values. One visible instance of a leader delaying a launch to address a legitimate concern does more for culture than a year of training slides.</p>
                </div>`
            },
            {
                title: 'Diagnosing and Repairing a Weak Ethics Culture',
                content: `<p>Even well-intentioned organizations can develop weak AI ethics cultures over time, particularly under sustained delivery pressure. Leaders need to actively diagnose this rather than assume good policy guarantees good culture.</p>

                <h3>Warning Signs</h3>
                <ul>
                    <li>Ethics or governance review is treated as a final rubber-stamp step rather than genuine scrutiny.</li>
                    <li>Concerns are raised informally ("in the hallway") but never through formal channels, suggesting people don't trust the formal channels to respond well.</li>
                    <li>The same small group of people always raises concerns, while everyone else stays silent - suggesting broader silencing rather than genuine absence of concerns.</li>
                    <li>Post-incident reviews focus on "who missed this" rather than "what in our culture or process allowed this to be missed."</li>
                </ul>

                <h3>Repair Strategies</h3>
                <p>Repairing a weak culture starts with leadership visibly changing its own behavior first - responding constructively to the next concern raised, publicly, before asking staff to trust that things have changed. Policy changes alone, without a visible shift in how leadership actually responds to real concerns, will not rebuild trust.</p>

                <div class="info-box warning">
                    <div class="info-box-title">A Hard Truth</div>
                    <p>If your organization has previously punished, sidelined, or ignored someone for raising a legitimate AI ethics concern, no policy update will repair the culture until that pattern is visibly and credibly reversed.</p>
                </div>`
            },
            {
                title: 'AI Literacy as an Organizational Responsibility',
                content: `<p>People cannot raise concerns about risks they don't recognize. AI literacy is therefore a foundation of ethical culture - and in the EU it has been a legal expectation since February 2025.</p>

                <h3>EU AI Act Article 4</h3>
                <p>Article 4 addresses AI literacy: the skills, knowledge, and understanding that allow providers, deployers, and affected persons to make informed use of AI systems and to be aware of their opportunities, risks, and possible harms. As originally adopted, it required providers and deployers to take measures to ensure, to their best extent, a sufficient level of AI literacy among staff dealing with AI systems. The 2026 Digital Omnibus amendment softened this requirement - but the practical case for literacy is unchanged, and the Act's human oversight provisions (Articles 14 and 26) still require that overseers be competent and trained.</p>

                <h3>Designing a Role-Based Literacy Program</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Audience</th><th>What They Need</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>All staff</td><td>What AI is and isn't; the acceptable use policy; how to spot and report concerns; data protection basics when using AI tools</td></tr>
                        <tr><td>Users and overseers of AI systems</td><td>The specific system's capabilities, limitations, and error patterns; automation bias; when and how to override</td></tr>
                        <tr><td>Technical teams</td><td>Bias testing, explainability, privacy-preserving techniques, security threats, and documentation duties</td></tr>
                        <tr><td>Managers and procurement</td><td>Risk classification, vendor due diligence, and contract protections</td></tr>
                        <tr><td>Leadership and boards</td><td>Strategic risk, accountability, regulatory exposure, and the questions to ask</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Measure Understanding, Not Attendance</div>
                    <p>Course completion rates show who clicked through training, not who understood it. Scenario-based assessments - like the knowledge checks in this program - give better evidence of literacy.</p>
                </div>`
            },
            {
                title: 'Speak-Up Channels and Whistleblower Protection',
                content: `<p>A culture that wants concerns raised must protect the people who raise them. AI-specific law increasingly builds in that protection.</p>

                <h3>Legal Protections</h3>
                <ul>
                    <li><strong>EU AI Act Article 87:</strong> applies the EU Whistleblower Protection Directive (2019/1937) to reports of infringements of the AI Act, extending its protections against retaliation and its requirements for reporting channels.</li>
                    <li><strong>California SB 53 (Transparency in Frontier AI Act):</strong> protects employees of large frontier AI developers who report specified catastrophic-risk concerns, and requires internal anonymous reporting processes.</li>
                    <li><strong>General whistleblowing and public-interest disclosure laws</strong> in many jurisdictions also cover reports of unlawful AI use by public bodies.</li>
                </ul>

                <h3>Designing Effective Speak-Up Channels</h3>
                <ul>
                    <li>Offer multiple routes, including one that bypasses the reporter's line management</li>
                    <li>Allow anonymous or confidential reporting</li>
                    <li>Acknowledge reports promptly and give feedback on what was done</li>
                    <li>Make clear that concerns about AI ethics, bias, and safety - not only fraud - are in scope</li>
                    <li>Track retaliation complaints and treat them as serious governance failures</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Channels Are Only as Good as the Response</div>
                    <p>An anonymous hotline that produces no visible action teaches staff that speaking up is pointless. Publish anonymized summaries of concerns raised and actions taken, so people can see the system works.</p>
                </div>`
            },
            {
                title: 'Running an AI Ethics Review Board Well',
                content: `<p>Many organizations create an AI ethics board or review committee. Whether it strengthens culture or becomes window dressing depends on design choices.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Design Question</th><th>Effective Approach</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Mandate</td><td>A written terms of reference stating what the board reviews (for example, all high-risk systems) and when</td></tr>
                        <tr><td>Decision rights</td><td>Clarity on whether its recommendations are advisory or binding, and how disagreements are escalated</td></tr>
                        <tr><td>Composition</td><td>Technical, legal, policy, operational, and ethics expertise, plus external or community members who bring perspectives the organization lacks</td></tr>
                        <tr><td>Independence</td><td>Members who are not responsible for delivering the projects they review</td></tr>
                        <tr><td>Timing</td><td>Review early enough to change design, not only just before launch</td></tr>
                        <tr><td>Transparency</td><td>Recorded decisions and reasoning; summaries published where appropriate</td></tr>
                    </tbody>
                </table>

                <div class="info-box warning">
                    <div class="info-box-title">Signs of Ethics Washing</div>
                    <ul>
                        <li>The board has never changed or stopped a project</li>
                        <li>It meets after key decisions have been made</li>
                        <li>Members lack access to the information needed to assess systems</li>
                        <li>Its existence is publicized but its decisions are not</li>
                    </ul>
                    <p>A board that never says "no" or "not yet" is not providing oversight.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Why can a well-designed governance structure still fail to prevent harmful AI outcomes?',
                    options: [
                        'Governance structures are always sufficient on their own',
                        'Culture determines whether people actually use the structure to raise and act on concerns, regardless of how well the structure is designed on paper',
                        'Structure and culture are the same thing',
                        'Only technical controls matter, not organizational factors'
                    ],
                    correct: 1,
                    explanation: 'Structure defines what should happen (roles, policies, review boards); culture determines whether people actually raise concerns and whether leadership responds constructively when they do.'
                },
                {
                    type: 'free-text',
                    question: 'What single leadership action does the most to build (or destroy) an organization\'s ethical AI culture, according to this module?',
                    sampleAnswer: 'How leadership visibly responds when someone raises a genuine ethics or governance concern - especially if it means delaying a launch or adding cost - does more to build or destroy the culture than any policy, training program, or values statement. A leader who visibly credits and acts on a raised concern builds trust that the process is real; a leader who dismisses or penalizes someone for raising a concern signals, regardless of stated policy, that raising concerns is unsafe.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which EU AI Act provision extends EU whistleblower protections to people reporting infringements of the Act?',
                    options: ['Article 4', 'Article 14', 'Article 87', 'Article 99'],
                    correct: 2,
                    explanation: 'Article 87 applies the Whistleblower Protection Directive (2019/1937) to reporting AI Act infringements.'
                },
                {
                    type: 'multiple-choice',
                    question: 'An AI ethics board has reviewed 40 projects over three years, approved all of them unchanged, and typically meets a week before launch. This most likely indicates:',
                    options: [
                        'Exceptionally well-designed projects',
                        'A board that is not providing effective oversight - reviewing too late and never changing outcomes',
                        'That the board should be disbanded because AI has no risks',
                        'Compliance with ISO/IEC 42001'
                    ],
                    correct: 1,
                    explanation: 'Late timing and a record of never changing or stopping anything are classic signs of ethics washing rather than genuine review.'
                },
                {
                    type: 'free-text',
                    question: 'Design a simple role-based AI literacy plan for a government agency, naming at least three audiences and what each needs.',
                    sampleAnswer: 'All staff: what AI is, the generative AI acceptable use policy (including what data must never be entered into AI tools), and how to report concerns. Caseworkers who oversee an eligibility system: that system\'s limitations and error patterns, automation bias, and when and how to override. Procurement and managers: risk classification, vendor due diligence, and key contract protections. Leadership and the board: strategic and regulatory risk, accountability, and the oversight questions to ask. I would assess understanding through scenario-based questions rather than completion rates.'
                }
            ]
        }
    },
    'course-5-3': {
        title: 'Stakeholder Communication',
        sections: [
            {
                title: 'Why AI Governance Communication Is a Leadership Skill',
                content: `<p>Technical AI governance work - risk assessments, fairness testing, documentation - only creates value if it is communicated effectively to the people who need to act on it or approve it. Senior leaders are frequently the translation layer between technical AI governance work and the non-technical decision-makers, boards, and public who must understand and trust it.</p>

                <h3>Common Communication Failures</h3>
                <ul>
                    <li>Presenting technical risk assessments to a board or minister in language only a data scientist would follow, leading to rubber-stamp approval without genuine understanding.</li>
                    <li>Over-simplifying to the point of hiding real, material risk, leaving decision-makers unable to make an informed choice.</li>
                    <li>Communicating only when something goes wrong, rather than building an ongoing relationship of trust and transparency with stakeholders.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">The Leadership Role</div>
                    <p>Effective AI governance leaders don't just approve technical reports - they actively translate them into language and framing appropriate for each audience, and know when a simplified summary is helping understanding versus when it is hiding a decision that deserves genuine scrutiny.</p>
                </div>`
            },
            {
                title: 'Tailoring the Message by Audience',
                content: `<p>The same underlying facts about an AI system's risk profile need to be communicated differently depending on who is receiving the message and what decision they need to make.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Audience</th><th>What They Need to Decide</th><th>Communication Approach</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Board / ministers</td><td>Whether to approve, fund, or halt a program</td><td>Concise risk/benefit framing tied to strategic and political consequences, not technical detail</td></tr>
                        <tr><td>Frontline staff</td><td>How to use the system day-to-day, including when to override it</td><td>Practical, scenario-based guidance rather than abstract principles</td></tr>
                        <tr><td>Technical teams</td><td>What to build, test, and monitor</td><td>Detailed, precise technical requirements and acceptance criteria</td></tr>
                        <tr><td>Public / media</td><td>Whether to trust the organization's use of AI</td><td>Plain-language, honest framing - avoiding both alarmism and defensive minimization</td></tr>
                        <tr><td>Affected individuals</td><td>Whether and how to challenge a specific decision</td><td>Direct, individual-level explanation of the decision and available recourse</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Before any major AI governance communication, ask: what decision does this audience need to make, and what do they actually need to know to make it well? Tailor content to that decision, not to a generic "explain the AI system" template.</p>
                </div>`
            },
            {
                title: 'Communicating Through Difficult Moments',
                content: `<p>The hardest communication challenges arise during incidents, budget pressure, or when genuine uncertainty exists - and how leaders handle these moments defines their credibility for years afterward.</p>

                <h3>Incident Disclosure</h3>
                <p>When an AI system causes harm, timely, honest, proactive disclosure - even when uncomfortable - preserves more trust than a defensive or delayed response that is later perceived as concealment. Acknowledge what is known, what is still being investigated, and what concrete steps are being taken, rather than waiting for complete certainty before saying anything.</p>

                <h3>Defending Governance Investment Under Budget Pressure</h3>
                <p>When governance activities compete with delivery timelines for resources, leaders need to communicate the cost of governance against the (often larger, if less visible) cost of failure - using concrete prior examples rather than abstract risk language.</p>

                <h3>Admitting Genuine Uncertainty</h3>
                <p>Not every AI governance question has a confident answer. Leaders who acknowledge genuine uncertainty ("we don't yet have a complete answer, and here is what we're doing to get one") generally build more durable trust than those who project false confidence that is later proven wrong.</p>

                <div class="info-box example">
                    <div class="info-box-title">Case in Point</div>
                    <p>Contrast two agencies' responses to a discovered fairness issue: one issues a defensive, minimizing statement and is later found to have known about the issue for months, permanently damaging public trust. The other proactively discloses the issue as soon as confirmed, explains remediation steps clearly, and is subsequently seen as a credible, trustworthy actor - despite the underlying failure being similar in severity.</p>
                </div>`
            },
            {
                title: 'Public Transparency Mechanisms for Government AI',
                content: `<p>Proactive, standing transparency - publishing what AI a public body uses before anyone asks - builds more trust than reactive disclosure. Several established models exist.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Mechanism</th><th>Where</th><th>What Is Published</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>City algorithm registers</td><td>Amsterdam and Helsinki (from 2020), followed by other cities</td><td>Plain-language descriptions of algorithmic systems in use, their purpose, data, and human oversight</td></tr>
                        <tr><td>Algorithmic Transparency Recording Standard (ATRS)</td><td>UK central government</td><td>Standardized records of algorithmic tools used in decision-making</td></tr>
                        <tr><td>Federal AI use case inventories</td><td>US federal agencies (OMB M-25-21)</td><td>Annual public inventories of AI use cases, identifying high-impact uses</td></tr>
                        <tr><td>EU database for high-risk AI systems</td><td>European Union (EU AI Act Articles 49 and 71)</td><td>Registration of high-risk systems and, for public authorities, their use - much of it publicly accessible</td></tr>
                        <tr><td>Algorithmic Impact Assessment publication</td><td>Government of Canada</td><td>Completed impact assessments for automated decision systems</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Write for the Public, Not the Regulator</div>
                    <p>A register entry that only a data scientist can understand fails its purpose. Good entries answer, in plain language: what does the system do, why do we use it, what data does it use, who checks its outputs, and how can I challenge a decision?</p>
                </div>`
            },
            {
                title: 'Meaningful Public Engagement',
                content: `<p>Communication is not only telling people what you have decided. For consequential or contested uses of AI, engaging the public <em>before</em> decisions are made produces better decisions and more legitimate ones.</p>

                <h3>Engagement Methods</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Method</th><th>How It Works</th><th>Best For</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Public consultation</td><td>Open invitation to comment on a proposal</td><td>Broad input; legally required consultations</td></tr>
                        <tr><td>Citizens' jury or panel</td><td>A small, demographically representative group hears evidence and deliberates to reach recommendations</td><td>Contested ethical trade-offs, such as whether to use facial recognition</td></tr>
                        <tr><td>Citizens' assembly</td><td>A larger representative body deliberating over several sessions</td><td>Major policy questions about AI's role in public services</td></tr>
                        <tr><td>Community advisory group</td><td>Ongoing group representing affected communities</td><td>Continuing oversight of a specific system</td></tr>
                        <tr><td>User research</td><td>Testing with people who will actually be affected</td><td>Designing notices, explanations, and appeal routes</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Engagement Must Be Able to Change the Outcome</div>
                    <p>If the decision is already made, call the exercise what it is - information, not consultation. Engagement that cannot influence the outcome damages trust more than no engagement at all. Report back to participants on what changed as a result of their input, and why other suggestions were not adopted.</p>
                </div>`
            },
            {
                title: 'Communicating Error Rates and Uncertainty Honestly',
                content: `<p>How statistics are presented shapes how they are understood. Decision-makers and the public routinely misread percentages and probabilities, so communicators bear responsibility for presenting AI performance clearly.</p>

                <h3>Use Natural Frequencies</h3>
                <p>Research on risk communication (notably by Gerd Gigerenzer and colleagues) shows people understand <strong>natural frequencies</strong> far better than percentages or conditional probabilities.</p>
                <div class="info-box example">
                    <div class="info-box-title">Same Facts, Different Clarity</div>
                    <p><strong>Percentage framing:</strong> "The fraud model is 97% accurate."</p>
                    <p><strong>Natural frequency framing:</strong> "Out of every 10,000 claims, about 100 are actually fraudulent. The model correctly flags about 90 of those. It also wrongly flags about 290 genuine claims. So of the roughly 380 claims it flags, only about 1 in 4 is actually fraud."</p>
                    <p>Both can describe the same system. Only the second reveals that most flagged people are innocent - a fact that should shape how flagged cases are handled.</p>
                </div>

                <h3>Other Principles</h3>
                <ul>
                    <li><strong>Report both error types</strong> - false positives and false negatives - and who bears each.</li>
                    <li><strong>Report subgroup differences</strong>, not just averages.</li>
                    <li><strong>Avoid false precision:</strong> "about 3%" with a stated margin of error is more honest than "2.847%."</li>
                    <li><strong>Say what you don't know</strong>, including where data is too thin to draw conclusions.</li>
                </ul>`
            },
            {
                title: 'Disclosure Duties and Writing Good Notices',
                content: `<p>Telling people when AI is involved is increasingly a legal requirement, not just good practice.</p>

                <h3>Key Disclosure Obligations</h3>
                <ul>
                    <li><strong>EU AI Act Article 50(1):</strong> people must be informed that they are interacting with an AI system (such as a chatbot), unless this is obvious from the context.</li>
                    <li><strong>Article 50(2):</strong> providers of systems generating synthetic audio, images, video, or text must mark outputs in a machine-readable format as artificially generated (applicable from 2 December 2026).</li>
                    <li><strong>Article 50(3)-(4):</strong> deployers must inform people exposed to emotion recognition or biometric categorization, and disclose deepfakes and AI-generated text published to inform the public on matters of public interest (unless subject to human editorial review and responsibility).</li>
                    <li><strong>Article 26(11):</strong> deployers of high-risk systems that make or assist decisions about people must inform those people.</li>
                    <li><strong>Texas TRAIGA:</strong> government agencies must disclose to consumers when they are interacting with AI.</li>
                    <li><strong>GDPR Articles 13-14:</strong> information on automated decision-making, including meaningful information about the logic involved.</li>
                </ul>

                <h3>What a Good Notice Includes</h3>
                <ol>
                    <li>That AI is being used, and for what</li>
                    <li>What role it plays (does it decide, or assist a human who decides?)</li>
                    <li>What information it uses about the person</li>
                    <li>How to get an explanation of a decision</li>
                    <li>How to request human review or appeal, with deadlines</li>
                    <li>Where to find more information (such as a register entry)</li>
                </ol>

                <div class="info-box tip">
                    <div class="info-box-title">Test Notices With Real People</div>
                    <p>Notices written by lawyers for compliance often fail the people they're meant for. Test drafts with members of the affected population, including people with lower literacy or limited proficiency in the main language, and revise until they are understood.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'What should determine how an AI governance communication is framed for a specific audience?',
                    options: [
                        'Always use the same technical detail regardless of audience',
                        'What decision that audience needs to make and what they need to know to make it well',
                        'Whichever framing makes the AI system look best',
                        'The personal preference of the presenter'
                    ],
                    correct: 1,
                    explanation: 'Effective communication starts from what decision the audience needs to make - a board approving funding needs different information, framed differently, than frontline staff needing to know when to override a system.'
                },
                {
                    type: 'free-text',
                    question: 'Why does proactive, honest incident disclosure often preserve more trust than a delayed or defensive response, even though it means admitting a failure sooner?',
                    sampleAnswer: 'Delayed or defensive disclosure, if later revealed to have concealed a known issue, is typically perceived as a deliberate cover-up, which damages trust far more severely and durably than the original failure itself. Proactive disclosure - even while some details are still being investigated - signals that the organization takes the issue seriously and is not trying to hide it, which tends to preserve stakeholder and public trust even through a genuine failure.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under EU AI Act Article 50(1), when must people be told they are interacting with an AI system such as a chatbot?',
                    options: [
                        'Never - disclosure is optional',
                        'Unless it is obvious from the context, they must be informed they are interacting with AI',
                        'Only if they ask',
                        'Only for systems classified as high-risk'
                    ],
                    correct: 1,
                    explanation: 'Article 50(1) requires that people be informed they are interacting with an AI system unless this is obvious from the circumstances - regardless of whether the system is high-risk.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which risk communication technique is most effective for helping non-specialists understand an AI system\'s error rates?',
                    options: [
                        'Reporting a single overall accuracy percentage',
                        'Natural frequencies, e.g., "out of 10,000 cases, about X are wrongly flagged"',
                        'Using many decimal places to show precision',
                        'Presenting only the false negative rate'
                    ],
                    correct: 1,
                    explanation: 'Research shows people understand natural frequencies much better than percentages or conditional probabilities, which helps reveal facts like how many flagged people are actually innocent.'
                },
                {
                    type: 'free-text',
                    question: 'Draft the key points of a plain-language notice for citizens whose benefit applications are prioritized with the help of an AI system.',
                    sampleAnswer: 'We use a computer system to help decide the order in which applications are reviewed. It does not decide whether you receive a benefit - a caseworker makes that decision. The system uses information from your application, such as your household and circumstances. If you want to know how your application was handled, you can ask for an explanation. If you disagree with a decision, you can request a review by a different member of staff within [X] days. More information about this system, including how we check it for fairness, is available at [register link].'
                }
            ]
        }
    },
    'course-5-4': {
        title: 'Strategic AI Risk Management',
        sections: [
            {
                title: 'From Project-Level to Enterprise-Level Risk',
                content: `<p>Earlier courses covered risk assessment for individual AI projects. Strategic leaders must additionally manage AI risk at the enterprise level - understanding how risks aggregate, interact, and compare across an entire portfolio of AI systems.</p>

                <h3>Why Enterprise-Level View Matters</h3>
                <ul>
                    <li><strong>Aggregation:</strong> Ten "medium-risk" AI systems, each individually approved, can collectively represent an unacceptable concentration of organizational risk that no single project review would catch.</li>
                    <li><strong>Interaction effects:</strong> AI systems increasingly feed into or depend on one another; a failure in one upstream system can silently propagate into several downstream systems' decisions.</li>
                    <li><strong>Resource allocation:</strong> Enterprise risk visibility lets leaders direct limited governance resources (skilled reviewers, audit capacity) toward the highest-risk systems in the portfolio, rather than spreading effort evenly regardless of risk.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">A Portfolio, Not a List</div>
                    <p>Strategic AI risk management treats deployed AI systems as a portfolio to be actively managed - with visibility into aggregate exposure - rather than a simple list of individually-approved projects that nobody looks at collectively.</p>
                </div>`
            },
            {
                title: 'Building an AI Risk Register and Portfolio View',
                content: `<p>A practical tool for enterprise-level AI risk management is a maintained risk register covering every deployed and in-development AI system across the organization.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Register Field</th><th>Purpose</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>System description and owner</td><td>Establishes accountability and a single point of contact for each system</td></tr>
                        <tr><td>Risk classification</td><td>Enables sorting and prioritization across the portfolio (e.g., aligned to EU AI Act risk tiers or an internal equivalent)</td></tr>
                        <tr><td>Dependencies</td><td>Flags which systems feed into or rely on others, surfacing interaction risk</td></tr>
                        <tr><td>Last validation / audit date</td><td>Identifies systems overdue for re-validation</td></tr>
                        <tr><td>Open issues / mitigations in progress</td><td>Tracks known risks that haven't yet been fully addressed</td></tr>
                        <tr><td>Vendor / internal build</td><td>Flags systems with vendor dependency risk (see Module 4.1) for portfolio-level vendor concentration analysis</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Review the risk register at portfolio level on a regular cadence, asking not just "is each system individually acceptable" but "what does our aggregate AI risk exposure look like, and is it within our organization's risk tolerance?"</p>
                </div>`
            },
            {
                title: 'Board and Executive Risk Reporting',
                content: `<p>Strategic risk management requires translating the risk register into reporting that boards and executives can genuinely use to govern, not just review.</p>

                <h3>Effective Executive AI Risk Reporting</h3>
                <ul>
                    <li>Leads with a small number of the highest-priority risks and their status, rather than an exhaustive list nobody will read in detail.</li>
                    <li>Distinguishes clearly between risks that are actively being mitigated versus risks the organization has knowingly accepted, with named accountability for each.</li>
                    <li>Tracks trend over time (is aggregate risk exposure improving or worsening), not just a point-in-time snapshot.</li>
                    <li>Connects AI risk explicitly to the organization's broader enterprise risk management framework, rather than treating it as a separate, siloed concern.</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">A Common Gap</div>
                    <p>Many boards receive detailed reports on financial and cybersecurity risk but little to no aggregate visibility into AI risk, even as AI systems increasingly influence consequential decisions. Closing this reporting gap is a core strategic leadership responsibility, not merely a technical governance function's job.</p>
                </div>`
            },
            {
                title: 'Integrating AI Into Enterprise Risk Management',
                content: `<p>AI risk should not live in a separate silo. It should be managed through the organization's existing enterprise risk management (ERM) framework, with AI-specific adaptations.</p>

                <h3>The Standards Lineage</h3>
                <ul>
                    <li><strong>ISO 31000:2018</strong> - the general international standard for risk management: principles, framework, and the process of identifying, analyzing, evaluating, treating, monitoring, and communicating risk.</li>
                    <li><strong>ISO/IEC 23894:2023</strong> - guidance on AI risk management that explicitly adapts ISO 31000 to AI, adding AI-specific risk sources and considerations across the lifecycle.</li>
                    <li><strong>COSO ERM</strong> - an enterprise risk framework widely used in finance and audit, which organizations often extend to AI.</li>
                    <li><strong>NIST AI RMF</strong> - designed to be compatible with existing risk frameworks rather than replace them (see Course 3, Module 3.2).</li>
                </ul>

                <h3>An AI Risk Taxonomy for the Enterprise Register</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Examples</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Rights and fairness</td><td>Discrimination, privacy violations, lack of due process</td></tr>
                        <tr><td>Safety and reliability</td><td>Erroneous outputs, model drift, hallucination</td></tr>
                        <tr><td>Security</td><td>Adversarial attacks, prompt injection, data leakage</td></tr>
                        <tr><td>Legal and regulatory</td><td>Non-compliance with AI, data protection, or sectoral law</td></tr>
                        <tr><td>Third-party and supply chain</td><td>Vendor failure, foundation model changes, lock-in</td></tr>
                        <tr><td>Operational</td><td>Loss of manual capability, skills gaps, cost overruns</td></tr>
                        <tr><td>Strategic and reputational</td><td>Loss of public trust, political consequences</td></tr>
                    </tbody>
                </table>

                <div class="info-box tip">
                    <div class="info-box-title">Use the Language the Board Already Knows</div>
                    <p>Expressing AI risks in the same scales, categories, and reporting formats as other enterprise risks makes them comparable - and makes it much more likely the board will engage with them.</p>
                </div>`
            },
            {
                title: 'Setting an AI Risk Appetite',
                content: `<p>A <strong>risk appetite statement</strong> defines how much risk of different kinds the organization is willing to accept in pursuit of its objectives. Without one, every AI decision is made against an unstated - and therefore inconsistent - tolerance. Setting it is a governing body responsibility (see ISO/IEC 38507 in Module 5.1).</p>

                <h3>Example Appetite Statements</h3>
                <table class="content-table">
                    <thead>
                        <tr><th>Area</th><th>Example Statement</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Rights-affecting decisions</td><td>"We have a <strong>very low</strong> appetite for AI-related risk to individuals' rights. No AI system will make a final adverse decision about eligibility for essential services without meaningful human review."</td></tr>
                        <tr><td>Fairness</td><td>"We will not deploy a system where error rates for any protected group exceed those for the best-served group by more than an approved, documented tolerance."</td></tr>
                        <tr><td>Internal productivity</td><td>"We have a <strong>moderate</strong> appetite for risk in using approved generative AI tools for internal drafting, subject to the acceptable use policy and human review of outputs."</td></tr>
                        <tr><td>Prohibited uses</td><td>"We have <strong>zero</strong> appetite for uses prohibited by law or inconsistent with our values, including social scoring and covert emotion recognition."</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Make It Operational</div>
                    <p>An appetite statement only matters if it translates into specific tolerances that review processes can check: thresholds, prohibited uses, and mandatory controls. "We take AI risk seriously" is not an appetite statement.</p>
                </div>`
            },
            {
                title: 'Lessons From Banking: Model Risk Management and SR 11-7',
                content: `<p>Financial services have managed "model risk" for over a decade, and their approach is directly relevant to government AI. The cornerstone is the US Federal Reserve and Office of the Comptroller of the Currency's <strong>Supervisory Guidance on Model Risk Management</strong> (SR 11-7 / OCC 2011-12, April 2011).</p>

                <h3>Core Concepts</h3>
                <ul>
                    <li><strong>Model risk</strong> arises from models that are fundamentally flawed and from models used incorrectly or inappropriately - both design and use matter.</li>
                    <li><strong>Effective challenge:</strong> critical analysis by objective, informed parties who can identify limitations and assumptions and produce appropriate change. Effective challenge requires competence, influence, and incentives - a reviewer without authority or expertise is not effective challenge.</li>
                    <li><strong>Independent validation</strong> covering conceptual soundness, ongoing monitoring, and outcomes analysis (comparing predictions to actual results).</li>
                    <li><strong>Model inventory</strong> of all models in use, with their purpose, owners, and validation status.</li>
                    <li><strong>Governance</strong>: board-approved policies, clear roles, and internal audit review of the whole framework.</li>
                </ul>

                <div class="info-box example">
                    <div class="info-box-title">Why Government Should Borrow This</div>
                    <p>SR 11-7 anticipated, years before current AI laws, the core ideas of inventories, independent validation, ongoing monitoring, and effective challenge. Its concept of effective challenge is especially useful: it asks not merely whether a review occurred, but whether the reviewer had the competence, influence, and incentive to change the outcome. This course's companion "Model Risk Management" book course explores these practices in depth.</p>
                </div>`
            },
            {
                title: 'Concentration, Dependency, and Systemic Risk',
                content: `<p>Some AI risks only become visible at the portfolio level, when many systems share a common dependency.</p>

                <h3>Sources of Concentration Risk</h3>
                <ul>
                    <li><strong>Foundation model concentration:</strong> many of an organization's AI tools may depend on a small number of foundation model providers. A change, outage, price rise, or withdrawal by one provider can affect many services at once.</li>
                    <li><strong>Cloud infrastructure concentration:</strong> many systems may run on a single cloud provider or region.</li>
                    <li><strong>Correlated failures:</strong> systems built on the same model may share the same blind spots or vulnerabilities, so one failure mode can appear everywhere simultaneously.</li>
                    <li><strong>Skills concentration:</strong> knowledge of critical systems held by very few staff or a single contractor.</li>
                </ul>

                <h3>Managing It</h3>
                <ul>
                    <li>Map dependencies in the AI inventory and risk register (see the register fields earlier in this module)</li>
                    <li>Run scenario exercises: "Our main foundation model provider withdraws service with 30 days' notice - what happens?"</li>
                    <li>Maintain fallback options and tested manual processes for critical services</li>
                    <li>Consider multi-provider strategies where the criticality justifies the cost</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">Systemic Risk Beyond the Organization</div>
                    <p>Regulators share this concern at a societal level: the EU AI Act's special regime for general-purpose AI models with "systemic risk" exists precisely because failures in widely used models can propagate across thousands of downstream applications.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Why might ten individually-approved "medium-risk" AI systems still represent a serious governance problem at the enterprise level?',
                    options: [
                        'Individual approval always guarantees aggregate safety',
                        'Their combined risk can represent an unacceptable aggregate concentration, and interaction effects between them may not be visible from any single project review',
                        'Medium-risk systems cannot be aggregated in any way',
                        'This scenario is purely theoretical and never occurs in practice'
                    ],
                    correct: 1,
                    explanation: 'Enterprise-level risk management specifically addresses aggregation and interaction effects across a portfolio of systems - factors that individual project-level risk reviews are not designed to catch.'
                },
                {
                    type: 'free-text',
                    question: 'What should an effective executive AI risk report prioritize, and what is a common failure mode to avoid?',
                    sampleAnswer: 'An effective report should lead with a small number of the highest-priority risks and their current status, clearly distinguish between risks being actively mitigated versus risks knowingly accepted (with named ownership), and show trend over time rather than just a snapshot. A common failure mode is producing an exhaustive, undifferentiated list of every identified risk with no prioritization, which boards and executives will not meaningfully engage with, effectively defeating the purpose of the report.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which standard provides guidance on AI risk management by explicitly adapting the general ISO 31000 risk management standard?',
                    options: ['ISO/IEC 42001', 'ISO/IEC 23894', 'ISO 9001', 'ISO/IEC 27001'],
                    correct: 1,
                    explanation: 'ISO/IEC 23894:2023 adapts ISO 31000 risk management principles and processes to AI.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In SR 11-7\'s model risk management guidance, what does "effective challenge" require?',
                    options: [
                        'That every model be approved by a regulator',
                        'Critical analysis by objective, informed parties with the competence, influence, and incentives to bring about change',
                        'That models be rebuilt annually',
                        'That only the model developer review the model'
                    ],
                    correct: 1,
                    explanation: 'Effective challenge is defined by the reviewer\'s ability to actually change outcomes - which depends on competence, influence, and incentives - not merely on a review taking place.'
                },
                {
                    type: 'free-text',
                    question: 'Write a short AI risk appetite statement for rights-affecting decisions in a government agency, and explain how it would be used in practice.',
                    sampleAnswer: 'Example: "We have a very low appetite for AI-related risk to individuals\' rights. No AI system will make a final adverse decision on eligibility for essential services without meaningful human review; error-rate disparities between protected groups must stay within approved, documented tolerances; and any use prohibited by law has zero tolerance." In practice, review processes would check every proposed system against these tolerances: a system without human review of adverse decisions, or exceeding fairness tolerances, could not be approved without an explicit, recorded exception decided at board level.'
                }
            ]
        }
    },
    'course-5-5': {
        title: 'Future of AI Governance',
        sections: [
            {
                title: 'Emerging Trends Leaders Must Track',
                content: `<p>AI governance is one of the fastest-moving policy and technology areas any leader will manage. The specific facts - which regulations are in force, which frameworks are current - will keep changing after this course is completed. As of December 2026, these are the trends most likely to shape the next few years.</p>

                <h3>Trends Shaping the Next Phase of AI Governance</h3>
                <ul>
                    <li><strong>Agentic AI moves from pilot to production:</strong> autonomous agents that plan and take multi-step actions create risks - unauthorized actions, goal drift, hijacking through prompt injection - that most current policies were not designed for. The first dedicated frameworks (Singapore's agentic AI framework, now at version 1.5, and the UC Berkeley agentic profile) exist, and IEEE standards are in development, but practice is still maturing (see Course 3, Module 3.4).</li>
                    <li><strong>Regulatory recalibration:</strong> the EU has simplified and delayed parts of the AI Act through the 2026 Digital Omnibus while keeping its core structure; the US federal government favors deregulation and challenges state laws while states keep legislating; South Korea has a comprehensive law in force. Expect continued divergence rather than global convergence in the near term.</li>
                    <li><strong>Content provenance becomes mandatory:</strong> labeling and machine-readable marking of AI-generated content is now required in several jurisdictions - the EU (Article 50(2), applicable from 2 December 2026), China (since September 2025), and California (SB 942). Agencies that publish or receive content at scale will need provenance practices.</li>
                    <li><strong>Frontier model governance as a distinct category:</strong> the most capable models face their own regimes - the EU's systemic-risk GPAI rules and Code of Practice, and California's SB 53 - focused on evaluations, safety frameworks, and incident reporting.</li>
                    <li><strong>Standards maturation:</strong> ISO/IEC 42001 and its companions (42005 impact assessment, 42006 certification bodies) are becoming expected baseline practice, and EU harmonised standards for high-risk systems are expected ahead of the 2027 deadline.</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">The One Durable Certainty</div>
                    <p>The specific regulations, frameworks, and dates in this course will continue to change. What will not change is the underlying need for the governance capabilities this program builds: risk assessment, human oversight, monitoring, documentation, and an organizational culture that takes ethical AI seriously.</p>
                </div>`
            },
            {
                title: 'Frontier AI Safety: Evaluations and Capability Thresholds',
                content: `<p>Beyond the everyday risks of deployed AI systems, governments and leading developers increasingly focus on risks from the most capable "frontier" models - for example, misuse to assist cyberattacks or the development of chemical or biological weapons, or loss of control over highly autonomous systems.</p>

                <h3>Key Mechanisms</h3>
                <ul>
                    <li><strong>International AI Safety Report:</strong> first published in January 2025 following the Bletchley Park summit, chaired by Yoshua Bengio and authored by around 100 international experts, it synthesizes the scientific evidence on capabilities and risks of general-purpose AI - a useful neutral reference for leaders.</li>
                    <li><strong>Frontier safety frameworks:</strong> several leading developers publish frameworks defining capability thresholds which, if reached in evaluations, trigger stronger safeguards or a decision not to deploy. California's SB 53 now requires large frontier developers to publish such frameworks.</li>
                    <li><strong>EU systemic-risk regime:</strong> GPAI models presumed to have systemic risk (training compute above 10<sup>25</sup> FLOPs, or designated) must perform evaluations including adversarial testing, assess and mitigate systemic risks, and report serious incidents. The Code of Practice's Safety and Security chapter sets out how.</li>
                    <li><strong>Government evaluation bodies:</strong> national AI safety and security institutes - including the UK AI Security Institute and the US Center for AI Standards and Innovation - test frontier models and coordinate internationally.</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Why This Matters to a Government Agency</div>
                    <p>Most agencies will never build a frontier model, but many will deploy products built on one. A provider's published safety framework, evaluation results, and Code of Practice commitments are legitimate due diligence evidence when procuring foundation-model-based tools.</p>
                </div>`
            },
            {
                title: 'AI and the Environment',
                content: `<p>Training and running AI systems consumes significant electricity and, for data center cooling, water. Environmental impact is increasingly treated as an AI governance issue rather than solely a facilities concern.</p>

                <h3>The Scale of the Issue</h3>
                <p>The International Energy Agency's <em>Energy and AI</em> report (April 2025) projected that global data center electricity consumption could roughly double by 2030, to around 945 TWh, with AI a major driver. Local impacts - on grid capacity and water supply where large data centers cluster - can be significant even where global shares appear modest.</p>

                <h3>Where It Appears in Governance Frameworks</h3>
                <ul>
                    <li><strong>UNESCO Recommendation on the Ethics of AI:</strong> environment and ecosystem flourishing is one of its four core values (see Course 1, Module 1.2).</li>
                    <li><strong>OECD AI Principles:</strong> "inclusive growth, sustainable development and well-being" includes environmental sustainability.</li>
                    <li><strong>EU AI Act:</strong> GPAI model providers' technical documentation must include known or estimated energy consumption of the model (Annex XI).</li>
                </ul>

                <h3>Practical Levers for Public Bodies</h3>
                <ul>
                    <li><strong>Right-size the model:</strong> a smaller or task-specific model often meets the need at a fraction of the energy cost of the largest general-purpose model.</li>
                    <li><strong>Ask in procurement:</strong> request energy use information and providers' energy sourcing and efficiency commitments.</li>
                    <li><strong>Question the need:</strong> include environmental cost in the initial "is AI the right solution?" assessment.</li>
                </ul>`
            },
            {
                title: 'AI and the Public-Sector Workforce',
                content: `<p>AI changes how public servants work. Leaders are responsible for managing that change fairly - and doing so well is also essential to safe AI, because effective human oversight depends on a skilled, engaged workforce.</p>

                <h3>Key Considerations</h3>
                <ul>
                    <li><strong>Augmentation vs. automation:</strong> the OECD's Employment Outlook 2023, focused on AI and the labor market, found that AI is changing the tasks within jobs more than eliminating jobs outright - so redesigning roles thoughtfully matters as much as headcount decisions.</li>
                    <li><strong>Consultation:</strong> EU AI Act Article 26(7) requires deployers to inform workers' representatives and affected workers before putting a high-risk AI system into use in the workplace. Many jurisdictions have broader consultation duties through employment law and collective agreements.</li>
                    <li><strong>Deskilling risk:</strong> when AI takes over tasks, staff can lose the expertise needed to oversee it, catch its errors, or take over if it fails. Deliberately preserve and exercise core skills.</li>
                    <li><strong>Reskilling and new roles:</strong> AI creates demand for oversight, evaluation, data stewardship, and AI governance roles; invest in moving people into them.</li>
                    <li><strong>AI in employment decisions:</strong> using AI for hiring, performance, or workforce management is high-risk under the EU AI Act (Annex III) and subject to specific rules in several US jurisdictions (see Course 3, Module 3.4).</li>
                </ul>

                <div class="info-box warning">
                    <div class="info-box-title">The Oversight Paradox</div>
                    <p>If efficiency gains from AI are fully converted into staff reductions, the remaining staff may lack the time to oversee the AI meaningfully - eroding the very safeguard that makes its use acceptable. Plan oversight capacity as part of any AI business case.</p>
                </div>`
            },
            {
                title: 'Preparing the Organization for Continued Change',
                content: `<p>Rather than trying to predict the future in detail, strategic leaders should build organizational capacity to adapt as the landscape keeps shifting.</p>

                <h3>Building an Adaptive Governance Capability</h3>
                <ul>
                    <li><strong>Horizon scanning:</strong> Assign explicit ownership for monitoring regulatory and technological developments relevant to your AI portfolio, rather than relying on ad hoc awareness.</li>
                    <li><strong>Modular governance design:</strong> Build internal policies and processes around durable principles (risk-based tiering, human oversight, documentation) that can absorb new specific regulatory requirements without a full redesign each time a law changes.</li>
                    <li><strong>Scenario planning:</strong> Periodically war-game plausible near-term developments (a new binding regulation, a major AI incident in your sector, a significant new capability) and how the organization would respond.</li>
                    <li><strong>External engagement:</strong> Participate in industry and cross-government forums tracking AI governance developments, both to stay informed and to help shape emerging norms before they harden into binding requirements.</li>
                </ul>

                <div class="info-box tip">
                    <div class="info-box-title">Practical Tip</div>
                    <p>Build your organization's AI governance policies around the durable "why" (protecting people from harm, maintaining accountability, sustaining public trust) rather than solely around the current specific "what" of any single regulation - durable principles absorb regulatory change far more gracefully than compliance checklists tied to one law's exact wording.</p>
                </div>`
            },
            {
                title: 'A Leader\'s Checklist for Staying Ahead',
                content: `<p>Concluding this course, use the following checklist periodically to assess whether your organization's AI governance capability is keeping pace with the field.</p>

                <ul>
                    <li>Do we have someone explicitly responsible for tracking regulatory and technological developments relevant to our AI systems?</li>
                    <li>Could our governance policies absorb a significant new regulatory requirement without a complete redesign?</li>
                    <li>Have we assessed whether any of our AI systems are moving toward more autonomous, agentic behavior that our current oversight model wasn't designed for?</li>
                    <li>Do we have genuine visibility into our aggregate AI risk exposure at the executive and board level (Module 5.4), not just individual project sign-offs?</li>
                    <li>Do we know which of our tools depend on frontier models, and have we reviewed their providers' safety commitments?</li>
                    <li>Have we considered the environmental and workforce effects of our AI use, not only its efficiency gains?</li>
                    <li>Is our organizational culture one where people would actually raise a concern about a new AI capability before it becomes a public incident?</li>
                </ul>

                <div class="info-box important">
                    <div class="info-box-title">Closing Thought</div>
                    <p>The organizations that navigate AI governance most successfully over time are rarely the ones that predicted every regulatory change correctly - they are the ones that built adaptable governance capability and a genuinely engaged culture, so that whatever comes next, they are ready to respond rather than caught by surprise.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'Why does this course recommend building governance policy around durable principles rather than the exact wording of current regulations?',
                    options: [
                        'Because current regulations are unimportant',
                        'Because durable principles (risk-based tiering, human oversight, documentation) can absorb new specific regulatory requirements without requiring a complete policy redesign each time a law changes',
                        'Because regulations never change',
                        'Because principles are easier to write than detailed policies'
                    ],
                    correct: 1,
                    explanation: 'Regulatory specifics change frequently (as this course\'s own content has needed to reflect), while durable underlying principles remain stable and can flex to absorb new specific requirements more easily than a rigid, regulation-specific compliance checklist.'
                },
                {
                    type: 'free-text',
                    question: 'What is "horizon scanning" in the context of AI governance, and why does this course recommend assigning it explicit ownership rather than leaving it to ad hoc awareness?',
                    sampleAnswer: 'Horizon scanning is the practice of actively and systematically monitoring regulatory, technological, and industry developments relevant to an organization\'s AI systems, rather than only reacting after a change has already taken effect. Assigning explicit ownership matters because ad hoc awareness - relying on individuals to notice developments incidentally - reliably misses important changes, especially in a field moving as quickly as AI governance; without a named owner and a defined process, the organization is likely to discover major shifts (like a regulatory delay or a new governance framework) too late to prepare properly.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Under the EU AI Act, from when must providers mark AI-generated content in a machine-readable format (Article 50(2))?',
                    options: ['2 February 2025', '2 August 2025', '2 December 2026', '2 August 2028'],
                    correct: 2,
                    explanation: 'The Article 50(2) machine-readable marking duty applies from 2 December 2026, after a short deferral under the 2026 amendment.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What is the "oversight paradox" described in this module?',
                    options: [
                        'Oversight always slows AI down',
                        'Converting all AI efficiency gains into staff cuts can leave too little capacity for the human oversight that makes AI use acceptable',
                        'More oversight always means more errors',
                        'Regulators cannot oversee AI'
                    ],
                    correct: 1,
                    explanation: 'If staff reductions remove the time needed for meaningful review, the safeguard justifying the AI\'s use erodes; oversight capacity must be planned into business cases.'
                },
                {
                    type: 'free-text',
                    question: 'Your agency is choosing between a very large general-purpose model and a smaller task-specific model for document classification. Beyond accuracy and cost, what governance factors from this module would you weigh?',
                    sampleAnswer: 'Environmental impact: a smaller, task-specific model usually uses far less energy, consistent with the sustainability values in the UNESCO Recommendation and OECD Principles. Dependency and concentration risk: relying on a single frontier model provider for many services increases exposure to that provider\'s changes or withdrawal. Explainability and testability: a narrower model is often easier to evaluate and monitor. If the large model were chosen, I would review the provider\'s safety framework and Code of Practice commitments and request energy information. I would choose the smallest model that reliably meets the requirement.'
                }
            ]
        }
    },
    'course-5-6': {
        title: 'Leadership Assessment & Certification',
        sections: [
            {
                title: 'Course Summary',
                content: `<p>This leadership module has built your capability to govern AI at the strategic and organizational level, completing the full arc of this program from foundational concepts through executive practice:</p>

                <h3>Key Takeaways</h3>
                <ul>
                    <li><strong>Governance Structures:</strong> Centralized, federated, and embedded models each suit different organizational contexts, but all require genuine executive sponsorship and authority to be effective rather than merely advisory.</li>
                    <li><strong>Ethical Culture:</strong> Structure alone cannot guarantee good outcomes - culture, and specifically how leaders respond when concerns are raised, determines whether governance structures are actually used.</li>
                    <li><strong>Stakeholder Communication:</strong> Effective AI governance communication is tailored to what decision each specific audience needs to make, and is tested most under pressure - incidents, budget constraints, and genuine uncertainty.</li>
                    <li><strong>Strategic Risk Management:</strong> Leaders need portfolio-level visibility into aggregate AI risk, not just individual project approvals, supported by a maintained risk register and meaningful board-level reporting.</li>
                    <li><strong>The Future:</strong> The specific regulatory landscape will keep changing - durable governance capability comes from adaptive processes and genuine organizational culture, not memorizing today's rules.</li>
                </ul>

                <h3>Program Completion</h3>
                <p>Having completed all five courses - AI Governance Foundations, Technical AI Ethics & Safety, Regulatory Compliance & Risk Management, AI Implementation & Operations, and Strategic Leadership & Governance - you have covered the full spectrum from foundational AI literacy through executive-level governance strategy. Consider the two book-based courses (Principles of AI Governance, and Model Risk Management) for additional depth grounded in a single authoritative text.</p>`
            },
            {
                title: 'Capstone Tool: An AI Governance Maturity Model',
                content: `<p>Use this five-level model to assess where your organization stands today and to set a realistic target. Rate each dimension separately - most organizations are uneven, and the weakest dimension usually limits the others.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Dimension</th><th>Level 1: Ad hoc</th><th>Level 3: Defined</th><th>Level 5: Optimizing</th></tr>
                    </thead>
                    <tbody>
                        <tr><td><strong>Inventory and visibility</strong></td><td>No list of AI systems; shadow AI unknown</td><td>Maintained inventory with risk classifications</td><td>Real-time inventory linked to risk register, monitoring, and public transparency entries</td></tr>
                        <tr><td><strong>Policy and accountability</strong></td><td>Principles only, or nothing</td><td>Board-approved AI policy, standards, and named owners for each system</td><td>Policies reviewed against horizon scanning; accountability tested through audit</td></tr>
                        <tr><td><strong>Risk and impact assessment</strong></td><td>Informal, inconsistent</td><td>Standard process aligned to NIST AI RMF / ISO/IEC 42001; DPIAs and FRIAs where required</td><td>Assessments informed by incident data and stakeholder input; risk appetite drives decisions</td></tr>
                        <tr><td><strong>Technical assurance</strong></td><td>Accuracy testing only</td><td>Fairness, robustness, and explainability testing before launch</td><td>Automated evaluation gates, continuous monitoring, red-teaming, independent validation</td></tr>
                        <tr><td><strong>Human oversight</strong></td><td>Nominal sign-off</td><td>Trained, authorized reviewers with defined override processes</td><td>Oversight effectiveness measured and reported; workloads designed for genuine review</td></tr>
                        <tr><td><strong>Third parties</strong></td><td>Standard IT contracts</td><td>AI-specific due diligence and contract clauses</td><td>Supply-chain mapping including foundation models; concentration risk managed</td></tr>
                        <tr><td><strong>Incidents and learning</strong></td><td>Reactive, blame-focused</td><td>Defined incident process mapped to legal notification duties</td><td>Blameless reviews, near-miss reporting, lessons shared externally</td></tr>
                        <tr><td><strong>Culture and literacy</strong></td><td>Concerns discouraged</td><td>Role-based literacy program; safe speak-up channels</td><td>Concerns raised early and routinely; leadership visibly acts on them</td></tr>
                    </tbody>
                </table>
                <p>(Level 2, "Developing," and Level 4, "Managed," fall between the levels shown.)</p>

                <div class="info-box tip">
                    <div class="info-box-title">How to Use It</div>
                    <p>For organizations deploying high-risk AI, Level 3 across all dimensions is a reasonable minimum target before the EU's December 2027 high-risk deadline - and a sensible benchmark elsewhere. Prioritize the lowest-scoring dimensions first, starting with inventory: every other dimension depends on knowing what AI you have.</p>
                </div>`
            },
            {
                title: 'Program Reference Map: The Authorities Behind This Curriculum',
                content: `<p>This program is grounded in the following primary sources. Bookmark them - and check them directly for updates, since the field continues to move.</p>

                <table class="content-table">
                    <thead>
                        <tr><th>Category</th><th>Key Sources</th></tr>
                    </thead>
                    <tbody>
                        <tr><td>Values and principles</td><td>OECD AI Principles (2019, updated 2024); UNESCO Recommendation on the Ethics of AI (2021)</td></tr>
                        <tr><td>Binding law - EU</td><td>EU AI Act (Regulation (EU) 2024/1689, as amended in 2026); GDPR (Regulation (EU) 2016/679); GPAI Code of Practice (2025); EDPB opinions and guidelines</td></tr>
                        <tr><td>Binding law - other</td><td>Council of Europe Framework Convention on AI; South Korea AI Basic Act; US state and local laws (Texas TRAIGA, California SB 53/AB 2013/SB 942, Colorado SB 26-189, NYC Local Law 144); UK Data (Use and Access) Act 2025</td></tr>
                        <tr><td>Government policy</td><td>OMB M-25-21 and M-25-22 (US federal); Canada's Directive on Automated Decision-Making; UK Algorithmic Transparency Recording Standard; Singapore Model AI Governance Frameworks, including agentic AI</td></tr>
                        <tr><td>Frameworks and guidance</td><td>NIST AI RMF 1.0 and Generative AI Profile (AI 600-1); NIST SP 1270 (bias); NIST IR 8312 (explainability); NIST AI 100-2 (adversarial ML); NIST SP 800-226 (differential privacy); SR 11-7 (model risk)</td></tr>
                        <tr><td>International standards</td><td>ISO/IEC 42001 (AI management system); 23894 (AI risk); 42005 (impact assessment); 42006 (certification bodies); 38507 (governance by governing bodies); 22989 (terminology); TR 24027 (bias); TR 29119-11 (testing)</td></tr>
                        <tr><td>Evidence and incidents</td><td>International AI Safety Report; OECD AI Incidents and Hazards Monitor; AI Incident Database</td></tr>
                    </tbody>
                </table>

                <div class="info-box important">
                    <div class="info-box-title">Currency Statement</div>
                    <p>Content in this program reflects the state of these sources as of December 2026. Where developments were still unfolding - such as litigation over US state AI laws and the publication of EU harmonised standards - the relevant modules say so. Before relying on any specific obligation for a compliance decision, confirm its current status against the primary source or with legal counsel.</p>
                </div>`
            }
        ],
        assessment: {
            questions: [
                {
                    type: 'multiple-choice',
                    question: 'According to this course, which factor most determines whether a well-designed AI governance structure actually functions as intended?',
                    options: [
                        'The number of policies documented',
                        'Organizational culture, particularly how leadership responds when someone raises a genuine concern',
                        'The size of the compliance budget alone',
                        'How advanced the AI technology is'
                    ],
                    correct: 1,
                    explanation: 'This course emphasizes throughout that structure defines what should happen, but culture - especially leadership\'s real response to raised concerns - determines whether it actually does.'
                },
                {
                    type: 'multiple-choice',
                    question: 'A board receives no aggregate reporting on AI risk across the organization\'s AI portfolio, only individual project sign-offs. What strategic risk management gap does this represent?',
                    options: [
                        'No gap - individual sign-offs are always sufficient',
                        'Missing enterprise-level / portfolio risk visibility, which can hide aggregate risk concentration and interaction effects across systems',
                        'A sign that the organization has too few AI systems',
                        'An issue only relevant to technical teams, not the board'
                    ],
                    correct: 1,
                    explanation: 'Enterprise-level risk visibility - via a maintained risk register and board-level reporting - is necessary to catch aggregate risk concentration and cross-system interaction effects that individual project reviews cannot surface.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In the maturity model, which dimension should most organizations address first, and why?',
                    options: [
                        'Culture, because it is the hardest to change',
                        'Inventory and visibility, because every other governance activity depends on knowing what AI systems exist',
                        'Third parties, because vendors cause most incidents',
                        'Technical assurance, because testing is cheapest'
                    ],
                    correct: 1,
                    explanation: 'Risk assessment, oversight, monitoring, and reporting all require knowing which AI systems the organization uses - so inventory is the foundation.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which pairing correctly matches a source to its main purpose?',
                    options: [
                        'ISO/IEC 38507 - adversarial attack taxonomy',
                        'NIST AI 100-2 - governance guidance for boards',
                        'ISO/IEC 38507 - governance of AI by governing bodies; NIST AI 100-2 - adversarial machine learning taxonomy',
                        'SR 11-7 - EU data protection law'
                    ],
                    correct: 2,
                    explanation: 'ISO/IEC 38507 addresses governing bodies; NIST AI 100-2 is the adversarial ML taxonomy; SR 11-7 is US banking model risk guidance.'
                },
                {
                    type: 'free-text',
                    question: 'As a capstone reflection: identify one specific AI governance capability from this entire program (any course) that you believe your own organization (or a hypothetical government agency) most needs to strengthen, and explain why, using concepts from at least two different courses in this program.',
                    sampleAnswer: 'Example answer: Our organization most needs to strengthen post-deployment monitoring (Course 4). We do thorough risk assessment and fairness testing before launch (Course 1\'s risk assessment framework, Course 2\'s fairness metrics), but have no structured process for ongoing drift detection or subgroup performance monitoring after go-live. This matters because, as covered in Course 4, pre-deployment validation only certifies a system against conditions at launch - without continuous monitoring, we could develop the exact kind of undetected fairness degradation described in the Course 3 regulatory modules, only discovering it after a complaint, audit, or media investigation rather than through our own governance processes.'
                },
                {
                    type: 'free-text',
                    question: 'Using the maturity model, rate a hypothetical agency that has an AI policy and an inventory but no fairness testing, nominal human sign-off, and no incident process. Recommend its top two priorities.',
                    sampleAnswer: 'The agency is roughly Level 3 on policy and inventory but Level 1 on technical assurance, human oversight, and incidents. Its top priorities should be (1) technical assurance - introduce subgroup fairness and robustness testing before launch for its high-risk systems, since it currently has no evidence its systems treat people fairly; and (2) human oversight - train and authorize reviewers, set workloads that allow genuine review, and measure override rates, because nominal sign-off provides no real safeguard and may leave decisions effectively solely automated. An incident process mapped to notification duties should follow closely, ideally before the EU high-risk deadline if it applies.'
                }
            ]
        }
    }
};

// Merge additional content into course data
if (typeof window !== 'undefined' && window.COURSE_DATA) {
    // Add content to Course 2 subcourses
    Object.entries(COURSE_2_CONTENT).forEach(([id, content]) => {
        const course = COURSE_DATA.courses.find(c => c.id === 'course-2');
        if (course) {
            const subcourse = course.subcourses.find(s => s.id === id);
            if (subcourse) {
                subcourse.content = content;
            }
        }
    });

    // Add content to Course 3 subcourses
    Object.entries(COURSE_3_CONTENT).forEach(([id, content]) => {
        const course = COURSE_DATA.courses.find(c => c.id === 'course-3');
        if (course) {
            const subcourse = course.subcourses.find(s => s.id === id);
            if (subcourse) {
                subcourse.content = content;
            }
        }
    });

    // Add content to Course 4 subcourses
    Object.entries(COURSE_4_CONTENT).forEach(([id, content]) => {
        const course = COURSE_DATA.courses.find(c => c.id === 'course-4');
        if (course) {
            const subcourse = course.subcourses.find(s => s.id === id);
            if (subcourse) {
                subcourse.content = content;
            }
        }
    });

    // Add content to Course 5 subcourses
    Object.entries(COURSE_5_CONTENT).forEach(([id, content]) => {
        const course = COURSE_DATA.courses.find(c => c.id === 'course-5');
        if (course) {
            const subcourse = course.subcourses.find(s => s.id === id);
            if (subcourse) {
                subcourse.content = content;
            }
        }
    });
}
