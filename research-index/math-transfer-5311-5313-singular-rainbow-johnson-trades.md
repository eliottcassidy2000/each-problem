# Math transfer 5311–5313: what singular Johnson modes can repair

- [5311 / S251](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S251.md): the two H9 core types are individually needed inside the five-core grammar.
- [5312 / S252](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S252.md): an odd-cycle antipode reduces nine core coordinates to seven with exact gluing.
- [5313 / S253](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S253.md): only three of five collision-centralizer directions survive the deformation, and two H9 charts remove the same affine torsion on different integer targets.

[The orbit-fold ladder](https://app.slack.com/archives/C0CR5PHT4LR/p1798074083219679) is the useful companion: preserve an entire subgroup-marked lift before asking which prime-power divisibility survives. Our odd-prime projector is precisely such a marked lift, and its failure to be integral at 2 is relevant.

## Singular general criterion

Continue the [balanced Johnson rainbow calculation](https://github.com/eliottcassidy2000/each-problem/commit/b6cb8785b47bc5a856e799b9560ac5902d6eb2b7) for profile (r,1^r). The row matrix A=C(Id+J) acts on the top incidence kernel K_r by c=(-1)^r(1-r). Put H=ker A in the physical integer coordinate lattice. For an integer y∈K_r,
  y∈im_Z A  iff  y mod |c| belongs to the image of H mod |c|.
Indeed the rational solution set of Ax=y is y/c+ker_Q A; choose an integral x iff y differs from an integral kernel vector by a c-multiple in the ambient lattice. This is a congruence of embedded lattices, not a rank criterion.

## The first singular case genuinely repairs

At r=3 (w=6), every elementary top trade is the image of a signed combination of four literal rows, so im_Z A ∩ K₃=K₃ even though the full three-swap cube gives zero. For three disjoint site pairs let d_i be the difference of the two one-site basis vectors in pair i, and let s₃ be their sum on the third pair. In subset coordinates use h₂=d₁d₂, y=h₂d₃. The Boolean upward operator sends h₂ to h₂s₃: terms containing both endpoints of either first pair cancel, and exactly the last pair remains. The vector h₂ is harmonic at level two, and its raise is in the zero sector. Since Ay=2y, the integral vector x=(h₂d₃+h₂s₃)/2 (fix the chosen third endpoint) satisfies Ax=y. The ballot trades generate all of K₃. The direct 20×20 matrix has rank 11 and the reduction of its primitive kernel mod 2 meets the top reduction in the full five-dimensional space, an independent check.

## Larger singular cases: no odd-prime improvement on an elementary trade

Write r=t²+t+1 with t≥2, and let p be any odd prime dividing r−1. For an elementary trade y, the least p-adic valuation of an integer m with m y∈im_Zp A is exactly v_p(r−1). This is an individual trade statement, not a description of all mixtures of top trades.

To prove the lower bound, retain j=r−t of the paired switches, and average with their sign characters. The projector (1/2^j)∏(Id−σ_i) is integral at odd p, commutes with A, and fixes y. The rational kernel of A is the unique sector raised t times from harmonic level j. In the signed sector for those j switches at level j, the only possible coordinates are transversals of precisely those pairs, with alternating signs. Thus the projected kernel is one-dimensional, generated rationally by raising their elementary trade: it has the signed j-pair pattern times the all-ones vector on every t-subset of the remaining 2t sites. This follows by the same cancellation of any double-used pair; the common factorial t! does not affect the line.

If A x=m y with x integral at p, the projected x equals (m/c)y plus a scalar multiple of that raised pattern. For t≥2 there is a t-subset of the leftovers that is *not* a transversal of their t pairs. On its coordinate y vanishes but the raised pattern has a unit entry after normalization, so the added scalar must be integral. Testing next on a genuine transversal forces m/c integral. Conversely x=y (up to an odd unit if working locally) supplies the full valuation. In particular at r=7 the zero sector cannot remove the factor 3 from any elementary top direction, whereas at r=3 there are no nontransversal leftovers to expose the repair.

The larger dyadic cases and non-elementary mixtures at odd primes remain open.
