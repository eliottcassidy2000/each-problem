# Transfer 477 — unbounded composite Smith obstruction for the hidden cycle pairing

Source [Opus S51k](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) calls a projected real map “restriction” and observes surjectivity. Literal restriction of cycles is not a chain map. Hardy's [cycle-pairing Smith census](https://github.com/eliottcassidy2000/each-problem/commit/451907bd6aa08e2ed2d24a441fbb7c85eabb63e5) identifies index 2. Here the exact integral cycle pairing has unbounded index, even after each hidden edge vector is individually primitive.

## Family and theorem
Start from R5 with block sizes (1,s,s,1,s+1), s≥1; let x be the singleton B0, y any marked site of B1, z the singleton B3. Reverse x→y. By [Transfer 469](https://github.com/eliottcassidy2000/each-problem/commit/730b95b357689253921c0edc3ad5f61c7bfbb) this is a zero-H1 parent T of size 3s+3 with precisely x,y,z bad. Let D_x,D_y,D_z be the integral zero-extended live-triangle cycle sums of their deletion cards as in [Transfer 472](https://github.com/eliottcassidy2000/each-problem/commit/6b5022d0a1341a3b5ff1d5d5cf5c11499b7cc). Each has edge gcd 1: the surviving carousel block sizes have gcd 1 (after x deletion they are s,s+1,s+1; after z deletion they are s+1,s,s+1; after y deletion the singleton sizes survive for s≥2, and s=1 gives sizes 1,1,3). Thus these are already primitive edge-integer lifts.

Consider the well-defined cycle pairing map

Λ_n → Z³,   C ↦ (<C,D_x>,<C,D_y>,<C,D_z>)

where Λ_n is the integral complete-graph cycle lattice. Its image is exactly the sublattice {(u,v,w): u−w≡0 mod(s+1)}. Hence Smith factors (1,1,s+1), cokernel Z/(s+1), and rank 3 over Q but rank 2 in every characteristic dividing s+1.

## Explicit table and proof
Use triangle cycles through x as an integral basis of Λ_n, with the remaining types named y (=marked site in B1), a (=unmarked B1), b (=B2), z, c (=B4). All sites of each type are equivalent for the pairing, since the live sums only read coarse contacts; same-type pairs give zero. Orient triangle (x,i,j) in the order indicated by its two types. Direct triangle incidence counts (or sum the formulas of transfer 472) give the three coordinates:

- ya: (0,−1,0)
- yb: (s+1,−s−2,0)
- yz: (s+1,2s−1,0)
- yc: (−s−1,s,0)
- ab: (s+1,0,0)
- az: (s+1,3s+2,0)
- ac: (−s−1,0,0)
- bz: (0,3s+2,s+1)
- bc: (s,3s+2,3s+2)
- zc: (s,0,s)

For s=1 type a is absent. Internal tournament orientations do not change these values because internal cyclic triangles are cone-killed. The repaired edge x,y has zero coefficient in all three vectors, so using repaired vs original directed edge coordinates gives the same pairing.

All columns satisfy u≡w mod(s+1). For s≥2 ya generates the unit middle coordinate; ab gives (s+1,0,0); bz after subtracting the middle coordinate gives (0,0,s+1). Together these and zc=(s,0,s) generate (1,0,1) by the Euclidean identity gcd(s,s+1)=1. This generates the whole displayed sublattice. For s=1, yz+yc gives (0,2,0), and bc−zc−2bz gives (0,−5,0), so the middle unit again follows. Then yz yields (2,0,0) and zc=(1,0,1), completing the same proof. No modular rank tolerance or numerical normalization is involved.

Direct exact triangle-basis minor replay for s=1,2,3,4,5 gives indices 2,3,4,5,6, respectively. The family includes every composite Smith index ≥4 and in fact every positive index ≥2. This rules out any universal bounded integral index after primitive edge normalization. It also shows that the advertised real rank need not hold in every field. There is no contradiction with the natural simplicial union's primitive attachment lattice from transfer 470: this is an inner-product pairing against specific harmonic lifts, not a restriction homomorphism on homology.

Three archive lenses: [five Platonic/Fibonacci primes](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd) highlights why restricting to small primes can conceal larger moduli; [second certificate audit](https://github.com/eliottcassidy2000/math/commit/0015ac67b83b20112473b42bee3d5a2df5954831) distinguishes exact scope from numerical checks; [tiling-level truths and first finite failure](https://github.com/eliottcassidy2000/math/commit/bebb8572d03be3a68678209c6b6fe6b7cde8f200) keeps actual marked carriers. Hardy's index-2 example is extended here to an unbounded family, with a literal congruence and integral generators. No universal H2 result.
