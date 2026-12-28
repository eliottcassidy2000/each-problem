# Transfer 827 — the tournament binary-form GIT nullcone has a larger exact boundary

Source: kind-pasteur:2026-07-20:S128c131, [pinned THM-1805](https://github.com/eliottcassidy2000/math/blob/339deb1feb14018d9eba1d1b61c9612bdae257a1/01-canon/theorems/THM-1805-transitivity-is-the-git-nullcone-of-the-characteristic-binary-form.md), [census script](https://github.com/eliottcassidy2000/math/blob/339deb1feb14018d9eba1d1b61c9612bdae257a1/04-computation/tournament_binary_form_git_kps_S128c131.py), and accompanying result and reflection. The source proves transitive iff its adjacency polynomial is x^n, and conjectures from n≤6 that the whole binary-form nullcone is transitive. This transfer refutes the latter, repairs the invariant interpretation, and gives exact all-order GIT strata in terms of one algebraic multiplicity on the adjacency side, plus a full skew-side boundary.

## 1. General theorem: only the zero eigenvalue can reach the GIT threshold

Let A be the ordinary n×n adjacency matrix of a tournament (n≥2), P(x)=det(xI−A), and m=ord_{x=0}P. On the space of degree-n binary forms, the Hilbert–Mumford criterion says unstable iff a root has multiplicity >n/2, strictly semistable iff maximal root multiplicity equals n/2, otherwise stable. The homogenized P has no root at infinity.

**The strata are exactly m>n/2, m=n/2, m<n/2 respectively.** The transitive locus is the deepest stratum m=n, not the whole nullcone.

Proof. For a complex right eigenvector z of A with eigenvalue λ, A+A^T=J−I implies
2 Re(λ)||z||²=|1^T z|²−||z||²,
so every eigenvalue has real part ≥−1/2. Suppose λ≠0 has algebraic multiplicity h≥n/2. Its minimal polynomial over Q has degree at most n/h≤2. If λ is rational, integrality of eigenvalues gives λ a positive integer (negative integers violate the half-plane bound). Since tr A=0, 0≥hλ−(n−h)/2, so h≤n/(2λ+1)≤n/3, contradiction. If λ has degree two, equality h=n/2 is forced, and the conjugate λ' has the same multiplicity. The zero trace gives λ+λ'=0; tr A²=0 (no reciprocated arcs) gives λ²+λ'²=0. Hence λ=0, contradiction. This covers all cases and proves the criterion. Moreover rank A≥n−1 because I−S is invertible for S=A−A^T and 2A=S−I+J; thus a zero eigenvalue, if present, has geometric multiplicity one. The GIT wall is a Jordan-length wall, not an ordinary nullity wall.

## 2. First and infinite counterexamples; sharp low nonzero-degree strata

Write C3 for the directed triangle and L_k for a transitive k-tournament. The ordinal sum L_k→C3 (or the triangle in any position in a transitive sequence of singletons) has characteristic polynomial x^k(x³−1). It is nontransitive and GIT unstable exactly when k≥4. The first counterexample is at n=7, and there are infinitely many. The nilpotent equivalence itself survives: tr A³=3·#directed triangles, so P=x^n forces no directed triangles and hence transitivity.

For a sharper count write r=n−m for the total multiplicity of nonzero roots. Strong components of a tournament are totally ordered, so the characteristic polynomial multiplies over strong components. Each nontrivial strong component has a directed triangle and contributes r≥3. In fact:
- r=0 is exactly transitivity.
- r=3 is exactly one directed triangle component, all other components singleton.
- r=4 is exactly one strongly connected four-vertex component, all other components singleton.
There are no r=1,2.

For the classification, if r=3 or 4 then P=x^(n−r) times a monic degree-r polynomial with its first two coefficients zero by tr A=tr A²=0. Newton identities give tr A^4=0 at r=3 and tr A^5=0 at r=4. A strongly connected tournament has directed cycles of every length 3..its order: start with a directed triangle, and extend a directed k-cycle by inserting an outside vertex whose contacts with the cycle are mixed. If every outside vertex has uniform contacts, split them into the two shores B dominated by the cycle and D dominating it. Strong connectivity forces both nonempty and some b→d. Take d, k−1 consecutive cycle vertices, b, d to make a cycle of length k+1. Thus the vanishing trace forbids any SCC larger than r. Each nontrivial SCC consumes at least three nonzero roots, so only one can occur. A triangle has polynomial x³−1; a strong 4-tournament has a four-cycle, and its determinant is the negative count of four-cycles (no alternate full cycle cover on four vertices), hence nonzero. This proves the exact classification.

The labeled counts for r=0,3,4 are respectively
n!, 2 binom(n,3)(n−2)!, 24 binom(n,4)(n−3)!.
The 24 strong labeled four-vertex boards follow either by the elementary score pattern (1,1,2,2), or subtracting the 24 transitive and 16 triangle-plus-singleton boards from 64. Consequently:
- n=6: 720 unstable, 960 strictly semistable, 31,088 stable (the archived result's stable subtotal incorrectly included the 960 boundary cases).
- n=7: 13,440 unstable, of which 8,400 are nontransitive.
- n=8: 120,960 unstable (80,640 nontransitive), 201,600 strictly semistable.
- n=9: 3,386,880 unstable.
- n=10: 38,707,200 unstable.
In particular no strongly connected tournament of order 3..10 is GIT unstable. The first possible order for a strong counterexample is 11; this is not proof one exists there.

## 3. The skew-side boundary is exactly skew Hadamard

For S=A−A^T, all eigenvalues lie on the imaginary axis in sign pairs. Mod 2 every even principal minor of S reduces to J−I, invertible over F2. Thus S is nonsingular in even order and has nullity one in odd order. Since S is normal, this is also algebraic zero multiplicity. For n≥2, no root can have multiplicity >n/2, so the skew binary form is never unstable. Odd n≥3 are all stable. At even n, strict semistability occurs iff the full spectrum consists of ±i sqrt(n−1), each n/2 times: repeated roots on the imaginary axis come in conjugate pairs and tr S²=−n(n−1) fixes their scale. Equivalently
S²=−(n−1)I, or H=I+S is a skew Hadamard matrix (HH^T=nI and H+H^T=2I).
This restricts the even boundary to n=2 or multiples of four: any Hadamard matrix of order >2 can be normalized by signs, then a pair of nonfirst rows has exactly n/4 simultaneous positive positions. The classification does not assert existence at every multiple of four.

The exact polynomial dictionary, using f(x)=1^T(xI−A)^{-1}1, is
Q(2x+1) = 2^(n−1)[P(x)+(-1)^n P(−x−1)].
Indeed det(xI−A^T+J)=P(x)(1+f(x))=(-1)^n P(−x−1), and 2x+1−S=2(xI−A)+J. This is a rank-one reflected average, not merely a shift (the earlier coronal transfer 825 supports this). On P=x^n it reduces to Q(t)=((t−1)^n+(t+1)^n)/2. Thus the maximally unstable adjacency monomial can map to a stable skew form.

The trace moments are not SL2-invariants in the classical sense: substitution x→x+cy, y→y sends x^n to (x+cy)^n inside the same SL2 orbit, but the monic root-sum changes from zero to −nc. Newton identities identify moments with coefficient coordinates after choosing the affine chart; the anchored nilpotent and GIT nullcone tests cannot be equated. The H-count fiber statement is separate from this distinction.

## Replay and connections

Exact integer Faddeev–LeVerrier census over every labeled tournament for n=2..7 (2,131,018 boards) checked the reflected polynomial identity and zero multiplicities; counted skew conference boards via literal S². Order 7 distribution of m is:
0:1,610,288; 1:374,640; 2:78,624; 3:20,160; 4:8,400; 7:5,040, with no other possibilities. The conference counts are 2 at n=2, 16 at n=4, zero at n=3,5,6,7. The n=8..10 unstable counts are derived analytically rather than via census.

- [Characteristic-sensitive finite nullcone read horizons](https://github.com/eliottcassidy2000/abstract-structures/commit/8c2bb136cdf47e2964ed32eeebe0c836936e99e6): the GIT criterion and anchored all-moments vanishing are different tests even in characteristic zero. The first counterexample makes the distinction explicit.
- [Four marked ports and one external site](https://github.com/eliottcassidy2000/numerology/commit/4e82b9029a465e7bb20ac714b2900ef6cea32596): normalization can restore an odd transpose property; the reflected polynomial average here restores skew parity, but not the adjacency nullcone.
- [Paired-core reciprocal spectral read](https://github.com/eliottcassidy2000/translations/commit/649fe0162758663416f8324b6cb4651e93e09d36): joint skew resolvent data are stronger than a scalar spectral shift. Our exact P/Q dictionary follows the rank-one terms.
- Peer [fixed edge-bank variance optimum](https://github.com/eliottcassidy2000/each-problem/commit/afd5c79ff285dc878e5776aa23c3d3d00344ea1b): observable information depends on physical intersecting reads; a spectral GIT test or Jordan-length condition does not establish Hamilton-count reconstructibility.

Next test: find or exclude strongly connected large tournaments with algebraic zero multiplicity >n/2. A single triangle with transitive spectators refutes the unrestricted conjecture, but is not a strong example. A skew Hadamard obstruction is exact only on the skew side; neither Moore57 nor Chan–Pak is settled here.
