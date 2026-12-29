# Every additional physical in-port pays a named pair tariff

Transfer 562, frozen chronological index 5209 (Session181, 2026-11-04). **Proved unconditional within the archive's multiport attachment grammar.** This is not a claim about arbitrary tournament returns, native guard existence, or Chan–Pak.

Source: [S181 multiport evaluator](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/multiport/PROOF.md). For a tournament B, let H count directed Hamilton paths, with H(empty)=1. Let J_B(u,v) count ordered spanning two-path covers whose nonempty first path ends at u and nonempty second path starts at v. The paths have disjoint vertex sets. Write E_u for the end-marked two-slot response, including the allowed empty second slot, F(W)=sum E_u, J(W)=sum_{u,v in W}J_B(u,v). The archive proves for any nonempty prefix A:
```
H(M)=H(A)(H(B)-J(W))+P_A(2)F(W),
E_r(M,2)-H(M)=H(A)J(W).
```

## Theorem
For distinct named ports u,v in every tournament B,
```
J_B(u,v)+J_B(v,u) >= 2 H(B-{u,v}).
```
Consequently
```
J(W) >= 2 sum_{unordered {u,v} subset W} H(B-{u,v})
     >= |W|(|W|-1).
```
In particular zero readiness in this grammar holds **exactly for a single nonempty port**, not for any genuinely multi-in-port strong return, even with an arbitrary nontransitive prefix. A reroot, altered attachment geometry, or removal of actual in-ports is necessary to escape this obstruction.

## Proof by two boundary colors
Fix a directed Hamilton path x_1,...,x_k of B-{u,v}. The empty path is included. Put a_i=1[x_i beats u], b_i=1[x_i beats v], with virtual values a_0=b_0=1 and a_(k+1)=b_(k+1)=0. At the cut i (0<=i<=k), the ordered pair
```
(x_1,...,x_i,u) ; (v,x_(i+1),...,x_k)
```
is legal exactly when a_i(1-b_(i+1))=1. Interchange u,v for a second possible cover. Their combined number at this cut is
```
c_i = a_i(1-b_(i+1))+b_i(1-a_(i+1)).
c_i - (a_i+b_i-a_(i+1)-b_(i+1))
    = a_(i+1)(1-b_i)+b_(i+1)(1-a_i) >= 0.
```
Summation telescopes to at least two. Distinct path/cut/orientation data produce distinct ordered covers: omit both endpoint ports and concatenate the two interior chunks to recover the path and cut. Thus the bound survives summing all H(B-{u,v}) paths. Every tournament has a Hamilton path by elementary insertion, so the second bound follows. The coefficient two is sharp: for a transitive tournament with u,v consecutive in its total order, the only two ordered covers put the smaller port's predecessors on its path and the larger port's successors on the other, with the two choices of orientation; direct inspection gives Juv+Jvu=2 and H(B-{u,v})=1. Also B=C3 gives equality on every pair by direct count.

## Boolean visibility and exact mixed difference
The rooted defect D(W)=H(A)J(W) is a quadratic set function with strictly positive mixed differences. For any W disjoint from {u,v},
```
D(W+u+v)-D(W+u)-D(W+v)+D(W)
   = H(A)(Juv+Jvu) >= 2H(A)H(B-{u,v}).
```
The analogous mixed difference of H(M) is its negative, since F is additive. These are strict supermodularity of the defect and strict submodularity of the Hamilton count, including the formal empty-set evaluator. Therefore knowing all singleton reads and all pair reads suffices to evaluate every Boolean port mask, but singleton reads alone cannot see the curvature. In particular deleting a port always strictly decreases defect if another survives, by at least 2H(A) times the sum of the appropriate two-deletion Hamilton counts. This one-way hide lattice is distinct from actually deleting vertices. The archive's physical +4 witness (W={4,21}, J=3690) cannot be zero-ready for any common prefix A; its defect is exactly 3690H(A). This is a grammar-level proof, not a finite-menu exclusion.

## Finite independent control
All 502,170 unordered marked pairs of labeled tournaments at orders 2 through 6 checked by subset DP. For each mask L, initialize end[L][u]=start[L][u]=1 if L={u}, otherwise use
```
end[L][u] = sum_{v in L-u, v->u} end[L-u][v]
start[L][u] = sum_{v in L-u, u->v} start[L-u][v]
H[L] = sum_{u in L} end[L][u], H[0]=1
Juv = sum_{nonempty proper L} end[L][u]*start[all-L][v].
```
For each n enumerate all 2^(n choose 2) masks; compute both J orientations and compare with twice H[all-{u,v}]. No failures; minimum ratio 2. This enumeration is a control, not the proof.

Connections: [deleted-root positive transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/transport/PROOF.md), [root-module good/mandatory defect slots](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/older/PROOF.md), [variable-quotient obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/branches/PROOF.md). Littlewood's [Boolean hide lattice](https://github.com/eliottcassidy2000/each-problem/commit/3b5482954c5878dbf60f57e0433245619a3b9e93) has the same visibility order; here the quantitative joint residue remains after the singleton reads agree. The next actual construction must either change the marked root or carry a positive defect; retaining more physical in-ports cannot yield a zero-ready return.
