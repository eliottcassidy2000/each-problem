# Exact two-copy lift for circular triples

Let n be odd and A⊂[0,n) contain no ordinary nonconstant three-term progression. Use two copies A∪(A+n). A cyclic triple record is two unordered distinct endpoints a,c∈A and center b∈A satisfying a+c=2b mod n. Nonconstant records have three distinct residues. Ordinary progressions in A are excluded, so a+c−2b is either +n or −n. Every AP in the doubled set crosses the cut, and its endpoints are in different copies.

Consequently the two literal lifts of a cyclic record are exactly
```
     (a, B, c+n), (c, B, a+n),     B=(a+c+n)/2.
```
Their common center B is always in [n/2,3n/2). If b<n/2 it is b+n; if b>n/2 it is b (the central half-integer issue is vacuous for odd n). Thus the active center copy is determined by b alone, even across all records through that center. This holds unchanged for any selected bank of circular step residues: retain both lifts for each selected record.

## Exact cover rule

Given deletions in the two-copy set, a record is hit in both lifts if and only if:
1. its active center copy is deleted, or
2. one endpoint is deleted in both copies, or
3. both endpoints are deleted in the same layer.

Indeed, after excluding the common center, the endpoint pairs form the two opposite diagonals of a two-by-two copy table. This yields an exact optimization on projected vertices with a two-bit layer label on each vertex. Deletion of just one endpoint in one layer cannot hit both lifts; deleting two single-layer endpoints in opposite layers can also miss one. Thus projected deletion multiplicity is not enough to decide whether a proposed physical deletion works. Example n=5, A={0,1,3}: the lifts are (0,3,6) and (1,3,5). Deleting {0,1} hits both, while {0,6} has the same projected multiplicities and misses the latter.

If τ is the vertex-cover number of the selected cyclic triple bank and τ₂ that of its doubled literal bank, then τ≤τ₂≤2τ by projecting covers and duplicating covers. A center-only cover pays only one physical deletion per selected center.

## Fractional physical capacity

For nonnegative weight w on cyclic records write c_v for its total weight centered at v and e_v for its total weight using v as an endpoint. If 2c_v+e_v≤2 at every v, giving each literal lift half its record weight produces a fractional matching: active copy load is c_v+e_v/2 and inactive copy load is e_v/2. Consequently
```
     τ₂ ≥ max_{w≥0; 2c_v+e_v≤2} Σ_records w.
```
This keeps center and endpoint roles separate. In particular, projected overlap of two records at endpoints need not cost the same as overlap at a center. The bound applies literally to long projected steps as in the [collar estimate](https://github.com/eliottcassidy2000/each-problem/blob/7fd1c639995543bd863269e070a78ffffd0b2491/erdos-142/long-circular-progressions-in-interval-extremizers.md), or to a restricted named sign or step bank.

Important direction: for an interval extremizer, r(2n) is at least the largest AP-free subset of its doubled set, so τ₂≥2r(n)−r(2n). This lower bound on τ₂ does NOT imply a lower bound on the displayed fractional matching by itself; a rounding or packing theorem is still needed. Neither signed-power mean nor the fixed-length asymptotic follows.

Exact separate sanity check: enumerated all interval AP-free masks at odd n=3,5,…,15. Direct literal AP masks in their doubles agree with the paired-lift formula in all 4,516 cases. The proof does not require enumeration.

Archive comparisons: [named small-box branches](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L14808-L14813) warn against confusing a marked branch with its range, [Singer p3 versus p6](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35041-L35046) distinguishes physical copy symmetry from a larger ambient one, and [three-layer pressure audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58924-L58929) motivates separately checking layer incidence.
