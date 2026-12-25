# Exact maximum of the four-skew coefficient on every two-score class

The [four-skew formula](https://github.com/eliottcassidy2000/each-problem/commit/db4452e318e1aab73aa3d9d2f356bb0923aa9df1) leaves only one varying term at fixed signed score multiset: −||Ss−s²||²/16 in w_(n−5)/(n−4)!, where s² is entrywise. On any two-score class this has an exact attainable minimum, not just a global rounding bound.

Let the score values be a>b, with m sites in U at score a and l sites in V at score b. Thus ma+lb=0. Set E=(ml+ma)/2, the number of U→V arcs. Existence requires E integral and 0≤E≤ml and the usual parity of both scores n−1 mod 2. These elementary conditions are also sufficient in the two-score case.

Write M for the m×l cross-sign block (positive for U→V), with row sums r_i and column sums c_j. For u∈U write t_u for the signed internal score. Then (Ss)_u=a t_u+b r_u and t_u+r_u=a, so s_u²−(Ss)_u=(a−b)r_u. For v∈V, the corresponding identity is s_v²−(Ss)_v=(a−b)c_v. Thus the varying penalty is (a−b)²/16 times

    Σ_i r_i² + Σ_j c_j².

Both sums are minimized by balancing the 0/1 incidence degrees independently within each shore. If E=g d+t with 0≤t<g, the contribution of the g vertices on a shore of opposite size z is exactly
     
    (g−t)(2d−z)²+t(2d+2−z)²
     
at its minimum. Sum this for (g,z)=(m,l),(l,m). Equality requires both row and column degrees to differ by at most one; a single global balancing rule across both shores can be strictly too optimistic.

## Literal simultaneous realization

Choose row counts floor(E/m) and ceil(E/m) with sum E. List a cyclic sequence of column labels 0,1,…,l−1,0,… for E slots. Give each successive row its next consecutive block of slots. No row repeats a label because its size is at most l; columns receive balanced counts automatically. This constructs the required cross block.

The internal signed scores on U must be a−r_i and those on V b+c_j. On each shore they sum to zero, have the parity of a tournament on that shore, and differ by at most two. Hence they are either all zero (odd order) or exactly half +1 and half −1 (even order). They are realized by a regular cyclic tournament at odd order or by deleting one vertex from a regular cyclic tournament one order larger at even order; relabel to place the desired named signs. This proves attainability and the claimed complete description of maximizers. If both shores have size ≥3 and 0<E<ml, the construction is strong: the internal nearly regular boards are strong, since any one-way cut creates a mean signed-score gap equal to their order, and there is at least one cross arc each way.

Exact exhaustions at n=5 and 6 checked 3,008 two-score labeled boards, spanning four nonempty classes, against the attained bound. This maximizes one coefficient at fixed scores, not the full Hamilton count at r=1 or the Chan–Pak spectrum.

Archive lenses: [tiling covering optimum](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9) distinguishes a lower bound from its geometric attainment; [tournament metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) warns that a score multiset alone does not read actual arcs; [Tribonacci run decomposition](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f) illustrates preserving both the local pieces and their interface. Next test: can a third score level force incompatible prescriptions on the three cross blocks?
