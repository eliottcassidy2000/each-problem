# S170 — exact two-clock signed pair-sum budget and the first three-clock obstruction

Named rotation 2357. [S170 dichotomy recursion modes](https://github.com/eliottcassidy2000/math/commit/5db7bcaf297ee2e98a4d6a7a0db93487121c288d), [curried packet functional tower](https://github.com/eliottcassidy2000/math/commit/d8225ef0aae0c83218b1a8e850fd00bdb89117a3). The source says positive/negative is observer-blind but pair-visible. Sign changes do not change loneliness M(S), but can change which named pairs satisfy modular sum clocks. We solve the exact simultaneous optimum for two clocks, including a weighted tariff and localizing the obstruction by gcd. Three clocks already behave differently. No global LRC claim.

## 1. The two-clock theorem

Fix a set S of positive speeds (labels distinct), two moduli q,r>=2, and choose signs ε_v in {±1}. For each modulus define its objective to be the number of unordered distinct pairs u,v in S with ε_u u + ε_v v =0 mod that modulus. Optionally assign nonnegative weights w_q,w_r or separate weights to each absolute residue class.

At one clock m, partition the labels into signed residue classes c=[v]={v,-v} mod m. For a self-opposite class (2c=0), every pair always qualifies: its contribution is binom(d,2) for size d. Otherwise choose a representative c and write v=τ_(v,m)c mod m, τ=±1. The contribution is exactly

    #(qualifying pairs in class)=(d²−b²)/4,
    b=Σ_{v in c} τ_(v,m) ε_v.

The single-clock upper bound uses |b|=d mod2, giving floor(d²/4). It is always attained independently at that clock.

Construct a bipartite signed multigraph G: one shore the nonself signed classes at q, the other at r. Every speed is an edge whose endpoint signs are τ_(v,q),τ_(v,r). If a speed has self-opposite class on a shore, replace that endpoint by a private free leaf; its pair contribution was already accounted for as a constant, no balance constraint there. The edge twist is η_v=τ_(v,q)τ_(v,r). Let a bad component mean **all vertex degrees even and product of edge twists −1**. The number of bad components is L.

Then the maximum sum of the two unweighted pair clocks is

    single-clock maximum(q) + single-clock maximum(r) − L.

For arbitrary weights of classes the exact deduction per bad component is the least weight of its vertices (and zero in any other component). Thus the joint obstruction is an explicitly signed Euler-component debt, not a gap guessed by scalar comparison.

### Proof

An edge sign ε gives signed contributions τ ε at its two endpoints. An even degree vertex can balance at b=0, odd degree at b=±1. The loss from the independent optimum is (b²−[d odd])/4, multiplied by the class weight. At an all-even component suppose all b=0. The product of incident signed contributions at each vertex must be (−1)^(d/2). Multiplying over vertices yields ∏_edges η_e=(−1)^E. E is even since the sum of degrees on either bipartite shore is even. Hence a bad component cannot have all b=0; at least one even node has |b|≥2, costing at least its weight, hence at least the component's minimum weight.

For achievability, pair half-edges at vertices along an Euler traversal. At each internal pairing force opposite contributions by setting the next edge's ε. In an all-even connected component the pairing circuit returns consistently iff the product of η_e is +1 (number of pairings E is even). If inconsistent, break the circuit at the least-weight vertex and treat it as an open trail. Only its two unpaired endpoints can have the same sign; they have exactly the charge ±2, all other imbalances zero. In a component with odd degree vertices, add dummy links pairing the odd vertices to form an Euler circuit, remove those links, and assign along the resulting open trails. Every actual endpoint has at most one unmatched half-edge iff its degree was odd, so all vertex imbalances are minimal. Private free leaves pose no problem and are odd, preventing an artificial bad component. This proves the exact optimum and a constructive linear graph-time algorithm.

Changing class representatives switches the signs of all their incident twists. At an all-even component this preserves the twist product, so the bad label is intrinsic.

## 2. Gcd locality: the defect cannot hide in a nonself common class

Let g=gcd(q,r). Reduction of either endpoint's signed residue class to Z/g modulo sign is the same along every edge, so each connected component lies in a single signed common class. If that common class is nonself, fix a representative c0 and write each endpoint representative reduced mod g as δ_vertex c0, δ=±1. The actual speed satisfies τ_left δ_left=τ_right δ_right as signs (c0 is nonself). Thus η_edge=δ_left δ_right. Around an all-even component,

    ∏ η_edge=∏ δ_vertex^(degree)=+1.

Consequently all bad components are confined to **self-opposite reduced residues modulo g** (0 and, if g even, g/2). For coprime moduli the restriction vanishes. In the self-opposite sector the two sign choices are independent CRT-compatible: arbitrary compatible class choices and twists can be realized by positive distinct speeds via Chinese remaindering with lcm shifts. This is an exact locus of the lost coordinate, not a heuristic about shared prime ranks.

## 3. Actual witnesses: two clocks lose one, three clocks can be pairwise perfect but jointly fail

At q27, r41 take the 13-speed set {1,163,2,3,...,12}. Only labels1 and163 share a nonself class in both moduli; they are equal modulo27 but opposite modulo41 (163=−1 mod41). Their graph is two parallel edges, even degrees, negative twist product. Each clock alone can realize its one sum pair, but jointly the maximum is one, not two. For weights w27,w41 the exact optimum is max(w27,w41). This is an actual primitive runner set, and arbitrary sign changes leave its continuous loneliness entirely unchanged.

Three clocks fail the pairwise perfect implication. With moduli (11,13,17) and speeds (1497,716,222), the residues by label are

    (1,2,1), (1,1,2), (2,1,1).

Each clock has exactly one pair whose members have equal nonself residue: pairs12,23,13 respectively. Thus maximizing every clock requires opposite signs at every edge of K3, impossible. Any TWO clocks can both be maximized, but the total best for three is2 not3. The integers are primitive, and the failure is a real sign-cycle constraint, not an independent CRT collision artifact. One may add common multiples of 11·13·17 to each speed without changing this graph.

This 2→3 transition is about number of pair-sum clocks; it is not Moore degree or a proof of the triple discrepancy moment theorem. For weighted three-clock variants there is already this elementary frustration; the two-clock Euler method is not globally valid for arbitrary hypergraph degrees.

## 4. Exact integer controls

840 deterministic physical rows (sizes3..10) at clock pairs (14,27),(27,41),(14,28),(15,21),(12,18),(7,49),(8,16), with integer clock weights 1,1..4. Every optimum checked against all sign assignments; 22 had a strict simultaneous deficit. The 13-label example was checked against all8192 signs. The CRT K3 has eight assignments, best2. Pseudocode for the non-enumerative solver:

    for each clock and each signed class:
        if self-opposite: add constant choose(size,2)*weight
        else: add floor(size^2/4)*weight and form class vertex
    for each speed:
        add edge between its two class vertices
        replace self-opposite endpoints by private leaves
        mark edge with product of its two representative signs
    for each connected component:
        if every degree even and product(edge marks)==-1:
            subtract smallest weight among its vertices

This uses labelled classes and edges, no choice of global phase. The proof above provides a direct sign assignment by Euler trail pairing if required; brute force is only the verification harness.

## Archive mechanisms

* [S148 signed apex-pressure Smith inverse](https://github.com/eliottcassidy2000/each-problem/commit/073ea8ed727d562be9b5bb7d34b1dddd8a0ae850): signed histograms retain pressure that unsigned classes erase; our signed incidence endpoints now supply an exact balance tariff.
* [S54 divisor compensation CRT](https://github.com/eliottcassidy2000/each-problem/commit/a9173dc451a265ea9ac0f3190104c3155311acdf): simultaneous residue feasibility is actual, with common gcd constraints; here the nonself common reduction forces a coboundary, while the self sector carries free signed twists.
* [S145 reflected binding hulls](https://github.com/eliottcassidy2000/each-problem/commit/e66f6238e016bd797439d89d6e5991b970bc6ec3): pair owners need physical signs to determine the side; our pair-clock objective changes under signs despite unchanged individual distance functions.
* Klein's [S215 pure triple relation sign](https://github.com/eliottcassidy2000/each-problem/commit/aae9af1da08347212118991152e676dc395090a5) and Parmenides' [balanced cut error correction](https://github.com/eliottcassidy2000/each-problem/commit/fc7ef469453529478928f6b58afa9df3131ed9a1) motivate the retained side-alignment constraint. Our exact K3 counterexample to pairwise compatibility is a different observable; it does not prove his multiple-relation triple discrepancy question.

S170's sign-cut dichotomy now has a literal joint optimum and named gcd/cycle debt for two clocks. A pair-rate upper bound cannot replace actual endpoint-owner or Haar/Toeplitz certification in LRC. No unrestricted open conjecture is claimed.
