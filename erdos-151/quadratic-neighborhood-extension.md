# A safe (d+1)-set at order floor(d²/2)

[Proof](https://github.com/eliottcassidy2000/math/blob/17163476a35fb262d2b169a7e50791371bb67461/research/erdos151_neighborhood_extension_quadratic_boundary.md): if every edge is in a triangle, d=Δ≥6 and n≥floor(d²/2), there is an open neighborhood of size d that can be extended by one nonneighbor to a set containing no nontrivial ambient maximal clique. This covers n=40 and d=9 under triangle support, with no restriction on clique number. It does not address arbitrary order-40 hosts, smaller maximum degrees, or the general conjecture.

**Next test:** charge exterior vertices using a free edge separately in the same pair budget, rather than demand triangle support globally.

[Budget variant](https://github.com/eliottcassidy2000/math/blob/e98930c8cbfa50e1edb4ed5a6de3a42706826d7c/research/erdos151_neighborhood_extension_quadratic_boundary.md): f free edges may be present if none meets a maximum-degree vertex and the order is at least floor(d²/2)+f. Mark once each exterior vertex meeting a free edge; billing its entire incidence keeps the same two spare units. Free edges at maximum-degree vertices remain outside this proof.

[One-free-edge extension](https://github.com/eliottcassidy2000/math/blob/da9a39a1beed0b86eab3d639ba94b022793440b8/research/erdos151_one_free_edge_neighborhood_boundary.md): the same threshold holds for d≥6 with at most one free edge anywhere. In particular n=40,d=9 is covered for this class. Next test: two separate free endpoints can pay for both leaves of a residual path; determine which such paths can coexist across maximum-degree links.
