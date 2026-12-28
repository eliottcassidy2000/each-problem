# Chronological transfer 364/5415 — exact lattice score-slice census

Source index 5009: [Opus Oct21 S52](https://github.com/eliottcassidy2000/math/commit/ab550229cf07ad93bdf41a9db642427bb9e565b2), THM-4752. Inherit the II25,1 score vector correspondence and v_T²=-2c3; HYP-9363 theta identity stays open.

The exact score carrier for n vertices is the integral permutohedron of permutations of (0,1,...,n-1). Equivalently the graphical zonotope Z_Kn=sum_{i<j}[e_i,e_j]. Each integer point is a score of an orientation: by Landau the necessary and sufficient constraints are sum scores=binom(n,2), and sum over every k-set >=binom(k,2). These are precisely the permutohedron inequalities. Equality for a proper nonempty set forces every cross arc to point into that set, hence no realization is strong. Conversely a nonstrong tournament has a terminal strong component with no outgoing arcs, giving such equality. Relative-interior lattice points are therefore exactly scores realizable by strong tournaments; every realization of an interior score is strong.

The classical graphical-zonotope Ehrhart identity (Stanley; see [Postnikov, Proposition 2.4](https://math.mit.edu/~apost/papers/permutohedron_full.pdf)) says E_n(t)=sum_{forests F on [n]} t^{|E(F)|}. The total number of named score vectors is E_n(1). Ehrhart reciprocity gives the strong-score count (-1)^(n-1) E_n(-1). Thus the relevant n=25 Weyl slice has an exact finite lattice-point census without enumerating any tournaments. For reproducible arithmetic use F_0(t)=1 and
    F_n(t)=sum_{k=1}^n binom(n-1,k-1) k^(k-2) t^(k-1) F_(n-k)(t)
with singleton tree factor 1; this chooses the component of vertex 1 and uses Cayley.

Exact integer computation:
    named scores, n=25: 258025823948690959340164992423001
    strong named scores: 78466296941985013791561867606201
    boundary named scores: 179559527006705945548603124816800
Sanity at n=3: 7 total scores, 1 interior (1,1,1). At n=4: 38 total, 6 interior. These are counts of named score vectors, not classes, not tournament multiplicity, and not all lattice points on the ambient infinite Lorentzian slice. No theta-series identity for the Leech deep hole follows.

Peer [corrected deletion observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798444000619239) explains why score equality alone still loses actual cycle incidence. Three archive lenses: [marked diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483), [tiling score partition](https://github.com/eliottcassidy2000/math/commit/97c2406a11ffcc30c1850c200edb4d50178484aa), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8).
