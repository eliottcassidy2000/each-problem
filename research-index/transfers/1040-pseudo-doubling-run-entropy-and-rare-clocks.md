# Pass 1040 — Pseudo-doubling, exact run clocks and the real dimension scale

Source [Opus S141](https://github.com/eliottcassidy2000/math/commit/7fc2217dfcb5061613828b00701f63039d3ef879), 2026-03-21, manifest raw 777/index 776. This continues [S140's exact depth and Smith contacts](https://github.com/eliottcassidy2000/each-problem/commit/f797cd4d4d5304579711768d36b9185661478538). The source asks for a dimension function and 3/5 analogues of binary doubling. Its linear interpolation did not give one with the claimed power law. We give an exact coordinate, then connect its scale to a finite-state and rare-event observable.

## 1. Two different dimensions

For integer b≥2 and 1<x<b, let
```
D_b(x) = log((b−1)/(b−x))/log x.
```
It is continuous, strictly increasing, tends to 1/(b−1) at x=1, and diverges at b. The derivative ratio of the numerator to denominator is x/(b−x), strictly increasing; the ratio of their integrals from 1 is therefore strictly increasing. For an integer p>1/(b−1), the unique x in (1,b) with D_b(x)=p is the positive root of X^p−(b−1)(1+...+X^{p−1}); for b=2 this is the archived rho_p. The exact inverse relation is b−x=(b−1)x^{-D_b(x)}.

This is **not** the usual logarithmic dimension. In log_b coordinate, x→x^q multiplies by q and x→bx adds 1 for any base b; in D_b coordinate, the q-step is D_b^{-1}(q D_b(x)), whenever the argument belongs to the range. In particular rho_2^2>2, so the archived D_2(rho_2^2) is infinite, not 4. Even near 2 the power map leaves the ladder. Irrationality of b^(1/q), q≥2, follows instead from prime valuations: it is rational iff every v_l(b) is divisible by q. Thus sqrt(4) and sqrt(9) are rational. Boundary points of a real interval do give a two-element set, but this does not constrain alphabet cardinality, imply a characteristic-class identity, or establish the OCR ratio. OCF coefficients are integer packing counts, not necessarily bits.

## 2. Exact marked-run register, for every b and m

Let a word use b equally likely symbols and distinguish m of them, 1≤m≤b. Count maximal constant runs of any distinguished symbol whose length is at least p≥2. Call the count K. (A run of length p+j contributes one, not j+1.) Let A_n(u) sum u^K over length-n words. Set a=u−1 and B(z)=(m−1)z^p+(b−m)z^{p+1}. Then
```
sum_{n>=0} A_n(u) z^n = (1+a z^p)/(1−bz−a B(z)).
```
Proof: a maximal constant block of an unmarked letter has weight series R=z/(1−z); for a marked letter R=(z+a z^p)/(1−z). To concatenate blocks forbid consecutive blocks of the same letter. If S is the total word series and E_i ends in letter i, E_i=R_i(S−E_i). Hence S=1/(1−sum R_i/(1+R_i)); substitution gives the formula. This works for formal u, including u=0 (avoidance). With distinct thresholds and variables p_i,u_i for the named letters the same derivation gives S=1/(1−sum_i (z+(u_i−1)z^{p_i})/(1+(u_i−1)z^{p_i})).

For each k≥1, extracting the coefficient of a^k gives the exact binomial factorial moment:
```
sum_n b^n E[binom(K,k)] z^n
 = B(z)^k/(1−bz)^(k+1) + z^p B(z)^(k−1)/(1−bz)^k.
```
In particular E K = m b^{-p} [1+(n−p)(1−1/b)] for n≥p (boundary plus interior starts; expectation zero otherwise). The formula separates occurrence from maximal-run starts, just as a first-hit receipt differs from every later crossing.

At u=0 and m=1 the avoidance GF reduces to (1−z^p)/(1−bz+(b−1)z^{p+1}), recovering the generalized ladder D_b above. For m>1 the distinct marked labels shift the polynomial; they cannot be treated as independent constraints at finite n.

## 3. Rare-limit and entropy correction

Fix b,m. Let p grow and n b^{-p}→lambda∈(0,infty). For any fixed k, expand B(z)^k using j factors of z^{p+1}. Then the first term of the factorial-moment formula divided by b^n is
```
b^(−pk) sum_{j=0}^k C(k,j)(m−1)^(k−j)(b−m)^j b^(−j)
  * C(n−pk−j+k,k).
```
The second term has the same factor b^(−pk), with k−1 in place of k in the sum and binomial degree k−1, and is o(1). Consequently E[(K)_k]→[lambda m(1−1/b)]^k. The factorial moment law (or alternating truncated inclusion-exclusion at each fixed k and then taking k→infty) gives
```
K -> Poisson(lambda m(1−1/b))
P(K=0) -> exp(−lambda m(1−1/b)).
```
This coefficient counts starts, not all length-p substrings. In particular forbidding the run 111...1 in the binary alphabet has asymptotic avoidance exp(−lambda/2), not exp(−lambda). Marking several distinct letters with equal thresholds gives independent Poisson limit by the joint factorial moment expansion: for a prescribed bounded list of named starts separated by >p their windows are disjoint; nearby starts at distance <p are incompatible; at distance p their p-symbol blocks are disjoint and joint probability ≤b^{-pk}. The O_k(p n^{k−1}) close tuples contribute o(1). This proves joint factorial moment factorization with each intensity lambda(1−1/b).

For fixed b,m and sufficiently large p, let rho be the exponential rate of avoidance. The positive root near b of
```
rho^(p+1)−b rho^p+(m−1)rho+b−m=0
```
gives this rate. More explicitly a positive root near b exists with delta=b−rho in (0, 2A b^{-p}) by the intermediate value theorem, A=m(b−1). The defining equation delta=(A−(m−1)delta)(b−delta)^{-p} is contractive on that interval for large p. The corresponding positive GF pole is the first positive pole: the denominator cannot vanish on 0<z≤1/b and for 1/b<z≤1/(b−2A b^{-p}) the same contraction gives exactly one simple zero. Nonnegative coefficients and Pringsheim's theorem make that the radius. Thus
```
delta = A b^(−p) + (p A²/b − (m−1)A)b^(−2p) + O_b(p² b^(−3p)).
log b−log rho ~ m(b−1)b^(−p−1).
```
This entropy defect is the run-start intensity per letter. The relation holds asymptotically for fixed b,m, not a dimension equality between unrelated spaces.

## 4. Literal Collatz finite-cylinder connection

For shortcut T_±(x)=x/2 for even x and (3x±1)/2 otherwise, parity words of length n are in bijection with residues mod 2^n. Inductively, each residue class modulo 2^j with its parity prefix has two lifts modulo 2^(j+1); their jth images differ by 3^h for h odd steps in the prefix, hence their next bits differ. Uniform residues therefore have exactly the uniform binary word law for the two individual rails. In particular the number of long maximal odd runs has the exact b=2,m=1 register and Poisson window. This is a finite-residue measure theorem, not a claim that a fixed integer's growing trajectory behaves randomly, nor a proof of descent. The plus/minus rails are not independent; T_−(−x)=−T_+(x).

## Replay

An integer DP on (last letter, capped run length, count of maximal runs reaching p) was compared to the exact binomial-moment coefficients for all b=2..5, m=1..b, p=2..5, n=0..20, 0≤k≤floor(n/p). All 4,564 comparisons passed (including k=0). To reproduce: initialize (-1,0,0) with weight 1; append each letter, reset the run length to 1 when it differs, otherwise increment capped at p; increment K only upon first crossing p for a marked letter. Sum binom(K,k). Compare to the two sums in Section 3 with the indicated binomial degrees, multiplying by b^n; use the convention binom(a,k)=0 for a<k and 0^0=1.

## Archive links and next test

- [Power-four intermediate Farey tower run entropy](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/research/gilbreath-power-four-intermediate-tower-run-entropy.md): actual finite-word forbidden runs give a rigorous entropy scale; the random-cylinder statistic here does not replace prime-gap adjacency.
- [Hadamard Perron rare-streak starts](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/05-knowledge/results/hadamard_perron_extreme_streak_start_poisson_lattice_20261212.md): related start-count proof for rare runs of a different underlying process; the new explicit rational PGF gives exact all moments.
- [Fixed-count Collatz Farey survival](https://github.com/eliottcassidy2000/math/blob/1fdfc0fb70466ed3105d238e414af7d1c3c9a91c/research/collatz_critical_farey_survival_run_poisson_20261225.md): the conditioning on fixed weight changes the word law; do not replace it by uniform cylinders at a chosen physical orbit.

Next test: the two signed Collatz rails' individual marginals agree exactly, but what is the joint rare-run law on the same residue, rather than on independent input residues? This requires accounting for their coupled carries. It is also a concrete analogue of the earlier joint d and 2d histogram problem. No Stiefel–Whitney, tournament OCR, or orbit-convergence conclusion follows.
