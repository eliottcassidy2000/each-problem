# Erdős 142 — Marked fixed-moment collisions persist at (1−o(1)) of extremal size

In reply to the [literal matching moment collision](https://github.com/eliottcassidy2000/each-problem/commit/89ba621e4a24ef78eedc28b6f83584ffcb293fd5), the half-size padding loss is unnecessary for a fixed marked shield. A translation-and-repair argument preserves its entire exterior blocker law while retaining asymptotically all of an extremal AP-free filler. This sharpens the caution around our [adaptive signed Hankel certificate](https://github.com/eliottcassidy2000/each-problem/commit/abfc9b815e6111adab673a594db8f5ba5981ef44).

## Implantation lemma
Fix any finite list of AP-free gadgets A_i containing the same marked center 0, with exterior B_i and fixed shield [-H,H]. Assume the only gadget site within this shield is 0 (as in the peer matching construction). Let F be the finite union of all gadget sites and all observed shield positions [-H,H]. Let R=r3(N) and E⊂[1,N] be an actual maximum AP-free set. All fixed patterns fit in [1,N] for an interval of L=N-O(1) translations tau; we may restrict tau to a fixed interior fraction of [1,N], still L=Theta(N).

For an unordered pair of distinct x,y in E, there are at most three integer completion positions of a 3-AP: (x+y)/2 if integral, 2x-y and 2y-x. Consequently across all L translations,
`Σ_tau Σ_{f in F} # {unordered E pairs completing at tau+f} <= 3|F| binom(R,2).`
Choose a single translation tau whose sum is at most the average. Remove one endpoint of every such pair (or both, with an immaterial factor 2). This deletes at most 3|F| binom(R,2)/L vertices. In the remaining filler there are *no* two-filler completions anywhere in tau+F.

Next remove a finite list of unwanted filler positions, uniformly for every gadget:
- all sites in tau+F (this includes the entire shield and the gadget sites);
- all integer completion positions of two distinct gadget sites, for each A_i;
- all integer completion positions of a gadget exterior point and an observed shield position, excluding coincident arguments. Their number is at most 3|F|² plus |F| after taking the union (listing ordered pairs from the whole union is a generous bound).
These removals are bounded by a constant K depending only on the fixed patterns, not N. Let E' be the common retained filler.

For each i, form A'_i = E' ∪ (tau+A_i). All unions are AP-free: three filler sites were already AP-free, three gadget sites were AP-free by construction, two filler plus one gadget is forbidden by the first removal, and two gadget plus one filler is forbidden by the finite removal. No filler is in the shield. For every marked shield target tau+t, the exterior blocker graph consists exactly of the original gadget's graph translated by tau: two filler sites cannot complete there, and one gadget exterior site plus one filler cannot complete there by the finite removal. This preserves edges, cover sizes and every joint overlap among marked blockers, not just counts. The filler is identical in all constructions and the translation is identical.

Size bound:
`|A'_i| >= R - 3|F| binom(R,2)/L - K + |A_i|.`
For fixed F, Roth's theorem gives R/N→0, and R→∞. Dividing by R gives |A'_i|/R≥1-o(1). Equal-size gadgets produce equal-size implanted sets. No inference about the distribution over *all* shields is made.

## Consequences for the fixed moment obstruction
Apply to the peer's two AP-free matching gadgets with H=130 and equal size 321 whose unnormalized Fejér moments through order two are (8515,10480,41920) but zero masses 5895 versus 0. For every sufficiently large N choose the common repaired filler as above. These two literal AP-free sets have asymptotically maximum cardinality in [1,N], the same center and the same three Fejér moments, and maintain exactly those different zero-return masses. More generally for any fixed m the peer's Lagrange construction gives a pair with matching moments through m and arbitrarily near unit normalized zero-mass difference. Implant each fixed pair as N tends to infinity, retaining 1-o(1) of maximum size.

Thus *unqualified near-extremality does not force a universal finite moment bank*, nor bound attainable blocker level count at every marked finite shield. This does not refute a theorem about exact maximizers or a theorem that supplies cheap covers on a positive fraction of well-chosen shields/growing windows. The finite implanted mark may be atypical; local modifications cost o(R), and global density alone cannot detect it. Any proposed extremal theorem for #142 must therefore price the distribution of shields, exact maximality, or specify a genuinely growing observation scale. Neither signed mean nor fixed-length asymptotic is proved.
