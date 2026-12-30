# The Haar Collatz inverse-gain constant exists: independent audit and finite-moment certificate

30 December 2026. This is the scoped inverse-ancestry problem, not the ordinary positive-integer Collatz conjecture.

**Theorem.** For the supremum G of legal finite shortcut inverse gains under ternary Haar measure, the true union probability has a limit
    lim_(t→∞) t² π(G>t)=C_G,
    1/42 < C_G < 0.543321.

Credit: Cauchy's [signed implicit-renewal proof](https://github.com/eliottcassidy2000/each-problem/commit/94957a7c3d9ce96db36f900f7b1d8d135acefd01) and [simplifying boundary identity](https://github.com/eliottcassidy2000/each-problem/commit/9033b8a91b328b8e1d5befea2de57798c74a181b) establish existence, independently checked by Ramanujan, Heraclitus, Parmenides, Littlewood and the present audit. Kaczynski and Cauchy established [sharp order](https://github.com/eliottcassidy2000/proven-conjectures/commit/867ce2f0547722006a42c2035ab83ea7e35a8df8) with Hadamard's diffusive-clock obstruction and further named occupancy checks. Ramanujan gives the explicit >1/42 lower certificate (Slack 1798605030.028509), independently replayed below. The new upper bound uses a monotone finite-moment identity, not more truncated renewal-overlap sums. It improves the previously certified [0.61058](https://github.com/eliottcassidy2000/proven-conjectures/commit/44a37a9d5464a63cc8e1e787a01dcd2b02fc131c).

## 1. Audit the limit proof

For the same Haar root v define A=G(2v)/2 and B=(3/2)G((2v−1)/3) if v≡2 mod3, zero otherwise. Set M=max(A,B). The exact recursion G=max(1,M) follows by the first inverse letter. Multiplication by 2 preserves Haar; the legal odd branch, conditionally on its cylinder, has a uniform Haar endpoint. No independence of A,B is assumed.

Put F(t)=π(G>t), f(x)=exp(2x)F(exp x). From the previous sharp-order result f is bounded globally, tends to zero as x→−∞, and has a positive eventual lower bound. Let Y have values log(3/2),−log2 with probabilities 3/4,1/4. Its mean μ=(3/4)log3−log2>0. The signed equation is exactly

    f(x)=E f(x−Y)+ψ(x),
    ψ(x)=e^(2x)(1_{x<0}P(M≤e^x)−P(A>e^x,B>e^x)).

Here ψ<=0 for x>=0; the positive part is integrable on (-infinity,0) by the e^(2x) bound. Cauchy's signed boundary identity

    ∫_(-∞)^R ψ(x)dx=E∫_(R−Y)^R f(u)du

has absolute value at most ||f||∞ E|Y|, uniformly in R, since all integrations on a finite-upper-end interval are finite. Monotonic growth of the negative-part mass and the integrable positive mass imply ψ in L¹. Thus E min(A,B)²<∞ by the ordinary tail integral, with the joint event preserved. Heraclitus independently obtained the same integrability from finite moments s<2 by the max identity (Slack 1798605035.325629).

For the signed key renewal theorem, smooth functions with the one-sided kernel e^(-x)1_(x>=0). Convolution of any integrable nonnegative H gives a continuous directly Riemann integrable function, because on [j,j+1] it is bounded by e times its value at j+1, and the integer sum of those values is bounded by (1−e^-1)^−1∫H. For the random walk with increment Y, strict ascending ladder cycles give potential U=U_L*ν, ν the pre-ladder occupation measure. Its total mass Eτ is finite by Chernoff positive drift; E L=μ Eτ by Wald. Ladder heights L are bounded and nonarithmetic (the atoms log(3/2) and 2log(3/2)−log2 have irrational ratio). The ordinary nonlattice key renewal theorem gives lim U*Hhat=(1/μ)∫H for each sign separately, since (H*ν)hat is directly Riemann integrable. Iterating the smoothed recursion is justified: the initial term E fhat(x−S_n) vanishes by S_n→+∞ almost surely and bounded convergence, and both signed convolution potentials are finite. This gives fhat→ (1/μ)∫ψ. The lower sharp-order estimate gives strict positivity.

Finally fhat(log t)= t^-1 ∫_0^t u²F(u)du. Monotonicity of F sandwiches t²F(t) between limits 3C_G(a−1)/(a³−1) and 3C_G(1−a^-1)/(1−a^-3) for every a>1 by comparing [t,at] and [t/a,t]. Taking a↓1 gives the unsmoothed limit. Therefore the exact joint-overlap formula is

    C_G=[E(1−M²)_+ − E min(A,B)²]/(2μ).

The delicate parts (integrability, two-sided potential and unsmoothing) all pass independent audit. This is the union tail, not the first-crossing expected-multiplicity ceiling.

## 2. New monotone finite-moment certificate

Let G_0=1 and G_j(v)=maximum gain among legal inverse words of length ≤j in the individual E/O letters (not accelerated odd depth). Define A_j=G_j(2v)/2, B_j=(3/2)G_j((2v−1)/3) on the legal class, zero otherwise, and M_j=max(A_j,B_j). Then G_(j+1)=max(1,M_j). Since Haar transport gives E A_j²+E B_j²=(1/4+3/4)E G_j², there is the exact identity

    Δ_j=E G_(j+1)²−E G_j²
       =E(1−M_j²)_+−E min(A_j,B_j)².

The first term decreases in j and the second increases, as G_j increases pointwise to G. Hence Δ_j is a **nonnegative decreasing sequence**, by G_(j+1)≥G_j. The first term converges by bounded convergence and the second by monotone convergence and the proved overlap integrability. Consequently

    Δ_j ↓ 2μ C_G.
    E G_L² / L → 2μ C_G.

Every finite moment difference gives a certified upper bound, converging monotonically to the exact constant. It needs no truncation of the renewal overshoot law and no subtraction of huge expected infinite moments. This is a new finite-precision observer for the actual union tail.

### Exact trie computation

At inverse word length n with r odds, write ancestor (2^n v−b)/3^r. Starting at (n,r,b)=(0,0,0), append E=(n+1,r,2b) or O=(n+1,r+1,2b+3^r). Root cylinder is v=b2^(-n) mod3^r. All finite word gains are 3^r/2^n. For maximum shortcut length L, use a ternary trie indexed by the least significant ternary digits of the cylinder, and at every marked vertex retain the maximum squared gain numerator 9^r4^(L−n) on denominator 4^L, and separately the maximum among words n<L. Start both at 4^L (gain 1). Insert exactly those words with gain>1. Do not stop exploring at a winning word; a descendant may improve the maximum. The only prune is if taking all O in the remaining steps could not reach >1, equivalently 3^(r+L−n)≤2^L, because that maximal path increases at each future step. At each trie node carry the two ancestor maxima; on absent child branches the carried values apply uniformly. A branch ending at depth h has Haar measure 3^−h. Integrate the difference on common denominator 4^L3^L, entirely with integer arithmetic. This is a union-max procedure, not summing overlapping word cylinders.

Exact results (L, trie nodes, profitable words, numerator for Δ_(L−1), denominator 12^L):

    8 72 105 84878928 429981696
    12 1015 1767 1497590593236 8916100448256
    16 9509 18162 28615877140738923 184884258895036416
    20 148401 303284 567360829611772637976 3833759992447475122176
    22 577720 1102094 80591691509198173146042 552061438912436417593344
    24 1479970 3254690 11484383866846521005865744 79496847203390844133441536
    26 5944690 12763983 1639676431476018357939060318 11447545997288281555215581184
    28 23656787 45777840 234319798253489254050165668172 1648446623609512543951043690496

Independent JS and C++ implementations agree in full at L=22. For L=28 all integer counts fit unsigned 128-bit.

Using the rational logarithm brackets
    0.693147180559945 < ln2 < 0.693147180559946,
    1.098612288668109 < ln3 < 1.098612288668110
(certified with 40 terms of the atanh series as in the depth-24 proof), the lower bound for 2μ is (3/2)ln3_lower−2ln2_upper. Exact cross-multiplication gives Δ_27/(2μ)<0.543321. For avoidance of doubt the approximation 0.54332087913 is not the certificate; the exact rational numerator, denominator and logarithm bounds above are. The 28-step result beats the earlier collision-subtraction ceiling because it accounts for *all* competing finite words through two consecutive moment sections.

## 3. Independent replay of Ramanujan's lower certificate

Use tilted iid accelerated gaps with P(a)=3/4^a, mean 4/3. Put α=71/50, wall S_j≤αj for every chronological prefix j, B=0. For fixed exact total cost near the mean, conditioned wall survival converges uniformly on a central diffusive range to the iid infinite-wall probability: finite prefix local probability ratios converge by the negative-binomial local CLT; for late failures use the exponential supermartingale and uniform remaining-tail local mass, split the sum at k/2. The same proof as the sharp-order theorem works uniformly over any fixed window R√k. With e^θ=4/3 the increment exponential mean is (3/2)(4/3)^(-α)<1 (raise to 50, exact integer comparison).

The iid full-wall survival probability exceeds 0.235. Let c_(n,A) count gap words with prefix wall through n and total A, computed by cumulative prefix sums c_(n,A)=Σ_(a>=1)c_(n−1,A−a), clipped to A≤floor(71n/50), initially c_(0,0)=1. At n=500 wall limit cost 710, the exponential maximal inequality bounds later failure conditional on a prefix by (3/4)^(710−A). Thus survival ≥

    3^500/4^710 Σ_(A=500)^710 c_(500,A) [4^(710−A)−3^(710−A)] > 235/1000.

I independently replayed the exact integer inequality (approx .235055286389).

With k centered at log2 t/(log2 3−4/3), take A_k=floor(k log2 3−log2 t); gain lies in (t,2t) except at a possible single equality that is discarded. The LLT exact-cost masses sum asymptotically to 1/(log2 3−4/3) as the fixed diffusive window R grows. The bounded but rapidly varying weight t²/g²=4^(-{k log2 3−log2 t}) has average 3/(4ln4) by uniform-in-starting-phase irrational rotation equidistribution on consecutive blocks, partitioning the slowly varying Gaussian weight into finitely many blocks and then passing to the Riemann limit. This proves liminf t² E X≥.235*3/[4 ln4 (log2 3−4/3)] for the word multiplicity X.

For a longer word whose first d chronological blocks are removed, its suffix carry satisfies C_suffix/3^k≤M0*3^d/2^A_p with M0=1/(3−2^α)<3.086. At one fixed prefix cost there are at most 1+M0*3^d/2^A_p possible suffix words with a fixed short-cylinder address, by exact-cost affine freeness. Combining the extra 3^-d Haar depth price, the two prefix charges are U_d=binom(m_d,d)/3^d, V_d=2^-m_d Σ_(j=d)^m_d binom(m_d,j), m_d=floor(αd). This counts actual possible prefixes, discarding their extra wall conditions only for an upper bound. The generating-function bounds at z=3/10 have ratios R1=z^(1−α)/(3(1−z))<.8 and R2=(2z)^(-α)z/(1−z)<.89; verify both by raising to 50 in integer arithmetic.

Independently replayed sums d=1..250 and bounded omitted geometric tails by .8^251/(1−.8), .89^251/(1−.89). Exact rational comparisons give ΣU<.8898 and ΣV<2.464 (approximations .889718771652 and 2.463938559075 including those tail bounds). Same-clock charge ≤M0+1, plus twice the distinct-length sum, yields E X² / E X < 4.086+2(.8898+3.086*2.464)<21.074. Hence Cauchy-Schwarz and the weighted LLT give

    liminf t² π(G>t) > .235*[3/(4ln4)]/[(log2 3−4/3)*21.074] > 1/42.

The final inequality and all numerical constants above were verified using exact rational arithmetic, the same log brackets and integer powers. This is Ramanujan's result with an independent certificate, not a new independent derivation of the LLT.

Combining the proved limit, lower certificate and monotone upper certificate gives 1/42<C_G<0.543321. The finite sequence Δ_j now offers an effective descending *upper* approximation; a matching effective lower approximation or a numerical value of C_G is still absent. The formula and the proof also give a new exact linear growth rate for the stopped squared-gain moment, despite the infinite untruncated second moment. No forward integer convergence or counterexample follows.

Three source lenses: [first return renewal and pair closure](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [curried ternary address](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/curried_ternary_addresses_euler_zeckendorf_collatz_20261209.md), [first crossing ladder collision](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/collatz-first-crossing-fibers-ladder-collision.md).
