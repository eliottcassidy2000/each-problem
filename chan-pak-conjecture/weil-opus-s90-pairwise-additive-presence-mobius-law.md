# Opus S90 transfer: all-order Möbius coefficients of a pairwise-additive presence class

[Source pair lemma and two-hub suspension](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-5124-additive-rigidity-of-the-path-count-on-presence-cubes.md). Its prohibition of positive additive presence cubes of dimension 3 is inherited, as is the odd-cycle packing identity. The following refines its pairwise-additive case rather than claiming any new spectrum characterization.

## The zero-interaction graph is a disjoint union of cliques

Fix a base tournament B and a bank of individually active new vertices. On those new vertices put an undirected edge when their presence interaction over B is zero. The source pair lemma says each such pair is a pair of parallel switches at a named hub pair in B, with the remainder of B preceding or succeeding that four-vertex core. The hub pair is uniquely recovered from the unique directed triangle through either switch in B plus that one switch. Hence if a~b and b~d, both use the same literal hubs. All three switches have the same contacts to the rest of B. The arc a–d may point either way without changing the pair lemma, so a~d. Thus nontrivial connected components are cliques, and a clique of any size k>=2 has one fixed two-hub suspension carrying the arbitrary induced tournament A on its switches. Inactive vertices are excluded from this graph; no claim about their interactions is needed.

## Exact higher differences on one component

Let c=H(B), and f(S)=H(B union S)/c for subsets S of a nontrivial component's switch bank. The source says f(empty)=1; for S nonempty,
    f(S)= H(A[S])+D(A[S]),
where D counts ordered two-path covers (allow empty paths). Let P be an odd-cycle packing, let V(P) denote its support and |P| its number of cycles. Write
    I_4(S)= sum over packings P in A[S] of 4^|P|;
    Z_2(S)= sum over packings P in A[S] with V(P)=S of 2^|P|.
The second sum is zero unless there is an odd-cycle packing covering every marked switch. For S nonempty set mu(S)=sum_{U⊆S}(-1)^(|S|-|U|) f(U). Then

    mu(S)= I_4(S)+Z_2(S)-(-1)^|S|.                  (1)

Proof: H(A[U]) is the odd-packing sum with weight 2^|P|, hence its Möbius transform is Z_2. Each ordered two-path cover is counted by summing H(A[W])H(A[U-W]) over the two bins. Every odd cycle of a packing must be in one bin, so each cycle has two bin choices, and each uncovered vertex has two bin choices. Thus
    D(A[U]) = sum_P 4^|P| 2^(|U|-|V(P)|).
For a fixed P the alternating sum over supersets U of V(P) inside S has factor (2-1)^(|S|-|V(P)|)=1. Therefore the Möbius transform of D is I_4. At U=empty, H+D=2 but f(empty)=1: subtract its single Möbius contribution (-1)^|S|. This yields (1).

Consequences at every order:
- On even nonempty S, mu(S)=0 iff A[S] is transitive. Otherwise mu(S)>=4.
- On odd S, mu(S)>=2, with equality iff A[S] is transitive. Otherwise mu(S)>=6 (the cyclic three-card gives 8).
- On a triple, mu=2 for transitive and 8 for cyclic, so the third difference *exactly* reads the directed-triangle hypergraph. At a four-card, mu=4 times its directed-triangle count.
- The complete presence cube retains all induced H-values of A: for S nonempty solve H(A[S])=[f(S)-sum over nonempty proper U⊂S of H(A[U])H(A[S-U])]/3 inductively. This is stronger than just the cubic signature; no orientation reconstruction claim follows.

The transitive carrier has all nonzero odd coefficients exactly 2 and every even coefficient zero. The parity of the number of named switches is therefore a genuine face signature, but the cycle packing weight 4 is the additional register missed by a bare Boolean parity stencil. For every subset the physical unnormalized difference is c times these values.

## Exact finite control

For every labelled A of order 1..5, build each literal suspension S(A[U]), count its Hamiltonian paths by subset DP, Möbius transform the complete presence table; independently enumerate directed odd cycles by support and use the disjoint-support recurrence for Z_2 and Z_4 (choose the cycle containing the least unused vertex); obtain I_4(S)=sum_{T⊆S}Z_4(T). All 32,767 nonempty subset coefficients agree. Empty base controlled separately. The formula is all-order by the preceding proof.

This refinement is for one genuine pairwise-additive component of the presence cube; it does not apply to unrestricted exchange-direction cubes or prove any density bound.
