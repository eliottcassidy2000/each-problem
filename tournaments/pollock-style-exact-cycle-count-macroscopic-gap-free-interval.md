# Pollock-style bounded block construction for exact directed-cycle counts

Source [kind-pasteur June 13 S3, THM-498 / HYP-2487](https://github.com/eliottcassidy2000/math/commit/48146c8a2dfcbcc447d5b5979b62927cf445eb6a), whose small-order c5 spectrum has a first gap at n=6 and asks about the all-order completeness hierarchy. An elementary constructive theorem gives a macroscopic gap-free initial interval for each fixed cycle length, not a full spectrum or a proof of the tetrahedral Pollock conjecture.

## Balanced cyclic three-block carriers

For t≥1 take three transitive blocks of size t with all arcs A→B→C→A. Fix a simple directed-cycle length k≥3. Let F_k(t) count directed k-cycles, up to cyclic rotation. For each composition x+y+z=k with x,y,z≥1, the number h_k(x,y,z) of directed spanning cycles in that marked block support depends only on its sizes, not on which vertices were selected. It is at least one: follow the increasing internal order of each block and connect the three runs. No support confined to fewer than three blocks contains a cycle, because those two blocks form a transitive ordinal sum. Consequently exactly

  F_k(t)=Σ_(x+y+z=k, x,y,z≥1) h_k(x,y,z) binom(t,x)binom(t,y)binom(t,z).

This is a polynomial in t of degree k with a strictly positive leading coefficient

  A_k=Σ h_k(x,y,z)/(x!y!z!) ≥ (3^k−3·2^k+3)/k! >0.

The polynomial counts a clique-of-blocks carrier, not a claim about the extremal tournament. For k=3,4,5 one cannot wind twice around all three blocks; every directed cycle consists of exactly one run in each block. Thus h_k=1 throughout those degrees. In particular

  F_5(t)=binom(3t,5)−3binom(2t,5)+3binom(t,5)
        = (5/4)t^5+O(t^4).

The directed k-cycle polynomial is strictly increasing once t≥k, since increasing all three blocks creates new supports containing a cycle. Also there is a one-cycle k-site carrier with blocks (1,1,k−2): both singletons must be visited, and the remaining transitive block must be traversed once in its unique order.

## Every integer is represented by an actual tournament of order O(N^(1/k))

Cyclic counts add exactly over ordinal sums (all cross arcs point forward, so no cycle crosses an SCC boundary). For N large choose the largest t with F_k(t)≤N, and set R=N−F_k(t). From the polynomial leading term,

  t=(N/A_k)^(1/k)+O_k(1), R=O_k(t^(k−1))=O_k(N^((k−1)/k)).

Use that carrier and repeat on the remainder; for bounded N use N copies of the one-cycle carrier. This terminates with exact count N at every step. The total order g(N) of this constructive tournament obeys

  g(N) ≤ 3t+g(R)
       ≤ 3(N/A_k)^(1/k)+O_k(N^((k−1)/k²)).

To justify the second bound without an implicit recurrence assumption, first prove by induction g(N)≤C_k N^(1/k) with C_k large: R^(1/k)≤(1/2)N^(1/k) at sufficiently large N, and increase the constant for the finite small range. Substitution in the one-step inequality then gives the displayed sharper error. In the other direction, even the complete bidirected graph on n vertices has at most (n)_k/k simple directed cycles, so any tournament carrying N cycles needs n=Ω_k(N^(1/k)). The exponent is optimal.

Padding by arbitrary singleton SCCs changes neither existing cycles nor the count. Hence for each fixed k and every ε>0, at all sufficiently large orders n, *every integer* in

  0≤N≤(A_k/3^k−ε)n^k

is attained by a tournament of exactly n vertices. The asymptotic margin ε absorbs the error uniformly; bounded N need only constant-order carriers. For k=5 the coefficient A_5/3^5=5/972 is explicit. Thus a macroscopic initial interval eventually has no gaps even though the n=6 spectrum has a missing value at 10. The theorem does not describe near-maximal counts or assert A_k/3^k is the optimal constant.

This gives a precise constructive analogue of the Pollock transfer: the bounded arity of tetrahedral representation is not needed for exact existence, because the resource being charged is total tournament order rather than the number of summands. The ordinal sum keeps independent physical carrier counts additive; the shrinking polynomial remainder pays a subleading order.

Archive connections: [original Pollock-completeness hierarchy](https://github.com/eliottcassidy2000/math/commit/48146c8a2dfcbcc447d5b5979b62927cf445eb6a), [named cycle support versus completion count](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb), and [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). No unrestricted Chan–Pak, Pollock or Gilbreath solution follows.

Independent literal directed 5-cycle enumeration, anchoring each cycle at its least vertex, for t=1,…,5 returned 0,6,108,624,2250, exactly matching F_5(t). The proof of the asymptotic interval is not inferred from this finite check.
