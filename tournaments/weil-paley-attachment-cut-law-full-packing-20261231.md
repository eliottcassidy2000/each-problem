# S10: one-vertex Paley attachment law, identical full cycle-packing polynomials

Transfer798 / manifest30, opus:2026-03-05:S10. Actual [source commit](https://github.com/eliottcassidy2000/math/commit/1fe24bf02b2d70da85c121fb9c72d352e63b39f9), session log, T053/T059/T060, check_max_h8.py, paley_maximizer_test.py, n8_omega_structure.py read. The source discusses the H=657 Paley extension vs H=661 eight-site maximizer. A stronger all-order conclusion is that EVERY balanced attachment to a Paley founder has the same Hamilton count and even the entire length-marked odd-cycle packing polynomial. These are attachment extrema, not global tournament extrema.

## 1. Exact attachment theorem

Let R be an arc-transitive tournament of order m>=3. It is vertex-transitive and regular. Add one vertex w with outneighbor set B of size k, write x_i=1_{i in B}. Define G(u,v) as the sum over all ordered bipartitions L,R' of the old sites minus u,v of
  h_end(L+u,u) h_start(R'+v,v).
Equivalently count ordered pairs of directed paths covering the founder, the first ending at u, second starting at v, with the connecting arc absent from the condition. This is the actual marked adjacency convolution of the S7 source, also used by [Cauchy's literal apex flip](https://github.com/eliottcassidy2000/each-problem/commit/245fe4e1e949f3d0c6287d15f921bd9a7e0ea728). The use of R' here is just a subset variable, not the founder.

Partition the extended Hamilton paths by the position of w. At the ends, since each old vertex has H(R)/m Hamilton paths starting and ending there by transitivity, the total contribution is k H(R)/m+(m-k)H(R)/m=H(R). At an interior position the split uses u->w->v, so the remaining contribution is sum_{u outside B,v in B} G(u,v).

Arc transitivity gives just two values g_+ and g_- according as u->v or v->u in the founder. In a regular tournament, every cut has exactly k(m-k)/2 arcs of each direction: sum degrees of B and subtract binom(k,2). Consequently, EXACTLY

  H(R+w) = H(R) + k(m-k)(g_+ + g_-)/2.

Also g_+=2H(R)/m, by summing paid path edges: each of the H(R) paths contributes m-1 arcs and there are m(m-1)/2 arcs. All terms are nonnegative, and g_+>0, so maximum occurs precisely at k=(m±1)/2. Paley tournaments on GF(q), q=3 mod4, are arc-transitive by translations and square dilations, so this applies to every such q.

## 2. Entire odd-cycle packing polynomial, not just x=2

Let P_R(z_3,z_5,...) count all collections of pairwise vertex-disjoint directed simple odd cycle occurrences, with weight z_l for each length-l occurrence. No cycle uses a vertex twice. In T=R+w, either no cycle uses w or exactly one does. In the latter case that cycle is uniquely described by a directed simple path u,...,v in R, having even number l-1>=2 of vertices, and the arcs w->u, v->w. Define the polynomial M(u,v) as the sum, over all such paths, z_l P_{R-V(path)}. The weight of P_{R-V(path)} accounts for the other disjoint cycles. Then

  P_T = P_R + sum_{u in B,v outside B} M(u,v)
      = P_R + k(m-k)(M_+ + M_-)/2,

where M_+, M_- are the two polynomial values on ordered old pairs determined by their arc direction. No assumption of independence or real-rootedness is used. This proves all same-size attachments share the ENTIRE length-resolved packing polynomial, even if they have different directed-triangle contact graphs or deletion decks. In particular this contrasts with the marked geometric contact problem: named data is strictly richer than the fully length-marked but unlabelled scalar polynomial.

## 3. Exact computations and P7 five-class collision

Independent endpoint subset DP (starting counts from ending counts via negation for Paley), followed by named G sums for one plus and one minus ordered pair:

|q|H(P(q))|g_+|g_-|maximum H after adding one vertex|
|---:|---:|---:|---:|---:|
|3|3|2|0|5|
|7|189|54|24|657|
|11|95095|17290|11552|527725|
|19|1172695746915|123441657570|99676151352|11212997148405|

The q19 integer DP fits exactly in the safe integer range (verified computed sums). No full q23/q31 recomputation claimed. All 128 P7 attachments were independently checked by literal Hamilton and rooted odd-cycle subset DP, matching H=189+39k(7-k) and full packing evaluation at 2. There are 70 labeled maximum attachments, not merely the fourteen self-converse ones from S8.

The size-three outneighbor masks under translations and nonzero square dilations mod7 have representatives 7,11,13 with orbit sizes 21,7,7. These are full automorphism orbits: fixing 0 restricts to a cyclic permutation of its three outneighbors (a directed triangle), and fixing all three determines the other three sites by their distinct contacts to those neighbors. All three allowed rotations are square dilations. This proves the affine group is the whole automorphism group (order21).

The size-four masks are the converse images. By [S8's twin theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/787a90e26907dde6d342b7ccbef2ad937d9af4f0), only the k=3 orbit of mask11 is a clone; its converse merges with it. Every other attachment has a UNIQUE regular deletion (the added site), so isomorphisms must preserve that site and descend to an automorphism of P7. The other size-three and size-four orbits do not merge, since the new site has different score. Thus precisely five unmarked extension classes attain H657. All five share c3,c5,c7=(20,84,114) and disjoint-pair multiplicities d33=31,d35=24, so P_T(x)=1+218x+55x². The deleted Hamilton profiles still split them. For the three k=3 representatives the named deck (old sites 0..6, added site7) is

  mask7:  (159,129,123,141,135,153,159,189)
  mask11: (135,135,135,135,135,135,189,189)
  mask13: (135,153,135,135,135,153,153,189).

The source's H661 specimen (actual listed adjacency checked) has c3,c5,c7=(20,68,98), d33=40,d35=32. Its exact full polynomial is 1+186x+72x²; at 2 this gives 661, exceeding the Paley attachments by 4 despite having 32 FEWER odd cycle occurrences. The 17 extra disjoint pairs add 68 while the missing 32 single cycles subtract 64. True D_v=(93,81,88,104,104,88,81,93), distinct from archived truncated (67,63,68,72,72,68,63,67). No independent assertion of the global n8 maximum is needed to separate 661 from all attachments.

## 4. Exact replay method

For each old subset S, store ending counts E(S,i) with one-site base1 and recurrence sum over last predecessor j->i in S-i. In Paley, negation is an anti-isomorphism, so start count on S at j is E(-S,-j). Hence for G(u,v) sum E(L+u,u) E(-(R'+v),-v) over all splits of M=V-{u,v}. All arithmetic for q<=19 was integer-exact; the computed g_+ equals 2H/m independently. For P7 attachments count all odd cycle occurrences by fixing their least site, subset-path DP, and closing the end arc; sum d33 and d35 by literal disjoint bitmasks. The T661 full count was independently evaluated using the listed adjacency, not a support-only cycle bank.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [complement-support overlap](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [Paley signed trace wrap](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be). This theorem explains a precise one-vertex attachment obstruction. It does not claim the Paley family maximizes globally or establish the finite-to-asymptotic Hamilton ratio. It also separates arithmetic event abundance from physical labels: to resolve B within a fixed k one must retain extra named observables.
