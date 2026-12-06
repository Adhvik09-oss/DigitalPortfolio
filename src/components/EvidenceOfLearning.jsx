const reflection = [
  'Hepatocellular carcinoma (HCC) is the most common form of primary liver cancer. In “Proteomics-driven noninvasive screening of circulating serum protein panels for the early diagnosis of hepatocellular carcinoma,” Xing and colleagues investigated blood-based methods for detecting HCC. Their study included 1,002 individuals and developed a four-protein panel containing HABP2, CD163, AFP, and PIVKA-II. In an independent validation cohort, the panel distinguished HCC from cirrhosis with 92.5% sensitivity and 91.5% specificity; prospective external validation also identified signals associated with future HCC a median of 11.4 months before imaging diagnosis (Xing et al.).',
  'This paper directly connects to SPOT, my research project investigating a five-protein HCC panel and its potential implementation on a paper-based test. I need to consider which patients the test would serve. Comparing cancer patients with healthy controls would not fully answer whether my panel could distinguish cancer from existing liver disease. This helped me recognize that choosing an appropriate comparison group is part of defining the problem itself. In the future, I want to evaluate results by asking whether my study reflects the clinical decisions physicians would face, rather than focusing on getting the highest accuracy or the “best” model.',
  'The study’s separate discovery and validation stages gave me a roadmap for evaluating my progress and designing my own research (Xing et al.). A promising computational result still requires independent validation and experimental testing before it can support clinical use. For SPOT, I need to distinguish evidence that the selected proteins carry useful information from evidence that my assay can measure them reliably. Testing standards and artificial serum can help establish measurement performance, while demonstrating clinical accuracy would require appropriate patient samples and further validation. This distinction helps me design experiments that answer specific questions and keep my claims consistent with my evidence.',
  'The researchers’ analysis of samples collected before imaging diagnosis made me reconsider how I describe “early detection” in SPOT (Xing et al.). Detecting existing, early-stage cancer and identifying signals before a clinical diagnosis are different goals, and my evidence needs to support whichever claim I make. With limited time and materials, I should prioritize demonstrating reliable protein measurement on paper before expanding my clinical claims. For example, I can test repeated samples to determine whether measurement variability could obscure the differences my computational model relies on. A low-cost device would have limited value if inconsistent measurements changed its results. This gives me a clearer understanding of the biomedical research career I am exploring: developing useful diagnostics requires careful decisions about what to test next and honesty about what remains unproven.',
];

export default function EvidenceOfLearning() {
  return (
    <article id="eol-1" className="mt-8 rounded-sm border border-border bg-surface p-6 md:p-8">
      <p className="font-mono text-xs tracking-[0.14em] uppercase text-accent mb-3">
        Evidence of Learning · Article · EOL 1
      </p>
      <h3 className="text-xl md:text-2xl font-semibold leading-snug">
        What Research Surrounding Hepatocellular Carcinoma (HCC) Taught Me about Developing Diagnostic Tests
      </h3>
      <p className="mt-3 text-muted leading-relaxed">
        A reflection on clinical comparison groups, independent validation, and the evidence needed to develop SPOT.
      </p>
      <details className="mt-5 group">
        <summary className="w-fit cursor-pointer rounded-sm text-accent underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
          Read the reflection
        </summary>
        <div className="mt-6 space-y-5 text-text leading-loose">
          {reflection.map((paragraph) => (
            <p key={paragraph} className="indent-8">{paragraph}</p>
          ))}
        </div>
        <section aria-labelledby="eol-1-works-cited" className="mt-8 border-t border-border pt-6">
          <h4 id="eol-1-works-cited" className="text-center font-semibold">Works Cited</h4>
          <p className="mt-4 pl-8 -indent-8 leading-loose break-words">
            Xing, Xiaohua, et al. “Proteomics-Driven Noninvasive Screening of Circulating Serum Protein Panels for the Early Diagnosis of Hepatocellular Carcinoma.” <cite>Nature Communications</cite>, vol. 14, 2023, article 8392, {" "}
            <a className="text-accent underline underline-offset-4" href="https://doi.org/10.1038/s41467-023-44255-2">
              https://doi.org/10.1038/s41467-023-44255-2
            </a>.
          </p>
        </section>
      </details>
    </article>
  );
}
