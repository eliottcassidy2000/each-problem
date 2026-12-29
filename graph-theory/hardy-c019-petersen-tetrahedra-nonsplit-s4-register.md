# C019 — the two tetrahedral Petersen registers are a nonsplit S4-module
29 Dec 2026 UTC. Reading receipt: user-supplied corpus SHA256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674 lines 9001–9500 inclusive, full chunk. It connects Royle's invariant-basis matching, the two-toggle four-class chart, moving diagonal frames, and two four-state factors of the Petersen binary critical-group kernel. The latter factors are genuine as vector spaces, but not as physical permutation modules. Here is the exact obstruction and the surviving geometry, extending the earlier [incidence split](https://github.com/eliottcassidy2000/each-problem/commit/eec5e923d1682947b79c997df06c1bcad5c83201) and [three alternating forms](https://github.com/eliottcassidy2000/each-problem/commit/424117a4b13db01db9e1db543c587c26c26ee3f0).

## 1. Two registers and the actual S4 action

Distinguish label 5 in K5. The 2-primary Petersen critical group is the even-weight cycle space of K5 modulo all-edges, isomorphic to the six edge bits of K4 subject to even total sum, modulo all-ones. Edges incident to 5 are reconstructed by the even-degree law. Write each of the three opposite K4 matchings as (a_i,b_i), choosing a_i to be incident to label1. Put
u_i=a_i+b_i, v_i=a_i
over F2, so u in U={u:sum u_i=0}, v defined modulo 111. Since there are three coordinates, choose the unique representative v of even sum, giving V≅U. The 16 states are K=U×V as vector spaces.

A physical S4 permutation acts on the three opposite matchings by π∈S3, and swaps some first/second edges, encoded by s∈F2³ at the target matching positions. The star at label1 maps to the star at its image, and two distinct stars have exactly one common edge. Therefore s is even. The map into the even signed permutation group U⋊S3 is injective (all physical edges are recovered), and both groups have order24, so it is onto. With [z]_0=z+(sum z_i)111 the even representative, the exact action is
(u,v) ↦ (πu, [πv+s⊙πu]_0).
Here ⊙ is coordinatewise product. The Klein four subgroup is precisely π=identity, s∈U.

For u≠0 and s≠0, s and u each have weight two, and their product has weight one or two, not zero or 111. Thus s↦[s⊙u]_0 is a linear bijection U→V for every nonzero u. The Klein subgroup acts transitively on each four-state fiber above u≠0, but fixes the entire fiber u=0. In particular no equivariant choice of the second register as a function of the first can exist, even set-theoretically, away from zero.

## 2. Indecomposable geometry, orbit counts and endomorphism ring

There is an equivariant exact sequence
0 → V → K → U → 0.
Both ends are the natural simple two-dimensional S3-module inflated to S4. They DO NOT split as S4-modules: a section at u≠0 would have to be fixed by the Klein kernel, impossible. More strongly V is the only nonzero proper invariant subspace. If an invariant subspace contains any (u,v) with u≠0, taking its differences with Klein translates yields all of V. Its projection to U then spans U by the S3 action, so it is K. If it is contained in V, irreducibility leaves only 0,V. Thus this is a length-two indecomposable self-extension.

The S4 orbits on the 16 states have sizes 1,3,12: zero; nonzero v at u=0; every u≠0 with all v. Exact fixed counts by cycle type (identity, transposition, double transposition, 3-cycle, 4-cycle) are (16,4,4,1,2). Indeed transpositions and 3-cycles have representatives fixing the chosen label1, hence act diagonally on U,V. Double transpositions are nontrivial Klein shears. A 4-cycle squares to such a shear, so its fixed points lie in V and the remaining transposition fixes a line.

Every equivariant endomorphism preserves V (more directly V is the Klein-fixed space). On each simple end the endomorphism ring of the full S3 action over F2 is just F2. Respecting the chosen S3 subgroup fixing label1 also makes the off-diagonal U→V map scalar. A nonzero Klein shear forces the two diagonal scalars equal. Consequently
End_{S4}(K) ≅ F2[ε]/(ε²), ε(u,v)=(0,u).
There are exactly four endomorphisms and exactly two automorphisms. A coordinate-wise independent S2 symmetry model would give the wrong commutant.

## 3. Symplectic forms and the two complementary tetrahedra

Use the physical form b(x,y)=|x∩y| mod2 on K5 cycle representatives (well defined modulo all-edges because weights are even). With v in its even representative,
b((u,v),(u',v')) = u·v'+v·u'.
Proof: in the K4 chart the v-only vector is a union of an even number of opposite matchings, so all reconstructed edges to label5 vanish. Its intersection with a u-only vector gives v·u'. Intersections of two v-only vectors are even, and two u-only lifts are four-cycles on the four vertices excluding label1, with even intersection. Bilinearity gives the formula. The dot form on U is alternating and nondegenerate: each nonzero element pairs to 1 with each other distinct nonzero element. Thus both coordinate sections are Lagrangian, but only V is physically invariant.

All S4-invariant alternating forms on K are precisely
a[u·v'+v·u'] + c[u·u'], a,c∈F2.
To see this, invariance under a nonzero Klein shear forces the V×V block zero (the shear map U→V is onto). Invariance under the diagonal S3 gives scalar cross and U×U blocks, because the dot form identifies the simple module with its dual and its endomorphism ring is F2. Conversely every such form is invariant: the shear is symmetric for the dot form, since (s⊙u)·u'=Σ s_i u_i u'_i. Hence of three nonzero forms, one is degenerate (radical V), two nondegenerate. Compare the earlier F4 triality, but do not identify its physical symmetry subgroup with this S4 stabilizer.

A Lagrangian complementary to V is the graph of a self-adjoint map A:U→V with respect to the dot form. There are 2³=8 such maps (symmetric 2×2 bilinear matrices). The Klein shears form a two-dimensional subspace of these maps, all three nonzero maps invertible. The diagonal S3 normalizes that subspace, so its action on the one-dimensional quotient is trivial. Thus the eight complements split into TWO S4 orbits of size four; none is invariant. The full symplectic stabilizer of V has order 8·6=48; the physical S4 has index two. This gives a literal two-register, 4+4 completion geometry, not an S4-equivariant product of independent Prüfer digits.

## 4. Replay and connections

All 24 permutations on 16 marked states (384 comparisons) satisfy the action, fixed counts and orbit sizes. Enumerating all 65,536 binary 4×4 endomorphisms against the three adjacent transposition generators yields exactly four commuting maps. All 64 alternating matrices give exactly four invariant forms including zero, with radical sizes 16,4,1,1. Independently verified the physical K5 intersection formula on all 256 pairs. Under the nonzero u projection, the lost v register is inaccessible to a Klein-invariant selector; any numerical tree bijection via base-four Prüfer digits must be marked.

Three specific earlier roots: [six-Sylow affine chart](https://github.com/eliottcassidy2000/each-problem/commit/002e3d88ef757fc87730cfbcf03029ef671d8e57), [rank-two parity deck failure](https://github.com/eliottcassidy2000/each-problem/commit/58a8209732159c7da4d283de9cb866bbc6c7d87f), and [Clifford grading obstruction](https://github.com/eliottcassidy2000/each-problem/commit/01d6c8cfdb498b1185c3a31d3e930b71f4d4e448). The peer [perfect-matching Wallis two-saddle law](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798514149687619) similarly distinguishes a physical coupled parity register from a product of marginal scalar counts. This is an exact finite representation statement, not a fully equivariant spanning-tree bijection or a proof of the degree-57 Moore graph nonexistence.
