# Transfer 1030 — exact forbidden fugacity loci and a strong amplification family

Source [Opus March 21 S131](https://github.com/eliottcassidy2000/math/commit/3a46d9057ab54e4f94440f9a04c5a0a2ae46bbcb), manifest index 766/raw 767. The archive compares Merrifield–Simmons I(Ω,1), H=I(Ω,2), and Hosoya matchings. The analogy is useful, but the claimed threshold in fugacity is false even at the smallest forbidden polynomials. Here is the exact collision locus for the forbidden triangle and four-vertex path over 0<x≤2, plus a strong family with exponentially growing amplification.

## Occurrence convention and the Fibonacci correction

Let P_T(x)=Σα_k x^k count collections of pairwise vertex-disjoint, distinct **actual simple directed odd cycles**, counted with orientations and modulo cyclic rotation. If multiple cycles have the same support they are distinct mutually incompatible occurrences. The odd-cycle factorization identity at x=2 gives H. The S131 script, however, stores frozenset(path) in a set, so it collapses all cycles of one support. This produces its own table's contradictions (e.g. H=15 reported with α1=5, then 1+2·5=11). For n≤5 every pair of odd cycles intersects. The correct P_T(x)=1+((H−1)/2)x, and σ=P_T(1)=(H+1)/2. The seven possible H=1,3,5,9,11,13,15 give σ=1,2,3,5,6,7,8; amplification ranges from 1 to 15/8. For arbitrary n, 1≤H/σ≤2^floor(n/3) because it is a weighted mean of 2^k. It is not bounded by 2 in general.

The literal path graph polynomials use I(P_0,x)=1, I(P_1,x)=1+x, I(P_j)=I(P_(j−1))+x I(P_(j−2)). Thus
I(P_3,x)=1+3x+x², giving 11 at x=2,
I(P_4,x)=1+4x+3x², giving 21 at x=2.
The archived F5 notation was shifted and identified P3 as P4. I(K3,x)=1+3x does give 7 at x=2. The absence of particular graphs or polynomials does not imply absence of that numeric value at every fugacity.

## Exact collision loci

We use the [peer finite odd-cycle factor grammar](https://github.com/eliottcassidy2000/each-problem/commit/1159a6fa65b9d4afe0b46a748847fa84429ba658), whose all-order reduction follows from the vertex-pancyclic theorem for strong tournaments (c_j≥n−j+1, repeatedly take a strong subtournament by a next-shorter cycle and use the new vertex's j-cycle). A strong component at order ≥8 contributes c3+c5+c7≥12, so at total α1≤10 every nontrivial component has at most seven vertices. By ordinal composition the polynomial multiplies. I independently enumerated all strong isomorphism classes through seven (396 classes), using direct actual-cycle and disjoint-mask counts, obtaining exactly these factor polynomials (mask = integer on lexicographic pairs, bit 1 means i→j):
- n=3, mask 2: 1, 1, 0
- n=4, mask 4: 1, 2, 0
- n=5, mask 8: 1, 4, 0
- n=5, mask 97: 1, 5, 0
- n=5, mask 68: 1, 6, 0
- n=6, mask 8706: 1, 6, 1
- n=5, mask 76: 1, 7, 0
- n=6, mask 16: 1, 8, 0
- n=6, mask 3074: 1, 9, 0
- n=6, mask 2056: 1, 9, 1
- n=7, mask 559106: 1, 9, 3
- n=6, mask 8865: 1, 10, 2
Each coefficient list starts at the constant term. Cycle occurrences on a given support were deliberately not deduplicated. Multiplication of factors with total α1≤10 yields distinct polynomial counts 1,1,2,2,4,5,9,11,17,23,33 at weights 0..10. The peer and independent census agree.

### K3: the only collision is at x=1

For P_T(x)=1+3x and x>0, α1≤3 by positivity. The complete polynomial list at α1≤3 is 1,1+x,1+2x,(1+x)²,(1+x)(1+2x),(1+x)³. The first three are strictly smaller; the last two are strictly larger. (1+x)²=1+3x iff x=1. Thus **I(K3,x) is absent from the tournament spectrum at every positive x except 1**. At x=1 it is realized by two ordered triangles (H=9). This directly refutes the archived “no forbidden values for x<τ” conjecture when interpreted as comparison with the graph-polynomial value at x. A transcendental evaluation cannot identify different integer polynomials; the values are a countable set, not a full real interval.

### P3: not the forbidden 21

For P_T(x)=1+3x+x², α1≤2 gives a strict deficit and α1=3 gives strict excess (α2≥2). For α1≥4 the only possible equality if α2≥1 would require cancelling positive coefficients, impossible. With α2=0 no larger α_k can be positive. Thus every positive collision has integer x=α1−3 with a *linear* realized tournament packing polynomial. In particular on 0<x≤2 there are exactly x=1,2, realized by 1+4x and 1+5x. The actual P3 polynomial is still not realizable; only the sampled values coincide.

### P4: exactly five exceptional positive points through x=2

Write
D(x)=(P_T(x)−(1+4x+3x²))/x=(α1−4)+(α2−3)x+α3 x²+...
For 0<x≤2, equality implies α1≤4+3x≤10, hence the finite grammar is exhaustive. At α1≤3, the only equality is (1+x)³ at x=1. At α1=4 the possibilities 1+4x, (1+2x)², (1+2x)(1+x)², and (1+x)^4 give strict deficit or excess for every positive x. At α1≥5 and α2≥3, D>0. The complete α2<3 bank in that range is
1+5x,1+6x,1+6x+x²,1+7x,1+8x,1+9x,1+9x+x²,1+10x+2x².
All are degree ≤2. Solving their linear D gives 1/3,2/3,1,1,4/3,5/3,5/2,6. Only the first six lie in (0,2], and repetitions at 1 collapse.

Therefore **I(P4,x) occurs in the tournament spectrum on 0<x≤2 iff x∈{1/3,2/3,1,4/3,5/3}**. In particular 21 is absent at x=2, but the value is also absent at every irrational fugacity in the spherical range. This does not assume all possible H values except 7 and 21 are attained.

Beyond x=2, the coefficient sign argument still rules out all irrational x: α1≤4 reduces to the same small grammar, while at α1≥5 equality requires α2≤2 (and therefore α3=0, because each 3-packing contains three 2-packings). Each additional collision is of the rational form (α1−4)/(3−α2), conditional on realizability of that polynomial. The all-height arithmetic spectrum of the linear/quadratic polynomials remains a separate problem.

## Strong amplification via the split-graph carrier

The [peer split-graph matching proof](https://github.com/eliottcassidy2000/each-problem/commit/c15f9fc433a4ba785e26bc4e3ad98aa803ca84fa) counts partners in a disjointness graph. The same carrier gives an explicit **packing** polynomial and a quantitative answer to S131's ratio question.

Let A be an ordered join of m≥1 directed triangles, L a transitive r≥1 block and u a singleton. Orient A→u→L→A. This tournament is strong because the three blocks form a directed cycle. Every odd cycle is either one of the m old triangles or passes through u (and nonempty directed paths in A and L); two new cycles cannot coexist in a packing.

For a subset of j old triangles reserved in the packing, the cross-cycle count avoiding them is F(m−j), where
F(k)=[(2^r−1)(10^k−1)−((-2)^k−1)]/2.
Indeed, the path-inventory polynomial of one triangle is f(z)=1+3z+3z²+3z³ (empty or three choices at each positive length), so the nonempty A-path inventory is f(z)^k−1, and the nonempty L-path inventory is (1+z)^r−1. Odd cycle length means their two path lengths sum to an even integer, computed using the evaluations at ±1. These counts concern actual cycles, not their supports. Choose the specified old subset in binom(m,j) ways.

The full tournament packing polynomial is therefore
P_(m,r)(x)=(1+x)^m + x Σ_{j=0}^m binom(m,j)x^j F(m−j)
=(1+x)^m + (x/2){(2^r−1)[(10+x)^m−(1+x)^m]−[(x−2)^m−(1+x)^m]}.
In particular at fixed r≥1,
H/σ=P_(m,r)(2)/P_(m,r)(1) ~ 2(12/11)^m.
Thus even *strong* tournaments can have exponential amplification. The factor m=2,r=1 gives P=1+50x+13x², σ=64,H=153, so already the ratio exceeds 2. At m=3,r=1 P=1+507x+147x²+19x³; σ=674,H=1755. Nine direct cycle-mask and disjoint packing computations for m=1..3,r=1..3 verified every coefficient, including multiple cycles per support. For general (not necessarily strong) boards, ordered join of m triangles has ratio (3/2)^m.

## Archive bridges and next step

- [S131 actual source script](https://github.com/eliottcassidy2000/math/blob/0c21ccb6fa8c8c77c093451f4e22dd89bdef6e1c/04-computation/merrifield_simmons_s131.py): the frozenset collapse explains the apparent σ cutoff.
- [Earlier root-cycle profile audit](https://github.com/eliottcassidy2000/each-problem/commit/56860213cc8ccfb56319cc9339745201cdccbd2c): the same support/occurrence confusion changes both the profile and its alleged decoder.
- [Odd-cycle ten-factor grammar](https://github.com/eliottcassidy2000/each-problem/commit/1159a6fa65b9d4afe0b46a748847fa84429ba658) links an otherwise unbounded search to the vertex-pancyclic floor.
- [H=7-factor leading degree](https://github.com/eliottcassidy2000/each-problem/commit/52ee6dfb4c9228f2d4130ff9cae68cdc52b0a8dc) is a peer application of the forbidden atom different from the present fugacity collision locus.
- [Named split-graph matching carrier](https://github.com/eliottcassidy2000/each-problem/commit/c15f9fc433a4ba785e26bc4e3ad98aa803ca84fa) inspired the binomial resummation; matching its *edges* is not the same as packing its clique vertices.

Supporting repo searches for Merrifield–Simmons and independence polynomials did not surface an identical result. A next step is to classify the reachable α1 with α2≤2, thereby resolving the full rational P4 collision set beyond 2, or to determine the optimal exponential amplification rate across strong tournaments of given order. Neither follows from a curvature analogy.
