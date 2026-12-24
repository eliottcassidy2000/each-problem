# S6086 — all balanced isolated-contact faces and the pure-power deficit

**Proved, all orders.** Fix highest isolated apex contact x and free to add any set S of isolated positive exponents strictly below x, all mutually at distance≥2 and at distance≥2 from x. Suppose their individual signed changes relative to the singleton x sum to zero. Then S is invariant under reflection t↦x−1−t. Moreover the total deficit, relative to 1+2^x, is a positive pure power of two **if and only if exactly one reflected pair is added, and no fixed central contact**. Thus the archived two-contact opposite-change face is the unique pure-power-deficit mechanism in the whole balanced isolated-contact subclass, not just among triples.

Source: [November 22 three apex contacts and Wieferich seams](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_perfect_wieferich_seams_20261122/PROOF.md).

## Exact balance and deficit

The archived isolated contact formula gives individual changes 2^t−2^(x−t−1). Their sum is zero iff the two sets of binary exponents agree, by uniqueness of binary expansion. Reflection therefore pairs all added contacts except possibly the single fixed point m=(x−1)/2 (when integral).

Let z_1<⋯<z_r be the lower contacts of the reflected pairs, with successive gaps≥2. Let w=z_r−z_1 and e=x−2−2z_r; isolation between the nearest opposite shores gives e≥1. The deficit after adding all contacts is
D=2^(x−2)(Σ_i 2^(−z_i))² + Σ_(i<j) 2^(z_j−z_i) + c Σ_i 2^(m−z_i),
where c=1 if the central fixed contact is present, otherwise 0 (last term absent when m nonintegral).
The first term accounts for all pairs across opposite shores including mirror partners; the second for both same-shore pairs; the third for the two center-to-pair edges. This is an exact nonnegative integer expression. If r=0 the deficit is zero (whether the center is present or not).

## Sharp binary leading scale

For r≥1 put P=2^(e+2w)=2^(x−2−2z_1). The first term is at least P, strictly greater if r≥2. For r≥2, geometric gap≥2 yields Σ_i 2^(−(z_i−z_1))<4/3, so the first term is <16P/9. For the same-shore term, bound by the product of the two geometric edge sums: Σ_(i<j)2^(z_j−z_i)<(16/9)2^w. Since w≥2 and e≥1, divided by P this is <2/9. With no center, D<2P.

If the center is present, nearest lower contact lies at least two below m, so d=m−z_1≥w+2≥4 and e≥3. The same-shore contribution divided by P is now <(16/9)2^(−e−w)≤1/18. The center contribution divided by P is <(4/3)2^(1−d)≤1/6. Together with 16/9 their sum is at most two, with strict bounds. Thus always P<D<2P for r≥2. If r=1 and center present, D=2^(2d−1)+2^d=P+2^d, with d≥2, strictly between P and 2P. If r=1 without center, D=P exactly. This proves the classification.

## Replay and frontier

Enumerated all 46,367 isolated positive added-contact subsets for x=1..22. Exactly 607 are balanced (including empty sets), and exactly 90 have positive power-of-two deficit, each a single reflected pair. Direct replay: recursively include or omit t=1,...,x−2, skipping the next index after inclusion. Compute signed sum over t and pair deficit over u<t; test that zero signed sum iff reflection closes the set and that positive power-of-two deficit iff balanced set has size two.

This uses three source hooks: the Mersenne mantissa one-block divisor criterion, the first repeated Wieferich width, and the Fermat-number product on even gaps. Littlewood's [rank-one reset language](https://github.com/eliottcassidy2000/each-problem/commit/840006001dd3625e39e412d1e5d47ca41aa52206) likewise exposes new word factors outside a proposed minimal family; here all additional balanced isolated contacts are proved unable to realize the same one-bit defect. A nonbalanced or adjacent-contact construction, a different core, or an integer target not of this form is not ruled out. No Fermat-prime cutoff or Chan–Pak proof follows.
