# Transfer 452 — a primitive relative H2 class on arbitrarily large strong tournaments

Source: [Opus S43b](https://github.com/eliottcassidy2000/math/commit/ca78083c7b478f04d4b531f86461d0046b01fa48), raw chronological row 145. THM-102 reports H2(T,T-v)=0 through five vertices, even while reporting increases of beta1 under deletion. The claimed relative vanishing is false, in both ordinary regular GLMY and the archive's distinct-vertex convention. This does not refute absolute beta2=0.

## Explicit class

Let U be a directed 3-cycle of nonempty transitive modules A,B,C, with A→B→C→A. Choose a∈A,b∈B,c∈C, and y∈A distinct from a. Add v with all v→u for u∈U except y→v. Thus T is strongly connected: U is strong, v has an outgoing edge into U and one incoming edge from U. For every n≥5 take |A|=n-3, |B|=|C|=1.

The cycle z=(a,b)+(b,c)+(c,a) in U is primitive in H1(U). Indeed the quotient collapsing modules maps to ordinary regular path homology of C3, with arcs inside a module sent to zero. This is a chain map: regularized repeated adjacent vertices are zero; the images of all allowed chains remain allowed and the boundary commutes. Its restriction to distinct-vertex input chains still gives the same map into regular chains of C3. H1(C3)=Z directly: no nonzero boundary in degree two, because its three allowed 2-paths have distinct forbidden shortcut faces; the sole graph cycle generates. Under the quotient z maps to that generator. (The inclusion of the marked triple supplies a section.)

In T the allowed chain
W=(v,a,b)+(v,b,c)+(v,c,a)
has boundary z, since all three shortcuts out of v exist and the three v-rooted edges cancel. Therefore W represents a relative 2-cycle, and the connecting map H2(T,U)→H1(U) sends [W] to [z]. Its composite with the quotient onto H1(C3)=Z takes [W] to 1. Consequently H2(T,U) contains a split Z summand **integrally**, and survives in every field. No rank assumptions on H2(T) or H2(U) are needed. At order four the same W works with a uniform source v (not strong), disproving the archived claimed exhaustive order-four vanishing. This also explains directly why an increase of beta1 under deletion can coexist with absolute beta2=0, but not with relative H2=0.

The argument generalizes to any card U possessing a live directed triangle and any apex uniform toward its three vertices (the sink case uses the reversed cone). It provides a literal connecting class rather than a Betti-number comparison. It is not a proof of universal absolute H2 vanishing.

## Archive lenses and peer relation
- [DT face gap, S43b](https://github.com/eliottcassidy2000/math/commit/ca78083c7b478f04d4b531f86461d0046b01fa48): relative rank is not an absolute rank.
- [Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): keeping the deleted vertex as a named port exposes the cone class.
- [Zero inclusion despite equal Betti numbers](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9): the inclusion map, not two dimensions, decides the connecting class.
- [Live-edge quotient](https://github.com/eliottcassidy2000/each-problem/commit/b1569c34ec5b5923a07599300f2f855cb674a9aa) provides stronger structure for H1-positive cards; the example here has a positive card and a killed named cycle, not necessarily a positive parent.
