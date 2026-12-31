# Three-state threshold Hamilton paths: exact base-order gauge count

Actual [S674b companion](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55736-L55749) retains short S (<1), unit U (=1), long L (>1) contacts. It uses a base total order to orient S forward and L backward, with either global unit sign. The following exact compiler separates physical path impurity from artifacts of a frozen base order.

Let points be distinct, fix any named Hamilton vertex sequence P=(v_1,...,v_n) in the complete geometric threshold graph (not necessarily all-unit), and fix the unit sign. For each adjacent pair let a_i=+ if its threshold state is oriented with the base order, and - otherwise. Under a base order B, P is a directed Hamilton path iff the base ranks of its vertices have ascents at the plus positions and descents at the minus positions:
```
rank_B(v_i)<rank_B(v_(i+1)) if a_i=+;
rank_B(v_i)>rank_B(v_(i+1)) if a_i=-.
```
The constraints form an oriented path, hence are acyclic for EVERY word a. They always have a linear extension, so some base order realizes the intended P as a directed path. This holds even with arbitrarily many short/long impurity edges and either unit sign. Consequently every minimum-impurity undirected Hamilton sequence becomes a directed path for a suitable base order. Optimizing over all base orders and directed paths gives exactly the same minimum of any specified cost of the S/U/L word as optimizing over arbitrary undirected named vertex sequences. It does NOT hold for a prescribed base order.

**Exact count of realizing orders.** Let D subset {1,...,n-1} be the minus positions. Let C(E) denote the composition of n whose breakpoints are E (in ascending order). The number of permutations with descent set contained in E is n!/prod_{c in C(E)} c!, since each run between breakpoints must be increasing and choosing its set of ranks determines its order. Möbius inversion on subsets gives the exact realization count
```
N(D)=sum_{E subset D} (-1)^(|D|-|E|) n! / prod_{c in C(E)} c!.
```
Hence under a uniformly random base order this one physical path is directed with probability N(D)/n!, determined solely by the named threshold word and unit sign, not any further geometry. This is stronger than bare existence of a gauge. In the all-unit case D is empty or the full set, and N(D)=1: the only realizing base order is respectively P or its reversal. For a word with n=4 and D={2}, N(D)=binom(4,2)-1=5; for alternating D={1,3}, N(D)=24/(1!2!1!)-4-4+1=5, illustrating that mixed words can have several gauges.

By summing over all named Hamilton sequences, one obtains exact expected counts of directed paths classified by any literal S/U/L impurity penalty. The expectation only uses the permutation-descent counts above; it need not equal the extremum at a chosen order. This does not estimate the actual Moser geometric optimization without the point data, and it makes no statement on unrestricted unit-distance maxima. It does explain exactly when the source's binary orientation collapse is a gauge consequence.

Cross-links: [S674 simultaneous signed clock optimization](https://github.com/eliottcassidy2000/each-problem/commit/0f02cf8e400d7dac96f20b1b6f98fd0d3f555eb3), [S670 path-forgetting linear obstruction](https://github.com/eliottcassidy2000/each-problem/commit/89f309f1fab2f3989fd7e4d9d685e7d8069e9b08), [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The peer's multi-time tie P5 obstruction depends on union constraints across several paths; one path's acyclicity cannot establish simultaneous realization of several independently chosen paths.
