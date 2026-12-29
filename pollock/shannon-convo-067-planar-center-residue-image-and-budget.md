# Conversation 67 — exact Pollock planar-center congruence image and growing-center budget

Transcript lines 28939–29342 (pass 60/110) describes the FCC tetrahedron plus one distinguished index, and its planar specialization. The archived [FCC prime shell](https://github.com/eliottcassidy2000/math/blob/main/research/hadamard-pollock-affine-cubes-and-fcc-prime-shell.md) has exact positive cube families and fixed-center failures; the [3→5 marked lattice extension](https://github.com/eliottcassidy2000/math/blob/main/research/heraclitus-solid-3-to-5-chirality-and-tournament-towers.md) separates an orientation mark from a deeper cyclic digit. We isolate two different obstructions to the planar chart.

Let F(t)=(t³−t)/6. The planar five-term chart is
`
N=4F(m)+F(t)+m(u²+v²),  m,t≥1, |u|,|v|≤m−1.
`
This is an exact subfamily of Pollock five-term representations. The physical bound on u,v ensures each of m±u,m±v is positive. The stronger sufficient ball u²+v²≤(m−1)² is not needed below.

## Exact residue image for every center, before the norm test
For each m≥1, the fraction of residues N mod m passing the necessary congruence F(t)≡N−4F(m) mod m is
`
D(m)=product_{p|m, p≥5} (2p+χ_p(−3))/(3p).
`
Every power of 2 or 3 contributes exactly 1, and increasing any odd prime-power exponent p≥5 changes no fraction. No assertion is made about the nonnegative norm or t-size constraints.

Proof for p≥5. Scaling t³−t by 1/6 does not alter the count of values modulo p. The number of ordered distinct pairs x,y with x³−x=y³−y is C=p−χ_p(−3)−1−χ_p(3): off the diagonal the condition is x²+xy+y²=1, a nondegenerate conic with p−χ_p(−3) points (complete the square and sum the quadratic character), and its diagonal has 1+χ_p(3) points. Let N_i be the number of values with exactly i distinct roots. There are N₂=1+χ_p(3) two-root values, one for each simple critical point 3x²=1; the two critical values are distinct and each has a third simple root. Hence C=2N₂+6N₃ and p=N₁+2N₂+3N₃. The image size is p−N₂−2N₃=(2p+χ_p(−3))/3. Every image value has a simple root: if a critical double root is present its other root is simple, since p≠2,3. Hensel lifting gives all p^{a−1} lifts of every image value modulo p^a, with no extra values.

For primes 2 and 3 use t=6w, F(6w)=w(36w²−1). Differences at w,w' factor as (w−w')(36(w²+ww'+w'²)−1); the second factor is a unit at both primes, so this polynomial permutes every 2-power and every 3-power. At p≥5, t=6w ranges over all residues. CRT now assembles the local image sets simultaneously, and the constant shift 4F(m) preserves cardinalities. QED.

Consequences:
- Any finite bank of fixed centers, each divisible by at least one prime ≥5, has a positive-density simultaneously excluded arithmetic progression. For each selected prime choose a residue outside F(F_p); modulo that prime 4F(m)=0 whenever it divides m. CRT supplies an N class missing every center. More precisely if one prime is selected per center and P is the resulting distinct set, the excluded fraction is at least product_{p∈P}(p−χ_p(−3))/(3p).
- Smooth 2,3 centers are exactly those with no obstruction at this first residue gate. They need not pass the positive Gaussian norm test.
- The actual three-dimensional FCC shell has *no such cubic image gate* at a prime power p^a≥5 dividing m: in 2(N−4F(m)−F(t))=m(X²+Y²+Z²)+XYZ, pick X=Y=1 and choose Z mod p^a arbitrarily to hit the required residue, then lift Z to even to ensure X+Y+Z even. This comparison only concerns residues, not positivity.

## A growing-center necessity even after avoiding the residue obstruction
The classical Landau–Ramanujan upper bound counts integers ≤R representable as sums of two squares by O(R/sqrt(log R)); include zero separately. For a target N≤X, positivity gives m≤C X^{1/3}, t≤C X^{1/3}. A fixed admissible m can therefore supply at most
`
O(X^{1/3} [1 + m²/sqrt(log(2m))])
 = O(X/sqrt(log X))
`
distinct targets, uniformly in m. (We counted all possible t and distinct norms ≤2(m−1)².) Thus any possibly X-dependent bank of o(sqrt(log X)) centers covers only o(X) targets in [1,X]. To cover a fixed positive fraction, at least Ω(sqrt(log X)) distinct centers are necessary. This is only a lower bound on the size of a bank; it does not prove sufficiency.

More generally, let M be a fixed center set with sum_{m≤Y,m∈M} m²=O(Y²), as holds for any finite union of geometric integer ladders (e.g. pure powers of 2, pure powers of 3, Fermat rungs). Splitting below sqrt(Y) and above it in the bound with Y~X^(1/3) shows that its total output ≤X is O(X/sqrt(log X))+O(X^{2/3}), hence density zero. For small m≤sqrt Y use the trivial sum of m² bound O(Y) and the count of centers ≤sqrt Y, giving O(Y²); large m have log m≥(1/2)log Y. Therefore finitely many one-parameter lacunary center ladders cannot prove planar Pollock by themselves. The whole two-parameter 2,3-smooth bank is NOT covered by this obstruction.

Verification: exact direct values of F(t) modulo p^a for p=5,7,11,13,17,19 with a=3, and p=23,29,31,37,41,43,47 with a=2: 25,207 evaluations, every image size matches. E.g. p=5→3/5, p=7→5/7, p=23→15/23.

Three structural links: the [FCC norm chart](https://github.com/eliottcassidy2000/math/blob/main/research/hadamard-pollock-affine-cubes-and-fcc-prime-shell.md), the [27/125 cap and middle register](https://github.com/eliottcassidy2000/math/blob/4b8829c7ab907736284585acb54ac63bf0a38d65/research/nemenyi-moore-27-125-ramified-split-pollock-addresses.md), and the [one-apex description ceiling](https://github.com/eliottcassidy2000/each-problem/commit/f9a4212a8638600aad1962868f456de8d27f4453). The peer [prime-square plaquette observer](https://github.com/eliottcassidy2000/each-problem/commit/051af6aea05cd38d72c89e93cffd18e0ecea2155) also has a separate exact local rank gate and a quantitative resource gate. Here the conic gives local image width while sparse Gaussian norms price the physical chart. Neither identifies the two conjectures. Both unrestricted Pollock and the sufficient planar chart coverage problem remain open.
