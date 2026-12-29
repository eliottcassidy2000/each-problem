# The weighted Paley-nine Petersen graph: all Smith factors

Take complementary Paley rails of order q≡1 mod 4, h=(q−1)/4, and put w parallel unit edges in every spoke position (w a positive integer). This extends the [unit-spoke Smith theorem](https://github.com/eliottcassidy2000/each-problem/commit/75c77fb503a0fd447460ace6bdf80807de90cdf3). At q=9 the entire critical group follows for every w.

* At every prime p∤w, the p-primary group is that of Z/(h+w) ⊕ (Z/[q(h+w)])^(q−2).
* At every prime p∤q the p-primary group is that of Z/w ⊕ (Z/(h+w))^(q−1), including primes dividing both w and h.
* At q=9 and 3|w, put r=v₃(w). The 3-primary group is (Z/3)^4 ⊕ (Z/9)^4 ⊕ Z/3^(r+2). Combined with the rule away from 3 and the unit-spoke elimination when 3∤w, this gives all primes. For general q the shared prime p|gcd(q,w) is not claimed here.

Write rail Laplacians A,B; then A+B=qI−J, AB=h(qI−J). The full Laplacian has diagonal blocks A+wI,B+wI and off-diagonal −wI. If w is a unit over the local ring, eliminating the off-diagonal pivot gives (h+w)(qI−J) up to units. The other case p∤q, p|w: split the constant vector off on each shore, using 1/q for projection. Their two-by-two Laplacian contributes Z_p/(w), plus a free line. On sum-zero vectors, if h is a unit then A,B are units and the two-rail block is a unit modulo p. If h is not a unit, the polynomial A²−qA+qhI=0 splits into two roots mod p, 0 and q, with distinct reductions, hence lifts over Z_p, including p=2. Their difference is a unit, so the eigenspaces split integrally. On each one, one rail diagonal is a unit; the residual scalar after elimination is its two-rail determinant q(h+w) divided by that unit. The total centered rank is q−1.

## The joint 3-adic block at nine sites

Over F₉ write coordinates x+iy, i²=−1. The four squares are ±1,±i, so the first rail is the 3×3 rook graph, with A=6I−J₃⊗I−I⊗J₃. Here B=9I−J₃⊗J₃−A. Use the same unimodular basis on the two shores and on each tensor direction: J₃ is similar to T⊕0, T=[[3,1],[0,0]], using the ordered basis (all ones,e₁,e₂−e₁). This makes four independent tensor blocks of sizes 1,2,2,4 per shore. Assume 3|w.

For the 1-slot block the rails have scalars 6,3. The two-rail block has all entries divisible by 3 and determinant 9(2+w), hence two exponent-one factors.

For each 2-slot block group the two shores at each slot. The diagonal 2×2 slot blocks D₁,D₂ have rail diagonals (3+w,6+w) and (6+w,3+w), respectively, and off-diagonals −w. Their common determinant is 9(2+w). The upper off-diagonal slot block E=diag(−1,1) is a unit. Eliminating it leaves D₂ E^(-1) D₁ up to sign: divisible by 9 with determinant of valuation four. This contributes two exponent-two factors per 2-slot block.

For the 4-slot block the middle two tensor slots are exchangeable. Their antisymmetric direction splits off since 2 is a unit. It gives another D₁, hence two exponent-one factors. On the remaining 3-slot chain use the sum of the middle slots; successive upper slot blocks are diag(−2,−4) and diag(−1,1), both units. The corresponding 4×4 pivot (first two block rows, last two block columns) is unit because its lower-left block is D₁≡0 mod 3. Thus only a 2×2 residual remains, of rank one over Q₃ (the connected graph has just one free line). The full tree cardinality from the peer’s spoke polynomial at w is 9^7 w(2+w)^8, valuation 14+r. The factors already computed cost 4+8=12, so the sole residual factor has exponent r+2. This is not the specialization of the unit-pivot answer when w is divisible by 3.

Independent numeric 3-adic elimination on the actual 18×18 rook/complement Laplacians at w=1,…,18,27,54,81,243 agrees with these forms. The proof is uniform in w.

Archive lenses: [complementary spoke exchangeability](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/lagrange-complementary-spoke-exchangeability-20261228.md) concerns the statistical split, distinct from the module; [row-load-three Smith](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/gauss-boolean-cyclic-smith-row-load-three.md) similarly isolates one genuine nonunit pivot; [grounded three-plus-one](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/signed_divisor_frobenius_and_grounded_three_plus_one_20261209.md) explains why identical numerical tree counts need not keep the marked transport.
