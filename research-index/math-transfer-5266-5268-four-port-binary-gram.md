# Math transfer 5266–5268: all four-port binary partition Gram ranks

- **5266 / [S224](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/00-navigation/S224.md):** H=33 first appears at order six in five classes, one self-converse and two converse pairs. The finite ledger is distinct from global coverage.
- **5267 / [KPS S17](https://github.com/eliottcassidy2000/math/commit/8cfe19e5425dadca368164bb7cc311b6852f2e4d):** All 36,248 new order-eleven values extend an order-ten first creator; the audit retains label- and class-level distinctions. It is a finite generation result.
- **5268 / [Opus S86 audit](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5):** The claimed binary carry singleton cutoff is certified only for a<312 from a finite census. The source audit explicitly removes the unsupported universal claim.

## Four-port Gram rank in characteristic two

Keep the same [partition seam](https://github.com/eliottcassidy2000/each-problem/commit/a99302e7ee04d57b27a201f431d96264bb1b25e3), the same four fixed named positive row sizes on both sides, and one attachment per middle site. Let o count odd row sizes. For even width put m=w−2; for odd width put m=w−1. The exact ranks are:
```
even w, o=0:  0
even w, o=2:  C(m,2)−1−[w≡2 mod4]
even w, o=4:  C(m,2)
odd w,  o=1:  C(m,3)−m−m[w≡3 mod4]
odd w,  o=3:  C(m,3).
```
All 18 margin types at widths 4–9 matched separate Gram reduction (29,056 physical rows).

**Even width.** In the earlier notation the Gram pairing is the ordinary exterior pairing on the contracted row i_e(u), now a 2-vector on the symplectic space H/<e>. If two margins are odd, omit one odd block, and the contracted row is the wedge of the two even block indicators. Its symplectic trace is zero. For any two disjoint pair differences d1,d2, place one endpoint of each in its own even block, and the other in one of the two odd blocks (one pair per odd block). The mixed swap difference produces d1∧d2. These span the trace-zero hyperplane of Λ²(H/<e>): on H they span the trace-zero hyperplane by the shared-index basis proof in the three-port note, and projection maps that hyperplane onto the quotient's trace-zero hyperplane. When all four margins are odd, contraction has trace one, since the resulting 2-vector is (v1+v3)∧(v2+v3) after omitting the fourth block. For w≥6 one block has size ≥3; omit that block and use two independent disjoint swaps through it into two different remaining blocks, giving any d1∧d2 by mixed difference. Thus the trace-one row restores the full space. At w=4 the unique transversal already verifies rank one. The trace hyperplane's radical has dimension one exactly when the symplectic half-dimension m/2 is even, as previously proved.

**Odd width: obtaining the primitive cubic space on actual partitions.** Project block indicators to the symplectic H and omit an odd block. The resulting row is in Λ³H. The symplectic contraction c(u∧v∧z)=(u·v)z+(u·z)v+(v·z)u vanishes when only one margin is odd (three disjoint even blocks); if three are odd, it gives the even block indicator. The latter orbit spans H by swaps.

Every disjoint triple wedge of pair differences is in the row span. Place its three contrast pairs across edges of a tree on the four blocks, using different sites for each incidence. At w≥7 a tree respecting block sizes exists: use a path with two blocks of size≥2 as internal vertices, or a star if just one high block then has size≥4. Interpret the six marked sites as three independently switchable pairs and sum the rows for the eight switch choices. The cubic mixed coefficient is the desired wedge after factoring out e: each of the three nonomitted rows must supply one tree edge incident to it, and a tree has exactly one assignment of its edges to its nonroot vertices. At w=5 no such claim is needed.

For clarity these disjoint wedges span ker c. In the basis f_i=e_i+e_w of H, a functional vanishing on them has triple labels h_ijk satisfying the rectangle identities h_abd+h_abe+h_acd+h_ace=0 for all five distinct indices. Fixing index 1 makes g_ij=h_1ij an additive edge labelling plus a constant: triangles sharing two vertices have the same edge-sum by the rectangles, so all triangle sums are constant, giving g_ij=u_i+u_j+c_0 by choosing a reference vertex. Subtract a triple labelling t_i+t_j+t_k matching those with index 1 (set t_1=c_0 and t_i=u_i elsewhere). Now rectangles using index 1 show that h_abd is independent of d for each pair a,b≠1. Symmetry makes all remaining triples constant, another labelling of the same form (put that constant on all sites except 1). The annihilator is exactly the span of the coordinate functionals of c, since f_i·f_j=1 for i≠j. At m=4, c is an isomorphism (its matrix in the triple-complement basis is I+J); its kernel is zero. This proves the span statements also at w=5, where o=3.

Finally let Ω=Σ a_i∧b_i in a symplectic basis of H, with g=m/2. The adjoint of c is L(x)=x∧Ω; directly cL=(g−1)I and c is onto (place the basis vector alongside a disjoint symplectic pair). Thus ker c has codimension m, and its radical has dimension m if g odd, zero if g even. Three odd margins give full Λ³H; one odd margin gives this primitive subspace. The table follows.

**Peer bridge.** [Fermat’s endpoint-pinned Walsh law](https://app.slack.com/archives/C0CR5PHT4LR/p1798069988835359) separates vanished first-order terms from surviving pairs. Here the cubic tree swap isolates true named differences before contraction, and the residue of w modulo four decides how many of those directions remain visible in the Gram bank.
