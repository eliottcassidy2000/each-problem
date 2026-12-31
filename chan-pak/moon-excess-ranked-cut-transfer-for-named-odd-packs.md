# Moon excess controls a finite transfer for all odd-cycle packings

A companion to the [2-tree shadow theorem](https://github.com/eliottcassidy2000/each-problem/commit/77ca40de92c65c0380be690e54bd383bf86b5211) and [description automata](https://github.com/eliottcassidy2000/each-problem/commit/8eeb11a8a32ba25a50679dfbe3a1e6880f558fb7). A complete graph does not have the treewidth of its triangle shadow. Instead use the directed cut imbalance.

Let T be a strong tournament, n≥3, and e=c₃−(n−2). The following transfer computes

    Z = Σ_P u^(number of cycles) ∏_{v covered} X_v,

summing over unordered packs of vertex-disjoint directed odd simple cycles (up to cyclic shift), including the empty one. Each pack is counted once. This includes support and fugacity grades and the usual weight-two evaluation. The registers can also track any fixed modulus of cycle lengths. We claim a finite set of states at fixed e, not bounded coefficient size or linear time to print an expanded multivariate polynomial.

## What the shadow must record

Sort by nondecreasing outdegree s_i with arbitrary ties. For i<j an up-arc i→j must be in a cyclic triple: otherwise i beats j and all its outneighbors, so s_i>s_j. Thus only up-arcs need to be specified. An oriented shadow in score order suffices, without a list of the other pairs. The order is a serialization, not a constant-size label at each vertex.

A different, information-only statement needs no marks at all when given the family of *actual named triples*. By [Boussaïri–Ille–Lopez–Thomassé, Theorem 2](https://perso.ens-lyon.fr/stephan.thomasse/liste/bilt.pdf#page=3), two realizations differ by interval inversions. Inverting all arcs inside a tournament interval preserves each cycle support by a bijection: reverse each maximal run inside the interval, or the entire cycle if contained in it. Both boundary edges remain legal by uniform external contacts. The involution transports disjoint packs with the very same named supports. Thus a promised triple family determines Z; one could even find a realization by finite search. In the minimal case the simple shadow already gives the triples by the linked 2-tree result. We do not assume every graph triangle is cyclic for arbitrary excess, nor claim efficient reconstruction from raw triples here.

## Width at most 1 + min(2e,(4e)^(2/3))

Write B_i=Σ_{j≤i}s_j−binom(i,2) for the number of up-arcs crossing cut i. It is at least one for 1≤i<n by strong connectivity. Let t_i=i−1 except t_1=1 and t_n=n−2. Its strict prefix slacks are all one. Put h_i=B_i−1 for strict cuts, h_0=h_n=0. Then s_i−t_i=h_i−h_{i−1}. Counting transitive triples at the source gives c₃=binom(n,3)−Σ binom(s_i,2); substitution at t gives n−2. Consequently

    2e=Σ(t_i²−s_i²)=Σ_{i=1}^{n−1} h_i (t_{i+1}−t_i+s_{i+1}−s_i).

The case n=3 is immediate. Otherwise the interior sum Σ_{i=2}^{n−2} h_i ≤2e. At the ends nondecreasing scores imply 2h_1≤h_2 and 2h_{n−1}≤h_{n−2}. Hence H=max h_i≤2e and Σ h_i≤4e even for n=4.

Extend h by zero. Its second differences are ≥−1 everywhere by monotonicity of s and the fact that consecutive t increments are ≤1. At a maximum i this gives h_{i−j}+h_{i+j}≥2H−j² by summing second differences. Adding through floor(√H) gives Σ h_i≥(1+floor(√H))H≥H^(3/2). The asserted bound follows. The exponent 2/3 is sharp in order: a regular tournament of odd order has B_i=i(n−i)/2 in every order and e of order n³. Its positive strict-cut counts imply it is strong.

## Streaming the packing

Let w bound all B_i. Give every up-arc a slot 1,…,w during its lifetime across cuts. At each vertex close the specified slots and then open new free slots. This uses a finite alphabet and specifies the oriented board. Slots with common source are grouped while alive. Keep the following data after a prefix.

* All live slots, including **unused** up-arcs, with their source groups. Choose at opening whether to use each arc, at most one per source.
* Each nonclosed component of the chosen packing in the prefix is a directed path, possibly an isolated selected vertex. Store a pair of ends, the path's number of vertices mod 2, and the slot of its selected outgoing up-arc. The head needing an incoming arc from the future is tagged by its source group if it has live slots of its own, otherwise by a null mark. A future source can feed that head unless one of those slots ends at that source. Keep distinct anonymous paths distinct as list positions, for example sorted by outgoing slot. No vertex names are needed.
* There are at most w paths: every path tail must send a selected up-arc across the cut. Completed cycles leave the state.

At arrival of v first inspect the closing slots, before forgetting any. A selected closing arc supplies the incoming edge; two are illegal. If none, either omit v altogether (no chosen incident edges) or use it with a future incoming edge. A selected v sends its outgoing edge either on one newly opened slot or to one old path head for which v→head is not forbidden by a closing slot. In the latter case one consumes the incoming socket of that path. These rules include every possible predecessor and successor of v exactly once.

Concatenate the affected paths with v: if both old ends belong to the same path, close it only if its updated vertex count is odd, paying u. Otherwise add the old lengths and one mod 2, preserving the unmatched ends. An isolated v opens a new path. Pay X_v once for selection. Forget expired source tags, and attach v's live source group to a new incoming socket even when its up-arcs are all unused. In particular a two-vertex cycle cannot be formed by traversing a closing arc backwards. Start and accept only the empty state. Induction on the prefix gives a bijection between accepting runs and packs: the input fixes which cross-edges exist, and each choice of an anonymous head refers to a unique actual path within that run.

Grouping slots, matching endpoints, tagging heads and recording parities use at most exp(O(w log(w+1))) states. After serialization this is an O_e(n)-size arithmetic circuit. SCCs can be processed separately by multiplication. Edge-specific weights on arbitrary downward arcs are not included: they would require retaining old labels. This is not a Chan–Pak spectrum theorem.