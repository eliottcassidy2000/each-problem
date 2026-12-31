# Two adjacent Farey records suffice for the maximum physical prefix rate

Take the odd K-bit shell and T=K−2. On odd first-descent blocks with l odd steps and expenditure A define the rate ⌈l/(A−αl)⌉, α=log₂3. Let M_T be the highest rate completed by T (0 if none). Use the [exact physical prefix](https://github.com/eliottcassidy2000/each-problem/commit/d9807c56889c5bcb22f685f9d4565c5b4c20c60f), [Farey entrance law](https://github.com/eliottcassidy2000/each-problem/commit/0573cad449c0003a0d8fda55f55ac9593fe263f7) and [record window](https://github.com/eliottcassidy2000/each-problem/commit/871835948ffe3f166151145d0c2fc129503bdb9c). The maximum is supported up to o(1) probability on **two successive deterministic records**, even when the clock lies right at a jump. There is a sharp mixing weight and a polynomial sharpening of the growing cap.

### A single atom and its constant

Write t_l=⌈αl⌉, e_l=t_l−αl, and L(q)=min{l:e_l<l/q}. Let p(q) be the single-block probability of rate >q, μ=E A, and c_l the probability of length l. The cited ballot estimate gives c_l ≍ l^(−3/2)b^l, with r=2^(1−H₂(θ)), θ=1/α, b=r^(−α). The terminal surplus G=A−t_l is independent geometric with Pr(G=0)=1/2.

First, L=L(q) tends to infinity and L=o(q). A quantitative proof: [Lagarias, Lemma 2.2](https://arxiv.org/pdf/math/0512006#page=10) for θ implies |α−u/v|≥c v^(−1−κ), κ=13.3, for 1≤u/v≤2 by taking reciprocals. Let the Farey neighbors bracketing α at order L−1 have denominators s≤t (sorted by size). For large q the right neighbor is at distance ≥1/q, and their mutual gap is 1/(st), so st≤q. Also s+t≥L. The approximation bound at the endpoint of smaller denominator gives t≪s^κ. Consequently

    q^(1/(1+κ)) ≪ L(q) ≪ q^(κ/(1+κ)).

The lower bound uses the actual entering fraction t_L/L. Hence e_L→0. For every fixed j>0, e_{L+j}→1−{αj}>0, whereas (L+j)/q→0. None of these next finitely many lengths can be bad for large q. Only G=0 can be bad at L. The remaining tail, divided by c_L, is O(Σ_{j>J}b^j) for any fixed J and sufficiently large q. Thus

    p(q) ~ c_L/2 ~ C L^(−3/2) b^L.

For the second equivalence let u_d be the probability a fair length-d parity tape stays strictly above slope θ at every positive prefix. The last-odd identity of the prefix proof gives Pr(A>d)=Σ_{j=0}^d 2^(j−d)u_j. Taking first differences and removing the geometric surplus shows exactly

    c_l/2 = Pr(A=t_l) − Pr(A=t_l−1)/2 = u_(t_l−1)−u_(t_l).

Here t_l increases strictly. With Ψ the [explicit regulated ballot phase](https://github.com/eliottcassidy2000/each-problem/commit/cd22eaddf833f473c6aaf6ca5c04bc56ff2dce26), the constant is

    C = α^(−3/2) [ r Ψ((1−θ)+) − Ψ(0+) ].

Indeed θ t_L = L+θ e_L approaches an integer from above, and r^(−t_L)/b^L→1. The lower half of the ballot estimate ensures C>0. An ordinary phase average would not give this constant.

### Two records, including the transition probabilities

Scan l=1,2,… and retain strict record values R_j of ⌈l/e_l⌉ at first locations n_j. Set a_j=p(R_j−1). These are the probabilities of reaching or beating the record in **one** block, not of beating it strictly. We have L(R_j−1)=n_j. Also n_{j+1}−n_j→∞: the next record is another bad length for q=R_j−1 and the fixed-shift exclusion applies. Hence a_{j+1}/a_j→0.

Choose j=j(T) least with T√(a_j a_{j+1})<1. Then j→∞, T a_{j−1}→∞, T a_{j+1}→0. The [rare-kill limit](https://github.com/eliottcassidy2000/each-problem/commit/0573cad449c0003a0d8fda55f55ac9593fe263f7) yields

    Pr(M_T=R_(j−1)) = exp(−T a_j/μ)+o(1),
    Pr(M_T=R_j)     = 1−exp(−T a_j/μ)+o(1).

To justify the **point masses**, not only the thresholds: above R_(j−1)−1, the first eligible length contributes only its G=0 record; the rest have total probability o(a_{j−1}). This alone is not enough over T trials when T a_{j−1} is large. Instead use the exact fact that for n_i≤l<n_(i+1) the rate cannot exceed R_i. With high probability no length ≥n_(j+1) occurs, since its tail is O(a_(j+1)) per draw. Also the exact mark (n_(j−1),0) occurs with high probability by the LLN sandwich over a linear number of blocks. If T a_j→∞, the same applies to (n_j,0), so the upper record wins. If T a_j is bounded, apply the single-atom estimate at q=R_(j−1): by definition L(R_(j−1))=n_j=L(R_j−1). Therefore the probability per trial of exceeding R_(j−1) except via (n_j,0) is o(a_j). By the union bound over at most T completed blocks, this exception disappears. Finally Pr(M_T<R_j)=exp(−T a_j/μ)+o(1) by the rare-kill limit, using subsequences when T a_j has no limit. This proves the two-point law.

### Physical consequences and limits

For q=⌊c (log T)^(143/133)⌋ with sufficiently small fixed c>0, the upper bound for L(q) puts it below (1/2)log T/log(1/b). Thus T p(q)→∞. With probability tending to one the physical prefix already has rate greater than q. Summing shells gives the analogous density-one statement on odd starts with a sufficiently small multiple of (log log x)^(143/133).

At T a_j→λ finite and positive, the counts of completed blocks with rate ≥R_j on fixed disjoint subintervals of [0,T] converge jointly to independent Poisson variables of means λ times their relative lengths divided by μ. For deterministic block indices this is the elementary independent rare-trial limit. The uniform LLN puts every fixed time boundary within o(T) block indices of its deterministic inverse with high probability. A band of εT indices at a boundary has marked probability at most O(εT a_j), so squeeze, then let ε decrease. Thus a noninitial macroscopic subinterval **within the original bit budget** supplies another test in this limit. This does not refresh entropy after exhausting that budget, or condition on a specified high-bit history. No convergence theorem follows.
