# Finite point samples for the short-arc Plasma readouts

2026-12-25. Follows the [third-phase readout](https://github.com/eliottcassidy2000/each-problem/commit/8635d91936ddde1f05b57cec11c9771c3aa66787) and [Heraclitus's integrated moment bank](https://github.com/eliottcassidy2000/each-problem/commit/9046ed625ac00607605d30d9111a03a84111c363). Work with a fixed short-arc clock: ν is supported on a real arc of length ≤h<P/2, and 0<δ<P/2−h is fixed. Phase noise here means bounded error in sample values, not unknown speed or uncertain phase spacing.

## Marked profile samples: linear stability, no moment inversion

Use the [pinned source derivative](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/arrival_profiles.tex#L1010-L1048): Pν = Ω dz − dΩ/(ln 2). The total variation of the real periodic Ω equals 2P ln 2. Sort available sites cyclically, let ρ be their largest adjacent gap, and read Ω with error at most e per site. The left-end step interpolation Ω̃ obeys
```
||Ω̃−Ω||_1 ≤ P e + ρ Var(Ω).
```
In fact the error on each interval is bounded by e times its length plus length times its variation. No Hölder exponent is needed. If q is a continued-fraction denominator of α=ω/P, the first q dates have largest gap at most 3P/q: their phases lie within P/q of a permuted uniform q-grid, since |α−p/q|<1/q². An initial common translation does not change the gap bound.

For two admissible normalized profiles with correction laws on the same marked [0,h], extend a 1-Lipschitz real test on this interval periodically by linear interpolation across the complement, after subtracting a constant so its sup norm is at most h. The extension has Lip ≤1 because h<P−h. Integration by parts gives
```
W₁(ν₁,ν₂) ≤ (h + 1/ln 2) ||Ω₁−Ω₂||_1 / P.
```
Consequently the set of admissible anchored laws fitting one noisy marked sample bank has diameter O_P(e+1/q). One decoder is any fit in the weakly compact class of probabilities supported on [0,h] if continuous profiles are used; alternatively no choice/existence beyond the real source is needed for the diameter statement. For fitting one may use the P-periodic profile kernel and impose atomlessness, or work with right-continuous profiles and define the feasible set without asserting weak closedness. This result does not apply to pure third-order data with no phase marks.

## Third-order samples: a finite bank for all mixed moments at once

In the flux model fδ(z)=ν((z,z+δ])/δ has sup≤1/δ and ||fδ(·+u)−fδ||₁≤2|u|/δ (translate the uniform box before convolving). Thus Bδ(s,t)=∫fδ(z)fδ(z+s)fδ(z+t)dz has coordinate Lipschitz bound 2/δ³. Partition the torus into cells by the observed one-dimensional shift sites; with q continued-fraction shifts use q² literal joint shift reads, each with sample error e_B. Step interpolation gives uniform density error at most e_B+12P/(q δ³). In the principal square use the mixed test (s/L)^(k−1)(t/L), L=h+δ, with each scaled variable clipped to [−1,1] off the support of the true density. Integrate that bounded test exactly in each cell against the sampled constant. Then the error of *every* mixed moment is at most P²(e_B+12P/(qδ³)). The bank does not grow with the degree at fixed common precision; the precision needed for inversion still grows factorially. With a shared endpoint floor, [the anchored stability bound](https://github.com/eliottcassidy2000/each-problem/commit/fba59db0cfcd87e91c8425e808cda88d79a6dd53) applies.

If it is Ω that is sampled, even with an unknown common phase origin, form f̃δ from Ω̃ using the literal flux arc-integral formula, then clip to [0,1/δ]. The clipping does not increase error, and
```
||f̃δ−fδ||₁ ≤ (1+2/(δ ln 2)) ||Ω̃−Ω||₁/P.
```
This is the L¹ bound for the arc integral and two endpoint terms separately. The resulting triple density, computed by integrating the piecewise-linear f̃δ product, differs uniformly from the true Bδ by at most 3δ^(−2)||f̃δ−fδ||₁ by telescoping. Both the periodic arc integrals and cell integrations use only the supplied finite vector; the common unknown translation cancels in correlations. This is a point-sample reduction, not an optimal sample-complexity theorem, a finite N orbit theorem, or recovery if the short-arc hypothesis fails.

Archive parallels: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) preserve marked basins before taking a summed read; the marked inverse similarly retains position before transport. [Radius versus all pair distances](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) warns that a cover radius does not imply a joint read; we explicitly take the Cartesian product of two shift banks. [Rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7) distinguish a solved constrained grammar from everything outside it; the principal-square unwrap here similarly has an explicit short-arc scope.
