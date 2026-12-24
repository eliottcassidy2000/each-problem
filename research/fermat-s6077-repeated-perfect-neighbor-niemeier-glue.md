# S6077 — repeated paired perfect-neighbor glue, beyond a single two-coordinate test

Source: [Leech perfect phases](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_leech_perfect_phases_20261122), §5. Its single pair (E_u−1,E_u+1) in six pure-A Niemeier root types passes actual glue only at h=13,u=11 mod12. We ask a different, explicit question: place r copies of that pair in 2r distinct discriminant coordinates, allowing **choice of placement, pairing and independent coordinate signs**, all other coordinates zero. Determine when SOME such word belongs to the actual glue. This does not imply all fixed placements work. Here u≥3, E_u=2^(u−1)(2^u−1), r≥1, k(h−1)=24, k even.

## Complete existence table

| h, root type | u condition | possible r |
|---|---|---|
|2, A1^24|all|4,6,8,12|
|3, A2^12|u even|3,6|
|3, A2^12|u odd|6|
|4, A3^8|all|4|
|5, A4^6|u=3 mod4|2,3|
|7, A6^4|none|none|
|13, A12²|u=11 mod12|1|

At h=5 all other u and at h=13 all other u fail. This entire table follows from self-duality, even isotropy, and absence of new norm-two roots, without choosing a published generator matrix. It is a statement about repeated discriminant coordinates in the specified existing root types, not an equivalence with tournament unit edges or a statement about roots of the Leech lattice.

## Code arguments

The source identifies the coset minimum norm j(h−j)/h. A glue group is maximal isotropic/self-dual for the induced discriminant pairing, with order h^(k/2), because the ambient Niemeier lattice is even unimodular. A word of minimum norm two outside the zero coset would add a root, contrary to the exact pure-A root system.

**h=2.** Both pair entries are one modulo2. The glue is a binary self-dual doubly-even code of length24, dimension12, minimum weight≥8 (weight4 would create a root), and it contains the all-ones word because every codeword's weight is even and the code is self-dual. Thus weights 0,8,12,16,24 are possible only, and A8=A16. Self-duality and min distance imply all two-coordinate projections are onto (a missing direction would be a dual word of weight≤2), so the factorial second moment is C(24,2)·2^10=282624. Together with total 4096 and A0=A24=1, this uniquely yields A8=A16=759, A12=2576. All are positive. With freely chosen placement a support of weight2r is exactly r pairs, giving the stated r.

**h=3.** Isotropy requires nonzero weight divisible by3 and weight3 is forbidden by root norm2. The ternary self-dual code has dimension6, and min weight≥6. Hence the same one- and two-coordinate projection argument gives first and factorial second moments 12·2·3^5=5832, C(12,2)·4·3^4=21384. Along with A6+A9+A12=728, these give 264,440,24 respectively. For even u, E=0 mod3, both labels ±1, so weight=2r; only6,12 are possible. For odd u, E=1 mod3, exactly one of the pair entries is zero, so weight=r≤6; only r=6 works. Individual signs realize every nonzero ternary label on a chosen support.

**h=4.** E=0 mod4, both entries odd. Pair norm3/2 per pair forces r=4 (within 1..4). To prove actual existence, let C⊂(Z/4)^8 be the glue, D its binary reduction. Its kernel is exactly 2D^perp by self-duality, while D⊂D^perp by isotropy. Every word of D^perp has even weight (kernel norm equals its binary weight), and weight2 is forbidden. Thus 1^8∈D. The binary dual D^perp has minimum distance≥4, and sphere packing in the binary 8-cube gives |D^perp|·9≤256, so dim≤4. Since D⊂D^perp, dim D≤4, hence both have dimension4. The all-one binary reduction therefore has 16 actual lifts in C, all with odd coordinates. Every such lift is a valid freely signed four-pair word.

**h=5.** E²+1 must vanish mod5: adding r pair norms yields the same congruence multiplied by r, and 1≤r≤3 is invertible. The source's period check gives exactly u=3 mod4 and then absolute pair labels {1,2}. The glue C is an F5-linear self-dual code of length6, dimension3; isotropy is sum of coordinate squares zero mod5. Weight1 impossible, weight2 necessarily has one each of absolute labels 1,2 and hence norm2 (forbidden), weight3 impossible by square residues 1,4. Thus minimum weight≥4. For each four-element support, shortening on the two complementary coordinates gives a subspace of dimension≥1 and ≤1 (dimension≥2 would allow one more zero). Exactly four nonzero words occur, all of weight4 and, by isotropy, two labels of each absolute type. Thus A4=15·4=60, and for every such support exactly two of the three possible pairings connect unlike absolute labels for each nonzero word. Single pairs do not glue but **two repeated pairs do**.

At five-coordinate support shortening one exterior coordinate gives dimension2: the coordinate map is onto, since dual minimum weight≥4. Among its 24 nonzero words, precisely five·4=20 have weight4, so four have weight5. Therefore A5=6·4=24, A6=124−60−24=40. A weight6 word has exactly three labels of each absolute type by isotropy (if k ones then 24−3k=0 mod5, 0≤k≤6). Thus each such word admits 3!=6 pairings between unlike labels, and three repeated pairs also glue. Not every fixed pairing is asserted good.

**h=7,13.** For 7 the source's isotropy obstruction requires E²+1=0 mod7; multiplying by r≤2 cannot change that and −1 is nonsquare. For 13 only one pair fits, so the source's already proved isotropic glue-line classification applies.

## Connections

Three roots: the pure-A deep-hole coordinate scheme, the critical norm at 5/13, and the excluded two-coordinate norm-two root at h5. That last obstruction is repaired by repetition only when actual glue exists, not just isotropy: the MDS shortening count makes existence explicit. Compare Gauss's current 5/11 one-apex versus two-apex seam reversal: an individual impossible arithmetic contact can become possible with two independent marked carriers, though the maps are different. Heraclitus's inertia intersection and S6072's rotation pins likewise require retaining support, not only total norm or group order. This is a fully finite glue-placement theorem; it neither gives a new Fermat prime cutoff nor constructs absolute shtuka nor proves a tournament spectrum statement.
