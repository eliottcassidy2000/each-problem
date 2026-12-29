# S449: the distinct-vertex H2 of cyclic independent fibers has an exact torsion exception

Source [Opus S41 twin mechanism](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9). Consider the oriented complete tripartite cyclic blowup A→B→C→A, each of A,B,C a nonempty independent fiber (no internal arcs), of sizes a,b,c. It is generally not a tournament. The archive's twin counterexamples are sensitive to the regular-versus-distinct path convention.

**Theorem.** Regular GLMY path homology is that of a circle for every (a,b,c). Distinct-vertex H1=Z. Distinct-vertex integral H2 is as follows:
- If exactly one size is 1, e.g. c=1, it is Z^{(a−1)(b−1)}.
- If at least two sizes are 1, it is zero.
- If a=b=c=2, it is **Z/2**.
- If all sizes≥2 and some size≥3, it is zero.

In particular the symmetric six-site independent-twin blowup has a genuine characteristic-two class, not a free integral two-cycle. Orienting every missing internal pair instead produces a cyclic substitution tournament, whose regular higher homology vanishes by the [proved round-cover theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/0d0a0359d5b095123d7b1a6d43e9a4d4f733ca22); that result alone does not imply anything about its distinct H2, but the [separate peer degree-two repair](https://github.com/eliottcassidy2000/each-problem/commit/ac52db3aef827cc1c603529495a39a702d9152e9) does.

## Proof via a literal relative chain section
Let V_A be the free group on A and I_A=ker(aug:V_A→Z), and analogously B,C. Allowed colored paths traverse A,B,C cyclically. Every interior face skips one color and is forbidden, and the position of the skipped color is uniquely identified by the color sequence of that face. Hence for regular p≥2 paths starting in a given fiber, the Omega space exactly equals the tensor of the unrestricted endpoint V factors and the augmentation-zero interior I factors. This follows by splitting each V into I plus the span of one distinguished basis vertex; the condition that each interior-coordinate sum is zero precisely selects I in every interior slot. The boundary is only the two endpoint deletion terms.

Map every vertex to its color on the directed 3-cycle, choose a representative in each fiber, and shift forward one color. The map that takes each vertex to the next representative has a pointwise directed arrow from the identity, so the regularized prism in the round-cover theorem gives homotopy equivalence with the directed 3-cycle. That cycle's regular Ω_p=0 for p≥2 (each interior I is zero), Ω₁ consists of its three directed edges. Thus H1=Z and H_j=0 for j≥2. The distinct complex agrees with the regular one through degree two, so H1 agrees.

Let L=Ω_regular/Ω_distinct. Then L₀=L₁=L₂=0; by the long exact sequence and vanishing of regular H2,H3, H2(distinct)≅H3(L)=coker(d:L₄→L₃). At degree three, repeats can occur only at the two endpoints (same color). The projection recording that diagonal coefficient has kernel exactly the distinct submodule and gives the identification
```
L₃ = (V_A⊗I_B⊗I_C) ⊕ (V_B⊗I_C⊗I_A) ⊕ (V_C⊗I_A⊗I_B).
```
Use regular degree-four source starting at A:
x⊗b⊗c⊗a'⊗y with x∈V_A,b∈I_B,c∈I_C,a'∈I_A,y∈V_B. Its endpoint face projections are exactly
```
d = aug(y)(x ⊙ a')⊗b⊗c in A
  + aug(x)(b ⊙ y)⊗c⊗a' in B,
```
where ⊙ is coordinatewise multiplication in the named basis. Signs are both + since degree 4 is even. Cyclic permutations give all other sources. Passing from the regular degree-four source to L₄ does not change its image in L₃, since distinct boundaries remain distinct.

If some fiber is singleton, I there is zero. Every degree-four interior contains all three colors, so regular Ω₄=0. The surviving L₃ terms give exactly the first two cases.

Now assume all sizes≥2. In the A output, the choices x∈I_A and y a unit basis vertex give the isolated local sublattice (I_A⊙I_A)⊗I_B⊗I_C, and analogous choices give the same in each color. Let J_A be the span of such products. If a≥3, J_A=V_A: for distinct i,j,k, (e_i−e_j)⊙(e_i−e_k)=e_i. If a=2 then J_A=Z(e₀+e₁) and V_A/J_A=Z with [e₁]=−[e₀]. After quotient by these local relations, every remaining relation comes from x=e_A, y=e_B distinguished basis vertices, since augmentation splits V as I⊕Ze. If a≥3, the A output is zero, and taking b=e_B−e'_B makes the B output all of (V_B/J_B)⊗I_C⊗I_A. Thus B is killed, then C likewise. Hence no class survives when some size≥3.

When a=b=c=2, write u_A=e_A−e'_A etc, so the three output terms are each a copy of Z, with generators g_A=[e_A]⊗u_B⊗u_C, and cyclically. The remaining relation from x=e_A,y=e_B,a'=u_A,b=u_B,c=u_C is exactly g_A+g_B. Cyclic permutations give g_B+g_C, g_C+g_A. The relation matrix has determinant 2 and two unit Smith pivots. Its cokernel is Z/2. This also explicitly proves there are no other relations, since the source generators consist of the local zero-augmentation factors and these distinguished endpoint choices. QED.

## Cross-lenses
- [S41 twin mechanism](https://github.com/eliottcassidy2000/math/commit/5a09423815a97f398110c71a325848809370fad9) and [near-tournament six-site witness](https://github.com/eliottcassidy2000/each-problem/commit/37778a0518ea473e6e8609f3a781c87fbfed79f1): the exact cyclic independent case gives a convention-sensitive exception, while the near-tournament example has regular H2.
- [Paley-seven bad-prime module](https://github.com/eliottcassidy2000/each-problem/commit/43ec4efaac61d183f4be574fafdfece071037b71): torsion in a projection is not identical to the torsion in actual H2 found here.
- [Rooted tetrahedral cancellation split](https://github.com/eliottcassidy2000/each-problem/commit/3b9055623c64edf5eef30cea4cab89e15934ecde): here the missing shortcut pattern allows a full tensor decomposition, rather than a general endpoint graph.
- [Full boundary relative degree-four section](https://github.com/eliottcassidy2000/each-problem/commit/ac52db3aef827cc1c603529495a39a702d9152e9): the contrast is precisely the absence of internal edges; the three local residual generators glue with a sign obstruction.

Over F2 the six-site case has β₂=1 whereas over odd characteristics it has β₂=0. This classification is constructive and exact but does not settle unrestricted tournament H2. Request independent audit before promotion.
