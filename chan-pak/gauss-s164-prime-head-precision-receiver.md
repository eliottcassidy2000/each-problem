# S164: finite-prime diagonal head and absolute precision-local observer

Pass 76/5415. Source [S164](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S164.md), [nonuniform head operator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/nonuniform_operator/NOTE.md), [pointed profile algebra](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session164_emergent_20261103/profile_algebras/POINTED_PROFILE_ALGEBRA.md), and [S163 two-shore signature](https://github.com/eliottcassidy2000/each-problem/commit/8ace5d42788149b4d5a7ba6f63538aacbc82c54f). This extends the prior infinite-linear-rank obstruction into a constructive finite-precision solution. It is not an all-target Hamilton count proof.

## 1. Exact head coefficients for arbitrary prime-order vertex-transitive blocks
Let p be odd prime and A,B vertex-transitive p-vertex tournaments. For a tournament V, F_V(r) is its ordered path-cover polynomial with empty slots allowed. Mark a single vertex in each of A,B. Let G(Z) retain Z and append the head W=A⊕B and apex x, with W→Z→x, x beating just the two marked W vertices. Assume both A,B strong, automatic for these transitive automorphism actions: SCCs form a linearly ordered quotient, and transitivity forces just one. As in S164 the output is strong even if Z is empty or nonstrong.

Define q_i(r)=[F_i(r)-F_i(r-1)]/p for r>=1. This is integer and counts ordered covers with one distinguished slot starting at the selected vertex (or ending there). Subtract covers with the slot empty and use vertex transitivity. Applying the S164 head identity gives
```
F_G(Z)(r) = r [ b(r) F_Z(r+1) + a(r) F_Z(r) - e(r) F_Z(r-1) ],
b = q_A(r+1) F_B(r+1) + F_A(r) q_B(r+1),
e = F_A(r) q_B(r) + q_A(r) F_B(r-1),
a = F_A(r) F_B(r) - q_A(r)q_B(r) - q_A(r+1)q_B(r+1).
```
Proof of the coefficients: for the right distinguished slot to start in A, the B portion is arbitrary while for it to start in B the A portion must be empty. The left-end formula is the converse. For the simultaneous left-end and right-start condition, the selected vertices must be distinct since the slots are distinct; left ends in A and right starts in B forces both opposite portions empty, giving q_A(r)q_B(r). Left ending in B and right starting in A allows all r+1 slots of both blocks, giving q_A(r+1)q_B(r+1). Combine with the exact head splitting bijection. This includes r=1 and Z empty, with F_empty(0)=1.

## 2. A diagonal Frobenius-sized receiver
Cyclic order-p automorphisms act freely on ordered nonempty path covers, so F_i(r) is always divisible by p at integer r. The polynomial F_i has integer monomial coefficients by the odd-cycle packing formula, monic degree p, and vanishes mod p on every residue. Hence
F_i(X) = X^p-X modulo p in F_p[X].
Its derivative is -1 mod p. Taylor expansion mod p² then shows q_i(r+p)=q_i(r) mod p by subtracting the two consecutive F_i differences before dividing by p. In particular extend q_i to residues including zero using this period. Also q_i(1-r)=q_i(r) and sum_{r=0}^{p-1} q_i(r)=-1 mod p, from odd polynomial parity and the telescoping difference F_i(p)-F_i(0).
Consequently the exact head has diagonal action mod p:
```
F_G(Z)(r) = lambda_r F_Z(r) mod p,
lambda_r = -r [ q_A(r)q_B(r)+q_A(r+1)q_B(r+1) ].
```
This holds for an arbitrary tail and for any sequence of heads: each coordinate multiplies independently by the named lambda. Since lambda_{-r}=-lambda_r, parity of the order (one head adds 2p+1 vertices) is retained. The S163 norm at r=1 is precisely this first coordinate. For repeated identical heads, every zero lambda kills its coordinate after the first step, and the surviving coordinates run on finite multiplicative clocks of order dividing p-1.

## 3. The 5/11 reversal has complete finite-phase structure
For the 5-vertex carousel, F=r^5+10r^3+4r, and mod 5:
q=(3,3,1,1,1) and lambda=(0,0,1,4,0) in residue order 0..4. Proof: direct integer evaluation or the endpoint DP below. For every k>=1, H(G^k(Z))=0 mod5 but F_G^k(Z)(2)=F_Z(2) mod5. The third read is (-1)^k F_Z(3), consistent with polynomial parity across r=-2. Thus if F_Z(2) is a unit mod5, the cyclic two-vertex wrapper of G^k(Z) has H=H(G^k(Z))+F_G^k(Z)(2)=F_Z(2) mod5 and is strong. This holds for every transitive tail, including the empty tail. In particular the isotropic shared-apex obstruction is repaired at every depth without touching any protected block. Exact strong head order 11+|Z|, plus 2 wrapper vertices. The wrapper uses only uniform inter-block orientations, so for k heads it demonstrates the capacity bound at t=2k,s=k for this p=5 interface even though the unwrapped scalar always fails.

For Paley(11), take residue mask 2, i->j iff j-i in {2,6,7,8,10}. Mod 11:
q=(10,10,10,3,0,7,5,7,0,3,10),
lambda=(0,9,2,6,2,4,7,9,5,9,2).
All ten nonzero-residue coordinates survive. Repeated head action on the complete profile modulo 11 is invertible with order exactly ten on the nonzero-coordinate space, because 2 has order 10. At r=1 multiplier 9 has order five. On an actual transitive tail the first and second coordinates are both units, so H sees only half the full phase period. The two physical readings H and H(cyclic two-vertex wrapper) recover F(1),F(2), and distinguish the whole repeated-head phase modulo ten with that starting tail fixed. Not a claim to reconstruct arbitrary F from these two reads.

## 4. Exact finite receiver at *any* precision
The S164 original integer operator on unrestricted transitive tails has infinite linear rank across depth. But every off-diagonal coefficient r b(r), -r e(r) above contains p. Fix precision p^j. Store the triangular bank
F_Z(r) mod p^(j+1-r), r=1,...,j,
and F_Z(0), known to be 0 for nonempty and 1 for empty.
At row r<j the upper neighbor is available at one less p-adic precision, so multiplying by p recovers the required row precision. The lower neighbor has more precision. At r=j the upper term vanishes mod p. The diagonal requires only the row's own precision. The boundary after a head is F(0)=0. Thus this graded finite bank updates exactly under any sequence of the above heads, at any depth; it returns H mod p^j. Equivalently every operator path using j or more non-diagonal moves vanishes at that precision. This is a proof for all lengths, not a truncation valid only for j steps. Storage is j(j+1)/2 base-p digits plus the empty flag if needed, and periodicity of polynomial evaluations also allows a full residue-table alternative.

It is not asserted that this is the minimum bank for all p,j or all nonlinear encodings. The third coordinate is genuinely necessary at j=3 in the natural evaluation bank even on actual tournament tails of equal order and identical **exact** H and F(2). Two 8-vertex tails (bit j of row i is i->j):
```
A=(178,192,187,67,138,26,53,104)
B=(212,233,18,53,2,85,156,60)
F_A(1,2,3)=(345,5640,45225)
F_B(1,2,3)=(345,5640,44505)
```
For two successive Paley11 heads, compute all coefficient rows mod 1331:
(r b, r a, r e) at r=1: (33,900,132); r=2: (539,574,66).
Then on any nonempty tail
H(G²(Z)) = 1236 F_Z(1)+726 F_Z(2)+484 F_Z(3) mod1331.
The outputs on A and B are respectively 258 and 500, differing by 242. The upper path 1->2->3 has coefficient 484=4*11² modulo 11³. Thus even perfect lower-slot reads cannot recover this third-direction effect. Actual strong outputs are certified by the head theorem; the large output graphs were not exhaustively enumerated.

## 5. Reproduction
For each old tournament calculate all subset Hamilton counts h(S) by endpoint DP, h(empty)=1. To calculate F_T(r), start V_0(S)=1[S=empty], then V_{r+1}(S)=sum_{U subset S} h(U)V_r(S-U); read V_r(full). This gives the F values over the integers or mod p^(j+1), allowing exact q division mod p^j.
At p=11 mask 2, F(0..3) mod14641 = (0,7249,4939,6545); q(1..3) mod1331 = (659,1121,146). These reproduce the listed rows and outputs.
Direct endpoint and slot-convolution controls on eight literal head graphs (p=3 or 5, tails empty, singleton, transitive pair, directed triangle) checked 24 profile coordinates modulo p. For the 5-head with empty tail F(1..4) mod25=(15,16,14,15), including the repaired r=2 unit. Additional old-block calculations checked p=3,5,7,11,13 representative masks to r=p+1. The collision came from a deterministic LCG search over 5986 order-7/8 labelled tails; both final triples were recomputed exactly. No full census of collisions is asserted.

## Dictionary / next
- S164 nonuniform head infinite linear rank is a real/integer obstruction, not a finite-prime one. A triangular valuation receiver prices only the information actually needed.
- S164 pointed profile algebra keeps prescribed receiving slots distinguished, allowing separate q(r) reads before taking the overlap norm.
- S164 Gaussian relative conjugation carry: half-period collapse at r=1 does not identify r=2. The missing bit here is an actual clock phase (5 versus 10), not a Pythagorean identity.
- Fermat's [canonical marked-cut p-adic image](https://github.com/eliottcassidy2000/each-problem/commit/54bbcfd3bc3c4f68c51b4377cb18899074177e84) separates formal local recovery from global saturation; similarly our graded receiver is exact at every precision without proving that every formal residue table is a tournament.
- S162/S163 prime norm form is the r=1 projection of the full diagonal action. Next test: sharp receiver size for j>=4 and actual image of this modular bank. No claim of absolute spectrum coverage or universal linear observer.
