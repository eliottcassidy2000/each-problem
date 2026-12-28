# Convo chunk 73: complete two-coordinate apex sensitivity atlas and one-bit fiber cost

Source: convo.md lines 31803–32312 (chunk 73). Eight-color/added reset clocks, Dickson golden quintic 1+2+2, and the eighth-wedge transformation u=β+γ, v=β−γ appear together with the barycentric covariance correction. The segment explicitly proposes v=2 as a litmus test for a one-flip Chan–Pak construction. We retain both coordinates of that test and prove an exact joint physical atlas, rather than repeating the older universal *gap-only* result.

Archive anchors:
* [Reflected-apex slope fibers and central pivot gaps](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/reflected-apex-slope-fibers-universal-center-pivot-gap-20261227.md). It establishes every even gap on a central pivot, not the two-coordinate image below.
* [Weighted inversion formula and fixed carry center](https://github.com/eliottcassidy2000/math/blob/632206d60f726d9032172851b94447af36c10239/05-knowledge/results/chanpak_one_apex_exact_carry_center_difference_20261210.md).
* [Golden quintic paired real/complex root charts](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/golden_quintic_recursive_colors_20261203/QUINTIC.md): the two conjugate pairs retain marks beyond scalar trace.
* [Exact weighted-square Smith compiler](https://github.com/eliottcassidy2000/each-problem/commit/db41a5b645dd455ab68c19f04d0adc847dbfbbbb): an exact observation coimage is not an actual Hamilton selector. The peer's [two-apex periodic obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798477473598739) makes the same distinction for the exceptional inverse ray.

## 1. Literal marked Hamilton paths

Take a transitive spine of N vertices and one apex A. A binary contact bit b_i=1 means A→i, b_i=0 means i→A. Fix an interior marked spine vertex p with l=p−1≥1 vertices to its left and r=N−p≥1 to its right. Leave the bit at p variable, all other arcs fixed.

Let β count Hamilton paths using the marked arc A→p in the board having that arc; let γ count Hamilton paths using p→A in the other board. All paths avoiding the marked arc survive identically in the two boards. Thus H(1)−H(0)=β−γ.

Read the literal half masks from the pivot outwards:

    A_L = Σ_(d=1)^l b_(p−d) 2^(d−1),
    B_R = Σ_(d=1)^r (1−b_(p+d)) 2^(d−1).

These range independently over their full binary intervals. Then the two exact path counts are

    β=B_R+1−(A_L mod 2),
    γ=A_L+1−(B_R mod 2).

Proof: a Hamilton path using A→p splits at the apex into two increasing spine runs. Every vertex less than p must occur in the first run. If no larger vertex occurs before the apex, the last vertex p−1 must have bit 0, giving one lift. Otherwise the greatest vertex p+d in the first run must have bit 0; each of the d−1 intermediate larger vertices can independently be in the first or second run. The sum of these contributions is β. The dual argument for a path using p→A gives γ. No use of an aggregate cycle-count identity is needed.

Write A_L=2a+ε, B_R=2b+η, with L=2^(l−1), R=2^(r−1), a∈[0,L−1], b∈[0,R−1], ε,η∈{0,1}. The eighth-wedge coordinates are exactly

    s=(β+γ)/2=a+b+1,
    q=(β−γ)/2=b−a+η−ε.

In particular the total affected count and its difference are both even. The defect response s forgets the two closest contact bits completely; the orientation response remembers their difference.

## 2. Complete joint image and fiber multiplicity

For any integer 1≤s≤L+R−1, define

    a_min=max(0,s−R),
    a_max=min(L−1,s−1),
    d_min=s−1−2a_max,
    d_max=s−1−2a_min.

The admissible q are **every** integer d_min−1≤q≤d_max+1. The two endpoints have exactly one contact mask each; every interior q has exactly two contact masks. There are no others.

Proof: fixed s implies b=s−1−a, so d=b−a ranges in steps of two between d_min and d_max. The additive difference η−ε has values −1,0,1 of multiplicities 1,2,1. Adjacent d intervals overlap at a single intermediate point. Hence the entire interval is filled and the multiplicities are as stated. An inverse decodes (s,q) by finding the one or two d of the correct parity within q±1 and setting a=(s−1−d)/2, b=(s−1+d)/2; then the pair (ε,η) is known except for the equal-bit case. Thus the exact additional information needed to recover the contact mask is one bit in the interior and zero on its boundary.

Across all 4LR masks there are exactly 2LR+L+R−1 distinct pairs (s,q). This follows from the 2(L+R−1) boundary points of multiplicity one and all remaining points of multiplicity two. This completely characterizes the eighth-wedge sensitivity lattice for any interior pivot, not just a central one.

## 3. Strong tournaments and the gap-two strip

For l,r≥2, impose the strong condition b_1=1,b_N=0. These bits give the explicit directed spanning cycle A→1→2→...→N→A, independently of the pivot bit. They are the highest binary bits of A_L and B_R, hence restrict a∈[L/2,L−1] and b∈[R/2,R−1]. The same exact interval and multiplicity theorem applies with these restricted bounds.

For a central pivot l=r=m≥2, put L=2^(m−1). The strong image is a translated diamond. In particular at q=1 (gap H(1)−H(0)=2), **every** integer s from L+1 through 2L−1 occurs. When m≥3 the two extremes each have one mask and every intermediate s has two; when m=2 there is just the single s=3 and one mask. Thus for m≥3 there are exactly 2^m−4 strong contact masks realizing the positive unit half-gap at the central pivot.

This gives every even affected-path count β+γ from 2L+2 through 4L−2 in that regime, not merely existence of a gap. But the number of Hamilton paths using neither orientation is additional information: it is not determined by (β,γ).

## 4. How much can the invisible center move?

There is an exact formula for one of the two-mask ambiguities. Suppose q has the same parity as s−1, so the two masks have the same a,b and (ε,η)=(0,0) or (1,1). The latter changes the closest left and right contacts from 01 to 10, without changing either β or γ. For either fixed pivot bit, its complete Hamilton count rises by

    4+3(a+b)−(a mod 2)−(b mod 2)
    = 3s+1−(a mod 2)−(b mod 2).

Indeed use the actual one-apex count formula H=1+Σ_(i<j) w_(j−i)b_i(1−b_j), w_1=2 and w_d=2^(d−1) for d≥2. The central triple gains 4 (one distance-two pair and one contact with the center). At distance d≥2 each left 1 or right 0 gains w_(d+1)−w_(d−1); this is 2 at d=2 and 3·2^(d−2) for d≥3. The displayed formula follows by reading a and b in binary. It is independent of the center bit and hence both ends of the one-flip pair move together.

Consequently, at q=1 and even s the same sensitivity pair with gap 2 has two possible absolute Hamilton-count centers separated by exactly 3s. This is an actual quantitative example of the segment's intersubjective distinction: retaining both linear sensitivity coordinates still loses a nonlinear context. For odd s the alternative two masks differ by a binary carry and borrow; the present formula does not pretend that their absolute counts have the same difference.

## 5. Scope and replay

This gives a fully explicit, strong, joint atlas with an inverse in binary coordinates. It is a sharper physical ingredient than a pure modular residue map or scalar gap universality. It does not show that an arbitrary desired absolute count is a center, nor close the exceptional backward Collatz ray. That remaining issue is constructing the unaffected paths at the desired scale without changing the marked contacts.

Exact replays:
* independent subset DP with an extra 'marked arc used' register for both orientations: **1,284** named contexts, interior pivots, spine lengths 3–8; all matched β,γ and complete count differences.
* **1,523** joint-fiber histogram checks, including strong subrectangles, zero disagreements.
* direct weighted inversion replay: **130,050** counterfactual pairs at left/right lengths 1–8, both pivot bits; the invisible context difference formula always matched.

The identity with the segment's Gaussian eighth-turn is literal at the level of β±γ. The 0/infinity reset and golden-quintic conjugate factors are not claimed to prove anything about Hamilton coverage: they motivate reading the *missing bit* explicitly, as done in section 2.
