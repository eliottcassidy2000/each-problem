# S13 transfer: the full hard-core site-coverage register from Hamilton deletions

Source [S13 hard-core dictionary](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6). The correct exact counting identity at activity two is the known odd-cycle packing formula H(T). No uniqueness threshold is needed for positivity: nonnegative packing coefficients and the empty pack already give it.

Choose a vertex-disjoint odd-cycle pack with probability proportional to 2^(number of cycles). Equivalently, choose uniformly among two-colored packs. Let U be the set of uncovered physical vertices. For every named S,
 Pr(S subset U)=H(T-S)/H(T).
Proof: precisely the packs contained in T-S avoid all marked sites, and retain their original weights. Consequently
 Pr(U=S)= (1/H(T)) sum_{R subset V minus S} (-1)^|R| H(T-(S union R)).
This is exact by Boolean Möbius inversion. In particular the aggregate Hamilton count alone loses the site coverage, while the full named deletion family recovers it losslessly without recording the cycle identities.

The joint occupancy covariances have the exact sign criterion
 Cov(1[u covered],1[v covered]) = [H(T)H(T-{u,v})-H(T-u)H(T-v)]/H(T)^2.
The same holds for uncovered indicators. It is not the assertion that the hard-core cycle indicators are independent. Conditional on any S being uncovered, the remaining pack law is literally the activity-two law of T-S, so all such conditional covariances use its named deletion diamond. A specific named odd cycle C is present with probability 2H(T-C)/H(T), and conditioning on a family of mutually disjoint cycles again leaves a smaller tournament with exactly the same activity.

There is an exact sequential sampler with these same partition values: choose a site v. Branch v uncovered with weight H(T-v), or covered by one named cycle C through v with weight 2H(T-C). These mutually exclusive branch weights sum to H(T). Recurse after deleting v or C. A leaf is a unique pack, and its probability telescopes to its proper weight. Color selected cycles independently fair if desired. This is a counting-oracle reduction, not a polynomial-time approximate counting claim. Nor does it supply a bijection to individual Hamilton paths.

For a directed ordinal sum the coverage law factors on blocks, and the full-tiling deletion chart [S11](https://github.com/eliottcassidy2000/each-problem/commit/587bb149e94fd3777965c3e5aaa032f2e6ff89ca) supplies closed-form inputs. The peer's [substitution defect congruence](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281) tracks a coarser atom grade; the present transform keeps every physical deletion mark.
