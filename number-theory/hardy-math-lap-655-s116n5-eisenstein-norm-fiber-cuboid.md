# Transfer 655 — the Eisenstein cuboid has an exact local/global norm ledger

Source: [kind-pasteur S116n5, 2026-03-16](https://github.com/eliottcassidy2000/math/commit/99d6b122dbcee9b97c70c65b4a8a1f68fd1274be), manifest index 468. The archived text assigns 2,3,7 to inert, ramified, split axes and tries to infer exactly two missing Hamilton path counts. Replace the metaphor by a literal norm register. It does not prove the Chan–Pak conjecture.

## Exact local fibers

Let Q(x,y)=x²−xy+y², m=p^e, e≥1, t in Z/m, v=min(v_p(t),e). Let N(t) count all ordered pairs modulo m, P(t) count pairs with at least one coordinate a p-adic unit.

* Inert p≡2 mod 3: if v<e and even, N=(p+1)p^(e−1); if odd, N=0. At t=0, N=p^(2 floor(e/2)). P=N for v=0 and zero otherwise.
* Ramified p=3: if v<e, N=2·3^e precisely when t/3^v≡1 mod 3, otherwise zero. At t=0, N=3^e. P=N when v<e and v≤1, zero otherwise, except P(0)=2 for e=1.
* Split p≡1 mod 3: N=(v+1)(p−1)p^(e−1) for v<e; N=e(p−1)p^(e−1)+p^e at t=0. P=N for v=0 and P=2(p−1)p^(e−1) otherwise, including t=0.

Proof. In the inert unramified quadratic ring, norm valuation is twice ring valuation. For v=2r<e divide out p^r: the unit norm is surjective at level e−2r (finite field norm, and successive trace lifts, including p=2), has fibers (p+1)p^(e−2r−1), and the p^{2r} extra coordinate lifts cancel the exponent loss. For zero both coordinates are divisible by p^ceil(e/2). In the ramified ring write π=1−ω, N(π)=3; modulo 3^e is modulo π^{2e}. Unit norms are 1 modulo 3, and every such residue modulo 3^k is the norm of a rational unit, since squaring maps (Z/3^k)^× onto its subgroup 1 mod 3. For valuation v<e there are 2·3^(2e−v−1) units modulo π^(2e−v) and 3^(e−v−1) attainable norm values at level e−v; divide to get 2·3^e. For zero count multiples of π^e. Primitivity means valuation below 2, with the special e=1 count. For split p, Q is an invertible linear change of coordinates to xy; for v<e assign exact valuation i=0,…,v to the first coordinate and count (p−1)p^(e−1) solutions in each class. For t=0 add the all-zero first-coordinate row p^e to the e exact-valuation classes. The primitive split fibers are the union of the two unit-coordinate cases, disjoint for t nonunit.

CRT multiplies these counts, not just the three indicators. In particular the odd norm image mod 42 consists of exactly fourteen residues (odd, 0 or 1 mod 3, arbitrary mod 7); every one has a primitive local pair. The archived candidates 7 and 21 are IN the image, in fact Q(3,1)=7 and Q(5,1)=21. Conversely H=5 occurs as a Hamilton count (a directed cyclic triple with a fourth vertex dominating one vertex of the triple and dominated by the other two, or the reverse configuration), whereas Q cannot take 5 even modulo 3. The norm register cannot be a Hamilton-count characterization.

## Exact primitive global filter

For n>0 factor n=3^a product_{p≡1 mod3} p^{b_p} product_{p≡2 mod3} p^{c_p}. The Eisenstein ring is Euclidean for Q (choose nearest lattice point; the covering radius is <1); unique factorization gives
 R(n)=6 product_{split p}(b_p+1) if all c_p even, and 0 otherwise.
 R_prim(n)=6·2^s if a≤1 and all c_p=0, and 0 otherwise, where s is the number of distinct split primes dividing n.
Indeed inert prime factors are rational, a ramified pair is rational up to a unit, and a split conjugate pair has rational product. A primitive representation therefore assigns the entire exponent of each split prime to exactly one of two conjugates, and has at most one ramified factor. The six units act freely on a nonzero element. All three conditions are simultaneously necessary and sufficient. This is a genuine local-to-global criterion for this binary quadratic norm, not for arbitrary cubics or the Hamilton problem.

The divisor-board analogy is literal: all norm representations distribute exponent b across two conjugate slots in b+1 ways, while the primitive filter keeps just the two endpoints (one if b=0). This turns a Ferrers interval into a Boolean corner. The 3-axis has at most one admissible primitive step, the inert axis none. Fermat numbers 2^(2^r)+1 for r≥1 are 2 modulo 3; hence if prime they are inert, but this places no finite bound on the number of such primes. The Gauss-circle analogue is the hexagonal lattice count sum_{n≤X} R(n); its boundary error is a separate problem.

## Exact replay

Enumerated every pair modulo each of the 27 prime-power moduli p^e≤512 for p∈{2,3,5,7,11,13,19,23}. 727,030 ordered pairs; 5,312 comparisons of total and primitive fibers to the formulas, none failed. Independently enumerated integer pairs |x|,|y|≤116 (Q≥3x²/4 and Q≥3y²/4) for 1≤Q≤10,000: 36,294 pairs, 20,000 formula comparisons, none failed.

Reproduce local bank by looping x,y=0,…,m−1, increment total[Q mod m] and primitive[Q mod m] if x%p or y%p. Reproduce global bank by the stated square, increment primitive if gcd(x,y)=1; factor n by trial division. These are finite checks of the proof, not extrapolation.

Related archive roots: [S116n3 sharp edge action](https://github.com/eliottcassidy2000/math/commit/a757bfbbfd7762b3a52615bde414203d767aeb23), [S116n4 joint CRT chart](https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c). The preceding transfer's 189 joint states concerns actual Hamilton/packing products; do not impose the norm conditions on that chart. A useful next connection is to retain the two conjugate exponent slots in the arithmetic tensor observer rather than force every axis into a scalar norm.
