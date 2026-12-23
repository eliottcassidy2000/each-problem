# S6006 — Narrow exponent bracket for the entire changing-line repair grammar

Status: rigorous upper/lower population bounds for this actual physical grammar, not Chan–Pak coverage. Source [signed height](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_signed_height_20261117), root/PROOF.md and invariant/PROOF.md. Rotation pass71, expanded S6006, base1304.

The archived O(X^(1/6)) bound can be sharpened to

    c X^(19/200) ≤ number of distinct lower endpoints ≤ C X^(1/10).

The lower bound already holds with starting and finishing level 2, using only levels 2,3,4; the upper includes every start and every permitted detour. Numerical finite truncation suggests critical exponent about .096179956, not asserted exact here.

## Products of exact slopes control height

Write Q=2^j, q=2^i, 2≤i≤j+1, a=q+1,b=Q+1, k=2i(1+Q/2−q/4), D=2^k,T=(D−1)/a. The archive's exact physical edge h' = m h−T has
    m=(bD+D/2+1+T)/a.
In particular m−T≥Q T, m≥2, and the climb i=j+1 has m=2Q(Q+1), T=2Q−1. All nonclimbs have T≥2^Q.

From h=1 along a history with multiplier product P, telescoping gives h/P=1−Σ_r T_r/(m_1···m_r). Since T/m≤1/Q≤1/4 and earlier edge slopes are ≥2, h/P≥1−(1/4)Σ_{r≥0}2^-r=1/2. Thus P/2≤h≤P uniformly for every history, including arbitrarily many wide levels. The final count N≥h; for fixed ending level 2 it is at most C_2 h for some constant (the actual fixed finisher and source give a positive affine read). The archive's valuation decoder distinguishes histories within each fixed ending level.

## Certified upper exponent 1/10

Put s=1/10. Define positive weights w_2=1, w_3=3/5, w_4=17/100, w_j=3/100 for j≥5. The row majorant
    Σ_i m(j,i)^(-s) w_i ≤ .99 w_j
holds for every j. The following integer ceilings, divided by 1000, bound each m^(-1/10) in order i=2,...,j+1:

| j | upward rounded thousandths |
|---:|---|
| 2 | 567,692 |
| 3 | 309,286,609 |
| 4 | 96,51,63,533 |
| 5 | 10,2,1,2,466 |
| 6 | 1,1,1,1,1,406 |

All entries certified by m·c^10≥1000^10. Dot products with w give ratios respectively ≤.9822,.97355,.9015,.847,.467 (rounding the ratios upward where necessary; j4 exact majorant .1533/.17). For j≥7, divide the row by w_j; climb is at most (2Q²)^(-1/10)≤2^-1.5<.36, and nonclimbs jointly at most (100/3)(j−1)(Q 2^Q)^(-1/10), which is <.02 at j=7 and decreases thereafter. This proves the uniform contraction.

For a fixed start j, every length-r sum of P^(-s) is at most (100/3)w_j(.99)^r by the positive weight lower bound. To include infinitely many starts without charging infinitely many empty paths, first sum over all initial edges: climb weights are a summable dyadic geometric series, while nonclimb sums ≤(j−1)(2^j 2^(2^j))^(-1/10) are summable. Apply the uniform contraction to all continuations. For empty paths, N≥2^(2Q−3) from the archive's strong finisher, hence their negative-power sum is finite. With N≥P/2, the sum of N^(-s) over every history is finite. Consequently at most CX^s histories, and thus at most that many distinct lower endpoints, lie below X.

## Certified lower exponent 19/200

Restrict to levels 2,3,4 and first-return paths from 2 back to 2, with length ≤6. There are 32 such paths. No internal 2 is allowed, so concatenation is uniquely parsed. For s=19/200 compute each product P of exact slopes and floor(10^6 P^-s). In breadth-first length order the floors are:

    583161,230620,70052,47366,21279,14388,8492,3390,
    6463,4370,2579,1029,2579,1744,607,242,
    1963,1327,783,312,783,529,184,73,783,529,312,124,184,124,43,17.

Their sum is 1006431. Each floor c is certified by P^19 c^200 ≤(10^6)^200 < P^19(c+1)^200. Thus the sum S of first-return block weights P^-s exceeds 1. Choose each block with probability P^-s/S, and stop the full 32-symbol tree when the cumulative multiplier product first exceeds Y. Each leaf probability is ≤Y^-s, the probabilities sum to one, and its product is at most P_max Y. There are therefore at least Y^s leaves. All finish at level2, h≤product, hence their physical finished lower endpoints are ≤C_2 P_max Y. The fixed-level inverse in invariant/PROOF.md makes these histories injective in h, and the fixed finisher is strictly increasing. This proves the distinct-endpoint lower bound by adjusting Y by the constant C_2P_max.

## Three archive bridges and peer link

- Stern–Brocot/Berggren denominator gauge distinguishes the signed line from height; the weighted graph explicitly prices transitions in the address dimension before the count dimension.
- The old four-comb toothpick recursion governs the whole line graph q≤2Q; the small recurrent subgraph captures a large part of the growth without pretending the graph is finite.
- The aliquot affine guard distinguishes inverse integrality from physical admissibility. The lower-bound prefix tree uses literal edges and the archive's valuation decoder, not formal independent multipliers.

Cauchy's [S215 prime compatibility graph](https://github.com/eliottcassidy2000/each-problem/commit/f063f3e8db7b9e43b1d17b6f2a9ec4e55e13c6d7) likewise replaces naive free words by a graph of jointly admissible seeds; its prime subgroup obstruction is distinct from the real growth weights here. A natural next step would be a constrained spectral sieve on the actual changing-line graph, not an unrestricted multiplication argument. Both fixed progression and the sparse growth exponent obstruct this bank alone from covering prime targets.
