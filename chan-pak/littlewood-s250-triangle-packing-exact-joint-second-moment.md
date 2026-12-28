# S250 — exact all-packing-order triangle variance and a uniform one-mode Gaussian law

Source [Opus S250](https://github.com/eliottcassidy2000/math/commit/86b18e4668a867e22ffd6783f1e9b085cceb1bf3) proves the elementary OCF degree bound floor(n/3). We extend it to an exact second-moment law for the triangle-packing sector at *every* allowed degree. This gives the actual top coefficient when n=0 or 1 mod3 (for n=2 mod3 a longest packing can also contain one five-cycle, which is not covered by this theorem).

In a uniform labeled n-tournament let X_k be the number of unordered packs of k vertex-disjoint directed triangles, 1≤k≤floor(n/3). Write (n)_r for falling factorial, and N_k=(n)_(3k)/(6^k k!), the number of unordered disjoint triples before requiring cycles. Then E X_k=N_k/4^k. 

**Exact joint formula.** For any two packing orders k,l,
`E[X_k X_l]/(E X_k E X_l) = Σ_(j=0)^min(k,l) 18^j (k)_j(l)_j/[j!(n)_(3j)].`

Proof: choose uniform independent named k- and l-packs P,Q of triples. Their two families are disjoint inside each pack. Distinct triples from opposite packs may overlap in one or two vertices, but each triangle can share an edge with at most one opposite triangle, because two such overlaps would use more than its three vertices. Two distinct triples sharing one edge have independent cyclicity events: conditional on that edge's orientation, each is cyclic with probability 1/4 using its other independent edges. Thus all constraints factor, except identical triples count as one constraint instead of two. If J is the number of common triples, probability both packs are cyclic is 4^(−k−l+J). The factorial moments are 
E binom(J,j)=binom(k,j)·6^j(l)_j/(n)_(3j), since the specified j triples of P are included in Q with the displayed probability. Expand 4^J=(1+3)^J to obtain the formula.

## First-order projection, uniformly through the top degree

For each unordered triple C let ξ_C=4·1[C cyclic]−1. These have mean zero, variance three, and pairwise orthogonality, again because shared-edge cyclicity has conditional probability 1/4. Put M=binom(n,3) and Z=Σ_C ξ_C. The orthogonal projection of X_k/E X_k−1 onto the span of the ξ_C is exactly (k/M)Z: if a triple belongs to the pack, its centered mark contributes covariance three; if it does not belong, it can share an edge with at most one triple in the pack and conditional mean remains zero. 

From the exact formula, the relative variance of X_k is
`V_k=Σ_(j=1)^k a_j, a_j=18^j(k)_j²/[j!(n)_(3j)].`
The first term a_1=18k²/(n)_3 is precisely the variance of (k/M)Z. For j<k,
`a_(j+1)/a_j=18(k−j)²/[(j+1)(n−3j)_3].`
Uniformly over 1≤k≤n/3, this ratio is O(1/n): if k≤n/6, then n−3j≥n/2 and the numerator is at most O(n²). If k≥n/6, put h=k−j≥1. Since (n−3j)_3≥(3h)_3≥6h³, the ratio is at most 3/[(j+1)(k−j)]≤3/k≤18/n. Thus V_k=a_1(1+O(1/n)), uniformly (also k=1 with zero residual). The exact projection implies

`E[(X_k/E X_k−1−(k/M)Z)²]=O(a_1/n).`

The normalized variable Z is asymptotically Gaussian: cyclic triple count is an affine function of centered score-square mass, or apply the [joint rainbow/score mixed-moment proof](https://github.com/eliottcassidy2000/each-problem/commit/922ce369ca3c52a0b1acca606c8842193950849c) to the wedge sector alone. More explicitly the three degree-two monomials of each cyclicity indicator are exactly the wedges on its three vertices, with signs dependent on their common center, and each named wedge occurs once. Consequently for **every sequence k(n)≥1 up to floor(n/3)**, the standardized X_k converges to a standard Gaussian, and the standardized pack counts at any fixed collection of such packing orders converge jointly to the *same* Gaussian repeated in all coordinates. The leading mode is one-dimensional, not an independent source of information for each coefficient. In fact their pairwise correlation is 1−O(1/n), uniformly, by the L² projection error and common positive leading coefficient.

At the top degree k≈n/3, relative variance is 2/n+O(n^-2), matching the leading scale of the random Hamilton-count fluctuation by a distinct exact counting argument. Chebyshev also gives probability O(1/n) of no triangle pack of size floor(n/3). Hence the OCF degree saturates its formal ceiling with probability 1−O(1/n) on uniform labeled tournaments. No uniform deterministic saturation or exact Chan–Pak coverage follows.

## Scope and connections

For n=3d or 3d+1, the maximal OCF coefficient α_d equals X_d (any longer odd cycle would use two additional vertices). At n=3d+2, the degree-d sector can also contain one five-cycle and d−1 triangles; the above formula does not count that additional sector. The method is a literal count of pairwise overlap constraints rather than a claim that all triangle indicators are mutually independent.

Three archive lenses: [first disjoint-pair onset](https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81), [all-conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). The peer's [full typed packing lattice](https://github.com/eliottcassidy2000/each-problem/commit/bf2885e7a0abe04eed97306583096e4a53b13586) keeps coefficients separate; the new projection quantifies exactly why their *random fluctuations* nevertheless share a leading mode, without reducing their deterministic realization possibilities.

## Literal replay

Enumerating all 32,768 labeled six-vertex tournaments with the 20 named triples and 10 partitions into two triples gives sums of X1, X2, X1², X1X2, X2² respectively 163840, 20480, 942080, 133120, 32000, agreeing with the joint formula. The enumeration constructs each triangle indicator directly from the three orientation bits, independently of the overlap argument.
