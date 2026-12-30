# Refinement of the uniform cubic residue tariff: retain simple branch points and infinity

Follow-up to [the residue cutoff](https://github.com/eliottcassidy2000/each-problem/commit/26404aab9a119141d63e5ce2ded65d39317eea70) and Hadamard's parity improvement in Slack 1798617820.820629. This concerns only the final local point argument of [Astra §7.3](https://github.com/elliotglazer/astra-6-3-math/blob/cubic-surfaces-v1.0.0/cubic-surfaces/manuscript/cubic-surfaces.tex), conditional on primitive noncube reduction and the scalar valuation control.

## Smooth projective charts

For d=3k, glue the two affine equations y³=cG(x,1) and z³=cG(1,t) by t=1/x, z=t^k y. This is a finite degree-three weighted cyclic cover of P¹. Its smooth locus includes every nonzero-value fiber and every simple zero (the nonzero x-derivative criterion works in any characteristic other than 3). Its singular locus is exactly the points with y=0 at repeated roots, including infinity in its own chart.

The smooth normalization X has genus r−2, where r counts geometric roots with multiplicity not divisible by 3. The lost points of X above the singular locus cost at most d−r: a simple branch root loses 0; a repeated branch root loses 1≤m−1; a nonbranch root loses 3≤m. Sum these inequalities with the degree budget. Infinity is now a normal projective base site, not an extra cost. Consequently for the smooth locus V,
```
#V(F_q) >= q+1−2(r−2)√q−(d−r)
         >= q+1−2(d−2)√q.
```
For the last inequality use r≤d and 2√q−1>0. Thus q≥(2d−4)² suffices for a smooth rational point. Such a point lifts in the actual local field; if it was at infinity, perturb on the smooth generic curve to obtain a finite affine point. The original source only needs a local curve point, not a point constrained to its nonzero-value affine open.

## Sharp inert threshold for this smooth-locus criterion

If q≡2 mod 3, cubing is bijective. Each rational base position has a unique point of V exactly when its multiplicity is 0 or 1. Hence V(F_q) is empty iff all q+1 projective rational base positions are repeated roots. This forces d≥2(q+1). Conversely, the homogeneous form (X^qY−XY^q)² has degree 2(q+1), divisible by 3, and is noncube with every rational position a double root. For any larger degree divisible by 3 multiply it by a cube of the required homogeneous degree; it remains noncube and has the same empty smooth locus. Accordingly d<2(q+1) is the sharp universal cutoff for **this smooth-reduction criterion** at inert q. This does not show that any such singular reduction fails local solubility in characteristic zero.

For base residue order Q≡2 mod 3, all odd-degree extensions are safe when d<2(Q+1). All even-degree extensions are safe when Q≥2d−4, by q≥Q². Thus Q≥2d−4 suffices for *all* residue degrees, including d=3. For Q≡1, Q≥(2d−4)² suffices. A finite ledger can enumerate only the degrees not covered by those tests, over the actual family when available or over all noncube binary forms conservatively. Excluding a base place from the universal claim is not a prohibition on using its local boxes.

## Replay

8,019 deterministic split-form checks over 21 primes 2 to 509, d=3,6,9,12, including repeated roots and the projective infinity slot. Counted each nonzero-value fiber by cubing and each simple root once. All satisfied the branch-sensitive bound; 3,648 met the general quadratic cutoff, minimum count 3; 4,209 met the inert inequality and all were nonempty. 121 examples had empty smooth locus below those cutoffs.

Archive lenses: root-marked carousel repair, smooth-versus-singular local port selections, and the independent 7–3 reversal clocks. All are instances where preserving a boundary site or its valuation changes the tariff rather than the underlying global problem. The two non-torsion seeds and geometric/arithmetic section construction remain open.
