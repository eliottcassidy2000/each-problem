# Sharp failure of marked vertex-deletion interlacing at seven vertices

Transfer 803/5415, frozen chronological index 35, kind-pasteur:2026-03-06:S17, [actual source](https://github.com/eliottcassidy2000/math/commit/e56216e83001e34a02461adf54a165acbd7be917). T084 reported 1,324 successful small tests and proposed induction; T085 recorded the Paley 11 polynomial. The real-rootedness conjecture itself already fails sharply at 9 (transfer 799, [proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/265ad1b8b0d075aec37cbfcae75421aeef22308d)). Interlacing fails strictly earlier, even while both polynomials have simple real roots and both boards are strong.

## Theorem
Let P_T(x) count pairwise vertex-disjoint directed cycle occurrences, either only triangles or all odd directed cycles of length at least 3. A rotation of a directed cycle is the same occurrence. Use weak alternating root interlacing (degrees differ by at most one). For both choices, every vertex deletion interlaces through order 6; order 7 is the first failure.

For n≤8, the polynomials have degree at most 2. The cycle-disjointness graph has no triangles, so if P=1+ax+bx² then b≤a²/4 (Mantel), giving real nonpositive roots. At n≤5 the statement is immediate (degree at most 1). At n=6, if b>0, every pair consists of two triangles covering all six vertices. Exactly one avoids the deleted vertex. The child is 1+cx with c>0, and b≤c(a−c) since each disjoint pair joins the avoiding and containing banks. Thus P(−1/c)≤0, equivalent to its root lying between the parent roots. If b=0 both degrees ≤1.

For failure take two cyclic triples A,B, all arcs A→B, and a seventh vertex v with B→v→A. Both old triangles survive deletion, and are the only disjoint pair. Every cycle through v must meet both A and B. Thus the child is (1+x)²; triangle parent 1+11x+x², full parent 1+47x+x². For full cycles through v choose a nonempty path in each triple: each of lengths 1,2,3 has exactly three choices, and five pairs of lengths have even sum. This gives 45 new odd cycle occurrences. In both cases the child's double root lies strictly between the parent roots: alternating is impossible since both child roots are −1.

Even repeated roots and nonstrong deletion are unnecessary. Use zero-based outneighbor bitmasks [4,93,16,21,33,15,61] and delete vertex 3. Parent and deletion contain respectively the Hamilton cycles (0,2,4,5,1,6,3) and (0,2,4,5,1,6). The full odd cycle list (smallest vertex first) is
 - 0 2 4
 - 0 2 4 5 1
 - 0 2 4 5 1 6 3
 - 0 2 4 5 3
 - 1 3 2 4 5
 - 1 4 5
 - 1 6 2 4 5
 - 1 6 3 4 5
 - 1 6 5
 - 2 4 5
 - 3 4 5
The sole compatible pair is (0,2,4) with (1,6,5). Triangle P=1+5x+x², child R=1+4x+x²; full P=1+11x+x², child R=1+6x+x². Each has two distinct negative roots. At either root of R, P=(a−c)x<0, so both child roots are strictly inside the parent interval, not alternating.

## Exact quadratic test
For genuine parent/child pair P=1+ax+bx², R=1+cx+dx² with real roots, let u=a−c, z=b−d (both nonnegative). If b,d>0 and u=z=0, equality gives interlacing. Otherwise interlacing iff
    z²−cuz+du² ≤ 0.
Indeed at each root r of R, P(r)=r(u+zr). For z>0, alternating occurs iff −u/z lies in the closed interval between roots of R, equivalently R(−u/z)≤0. For z=0,u>0, both values are negative, so no interlacing. This also covers repeated roots by continuity or direct factorization. If b>0,d=0,c>0, the exact test is c²−ac+b≤0. If b=0 both degrees at most one. A nonzero disjoint pair always leaves at least one cycle on any single deletion, so c>0 when b>0.

## Exact replay (Hamilton-spine chart, not uniform labeled boards)
Fix i→i+1; enumerate all remaining 2^((n−1)(n−2)/2) orientations. The support weight w[S] counts simple directed cycles of the chosen parity convention with support S; enumerate each once by starting at the least vertex. Then a=sum w[S], b=sum_{S<U,S∩U=∅}w[S]w[U]. The child coefficients sum the same terms avoiding the named deletion. The chart represents every tournament up to relabeling by Rédei; multiplicities below are chart multiplicities.
- n=6: 1024 boards, 6144 named cards, 0 failures both conventions.
- n=7: 32768 boards, 229376 named cards; triangle-only 416 failures on 416 boards; full 18372 failures on 14984 boards; 416 cards fail both, of which 151 have both child discriminants strictly positive. All values use exact integer arithmetic.
Replay pseudocode:
```
for every orientation of non-spine arcs:
 for mode in (triangles, odd):
   w = zero array indexed by vertex subsets
   for least vertex i: DFS directed simple paths beginning at i,
       with all later vertices larger than i
       if length admitted and edge last->i: w[used] += 1
   for each deletion v (and full board):
       a = sum w[S] for S avoiding v
       b = sum w[S]*w[U] for S<U disjoint, both avoiding v
   apply quadratic tests above
```

## Averaged card is a different read
For only length-k directed cycles (k≥3), let P count disjoint packs. The sum of vertex-deleted polynomials is nP−kxP′: a size-j pack occupies exactly kj sites. Whenever P is real-rooted with negative roots, that aggregate interlaces P, independently of the individual cards. At simple roots r of P, its value is −krP′(r), giving alternating signs; degree is deg(P) unless n=k deg(P), in which case degree drops by one. Repeated roots follow by continuity, or differentiating their multiplicities (perturb P with same degree and positive leading coefficient). The leading coefficient if degree drops is positive because the previous coefficient is positive. For a full length-marked polynomial F(x,y)=sum x^(#cycles)y^(#used sites), the analogous exact sum is nF−y∂_yF at y=1. It is not nP−kxP′ in general. This aggregate identity assumes real-rooted parent; it cannot bootstrap it.

This corrects T084's proposed induction, not the OCF identity or Paley-specific real-rootedness. Archive contrasts: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2), [named class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe), [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md). Shannon's [Walsh Jacobi law](https://github.com/eliottcassidy2000/each-problem/commit/4b5aa4498b87d0579e388da5c85451f5db47b72b) is a contrasting genuinely real-rooted support polynomial.
