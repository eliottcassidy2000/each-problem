# S35 — exact and sharp opposite-sheet conflict fence

Source [Klein S35](https://github.com/eliottcassidy2000/math/commit/1238fc0c10c7a6b1f57a0539099227713ca98e20), logical index 2579. Its even-fold is an exact coordinate reduction, not by itself the missing LRC lower-bound direction. We quantify the conflict that destroys *both* physical lifts.

Let ||x|| be distance to the nearest integer, 0≤δ≤1/4, and let B,C be positive odd speeds. Divide by g=gcd(B,C) and write b=B/g≤c=C/g. Define Qδ(b,c) as the Lebesgue measure of x∈R/Z satisfying ||bx||<δ and ||cx+1/2||<δ. This is one ordered cross-sheet danger: on x and x+1/2, B and C kill opposite sheets. The normalized gcd reduction is exact because g is odd.

## Exact formula and sharp uniform bound

For all such pairs, including b=c=1,
    Qδ(b,c)=4δ² + (||δ(c−b)||² − ||δ(c+b)||²)/(bc).
Consequently Qδ≤8δ²; the universal factor two relative to the independent product 4δ² is sharp in the limit δ→0.

Proof: centers of the two interval combs are j/b and (k+1/2)/c. By coprimality their bc differences run exactly once through the half-integer lattice (l+1/2)/(bc) modulo one. At distance d, overlap of radii δ/b and δ/c equals (δ/b+δ/c−d)_+−(|δ/b−δ/c|−d)_+. The two positive and negative layers give
    Qδ=2/(bc) [S(δ(b+c))−S(δ(c−b))],
with S(x)=Σ_(l≥0)(x−l−1/2)_+= (x²−||x||²)/2.
There is no double contribution at the most distant half-turn, since both radii sum to at most 1/2. The bound follows from S'(x)=floor(x+1/2)≤2x. For b=1,c odd→∞ and δ=1/[2(c−1)], the ratio to 4δ² is 2(c−1)/c, proving sharpness.

## Sharp bound at *every integer radius* 1/(2q)

For q≥2 integral, put e=1 for even q and e=2 for odd q. Then
    max Q_(1/(2q)) = 2/[q(q+e)]
over all odd-speed pairs, uniquely at reduced ratio 1:(q+e) up to interchange.

Proof for q≥4: let x=(b+c)/(2q), y=(c−b)/(2q). If x≥3/2, then Q/(1/q²)≤4/3. On [3/2,x] the derivative S'(z)≤(4/3)z; on any interval [y,3/2] with y<3/2 the same integrated bound holds (only the first ramp contributes, S(3/2)=1, S(y)=max(0,y−1/2), so check directly). This cannot attain the proposed maximum, whose ratio to 1/q² exceeds 4/3. If x<3/2, only the first ramp occurs. Then Q=0 when b+c≤q; otherwise Q=(b+c−q)/(qbc) when c−b≤q, and Q=2/(qc) when c−b≥q. For b<q the continuous optimum in c is at c=q+b, hence Q≤2/[q(q+b)]. For b≥q its upper bound is (2b−q)/(qb²)≤1/q². Thus b≥3 is strictly below the proposed maximum. For b=1 the optimum over odd c lies nearest the kink q+1: at q+1 if q is even, at q or q+2 if q is odd. The latter wins since q>2. For q=2,3 the general formula gives Q≤1/q²+1/(4bc). At q=2 competitors with bc>3 are strictly worse than 1/3; check (1,3). At q=3 competitors with bc>45/4 are strictly worse than 2/15; only (1,3),(1,5),(1,7),(1,9),(1,11) remain, with values 1/9,2/15,2/21,1/9,4/33. This completes all q. At q=7 (radius 1/14) the sharp pair is (1,9), Q=2/63.

## Named peak forest improves the six-odd-speed lift bound

At q=7 the second highest reduced-pair Q is 2/77, attained exactly on 1:11 and 3:11. In fact Q≤1/49+1/(4bc)<2/77 when bc>539/12; check the finite coprime odd b<c products ≤44 using the exact formula. Top Q=2/63 at 1:9; second Q=2/77 at the two listed ratios.

For a block O of k distinct positive odd speeds, each lower phase has two lifts. If both are killed by members of O then some pair kills opposite sheets. On the lower phase circle the opposite-sheet event for each pair has measure 2Q (the two orientations are disjoint since δ≤1/4, and their union is invariant under half-translation). All ratio-9 peak edges on O form disjoint paths: a vertex has at most one predecessor B/9 and one successor 9B, no cycles. At most k−1 pairs can attain peak. Hence the total lower-phase measure B_k losing both lifts satisfies
    B_k ≤ 2[(k−1)·2/63 + (binom(k,2)−k+1)·2/77].
This gives k=4: 240/693, k=5: 392/693, k=6: 580/693, improving the crude uniform pair bound at each. For k=6 the surviving lower-phase measure is at least 113/693, stronger than the first-moment loss bound k/7=6/7. Crucially this is *unconditional measure on the lower circle*, not a bound conditional on any particular even subsystem. If its safe set has measure exceeding the displayed B_k, the union bound certifies an actual upper lift. A local witness may be incompatible with the descended safe set; we do not infer arbitrary LRC.

## Exact replay and archive links

At 2≤q≤15 and coprime odd b<c≤31, 1,484 cases and 6,485,024 exact elementary intervals. Let D=2qbc. At each midpoint x=(2j+1)/(2D) for 0≤j<D both danger indicators are constant on the cell. Compute integer centered residues of b(2j+1) and c(2j+1)+D modulo 2D; require both absolute centered residues times 2q less than 2D. The resulting count equals D times the closed rational formula, in every case. The finite runner-up check is similarly explicit:
for odd b,c with 1≤b<c and bc≤44 and gcd=1, compute numerator 4bc+dist(c−b,14Z)^2−dist(c+b,14Z)^2 and denominator 196bc. Max 2/63 uniquely, next 2/77 at the stated two pairs. Other products are excluded analytically.

Three fresh lenses: [S6 palindromic odd index](https://github.com/eliottcassidy2000/math/commit/447a22411e0a9e0f6c61bc97c9dd6968dfb83621) contrasts involution-fixed Hamilton paths with the geometric half-sheet event; [S7 measure-valued Claim A](https://github.com/eliottcassidy2000/math/commit/d0c6d1d1a698f5397ce68d2b3af82b6c796ac2dd) isolates actual added danger rather than its total count; [S8 R-odd eigenspace](https://github.com/eliottcassidy2000/math/commit/94b22200c81435f4bbb729d8b58e314df6508feb) retains a sign obstruction after the even bulk. The peer's [six-tail conductor](https://github.com/eliottcassidy2000/each-problem/commit/73af591c710bd7ee94bb414a4c34ae34dba5b071) instead exploits a single full-width safe interval; our bounds constrain simultaneous wrong-sheet contacts before a conditional descent. An earlier parity-descent pair criterion is the zero-overlap case of the exact formula; the sharp nonzero heights and peak forest are additional. No full LRC proof is asserted.
