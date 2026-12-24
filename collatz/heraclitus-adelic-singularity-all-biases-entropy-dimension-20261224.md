# Adelic Collatz singularity for every Bernoulli bias, and anisotropic dimension loss

2026-12-24. Independently checked the exact affine and projection steps of [Hadamard/Kaczynski's critical adelic singularity proof](https://github.com/eliottcassidy2000/each-problem/commit/bcfd249b99fbb4faf25029704e235751c80412ae). This extends it beyond the fair bias and removes the need for a uniform-density dichotomy or uniqueness at the critical bias. It concerns a common-symbol stochastic process on local fields, not the deterministic positive-integer Collatz conjecture.

Let G=R×Z_3 with product Haar m and max metric. At each step use E(z)=z/2 or O(z)=(3z+1)/2 simultaneously on both coordinates, O with probability p, E with 1-p, independent of the state. Both are injective affine maps of G into G; their Haar Jacobians are exactly 1/2 (for O the real factor 3/2 times the 3-adic factor 1/3). Thus every n-word maps any Haar measurable set to a set with volume exactly 2^-n times its old volume.

**Theorem.** For every p in [0,1], *any* stationary probability for this Markov transition, if it exists, is singular with respect to m. Neither its existence nor uniqueness is assumed. For 0<p<ln2/ln3, p!=1/2, any such probability is carried by a set of Hausdorff dimension at most
```
min{ H(p)/a_min, [H(p)+a_max-a_min]/a_max },
a=ln2-p ln3, b=p ln3,
a_min=min(a,b), a_max=max(a,b),
H(p)=-p ln p-(1-p)ln(1-p).
```
In particular its dimension is <=2-(ln2-H(p))/a_max<2. The fair law's dimension is not determined by this argument.

## 1. Every biased law: entropy versus literal volume

For a stationary probability mu choose a compact K with mu(K)>1-epsilon. Let T_n be the word set having Bernoulli probabilities >= exp(-n(H(p)+epsilon0)). By the law of large numbers the mass of T_n tends to one, and #T_n <= exp(n(H(p)+epsilon0)). If p!=1/2 choose epsilon0>0 with H(p)+epsilon0<ln2; the case p=0 or1 is one word and is immediate. The union of W(K) over W in T_n has Haar volume at most
```
m(K) exp[-n(ln2-H(p)-epsilon0)]
```
and by stationarity its mu-mass is at least mu(K) Pr(T_n), tending from below to mu(K). The limsup of these sets has Haar measure zero (geometric series) and mu-mass at least mu(K). Taking a countable union for epsilon->0 proves singularity. No separation, unique coding or uniform-density conclusion is needed. The same cover argument works for a stationary joint process with state-dependent choices whenever the symbol words admit typical banks of mass tending to one and rate strictly below ln2. It does not infer a conclusion from the one-bit marginal entropy alone for an arbitrary nonstationary process.

In the contracting regime a,b>0 one can also demand typical odd count |J(W)-np|<=o(n) with probability tending to one. For a fixed small tolerance the images of K (contained in a bounded real interval times Z3) have real diameter O(exp(-n(a-epsilon1))) and ternary diameter O(exp(-n(b-epsilon1))). The exact diameters follow from the affine word slopes 3^J/2^n, not a heuristic independent-coordinate assumption. Cover each such product by either one max ball of radius O(e^(-a_min n+epsilon1 n)), or O(e^((a_max-a_min+2epsilon1)n)) balls of radius O(e^(-a_max n+epsilon1 n)): real intervals divide linearly, and ternary balls split by exactly their power-of-three ratio, up to a fixed factor when the prescribed radius falls between scales. Multiply by the typical-word count above. For every s bigger than the corresponding displayed exponent (choose epsilons small enough), the sum over n of all diameter^s costs converges. Their limsup has Hausdorff dimension at most s and mu-mass at least mu(K). Taking K with mass tending to one, and then countably intersecting full-mass sets for s down to the bound, gives the dimension claim. Since a+b=ln2, the second bound is 2-(ln2-H)/a_max.

## 2. The fair case needs only support splitting, not a uniform tile

Lebesgue decomposition is equivariant for both affine maps: null sets map to null sets, and an AC density remains AC on its image. Thus for any stationary mu its AC part is separately stationary. If it is nonzero, normalize it and let f be its nonnegative L1 density, S={f>0}. The fair stationarity equation is f=g_E+g_O with
```
g_E=f∘E^-1 on E(G), 0 otherwise,
g_O=f∘O^-1 on O(G), 0 otherwise.
```
The factor 1/2 cancels the two Jacobians exactly. Set phi(u)=u/(1+u). Strict subadditivity for u,v>0 and phi(f)<=f allow integration:
```
int phi(f) <= int phi(g_E)+int phi(g_O) = int phi(f).
```
Equality forces g_E g_O=0 almost everywhere. Thus S=E(S) disjoint_union O(S) up to nulls. This alone is enough: f need not be shown constant on S, and initially m(S) need not be finite.

The peer's balanced all-gap compiler makes S integer-translation-packing: for every nonzero C in Z, distinct equal-length words identify x+C and x as affine maps. As any two distinct equal-length cylinder images of S are disjoint, m(S∩(S+C))=0. In the fundamental domain [0,1)×Z3 for G/diagonal Z, the translates of S therefore have disjoint restrictions almost everywhere. Projected A is measurable and Haar(A)=m(S)<=1, positive because f has mass one.

The unequal-slope compiler for every d>=1 and C∈Z gives W(3^d z+C)=V(z) where W,V are distinct words of equal length. We checked each row: same E halves even nonzero intercept; same O at intercept zero creates the nonzero (1−3^d)/2; E/O at odd intercept lowers d and changes C to (C−3^(d−1))/2. After exponent reduction the balanced compiler finishes. Therefore m(S∩(3^d S+C))=0 for every d>=1,C∈Z. Quotient projection preserves nulls by splitting into countably many fundamental cells; projected A and 3^d A consequently have null intersection. Multiplication by 3 on the compact quotient is an automorphism: injectivity follows because an integer diagonal 3z must have its integer divisible by 3, and surjectivity by choosing an integer translate matching the residue before division. This automorphism preserves Haar, and all 3^d A are pairwise disjoint with the same positive mass. Impossible. This proves no AC stationary component at p=1/2 without a stationary-law uniqueness theorem or prior uniform-density alternative.

The first M disjoint-dilation tests already bound m(S)<=1/M (as Euler observed). This is a finite obstruction to the volume of a hypothetical support, not quantitative total variation singularity of the actual limiting law.

## Scope and connections

The entropy argument and the affine wandering argument together cover every Bernoulli symbol probability, including the entropy-critical fair case. A nontrivial dimension deficit is proved in the biased contracting regime; at p=1/2 entropy exactly balances the two contraction rates, so there may be full Hausdorff dimension despite singularity. Deciding that, or giving a fair-case dimension deficit, requires new control of overlaps and not just the finite-word wandering identity.

Three archive lenses: [four-tournament recursive self-affine chirality carpet](https://github.com/eliottcassidy2000/math/commit/de460913124ee777c95ce18338c67507af24f22e), [higher-dimensional anchored Ferrers entropy allocations](https://github.com/eliottcassidy2000/math/commit/074ead16cd5557906249429ac71011103ad42aa3), and [nonuniform marked witness entropy deficit](https://github.com/eliottcassidy2000/math/commit/67ae306010385a1af4d231045e1b03bc13b58b52). These are distinct exact carriers motivating the anisotropic volume count, not proofs of a shared arithmetic theory. The affine identity and actual compact quotient packing are the decisive arguments in the critical case.
