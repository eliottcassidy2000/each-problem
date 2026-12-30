# Transfer 675 (original S128c100): the full dyadic Pisano law

Source [original S128c100](https://github.com/eliottcassidy2000/math/commit/0c22e280cd34ff294301a020c5498273836a094c). The [previous alias pass](https://github.com/eliottcassidy2000/each-problem/commit/5d5315a0457f2b59ba585c246ea49f0d7285d0fd) gave the dyadic core size 2^(k−1)+4^(k−1), a generic lifting upper bound, and period checks through level six. Here the actual *entire* 2-adic period is proved.

For the exact normalization u=1+xy,
F(x,y,z)=(u³z+y²u(4+3xy), y+3xu²z+3xy²(4+3xy), 2x−3x²y−x³z).
Let P(2^k) be the lcm of cycle lengths of F modulo 2^k (transient tails excluded). Then
P(2)=P(4)=1, and P(2^k)=2^(k−2) for every k≥2.

## Finite certificates

Modulo 2, the only cycle sites are (0,0,0), (0,1,0), each fixed. At both sites the derivative modulo 2 is
D_0=[[y,0,1],[0,1,0],[0,0,0]],
whose stable image has identity action (rank one when y=0, two when y=1).

Modulo 4 the six periodic sites are all fixed:
(0,0,0),(0,1,0),(0,2,0),(0,3,0),(2,1,0),(2,3,0).
This can be replayed by enumerating 64 points, repeatedly removing indegree-zero vertices. For a tangible lower-bound seed, the following exact mod-32 cycle has length eight:
(10,13,16) → (30,25,24) → (26,21,16) → (30,1,24) →
(10,29,16) → (30,9,24) → (26,5,16) → (30,17,24) → (10,13,16).
It has length four mod 16. No high-level orbit enumeration enters the proof.

## Stable-image displacement lemma

Let C be the inverse limit of the finite periodic cores, on which F is a bijection. Projection C onto each finite core is onto: lift a point arbitrarily to a higher modulus, follow its forward orbit to a cycle, then rotate that cycle to land over the chosen lower point. Compactness gives compatible lifts. Inverses commute with all reductions.

Fix X∈C, k≥2, G=F^m, and suppose G(X)≡X mod 2^k. Let δ=G(X)−X, D=DF(X) mod 4; every iterate in the mod-4 orbit equals X mod 4, by the six-site check. The derivative of G^q at any such iterate is D^(mq) mod 4. Claim
δ/2^k mod 4 ∈ W := stable image of D on (Z/4)^3.
For each q take in C the predecessors G^(−q)X and G^(−q)G(X); their reductions modulo 2^k equal X. Taylor-expanding G^q between these points shows δ/2^k belongs to im D^(mq) mod 4. For sufficiently large q this is W. This uses k≥2, so the quadratic error after division is divisible by 4. The same argument modulo 2 gives membership in the stable image modulo 2.

Fitting decomposition of the finite module gives a D-invariant direct summand W and nilpotent complement (take sufficiently large power, stabilize image and kernel). The reduction W/2W equals the stable image of D_0. On it the induced D is the identity, so D|W=I+2E, with D²|W=I mod 4. Hence for any even m, DG|W=I mod 4. For arbitrary m the analogous identity holds mod 2.

## Upper bound, and permanent doubling

Modulo 2^(k+1), Taylor gives G²(X)−X ≡ (I+D^m)δ ≡0 mod 2^(k+1): on the stable image mod 2, D^m is identity. Thus all lifted periods divide twice the old period. Since P(4)=1, this proves P(2^k)≤2^(k−2).

More sharply, if m is even and δ has exact valuation k≥2, the mod-4 stable image lemma gives
G²(X)−X ≡ 2δ mod 2^(k+2).
Indeed DG δ≡δ mod 2^(k+2), and quadratic Taylor error is divisible by 2^(2k)≥2^(k+2). The new displacement has exact valuation k+1. Replace (m,k) by (2m,k+1) and repeat without limit; an even-period growth on this dyadic core never stops once witnessed at k≥2.

Lift the periodic mod-32 point (10,13,16) into C. With m=4,k=4 the displacement is (0,16,0) mod 32, as the explicit orbit shows. Therefore F^(2^(k−2))(X)−X has exact valuation k for every k≥4. With the bound already proved, this forces exact lcm exponent at every level k≥5; levels 2,3,4 are fixed by the same seed reductions. This proves the formula at all levels, not merely through 64.

The proof generalizes: any integer polynomial map whose entire mod-4 core consists of fixed points, and whose derivative modulo 2 acts as identity on its stable tangent image there, has lift factors at most two; every observed even-period growth at level k≥2 on its core propagates forever. If mod-4 core is not fixed, or the stable derivative is not identity, the criterion must be changed. It says nothing about ordinary positive-integer Collatz convergence or general finite-field cycle distribution.

Three archive lenses: [signed cyclic norm defect](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) (even-order splitting is delicate), [Fermat/Mersenne clock separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [literal common-prefix reset](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). Riemann's [integer Rounds lift](https://github.com/eliottcassidy2000/each-problem/commit/de18b35a65e9c1429f9ef03240a9b92012590932) provides a related contrast: the correct two-adic mark is the entire stable image, not merely the determinant or the scalar residue period.
