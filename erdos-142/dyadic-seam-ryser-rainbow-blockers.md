# Dyadic seam cleanup improves a one-sided rainbow blocker packing

2026-12-26. Let A⊂[1,N] and B⊂[N+1,N+L] be 3-AP-free, nonempty B, u=min B and W=max B-u. Assume u-W>N (e.g. B in the strict outer half). Let Δ=r₃(N+L)-|A|. A blocker is a triple (a,b,z) with a,b∈A, a<b, z∈B and 2b-a=z. As in the [plateau rainbow bound](https://github.com/eliottcassidy2000/each-problem/commit/79aecbcc556c8504bc9b6ee4678341c5a876ac39), a transversal of all blockers removes old sites or drops named candidates. Every other possible AP is excluded: if two sites are from B, the only possible old site is 2x-y≥u-W>N. Thus the transversal has size at least |B|-Δ.

The following bound improves the coefficient from 1/3 to 1/2, at explicit cost. Set
```
J = floor(sum_{a in A} log₂((u-a)/(u-a-W))).
```
There are at least ceil((|B|-Δ-J)_+/2) disjoint literal blockers. One can take the maximum with the unconditional one-third bound.

## Proof

For a logarithmic phase φ uniform in [0,1), use dyadic cuts 2^(k+φ) on the distance-to-u axis. Delete an old site a precisely if (u-a-W,u-a] contains such a cut. The exclusion probability is at most log₂((u-a)/(u-a-W)), including when the window has length at least one in log coordinates. Therefore one phase deletes at most J sites. This phase can be located by sweeping the two boundary residues for each old site. Endpoint conventions can instead be avoided by considering the complement of the finite event set.

For a surviving edge a<b, z=u+δ with 0≤δ≤W, write t=u-a. Then u-b=(t−δ)/2. Since t and t−δ lie in the same dyadic shell, u-b lies in the preceding one. Thus shell parity bipartitions the old graph after cleanup. The blocker hypergraph is 3-partite, with the two old parities and the exterior B. Its transversal number is still at least |B|−Δ−J, since a cover can be adjoined to the deleted sites to obtain a cover of the original. [Aharoni’s tripartite transversal bound](https://doi.org/10.1007/s004930170001), τ≤2ν, now applies.

Without paying any seam cost one can also obtain the 1/2 coefficient when the lower and middle old roles are disjoint, for example if u>4N/3: the lower role is ≤2N−u, middle ≥(1+u)/2. For the narrow-window version,
```
J ≤ (W / log(2)) sum_{a in A} 1/(u-W-a).
```
It is useful precisely when this physical harmonic budget is small relative to the available near-extremal batch; the argument does not show that it is small on the short plateaux. This is a stronger lower bound for disjoint blockers where applicable, not a lower bound for cheap-cover mass or a proof of either signed mean.

Archive links: [even-shell Smith registers](https://github.com/eliottcassidy2000/math/commit/f6ba75322919fd98361ad50ad3c25d034b424ae0), [two marked exchange boundaries](https://github.com/eliottcassidy2000/math/commit/9f85185c83a102fac427db121c2ef154cab4d662), [asymmetric matching cover](https://github.com/eliottcassidy2000/math/commit/fb75b70f81557f24cc892fe2c1a2daea123127c8).
