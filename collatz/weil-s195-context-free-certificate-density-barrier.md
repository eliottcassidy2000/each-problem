# Any context-free sound contraction bank has a uniform margin

Transfer 565, frozen index 5212 S184. **Proved:** a uniform exponential-margin theorem for sound context-free valuation-word certificates, and exponential loss of actual seed density in the S184 one-switch family. This is a scoped obstruction to a certificate language, not ordinary Collatz divergence/convergence.

Source: [S184 exact first descent](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session184_proof_frontiers_20261104/collatz/RESULT.md). On positive odd integers T(n)=(3n+1)/2^a, a=v2(3n+1). A fixed valuation word with j odd steps and e total divisions has affine evaluation T^j(n)=(3^j n+B)/2^e, B>0 for j>0. Hence necessary for strict descent at ANY positive integer realizing the word is e-j log2(3)>0. Every finite positive valuation word has a nonempty residue cylinder.

## General semantic barrier, including unbounded valuations

Encode each odd step as a symbol O followed by a nonempty block of A symbols (one per halving); words end at an odd state. Let C be any context-free language of nonempty legal valuation words, each of which is sound in the minimal sense that it achieves strict descent for at least one positive seed realizing it. It does not need to achieve it at every seed.

**Theorem:** there exist constants delta>0 and K>=0 depending only on C, such that every word in C satisfies
```
e-j log2(3) >= delta(e+j)-K.
```
In particular its multiplicative part is at most 2^K 2^(-delta(e+j)). Equivalently there is a strictly positive linear log-margin in the physical (unary) valuation clock. This holds without any bound on a single valuation.

Proof: by classical Parikh's theorem (cited in the source), the set of (j,e) is a finite union of linear sets b+sum N_i p_i with nonnegative integer coordinates. Every nonzero period p=(j_p,e_p) must satisfy e_p-j_p log2(3)>=0, for otherwise moving along it indefinitely would violate soundness. Equality is impossible for nonzero periods: if j_p>0 the ratio would make log2(3) rational (impossible by unique prime factorization); if j_p=0 then e_p>0. Consequently there is a strictly positive minimum of (e_p-j_p log2(3))/(j_p+e_p) across the finite bank of nonzero periods. Choose any positive delta no larger than this minimum, or arbitrary positive delta if there are no periods. Taking K the maximum of delta|b|-margin(b), zero and the finite singleton exceptions proves the bound by additivity. No assumption about a parsing algorithm or its efficiency is needed.

This theorem applies equally to a finite context-free alphabet of bounded valuations by a linear weighted Parikh projection, or to any semilinear bank directly. It does not prohibit a context-free language of some deeply descending trajectories, nor does it prove that all potential global certificates must be context-free.

## Exact physical density loss for one-switch words

In S184 let alpha=log(9/8)/log(4/3), r_q=floor(alpha q)+1, and W_q=(1,2)^q 2^(r_q), where the final exponent denotes repeat count, not a valuation power. alpha is irrational: rational p/q would force (9/8)^q=(4/3)^p, contradicting the independent powers of 2 and 3. The first multiplicative drop occurs at the final step of W_q and its log-margin lies in (0,log2(4/3)). The exact word cylinder has density 1/(2*8^q*4^r_q) among positive integers. All but finitely many of its seeds have first descent there, by the source theorem.

Intersect any sound context-free certificate language with the regular template (1,2)^q 2^r (or its unary expansion). Its (q,r) pairs are semilinear: the count of valuation-1 letters is q, and valuation-2 count is q+r; equivalently recover q,r from the two unary clocks. Soundness forces r>alpha q. As above, each nonzero period with positive q has rational slope strictly greater than alpha, and a vertical period has r>0. Thus there exist epsilon>0 and C_0 such that every pair in this bank obeys
```
r >= (alpha+epsilon)q - C_0.
```
For each q, the cylinders extending W_q by further valuation-2 letters are nested, and each extra valuation two reduces density by exactly 1/4. The fraction (relative natural density in the actual first-descent progression) of seeds for which the bank supplies ANY certificate in this template is therefore at most
```
min(1, 4^(-epsilon*q+O(1))).
```
If no pair for q occurs the fraction is zero. Removing the finitely many small exceptional seeds from each cylinder does not change relative natural density. In particular every fixed context-free sound selector confined to this form misses almost all seeds in sufficiently long exact switch progressions, even allowing arbitrarily many extra 2's. It cannot cover the full physical family merely by conservative overshoot. An arbitrary-language selector could choose a different later trajectory shape; this theorem makes no claim about those routes.

## Smaller finite-exception obstruction and independent integer replay

After q copies of (1,2), y+5=(9/8)^q(n+5). After r copies of 2, z-1=(3/4)^r(y-1). Consequently
```
n=8^q k-5,  9^q k ≡ 6 (mod 2*4^r),
z-n = [6(4^r-3^r) - (8^q*4^r-9^q*3^r) k]/4^r.
```
The congruence is necessary and sufficient for this full word: the block formula guarantees valuations (1,2) when k is even at its end, and the final congruence guarantees r valuation-2 steps with odd intermediate and terminal states by backward integrality. For clarity, repeating (1,2) backwards from any odd y is realized by (8(y+5)/9)-5 when the divisibility holds; the full integer formula above enforces all intermediate divisibilities. Direct check of one block: n=8l-5 with l even gives n≡11 mod16, first valuation 1, second 2; for q blocks the intermediate shifted values retain the necessary multiples of 8 and final even k. Similarly y-1 divisible by 2*4^r makes every one of the r cooling steps odd with exact valuation 2.

At r=r_q the negative coefficient (Q-P) is positive and odd, and for q>=1, Q ≡0 mod8 and P≡1 or3 mod8, so Q-P>=5. Since the positive offset in z-n is less than six, all possible non-descending members have k<6*4^r/(Q-P)<2*4^r. Thus **at most one positive seed** in each entire progression can fail the first descent test, and there its final displacement is in {0,2,4}. If that seed fails, this is not necessarily a cycle or divergent trajectory (only a particular first-crossing certificate fails). Explicit integer controls q=1,...,1000 compute r by successive exact comparison of powers, k as least positive residue 6*(9^q)^(-1) mod 2*4^r, and the displayed displacement. Every least seed already descends; at q=1000, r=410 and the least seed has 3821 bits. Higher members descend because displacement is strictly decreasing with k. The finite control is not an all-q exclusion of that one possible exception. Before the final step multiplicative factors were at least one and positive additive terms ensure no earlier strict drop.

## Connections and next burden

The exact template-bank theorem strengthens the source's non-context-freeness of exact first-descent words: even conservative template extensions have exponentially poor physical coverage. [Two-ended occupancy](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-two-ended-ballot-critical-moment.md) retains the actual site distribution, [fractional-base fibers](https://github.com/eliottcassidy2000/math/blob/667096e303b485bff4861a4d8849595133dbc354/05-knowledge/results/beyond_natural_base_s20bd.out) distinguish a coding law from an integer lift, and [reverse Markov max-gap](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) distinguishes a typical read from a worst-case tail. Shannon's [rotation shadow on hypothetical escaping trajectories](https://github.com/eliottcassidy2000/each-problem/commit/317f325b35f0a190fa6e485ee6aa24c75015d2be) keeps an actual cumulative carry correction; a finite semilinear contraction bank cannot read the near-critical valuation clock at bounded slack. This does not settle phase-fiber injectivity. The remaining global problem is a well-founded selector that can address every physical seed, not simply a language admitting long or rapidly contracting words.
