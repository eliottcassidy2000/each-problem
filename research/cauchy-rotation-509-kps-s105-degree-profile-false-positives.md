# Transfer 509 — exact false-positive count for the Hamilton-Walsh degree profile

Source [S105 close](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e), [actual level-four master-table script](https://github.com/eliottcassidy2000/math/commit/9169dd44d11a36b3f855f13d0488cd2a28d1f0e0). The archived n=5 degree sequence (1,1,1,2,3) is mistaken: the sixty nonzero level-four supports are paths on five sites, with degrees (1,1,2,2,2). We use the established even-path support theorem to quantify the degree-sequence approximation at every level.

## The literal support and the coarser candidate bank

For the normalized count H/EH on the labeled tournament cube, a nonempty edge support S has nonzero Walsh coefficient iff it is a disjoint union of paths, each with positive even number of edges. Contract each path in an ordering; reversal of a component of odd length cancels, reversal of even length doubles. Thus a surviving forest at degree e with c components has coefficient magnitude 2^c/(n)_e, no other graph supports survive. This is the existing [path-forest energy theorem](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38).

The coarser degree-only test sees exactly 2c vertices of degree one (named endpoints A), b=e−c vertices of degree two (named interior set B), and isolated sites. Fix these actual sets, with c≥1, e=2j. Any candidate graph with that same degree vector is a disjoint union of c endpoint-to-endpoint paths and any number of simple cycles. The degree vector does not see which components are odd paths or cycles.

## Exact candidate and true-support counts

First pair the 2c endpoints in (2c−1)!! ways. Canonically orient each path from the smaller endpoint; the interior is then an ordered word of distinct interior labels. A path with k≥0 interior vertices has exponential generating series Σ_{k≥0} z^k=(1−z)^−1. A simplex cycle on ℓ≥3 distinct interior vertices has (ℓ−1)!/2 named undirected realizations. A set of cycles therefore has exponential generating function

    exp(Σ_(ℓ≥3) z^ℓ/(2ℓ)) = (1−z)^−1/2 exp(−z/2−z²/4).

Combining the distinct paths and arbitrary set of cycles gives the number of degree-compatible candidates
    N_all = (2c−1)!! b! [z^b] (1−z)^(-c-1/2) exp(−z/2−z²/4).

The precise Walsh support forbids cycles and requires each path's interior count k to be positive odd, whose series is z/(1−z²). Consequently the number of genuine nonzero supports is
    N_true = (2c−1)!! b! [z^b] (z/(1−z²))^c
           = (2c−1)!! b! binom(j−1,c−1)
when j≥c, otherwise zero. If the proxy already insists on being a forest but forgets each path parity, its number is
    N_forest = (2c−1)!! b! binom(b+c−1,c−1).

To count supports with unspecified endpoint and interior labels multiply all three counts by binom(n,2c)binom(n−2c,b). This gives the same magnitude classes as the general energy formula, but provides a separate rejection count for a weaker local observer. For c=0 and nonempty support the true count is zero (only cycles can occur).

## Precision of the degree filter

For fixed c≥1 and growing j, b=2j−c,
    N_true/N_all ~ [exp(3/4) Γ(c+1/2)/(2^(c−1)Γ(c))] b^(-1/2),
    N_true/N_forest → 2^(1−c).

For the first formula the coefficients of (1−z)^(-c−1/2) are Γ(b+c+1/2)/(Γ(c+1/2)Γ(b+1)) ∼ b^(c−1/2)/Γ(c+1/2). They are positive nondecreasing for c≥1. Convolution by the entire function exp(−z/2−z²/4) changes the leading coefficient by its value exp(−3/4) at 1: its absolute coefficients are summable, and the ratio of each fixed-shift coefficient to the unshifted one tends to 1 while bounded by 1. Dominated convergence proves the assertion without an unproved singularity assumption. The numerator binomial and forest comparison follow directly by fixed-c factorial asymptotics. Thus merely screening degree profiles has vanishing precision at fixed component count even before accounting for signs; requiring acyclicity additionally restores only a fraction 2^(1−c) asymptotically because odd path components can cancel.

## First exact obstructions and replay

At e=2,c=2 a pair of disjoint single edges matches the formal degree cap but has zero support (j<c). The first mixed valid/invalid bank occurs at e=4,c=1,b=3:
- P5 is nonzero; a triangle and isolated edge have exactly the same degree vector but vanish.
- For any named endpoints/interior sets there are six valid paths and one invalid triangle-plus-edge; all labeled choices at n=5 give 60/70.
At e=4,c=2,b=2: two P3 paths are nonzero; a P4 and a single edge have the same degree vector but vanish. There are six genuine supports out of eighteen candidates per fixed marked endpoint/interior sets, or 90 out of 270 at n=6. Among actual forests both cases are genuine parity distinctions only when c=2.

Enumerated all simple supports on n=3,4,5,6 with all vertices occupied, maximum degree two, at least one endpoint pair and even edge count. Exact counts:
- n=3: c:e=1:2 candidates 3, true 3
- n=4: c:e=2:2 candidates 3, true 0
- n=5: c:e=1:4 candidates 70, true 60
- n=6: c:e=2:4 candidates 270, true 90
The four rows include 346 candidate supports and agree with the closed formulas. All-order validity is the labeled path/cycle construction, not an extrapolation.

## Links and scope

- [Archived level-four corrected support characterization](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e): path versus two wedges correctly identifies the actual supports, unlike the earlier degree-sequence table.
- [Archived grand forest-count correction](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6): the previous overcount underscores that retaining spectators and components requires literal support accounting.
- [Walsh versus homology statistical separation](https://github.com/eliottcassidy2000/math/commit/655eb710d8869e07aa8cb89aaf8c775b0ecc67c7): the degree-only failure here is an exact structural example of a scalar correlation not being a sufficient invariant.
- [Peer typed Walsh rank theorem](https://github.com/eliottcassidy2000/each-problem/commit/b404c47525327c56d07c6a4e9f7b26e72d51cae0) uses the actual even-path partitions before rank compression. The denominator here quantifies the false positives if one admits every compatible degree vector instead.

The Phi_3 numerical echoes in S105 don't explain the forbidden Hamilton values. The new exact result concerns support-screening precision and tells why the degree profile cannot replace the literal path components. Natural next question: quantify precision when c grows proportionally with j, rather than fixed c. No unrestricted conjecture solved.
