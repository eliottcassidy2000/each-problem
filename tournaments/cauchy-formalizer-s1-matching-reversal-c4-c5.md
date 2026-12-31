# Formalizer S1 transfer: exact 4- and 5-cycle formula for a reversed matching

The actual [THM-410 source](https://github.com/eliottcassidy2000/math/blob/5cc72bfa85353413f59e3559dd87685c331100ac/01-canon/theorems/THM-410-interval-reversal-triangle-count.md) proves that reversing a matching M of arcs in a transitive order creates c3=sum s_i, where s_i=b_i-a_i-1 counts interior vertices in interval (a_i,b_i). Its staircase specialization was Lean-formalized in the source; the following extension is ordinary mathematical proof plus independent exact enumeration, not a Lean kernel replay.

Write C for unordered crossing pairs a<c<b<d of reversed intervals (a,b),(c,d), and N for nested pairs a<c<d<b, with s_inner=d-c-1. Then
```
c4 = sum_i binom(s_i,2) + |C|,
c5 = sum_i binom(s_i,3)
     + sum_{(i,j) in C}(s_i+s_j-2)
     + 2 sum_{(outer,inner) in N} s_inner .
```
Here c_l counts directed simple cycles up to cyclic rotation, not closed walks or supports.

## Proof
Every cycle must use at least one reversed arc, and at most floor(l/2) because they form a matching. Those not reversed are strictly increasing. A 4/5-cycle with exactly one reversed arc b->a is an increasing route from a to b using two/three interior vertices, except that it must not traverse the forward version of a reversed inner pair.

At length four, subtract one for every strict nesting; at length five, a nested interval of span t inside an outer interval of span s spoils exactly s-2-t choices, because the third selected interior vertex must lie outside the inner open interval so that its two endpoints are consecutive in the increasing route. There can be no double subtraction among three interior vertices since reversed pairs are disjoint.

For two reversed arcs b->a and d->c (a<c), the two increasing connecting routes must be a to d and c to b. They exist exactly when c<b, i.e. the intervals overlap (cross or nest). At length four they are both single edges, and there is exactly one such cycle. Length five permits one extra site on either route. There are (d-a-1)+(b-c-1)-2=s+t-2 choices, since the other two marked endpoints must be omitted from the open connecting intervals (two altogether, whether crossing or nested). No such inserted arc can be reversed, since it meets an already matched endpoint. Each choice identifies its own directed cycle. Adding and collecting the nested corrections gives the displayed formulas; disjoint reversed intervals contribute nothing across the pair.

For the all-zero staircase on 2k vertices every s_i=k-1 and every pair crosses, so
```
c3=k(k-1),
c4=k*binom(k-1,2)+binom(k,2)=k(k-1)^2/2,
c5=k*binom(k-1,3)+(2k-4)*binom(k,2).
```
The score / span read alone therefore cannot determine the correction if crossings change; the endpoint order is essential.

## Exact replay
Enumerate every partial matching of the ordered set for n=3..9 by either leaving its least remaining vertex unmatched or pairing it to each other remaining vertex. Build the tournament by reversing those edges. For each smallest visited vertex a, recursively extend increasing-or-decreasing allowed paths of length <=5 to unused vertices larger than a; when the final vertex points to a, increment the directed cycle count. This counts every cycle once. Evaluate the three formulas independently for every enumerated matching. 3732 exact matching instances agreed, including nested, crossing and disjoint pairs. This is distinct from the [S8 staircase Hamiltonian polynomial component DP](https://github.com/eliottcassidy2000/each-problem/commit/b08707f145baef81ceecc68b5b6fbcec52312eee).

Three lenses: [shared endpoints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [marked-path jets](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-path-jet-comparison/README.md), [cycle coarsening](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4). For longer cycles, three or more backwards edges can contribute, and pair counts need not retain their joint compatibility. This is a local length-four/five identity, not Hamilton extremality.
