# S271: exact random-spine boundary distribution and one-core negative pressure

Hadamard archive pass202. [S271 occupied-slot growth theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session271_predictive_tournaments_20261111/chanpak/PROOF.md) left limiting boundary distribution and negative pressure open. We close the all-fixed-core iid limiting distribution, give a rational moment compiler, and compute exact negative-pressure transition for one-core spines. Target inversion remains open.

## 1. The two-boundary product limit, for every fixed core and support

Use S271's feasible pair (p,A), p a permutation of the k core vertices, A a nonempty subset of allowed occupied slots. Let r=max|A|. Denote by I the finite list of feasible (p,A) of size r. For a fixed infinite color tape L, and independent uniform iid choices of a slot in A for every index, let F_i(L) be the probability that the first color assigned to every slot has the required incoming bit (no incoming requirement for slot0). Every slot is eventually visited almost surely. Similarly G_i(R) on a reversed right tape R is the probability that the first assigned color satisfies the outgoing condition (no outgoing requirement for slot k). These are deterministic measurable functions of their tapes; the auxiliary random slot choices are integrated out.

**Theorem.** For iid colors with support S,
```
 H_C(W_m)/r^m  ==>  X = Σ_{i∈I} F_i(L)G_i(R),
```
where L,R are INDEPENDENT iid tapes of the same color law. There is even a coupling with error O_k(((r−1)/r)^floor(m/2)) in essential supremum for r>1. For r=1 the boundary law is exact once m≥2.

Proof: fix a core permutation and occupied subset of size r. Its normalized path count is the probability that a uniform slot assignment uses every slot and obeys entry and exit conditions. Restrict the first hits to the first b=floor(m/2) colors and the last hits to the last b colors. If all slots appear in both windows, these are two INDEPENDENT assignment experiments. The excluded probability is ≤2r(1−1/r)^b by the union bound. Their finite-window probabilities differ from F_i,G_i by ≤r(1−1/r)^b each. Couple the prefix to L and the reversed suffix to independent R, fill a middle color if needed. All lower occupied strata contribute ≤B((r−1)/r)^m by S271. Summing over the fixed finite list gives the stated uniform coupling. For r=1 no missing-slot probability remains, and nonempty paths use a single active slot.

**Positivity and moments.** S271's initialization/acceptance words u,v for a maximizing pattern certify F_i(L),G_i(R)>0 almost surely: assign all colors before the first initialization hit to the earliest active slot, whose incoming condition is universally legal, then assign the fixed initializing letters individually. The probability is at least r^(−T) with T the first complete hit length. Use the reversed analog at the right. The hit lengths have geometric tails from fixed disjoint block tests, so log X has exponentially decaying negative tail. The inherited uniform log-deficit bound for finite words gives uniform integrability of every fixed log moment and some negative powers. Consequently
```
 E H^s/r^(sm) → E X^s      (every s≥0),
 E log H = m log r + E log X + o(1),
 Var(log H) → Var(log X),
```
and the negative-power convergence holds for s sufficiently close to0. This proves the actual limiting endpoint distribution, not lognormal bulk noise. The statement is distributional; the changing suffix need not converge almost surely on the usual one-sided iid process.

**Full marginal support erases the core in the ENTIRE limit law.** If all core-bit marginals lie strictly between0 and1, every permutation has all k+1 slots allowed (even with within-letter correlations and zero-probability colors). Hence I is every permutation with all slots, and entry/exit conditions don't use core edges. X is independent of orientations in the fixed-order core. In fact on the SAME color word any two k-cores differ only in lower occupied strata, giving normalized difference ≤2 k! 2^(k+1)(k/(k+1))^m deterministically. This goes beyond the old universal leading mean.

## 2. Rational all-integer moments from finite occupancy states

For rational color probabilities every E X^d (integer d≥1) is rational, with an exact finite compiler. Expand the dth power of the finite sum above. Independence of L,R factors each term into a left moment and right moment. For a chosen d-tuple of patterns, independently choose uniform slots in each copy but share the actual color at a given time. The state consists of d subsets of slots already seen. A step whose selected slots are already seen in each copy is a self-loop with probability prod |A_seen|/r^d. Every other step increases at least one subset and imposes the literal bit demands of the new first hits on one shared color; use its JOINT color probability, not independent marginals. Incompatible demands give zero. The probability of eventual valid full occupation is obtained by descending-state recursion dividing the progress contribution by 1−self-loop probability. Terminal value1. Thus exact rational moments of all orders, with state size at most 2^(rd) per pattern tuple.

Concrete k=2 (any core; marginals half):
|color support, uniform there|E X|E X²|Var X|E X³|
|--|--:|--:|--:|--:|
|0,1,2,3|1/8|841/25600|441/25600|1385329/108339200|
|0,3|1/8|361/6400|261/6400|7458361/183093248|
|1,2|1/8|121/6400|21/6400|14371681/4577331200|

The three means agree exactly but fluctuation laws emphatically do not: the correlated and anticorrelated two-letter banks differ in variance by >12-fold. 17,132 occupancy-state evaluations and 355,744 progress choices, exact reduced fractions. Since X is bounded, all its moments determine its probability law (polynomial approximation on a compact interval). This is an all-integer-moment solution, not a claim of an elementary density formula for every core.

