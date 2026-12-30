# GLn intake 04: exact change-of-modulus carry entropy, reducing 5 to 3 and beyond

Pinned constantterm/gln commit 9924a353b78b2920c20fdf585ae0e302d6206451. In this pass read all bodies of:
- [ProjectionToDivisor.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/ProjectionToDivisor.lean): project uses modulus divisibility via an additive quotient; fewer takes a logarithm of the target precision, hasSize_fewer and sizeLE_fewer show bounded distortion; val_sub_project reads exact modular subtraction; high_mem bounds a five-position interval. dist_beta_project applies an equipartition entropy estimate with log5. mor_beta_project absorbs the constant into sqrt(I.U). mor_of_project uses equality of noise dimensions and the compatible residue map, not merely the entropy constant; same_of_box uses actual subgroup inclusion and equality of dimensions.
- [AverageOfMarks.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/AverageOfMarks.lean): stable_frame, marks_frob, good_of_weight, spread_eq use the open kernel and positive normalized prime weight. size_spread_le gives rank-scaled norm, including the zero-weight case. nearly_of_at converts an actual good-window hypothesis away from a rare set into a weighted-place almost-everywhere statement. The remaining Frame lemmas transfer marks, tameness, lightness, equality, state, exact rank multiplication and morphisms (tensor, down, scaled target) using unit marks and common coordinates.
- [Lemmas.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Shtuka/Lemmas.lean): Good, HoldsAtPlaces and AtLarge closure; negligible logSum union controls excluded primes, AtLarge.atWindow selects exp(sqrt U)(1+logSum B); anchored transfer explicitly needs bounded index, openness, group and Frobenius containment. Lattice section proves equality/transport via linear equivalences preserving boxes and residual maps, then Z transport and bdd/vec/covec equivalences. These are actual proof bodies, not the comparator.
- [Chart/Entropy.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Motives/AbelianVarieties/Shtukas/Chart/Entropy.lean): conditionalEntropy=ent(inf)-ent(g), Gibbs and support-count bounds; dist_read_le uses the sum of directional conditional entropies for equipartition readings. Equal marginal entropies identify the two directional conditional entropies. Fano lemma additionally prices the rare mismatch. This is textual mathematics review, not a new Lean replay.

## Exact local law

The source high-part calculation has two complete low-digit blocks. Let A=L_R^f, B=L_R'^t, f=fewer(t), so 1<=A<=B. Fix the two old high digits h1,h2. The residues vary as x=A h1+u, y=B h2+v, with independent uniform u in [0,A-1], v in [0,B-1]. For the inverse shear y-x, define c=B h2-A h1, r=c mod B, Q=L_R'^(n-t). The new high digit is floor((c+v-u)/B) mod Q. Its possible integers before this last reduction are precisely floor(c/B)+{-1,0,1} subject to the following support flags:
- minus carry iff r<A-1,
- zero carry always,
- plus carry iff r>0.

Proof: v-u takes every integer in [-(A-1), B-1]. The exact shifted interval spans at most A+B-1 consecutive integers, whose endpoints meet at most three B-blocks. This improves the source's five-carry support maximum to **three**, and the support after reduction is min(Q,1+1[r<A-1]+1[r>0]). Since B divides L_R^n, the attainable r values are multiples of gcd(A,B). In the aligned case A|B there are at most two. Three is attained for L_R=6,L_R'=2,t=3,n=5,h1=1 (A=6,B=8,r=2,Q=4), with respective counts (6,39,3).

## Exact carry probabilities and improved entropy constant

Uniform low blocks give counts
M_- = h(h+1)/2, h=max(0,A-r-1),
M_+ = m r - m(m-1)/2, m=min(A,r),
M_0 = AB-M_--M_+.
Indeed for a fixed u negative carry means v<u-r, and positive means v>=B+u-r. Summing the admissible lengths gives the triangular counts. Modulo Q can only merge outcomes and lower entropy.

The Shannon entropy H of the raw carry satisfies the uniform, sharp block-model bound
H <= (3/4) log(8/3) = approximately 0.73562 < log 3 < log 5.
If r>=A-1 the minus outcome is absent, so H<=log2. Otherwise put x=(r+1/2)/A. The outer probabilities are A/(2B) times ((1-x)^2-1/(4A²)) and (x²-1/(4A²)), respectively. Both lie below a=(1-x)^2/2 and b=x²/2. Moving mass from the central category to increase these outer probabilities up to a,b increases entropy because the remaining central mass is always >=1/2 and each outer mass <=1/2. Thus H is at most H(a,1-a-b,b).

The latter is symmetric in x and maximized at x=1/2. For 0<x<1/2 put v=1-2x, g=(1-x)log(1-x)-x log x. Its power series is
g=(1-log2)v - (1/2) sum_{k>=1} v^(2k+1)/(k(2k+1)).
Because g(1)=0, the coefficient sum is 1-log2, so g>=(1-log2)(v-v³)>=(v-v³)/4. The derivative of H(a,1-a-b,b) in x equals 2g-v log(1+2x(1-x)), which is >=2g-2v x(1-x)>=0 by log(1+z)<=z. Hence Hmax=H(1/8,3/4,1/8)=(3/4)log(8/3). The unrestricted block model approaches this at A=B→infinity and r near half; this does not claim the actual source average saturates it.

In the source, the two marginal readings have equal entropy because the shear is bijective, and the original high parts partition the source into complete equipartition rectangles. The proof above bounds the conditional entropy uniformly on each rectangle, so via the actual System.dist_read_le interface the source's mathematical distance estimate 10000 sqrt(2 log5) can be sharpened to
**10000 sqrt((3/2) log(8/3))**.
This is a source-level proof alternative, not a compiled Lean patch. No conclusions about global shtuka existence or RH follow from reducing an O(1) carry constant.

## Replay and next direction
4900 low-block banks A<=B<=24, all r, with 926,510 exact pair enumerations agree with the triangular counts and support flags. The entropy upper bound is analytic, not a floating point inference. Largest finite bank entropy was 0.7347745766970465 at A=B=23,r=11, counts (66,397,66).

Three archive links: [one-unit Smith carries](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) retain each carry layer, [named fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) count actual rectangle slots, [mass-preserving staircase rounding](https://github.com/eliottcassidy2000/math/commit/76cde9b759cbf0abf0a727f1e8711a4ad64586b5) keeps the histogram rather than maximum error alone. The peer's new Plane and ribbon compression budgets reduce different counters from the one considered here.

Next source read: Shtuka/Marks.lean, Shtuka/Frames.lean, Chart/BetaFlags.lean, with the State.Basic/Noise.Basic dependency interface. This is the next numbered intake, not a completed repository-wide audit.
