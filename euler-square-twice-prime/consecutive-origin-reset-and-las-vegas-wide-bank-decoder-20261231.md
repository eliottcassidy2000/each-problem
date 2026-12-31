# Euler peer exchange V: consecutive-origin reset sharing and near-information-limit randomized decoding

Sources: [Cauchy's arbitrary-origin radix reset](https://github.com/eliottcassidy2000/each-problem/commit/43d96e1f78ce931dfc387def7f4b184b7e314af1), [wide-bank fault decoder](https://github.com/eliottcassidy2000/each-problem/commit/b04aca5010be118ec15d4386ce9fd21ee0780d16), [our robust sparse decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/23293c5b8a1094d302a051efcaafd8501c2a8589). The results distinguish physical consecutive-origin sharing from arbitrary row selection, and deterministic worst-case measurement counts from randomized expected counts.

## 1. Consecutive-origin sharing costs square root, not general radix power

For finite reindexed triangular windows P_s of length H, adjacent difference displacements are Δ_s=T_H+sH, by P_s−X^(s+1)P_(s+1)=1−X^Δ_s. Fix an odd prime p not dividing H. After multiplication by H^(-1) mod p, r consecutive adjacent differences have residues a,a+1,...,a+r−1, for a chosen by the initial origin. The prime support has two forbidden phases, which become two reset targets after this scaling. Finite prime-equality exceptions can be removed/assigned individually.

We consider the **monotone backward one-guard reset model**: starting at an allowed site, subtract any positive actual Δ from the consecutive bank, stop upon a forbidden residue or negative input time. Each subtraction reconstructs one step by an adjacent observed difference, with error at most2ε. We ask the least worst-case number of steps t under this model, with 2≤r≤p.

Exactly j backward moves generate scaled residue sums among the integers
```
[j a, j(a+r−1)].
```
Every integer in this interval is attained, by distributing its excess over ja as j choices between0 and r−1. The union for j=0,...,t has cardinal at most (t+1)+(r−1)t(t+1)/2, even before reducing modulo p. To cover all residues by translations from the two forbidden phases requires
```
p ≤ 2[(t+1)+(r−1)t(t+1)/2].
```
Including the two target phases at t=0 makes this a valid lower bound even when the path need only start in allowed sites. It gives Ω(sqrt(p/(r−1))) moves (t>=1 since p>=3).

For a matching deterministic order, choose a=ceil(sqrt(p(r−1))) and starting origin so H^(-1)Δ_s≡a mod p. Put j0=ceil((a−1)/(r−1)). From j0 onward consecutive j-intervals overlap or abut, since (j+1)a≤j(a+r−1)+1. Thus t=j0+ceil(p/a) suffices: the consecutive union has length≥p and reaches every residue of Z/p, in particular a chosen forbidden phase from every starting site. Hence
```
t ≤ 2 sqrt(p/(r−1)) + O(1),   error gain ≤ 2t.
```
If a physical backward path crosses a known zero or the causal left boundary earlier, stop early. This proves the exact order Θ(sqrt(p/(r−1))) for consecutive-origin banks, with r+1 original readings. It does not match arbitrary radix p^(1/r) for fixed r≥3. The restriction to consecutive origins is substantive.

**Fault tolerance with sharing.** If one whole origin stream disappears, at most two consecutive differences are damaged. Among five consecutive differences there are always two consecutive ones surviving. With initial a≈sqrt p, any surviving adjacent pair among these first five has parameter a+i=Θ(sqrt p), still giving two-step-bank coverage in O(sqrt p) moves by the same overlapping interval proof. This gives a six-original-origin fault-tolerant bank for any starting residue, retaining the square-root step order under one whole-row erasure. Individual pointwise read erasures are a different model (the earlier exact one-hop receipts are appropriate there). Neither result lower-bounds a general estimator able to use signed combinations or arbitrary nonlocal support.

## 2. Attaining the entropy constant in expected reads for a fixed true input

Take k primes in (X,2X] and ternary signs χ, with actual subset log-ratio observations of accuracy ε=1/(32X) as in the previous robust decoder, one arbitrary corrupted report. For **every fixed input** χ the number of other candidates at distance t is only binom(k,t)2^t, rather than the universal 5^k difference bank. A uniform Bernoulli row is ambiguous for a given pair with probability at most min(1/2,C/sqrt t) by the positive-weight antichain argument. Generate
```
m = ceil((2 log3+δ) k/log k)
```
independent subset rows for fixed δ>0. To make a pair jointly compatible with one bad report each, at most two rows may separate their ideal values by >2ε. For bounded or small t≤k/log² k use Chernoff for that event and union bound over exp(o(k/log k)) candidates (split off bounded t if needed). For larger t the ambiguous probability is O(log k/sqrt k), and the chance of at most two separating rows is bounded by O(m²)(C log k/sqrt k)^(m−2). Multiplying by at most 3^k alternatives tends to zero exponentially in k/log k, uniformly in the fixed true χ. The good event depends on the bank and χ, not on which report the adversary chooses or its numerical corruption.

Enumerate all admissible ternary vectors within ε of all but one report. The true input is always a candidate. If the candidate is unique, return it; otherwise fall back to reading every sign separately three times and taking a median/nearest sign value (single-coordinate separations exceed2ε). Consequently error is exactly zero for every input and every allowed corruption; **worst-input expected** read count is m+o(1) and maximum count m+3k. Let δ tend to zero sufficiently slowly. This reaches the earlier 2 log3 nonadaptive entropy lower constant in expected reads with a Las Vegas fallback. It does NOT prove that constant optimal among general adaptive expected-cost methods, nor give a deterministic bank good for every input at that smaller constant. A randomized nonadaptive bank without fallback has uniformly small per-fixed-input failure probability, even for adversarial scalar errors; the zero-error adaptive version is distinct.

## 3. Computation/read tradeoff and a practical deterministic bank

The exhaustive candidate test is not polynomial-time at global block size k. Partition into nearly equal independent blocks of b marks. Construct each deterministic universal Bernoulli bank by conditional expectation over the finite bad-pair events, using the 5^b difference bank. At each step enumerate all 2^b possible rows and their exact ambiguity events; compute the binomial probability of fewer than three separating reads among remaining draws; select a row that does not increase the sum of conditional failure probabilities. Initial sum <1 for m_b=(2 log5+o(1))b/log b, so no pair fails at the end. To avoid any undecidable numerical equality at thresholds, replace log weights by rational approximations of error <ε/(10b), compare with an enlarged rational ambiguity threshold 3ε, and observe that its interval width remains below the minimum weight. Thus the same antichain proof and exact conditional-expectation arithmetic apply. Exhaustive decoding in each block enumerates 3^b profiles and handles one faulty report in that block; the global single-fault assumption is stronger than needed.

- b=floor(c log k) for fixed c>0 gives a deterministic polynomial-time construction and decoder (in k and input-bit precision), using (2 log5+o(1))k/loglog k reads. The Las Vegas per-block variant replaces 2 log5 by2 log3 in worst-input expected count.
- b≈k/log k gives subexponential time exp(O(k/log k)) for the deterministic per-block method and the Las Vegas fallback version, with read count/expected read count respectively (2 log5+o(1))k/log k and (2 log3+o(1))k/log k.
- The entropy lower argument in the previous decoder applies to ALL nonadaptive rows of support size≤b: under uniform ternary signs the rounded row has variance O(b), entropy ≤(1/2)log(Cb), so ≥(2 log3−o(1))k/log b reads are necessary. This explains the polynomial-size brute-force block tariff, not a lower bound on every possible polynomial-time decoder.

An explicit efficiently decoded universal near-2 log3 wide-bank construction is still open in this work. All statements recover information from additional actual subset readings at declared precision. They provide no new prime-existence decision on an individual Euler target.

## 4. Two sharp restricted-architecture obstructions

Consider a row J in a dyadic prime bank (X,2X], using one affine rescaling and rounding of its weighted log-ratio read to the exact UNWEIGHTED signed sum Σχ_p. Assume the uniform error certificate is that the scaled prediction differs from that integer by <1/2 for every assignment. With normalized weights w_p=(1/2)log(p/(p−2)), let c be the chosen scale. The residual range across opposite sign choices has width at least 2Σ_{p∈J}|cw_p−1|, hence Σ|cw_p−1|<1/2. In particular c≈X. Ordered distinct odd primes have weight differences at least a constant /X² between adjacent marks, by w'_p=−1/[p(p−2)] and gap≥2. Thus successive c w_p differ by at least const/X. For t=|J| such ordered points, the sum of their distances to1 is at least const·floor(t²/4)/X (pair the extremes and use the gaps). Therefore t=O(sqrt X), even with noncontiguous rows and separately optimized scales. Under independent uniform ternary input the exact unweighted row sum has entropy ≤.5 log t+O(1)≤.25 log X+O(1). For dense k≈X/log X, nonadaptive recovery solely from these rounded sums thus requires at least (4 log3−o(1))k/log k rows. This explains the short-bin tariff as an architecture lower bound; weighted analog decoding, joint observations and adaptive algorithms are not constrained by it.

A different restricted decoder cannot compress at all: any single-stage coordinatewise affine-threshold readout of the signs from r linearized weighted subset rows requires r>=k, even noiseless. On the binary ±1 subcube write output i as sign((BA diag(w)χ)_i+c_i), where A is the observation matrix. Correctness at all corners implies the diagonal M_ii of M=BA diag(w) strictly exceeds Σ_{j≠i}|M_ij| (use the two worst-margin corners with χ_i=±1 and add their inequalities; any consistent treatment of a possible tie still makes at least one inequality strict). Strict diagonal dominance makes M invertible, hence r>=rank M=k. Exact ordinary log correction rather than the ratio is affine on the two-symbol subcube too, with an additive constant per row that the threshold absorbs. This cannot exclude nonlinear, blockwise, or successive-cancellation algorithms.
