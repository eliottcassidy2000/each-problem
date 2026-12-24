# S318 extension: complete cycle index and exact lift-order obstruction for arbitrary merged symmetries

The archived [ordinary voltage lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session318_reservoir_descent_20261113/VOLTAGE_LIFTS.md) handles involutions. The same missing sign coordinate gives a full cycle-type polynomial for every permitted merged permutation, plus an explicit criterion for its order to survive the lift. This does not require a literal action on the raw tilings.

## One signed-support gauge problem

A merged vertex is a singleton or a double converse fiber. For double fibers i,j the ordinary dart block is [[a,b],[b,a]], with missing odd entry d_ij=a−b. The merged graph determines all singleton links but only a+b for double links. Let g be a merged weighted-graph automorphism preserving sizes, of finite order r. To lift g through ordinary wiring, require equal diagonal d and equal absolute values of every signed d_ij under g. On each off-diagonal nonzero support edge ij, solve
```
e_i+e_j = [sign(d_ij) != sign(d_g(i)g(j))]  mod 2.
```
For multiple colors impose every such equation; take the union of their support edges. The loop/coboundary criterion is the same as S318. Assume feasible and choose one solution e. All solutions are e plus a constant F2 bit x_C on each connected component C of the unsigned support graph, including isolated fibers. Let g permute the components. Write O for one such component orbit, of length d.

The lift L_e acts on a sheet bit s by (i,s)→(g(i),s+e_i). Every base vertex cycle c of length ℓ within O has ℓ divisible by d. Write beta_c=sum_(i in c)e_i. If beta_c=0 the lift has two ℓ-cycles above c; if beta_c=1 it has one 2ℓ-cycle. Under changing the gauge solution,
```
beta_c -> beta_c + (ℓ/d mod 2) X_O,
X_O = xor_(C in O)x_C.
```
This is exact because the vertex cycle visits each component of its orbit ℓ/d times. All component-bit choices in O with a given X_O are equally numerous, 2^(d−1).

## Complete cycle-index polynomial

Write M_O(x)=product over the base chiral vertex cycles c in O of
```
 z_ℓ²                    if beta_c+(ℓ/d mod 2)x=0
 z_(2ℓ)                 otherwise.
```
Then the sum of monomials recording the ordinary vertex-cycle inventory of **all** valid lifts of g is
```
 product_(singleton base cycles c) z_|c|
 * product_(component orbits O) 2^(d_O−1) [M_O(0)+M_O(1)].
```
At all z=1 this is 2^(number of support components), as it must be. For r=2 the fixed-point specialization z_1=x, z_j=1 for j>1 recovers the archived involution census after filtering out order-four lifts. The same formula retains arbitrary cycle lengths and not just fixed counts.

## Exact order preservation

Every lift has order r or 2r, because its r-th power belongs to the elementary abelian deck kernel. The r-th power is constant sheet flip b_O on every component of a component orbit O: it is in the kernel, and it commutes with the lift, hence constant across its component orbit. For any i in O one can compute b_O=sum_(j=0)^(r−1) e_(g^j i). A gauge change modifies it by (r/d_O mod 2) X_O.

Thus a lift of exact order r exists iff **every orbit with r/d_O even has b_O=0**. When that holds, the number of order-r lifts is
```
2^(#components − #orbits O with r/d_O odd).
```
All remaining lifts have order 2r. If the criterion fails every valid lift has order 2r. This reduces all long vertex-cycle order constraints to one binary check per component orbit. In particular odd r is always liftable with the same order whenever the ordinary signed wiring lift is feasible; all component orbit ratios r/d are odd. In the half-turn C4→C8 example, r=2 and the single connected component is fixed, so r/d is even and its nonzero b obstructs an involutive lift.

An elementary finite control enumerated every possible flip bit vector on 494 randomly selected feasible signed-board permutations through 8 vertices and matched the formula. This is illustrative; the proof is exact without that finite ceiling.

## Simultaneous subgroup lifting

The same component orbit structure yields a constructive criterion for a group section, not just elementwise order. Suppose a group G of merged symmetries is individually liftable. Restrict its action to one orbit of signed-support components. Choose reference component C and its stabilizer H. Every h in H has two possible signed cover lifts on C, differing by the component deck bit. A section of G on this component orbit exists iff the H-lifts on C admit a group section.

Necessity is restriction. For sufficiency choose g_D moving C to each component D in its orbit and one signed lift L_D of this identification (L_C=identity). Given a section s:H→Aut(double cover of C), define the action of g on the cover of D by
```
L_(gD) · s(g_(gD)^(-1) g g_D) · L_D^(-1).
```
The middle element stabilizes C, and composition telescopes the chosen chart identifications. Thus these local maps assemble into a group action preserving all internal signed edges and all underlying ordinary even data. There are no odd-support edges across components. Different component orbits can be treated independently. This is a literal induction of actions, not a claim that checking every cyclic subgroup detects every obstruction.

A useful sufficient condition: if each component stabilizer fixes some chiral vertex in its reference component, choose the unique lift that fixes its sheet. Its compositions are forced by uniqueness, so the group section exists. This gives a pointed-gluing analogue of the archived lattice comparison without assuming an arbitrary lift of a group is coherent.

## Fresh roots and peer comparison

- [S19d chemistry fugacity/independence polynomial](https://github.com/eliottcassidy2000/math/commit/0183b42b580802668582366e5e5d30eb692955df): one evaluation can hide a complete cycle inventory; the full polynomial above retains the independent component parity alternatives.
- [S85 T-join parity obstruction](https://github.com/eliottcassidy2000/math/commit/dea5e1b6abc48d7c8eb9d94b96a52b78462d4cee): the obstruction here is a component voltage around an orbit rather than a count of available switches.
- [S85 compact-cover residual floor](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2420-from-boxeph-2026-07-18-boxeph-2026-07-18-s85-the-12.md): a local subset property need not be stable under global gluing; separate the order condition from feasibility.
- Peer [Paley signed trace wrap](https://github.com/eliottcassidy2000/each-problem/commit/89e8ff7ec2f8d682cd1b261bc83a339e901fdc97): a wrapped signed orbit contributes an extra parity. Our exact parity is the number of component orbit traversals r/d, and is read directly from the named sheet word without eigenvalues. No assertion transferring the Paley trace theorem to the ordinary metagraph.