## 3. One-core exact law and negative-moment pressure

One core vertex, binary colors, alpha=P(1), beta=1−alpha with alpha,beta>0. There are exactly two active slots. The first choice of the after-core slot occurs at geometric time i with mass2^(−i), so
```
 X = U V,    U=Σ_{i≥1} 2^(−i) L_i,   V=Σ_{i≥1} 2^(−i)(1−R_i),
```
independent binary Bernoulli real series. For fair colors U,V iid Uniform[0,1]; X has density −log x on (0,1). Thus for s>−1, the limiting normalized moment is 1/(1+s)^2, with E log X=−2 and Var(log X)=2. Negative moments require an explicit uniform integrability argument, supplied next.

For a finite word let L be the interval length from its first 1 to its last 0, inclusive, or0 if there is no 1 before a 0. Leading zeros and trailing ones are literal ordinal prefix/suffix and contribute H=1 each. If L≥2 the active word starts1 ends0. The exact odd-cycle identity gives
```
 H=1+Σ_{i<j:w_i=1,w_j=0} (2 if j=i+1, else 2^(j−i−1)).
```
Every cycle uses the apex, and once first and last spine vertices are chosen the parity of the number of chosen interior vertices determines whether the full cycle has odd length. In particular 2^(L−2)≤H≤2^L (upper bound by all two-slot assignments). If L=0 H=1.

For L≥2 its probability is alpha beta Σ_{a+b=m−L} beta^a alpha^b (leading zeros and trailing ones). Probability L=0 is Σ_{a+b=m} beta^a alpha^b. Thus for s<0 the negative moment is comparable, up to fixed constants, to the sum of three geometric components with bases 2^s,alpha,beta. Taking m-th roots gives the EXACT pressure
```
 lim_(m→∞) (1/m) log E H^s = max(s log2, log alpha, log beta).
```
Indeed every term has upper bound max-base^m times fixed constants and there are O(m²) terms; the all-zero/all-one word and any active endpoint event give matching lower bounds on exponential scale.

For s>log₂ max(alpha,beta), normalized powers are uniformly integrable: use the same interval law at a slightly more negative s' still above threshold, summing a convergent geometric deficit series. Thus moment convergence holds on the full finite-moment side of this threshold. For fair colors this establishes the claimed 1/(1+s)^2 for all real s>−1.

**Exact fair-color critical asymptotic**:
```
 E H^(−1) ~ ((log 2)^2/2) m² 2^(−m).
```
At a fixed active length L≥2 the conditional normalized reciprocal a_L=E[2^L/H | endpoints1,0] tends to (2 log2)^2, because the two boundary variables now lie independently uniform on [1/2,1]; the integrand is bounded by4. Count all words by their active interval:
```
 2^m E H^(−1) = m+1 + (1/4) Σ_(L=2)^m (m−L+1) a_L.
```
The weighted Cesàro sum is asymptotic to a_∞ m²/2. Below threshold s<−1, instead
```
 E H^s ~ C_s m 2^(−m),
 C_s=1+Σ_(L≥2) 2^(L−2) E[H_L^s | endpoints1,0],
```
a convergent positive series by H≥2^(L−2). Thus at the transition the polynomial prefactor changes from constant to m² to m. This is stronger than a support-only lower bound or a heuristic pressure diagram.

524,287 endpoint-conditioned words through L20 checked via exact integer H and numerical reciprocal sums: a_20≈1.9217925757 versus analytic 1.9218120557; at m20 the critical scaled value≈0.26434 versus limiting0.2402265. These numerical diagnostics are not the proof.

## Archive connections
* [March S328](https://github.com/eliottcassidy2000/math/commit/13d150f71366ba520f219679b2c5f34334455e2c): the two triangular register coding idea (without using its typographical bit-budget formula). Here two actual endpoint tapes, not two pooled scalar summaries, form the independent observations giving the product limit.
* [June mac-mini S20b](https://github.com/eliottcassidy2000/math/commit/79139ac92fb333d6be2f516d51a693ed1563cc79): consecutive-max wall was unnecessary once finite row cap identified. Analogously no generic random-matrix CLT or maximizer assumption is necessary: the occupied-slot endpoint calculation gives the law directly.
* [July S321](https://github.com/eliottcassidy2000/math/commit/4d9295d2d3451ea2be52cbfad1dbd0c4688ae336): coherence scalar separates energy-matched twins. Here three ensembles have same individual bit marginals and leading mean, but shared-color occupancy moments separate their coherence exactly.
* [Gauss S188](https://github.com/eliottcassidy2000/each-problem/commit/1bbc832b1ce0ceafab232d1fd54c46dc7e9e9cf3): named first crossings control joint multinomial tariff. Here named first occupations similarly retain the shared letter, giving exact rather than assumed independence of the d-fold boundary replicas.

The general k≥2 negative-pressure optimum, ordinary target coverage and inverse height bounds remain open. The boundary distribution and all its integer moments are established for all fixed cores and iid supports.
