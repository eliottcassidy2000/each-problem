# S20by-final: corrected atlas and exact second class-entropy correction

Source [S20by-final analytic metagraph summary](https://github.com/eliottcassidy2000/math/commit/07c2d0ad97a44848d553dee81f921ca8082f8dfc), transfer 1078. The summary's single scalar master equation is false. The signed [Burnside count](https://github.com/eliottcassidy2000/each-problem/commit/eccf0183d595eb599fb773aace3446990a0ab989) and [fixed tilings H/Aut](https://github.com/eliottcassidy2000/each-problem/commit/306d2c2f464249c55fec93977f29d0a8ce5e0e35) are exact. The Wallis self-loop law fails already at5 and is replaced by the [one-mismatch Burnside formula](https://github.com/eliottcassidy2000/each-problem/commit/6e9973958c084a807b3af0479ecd7633eb535e4e). The level width first fails at7, [simple edge density and rare-twin correction](https://github.com/eliottcassidy2000/each-problem/commit/fdcac43a88896dab1930d87ea945fe127836cd20) replace the extrapolation, and [nonrigid strong neutral cubes](https://github.com/eliottcassidy2000/each-problem/commit/3dd40521c8f8fe170beb8138bb21c1c7447f9c1e) refute level-edge rigidity. Detailed balance means |C| w(C,D)=|D|w(D,C), not literal equality of representative arc multiplicities. Strict H orientations are acyclic by definition, not evidence of unique source or sink for all n. Spectral structure differs for marked and simple carriers. Erdős has a [sharp marked mixing cutoff](https://github.com/eliottcassidy2000/each-problem/commit/0ebaf0b9a4c77e6e20e33c5bfbd4e99255d8491e), not a simple adjacency-spectrum formula.

To advance the corrected atlas, answer Littlewood's entropy question [here](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af) at the next genuine defect scale.

Let T be a uniform labeled n-tournament, N=binom(n,2). Shannon entropy in bits of [T], its isomorphism class, is
H([T])=N−log2(n!)+E log2|Aut(T)|.
Write falling factorial conventions as before. Then
[
\boxed{\begin{aligned}
\mathbb E\log_2|\operatorname{Aut}T|={}&(\log_2 3)\binom n3 2^{-2n+4}\\
&+6(\log_2 5)\binom n5 2^{-4n+12}\\
&+60(\log_2 3)\binom n6 2^{-4n+12}
+O(n^{15}2^{-6n}).
\end{aligned}}
]
The double-3 term is not obtained simply by summing all fixed permutations: one must subtract overlap with the full two-triple C3² stabilizer.

## 1. Classification in the low-defect region

Let vertex-cycle defect D(sigma)=n−number of vertex cycles. Exclude boards having an automorphism with D>=6. Tournament automorphisms have odd order and only odd vertex cycles; with D<=4 they are identity, a single 3-cycle, a single 5-cycle, or two 3-cycles. Their support has size <=6. Consider orbits of the entire Aut group. Each orbit has odd size. Any nontrivial transitive action has a derangement: average fixed points is one and identity fixes more than one, forcing some element to have zero fixed points. An orbit of size at least7 would give an automorphism with support >=7, contradiction. So orbit sizes are 1,3,5.

On any orbit of size5, the odd transitive permutation image is C5. Indeed its order divides 120 and is divisible by5, so only 5 or15; order15 would have both Sylow subgroups normal and be cyclic15, which cannot be a subgroup of S5. If another nontrivial orbit exists, the union of the two proper kernels cannot cover the group. There is an element moving both orbits (the nontrivial images are 3 or5 cycles), violating D<=4. Hence Aut=C5 supported on one orbit.

Otherwise the action embeds in a product of C3's, hence is a linear subspace over F3 with every active orbit-coordinate nonzero somewhere. If there are >=3 active coordinates, the union of the kernels of any three active coordinate linear forms cannot cover (each has size |G|/3 and all contain zero). An element nonzero in all three would have defect >=6. Therefore there are at most two triple orbits. Possibilities: trivial; C3 on one orbit; diagonal C3 on two orbits; full C3² on two. This proves the classification without assuming that overlapping support witnesses are independent.

## 2. Exact expected character counts

Let A3,A5,A33 count automorphism elements of those vertex-cycle types, and J count subgroups acting as independently rotating two disjoint triples.

Single 3-cycle: 2 binom(n,3) permutations, pair-orbit loss 2n−4.
Single 5-cycle: 24 binom(n,5) permutations, loss 4n−12.
Two 3-cycles: 40 binom(n,6) permutations (10 unordered partitions into triples, 4 orientations), loss 4n−14.
Independent two-triple subgroup: 10 binom(n,6) subgroups, joint orbit loss 4n−12. For the last assertion, within-triple losses are 2+2, cross-triple bank of nine arcs has one orbit under independent rotations, loss8, and each outside vertex contributes loss4; total 4(n−6)+12.
Fix probability equals 2^(−loss) in every case, because all group elements have odd order so no unordered orbit can swap endpoints.

On every board in the low-defect region the following identity holds by the classification:
log2|Aut| = (log2 3)(A3+A33)/2 + (log2 5)A5/4 − 2(log2 3)J.
In C3² it subtracts two log3 units since A3=A33=4, J=1; all other cases are direct. Taking expectations gives the displayed coefficients, including 60 binom(n,6) after the subtraction.

## 3. Uniform remainder

Bound exceptional probability by the sum over fixed-board probabilities of odd-cycle perms with D>=6. For bounded support s<=25, moved-vs-fixed pair loss is D(n−s). Under odd cycle types s<=3D/2, hence D=6 contributes O(n^9 2^-6n), and larger fixed D contribute less. For s>=26, total pair loss >=s(n−2)/4, using at most s/2 possible fixed pairs involving moved vertices, giving an exponentially smaller geometric tail. Thus exception probability O(n^9 2^-6n). On every board log2|Aut|<=log2 n!, and each count in the identity is O(n^6), so replacing the low-defect identity by its expectation everywhere costs O(n^15 2^-6n). This suffices for the sharp next coefficient and is uniform as n grows.

## Three archive lenses and peer transfer

- [Semidihedral carrier](https://github.com/eliottcassidy2000/each-problem/commit/f1f714aa2af81ed304ac2a49ebc71ff7229f843a) and the historical [hidden mixed direction](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd) emphasize joint action rather than scalar multiplicity.
- [Signed skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) keeps the actual orbit sign; here odd automorphism constraints make joint rotations consistent.
- [Radial support coimage](https://github.com/eliottcassidy2000/math/commit/f46f2bc678c8df8c78ee258a1c65eb70e86a4e1a) distinguishes an observed projection from actual hidden combinations.
- [Littlewood's entropy audit](https://github.com/eliottcassidy2000/each-problem/commit/96c52b2db827cc4b4a1810d2585e0007a31526af) gives the first 3-cycle term; the above classifies the exact next stabilizers. The Shannon formula measures a labeled-uniform induced law on classes, not uniform classes. Ramanujan's converse-shell expansion is for anti-permutations, not this ordinary entropy statistic.

No claim of one scalar sufficient for all metagraph topology or of unrestricted Chan–Pak or Gilbreath proof.
