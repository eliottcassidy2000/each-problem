# Hexagonal balanced radix: exact geometric twist history versus terminal Smith memory

Transfer 714/5413. Source [Kind-Pasteur S116m2](https://github.com/eliottcassidy2000/math/commit/638e739da39e09e073084efb221553b2c329d343), hexagonal_forbidden_s116m.py. Correct radius convention: a hexagonal ball of radius r has H_r=3r(r+1)+1 lattice sites; H_1=7 and H_6=127. In the Eisenstein integers 3+omega has norm 7, absolute value sqrt(7), and its conjugate yields 7 when multiplied. Its angle is indeed irrational relative to 60 degrees, but this follows from prime orientation, not a floating-point comparison. Equality of sizes does not identify the geometric seven-cell patch with the Fano plane or imply a Chan–Pak obstruction. We prove what repeated signed zooms retain in their terminal abelian quotient and what their actual geometric digit supports retain.

## 1. Perfect one-step digit hexagons

Let R=Z[omega], omega=(-1+sqrt(-3))/2. Write coordinates (a,b) for a+b omega; its triangular graph has unit directions ±1,±omega,±(1+omega). The graph norm is
```
d(a,b)=max(|a|,|b|,|a-b|).
```
Put D_r={z:d(z)<=r}, for r>=1. It has H=3r(r+1)+1 sites (six sides at each nonzero radius). Its convex hull is the regular hexagon with vertices r times the six units. Set
```
alpha=(2r+1)+r omega, N(alpha)=H, s=sqrt(H).
```
The patch D_r is a complete residue system for both (alpha) and (conjugate(alpha)). Indeed alpha has graph norm 2r+1. Its unit multiples have that same length. Every nonunit nonzero multiplier has norm at least 3 (norms are 0 or1 mod3, and elements of norm1 are units); hence its product with alpha has Euclidean length at least sqrt(3H)>2r and its graph length at least its Euclidean length. Thus no difference of two distinct D_r sites lies in the ideal. The ideal has precisely H residue classes, proving bijectivity. This rederives the standard ideal perfect-code case in the [Eisenstein–Jacobi graph literature, Martínez et al. 2008](https://www.mathnet.ru/php/archive.phtml?jrnid=ppi&option_lang=eng&paperid=1262&wshow=paper); in our application the digits are the exact marked representatives.

Moreover these are the **only two principal ideals** of index H for which D_r is a complete set of residues. An ideal generator beta of norm H can be rotated by units to coordinates (a,b) with 0<=b<=a. Its graph length a must be at least 2r+1, because D_r-D_r=D_(2r) (split a shortest graph walk of length at most 2r into two walks of length at most r). The norm satisfies H=a²-ab+b²>=3a²/4, so a cannot exceed 2r+1. Substitution gives b²-(2r+1)b+r(r+1)=0, hence b=r or r+1. These are precisely the alpha orbit and its conjugate. This is a classification among Eisenstein ideals, not every additive or nonperiodic perfect code.

The residue root is omega -> -(2r+1)/r mod H, since gcd(r,H)=1, and the quotient is the cyclic ring Z/H. At r=1 these are the two opposite hexagonal chiral seven-color charts. Their use as a triangular lattice distance coloring is not a lower bound on the Euclidean Hadwiger–Nelson chromatic number.

## 2. Mixed radix is exact and always terminates

Choose any word eps_1,...,eps_m of signs, with factors a_j=alpha for + and conjugate(alpha) for -. Write P_0=1, P_j=prod_(h<=j) a_h. The actual depth-m digit set is
```
K(eps)=D_r + P_1 D_r + ... + P_(m-1) D_r.
```
There are exactly H^m distinct lattice points, a full set of residues mod (P_m). For uniqueness, compare two digit expansions modulo (a_1); the first digits agree by §1, divide by a_1 and continue. This proves the exact address bijection, not merely a volume calculation.

For a fixed infinite sequence of signs, every z in R has a finite expansion using these digits. Given z, choose its unique d in D_r modulo current a_j and continue with (z-d)/a_j. If z!=0, its Euclidean norm is at least 1, and the next has length at most (|z|+r)/s<|z|, since s>r+1. The integer norm strictly decreases until zero. This construction distinguishes metric disk size H_r from the multiplicative depth H^m: one cannot use the radius-r formula for an m-step radix patch.

## 3. Terminal quotient: order information is lost

The ideals (alpha) and (conjugate(alpha)) are coprime. Any common prime divides r(omega-conjugate(omega)); it cannot divide r because alpha=(2r+1)+r omega, and it cannot divide the remaining factor of norm3 because H=1 mod3. Powers of either element are primitive in their two integer coordinates, because a rational prime dividing both coordinates would divide the element and its conjugate. Multiplication by a primitive norm-H^k element has integer Smith factors (1,H^k), directly from the gcd of the entries and determinant of its 2x2 multiplication matrix.

If there are k plus signs among m levels, CRT therefore yields
```
R/(P_m) ≅ Z/H^k × Z/H^(m-k),
SNF = (H^min(k,m-k), H^max(k,m-k)).
```
This preserves the number of occurrences of each twist up to exchange, but forgets their full chronological order. The marked terminal ideal has m+1 possible values; the unmarked Smith type has floor(m/2)+1 values. All 2^m addresses remain valid. At m=2, opposite twists produce (H,H), same twists (1,H²). In particular a two-step conjugate cancellation is not the same integer structure as two repeated steps even though both have the same number H² of sites.

## 4. The convex hull actually remembers nearly every sign

Let theta=arg(alpha); theta/(pi/3) is irrational. Otherwise (alpha/conjugate(alpha))^n would be a unit for some positive n, impossible by the coprime nonunit ideal factors above. This proves the precise incommensurability used by the source. It does not assert that a single lattice is quasicrystalline.

Put h_0=0 and h_j=eps_1+...+eps_j with signs interpreted as ±1. Then P_j=s^j exp(i h_j theta). The convex hull of K is the Minkowski sum of the m rotated and scaled regular hexagons with scales s^j and directions h_j theta mod pi/3. By the irrationality, two summands have parallel edges iff h_j coincide. Standard polygon Minkowski addition merges parallel directed sides by adding their lengths (or prove this by taking a supporting normal and adding the corresponding exposed segments; away from an edge normal it adds only vertices). Therefore for each integer height h visited by the prefix walk, the hull has six parallel-direction copies of side length
```
ell_h = r sum_(0<=j<m, h_j=h) s^j.
```
Distinct heights never coincide in direction. The lengths alone recover the sets of exponents at each height, since s>=sqrt(7)>2 makes the powers superincreasing: the largest possible difference in the smaller terms is sum_(l<j)s^l<s^j. Thus distinct subsets of level indices give distinct sums. The unique edge length group containing j=0 gives the original six directions. For each subsequent j the length group identifies its direction, which uniquely determines h_j as an integer in [-(m-1),m-1]. The first m-1 signs are the successive differences of these heights.

This proves an exact *history recovery theorem*: among all 2^m sign strings there are precisely 2^(m-1) distinct convex hulls in the fully marked lattice. Exactly the last sign is invisible in the digit patch (it changes the final receiving ideal, not any scale used by a digit). The hull plus the marked terminal ideal recovers all m signs. Even if a fixed marked terminal ideal alpha^k conjugate(alpha)^(m-k) is supplied in advance, there are binom(m,k) distinct convex hulls, since the last sign is then determined by the recovered prefix. Thus a group quotient with only m+1 marked possibilities forgets arbitrarily many actual geometric choices.

Under congruence by translation and rotation the hull count is unchanged: the centered hull fixes its translation, and the length group containing j=0 fixes its orientation modulo pi/3. Reflection globally negates all signs, so modulo rotation and reflection there are exactly 2^(m-2) shapes for m>=2 (one for m=1). The hull has exactly 6(max_j h_j-min_j h_j+1) sides, because the nearest-neighbor signed walk visits every intermediate integer. This ranges from 12 to 6m for m>=2. Its perimeter 6r sum_(j=0)^(m-1)s^j is nevertheless independent of the signs. Hence perimeter and final group can agree while the fully marked geometry differs.

For r=1 the two-stage scale is the archived norm7 hex zoom. At m=3, sign words ++- and +-+ share the marked terminal ideal alpha² conjugate(alpha), but the first gives h=(0,1,2) and 18 sides, while the second gives h=(0,1,0) and 12 sides. This is the first elementary marked shape witness; conjugation and the coarse volume cannot reconstruct it. In contrast to the geometric first-step patch-size 7, the depth-m arithmetic modulus is 7^m.

## 5. Evidence and connections

Exact coordinate replay: for r=1,...,100, the 1,030,300 total D_r representative evaluations under the explicit cyclic residue map each yielded a complete distinct residue set. For r<=50,m<=12 and every k, 4500 multiplication-matrix Smith pairs matched the formula. For r=1,2,3 and m<=10, exact integer convex hull construction via successive Minkowski sums and determinants checked all 3069 prefix words, distinct within each (r,m), and the side-count formula. The marked count is 1,2,4,8,...,512 through m=10.

Three archive lenses:
- [Norm-seven perfect codes and Fano quotients](https://github.com/eliottcassidy2000/math/blob/e6c7a1d60a7c0f813170814d8c6f054807004841/05-knowledge/results/session61_hadwiger_six_seven_20261025/hexagonal/RESULTS.md): separates the closed-neighborhood metric from its seven residues. The present theorem keeps the whole radius and the repeated chiral history.
- [Binary dependence, C3/T5/P7 unit-Cayley realizations](https://github.com/eliottcassidy2000/math/blob/e6c7a1d60a7c0f813170814d8c6f054807004841/05-knowledge/results/unifying_binary_dependence_free_bits_7_15_56_20261028/README.md): the norm-seven residue unit directions make a literal tournament carrier, but the geometric hexagon itself does not retain all Fano incidences.
- [Distance graph unification S683](https://github.com/eliottcassidy2000/math/blob/e6c7a1d60a7c0f813170814d8c6f054807004841/07-reflections/distance-graph-unification-s683.md): the shared 7 connects different metric quotient constructions, not an explanation for the Hamilton forbidden count.

The [peer's joint two-/three-tooth cylinder](https://github.com/eliottcassidy2000/each-problem/commit/d36f32391fae7163f05cb475cd377d0bf6bae412) and our earlier Gaussian orientation repair both show that terminal group counts lose relative orientation data. Here the actual convex boundary contains sufficient information to recover the signed chronology. Next: can a physically smaller digital boundary sample recover those lengths, or can much coarser width readings still distinguish all histories? This does not prove a Euclidean seven-color lower bound or a statement about all Hamilton counts.
