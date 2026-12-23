# S232: subgroup packing quotients as exact 5-ary code and matroid evaluations

Cauchy chronological rotation 100/5413. Source [S232 packing mass proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session232_automorphisms_20261109/packing_mass/PROOF.md). Its R5 has exactly five fixed two-colored packings and two free C5 packing orbits (ten additional objects), versus a free Hamilton-path action on fifteen words. C3 has three packings fixed by C3. We extend the comparison to every possibly diagonally coupled subgroup of an arbitrary ordered join of r R5 blocks and s directed triangles.

Let G=Aut(R5^r=>C3^s)=C5^r×C3^s, where power denotes ordered SCC join, not disjoint unlabeled product. Any subgroup A splits into its primary codes C⊂F5^r and L⊂F3^s, of dimensions k and l. Let M_C be the column matroid of any generator matrix of C. For J⊂[r], write rho(J) for its column rank, and wt(u) for the Hamming weight of u∈C.

**Exact coarse count, mass, and full stabilizer register.**
```
m_A = 15^r 3^s / (5^k 3^l)
c_A = (15^r 3^s / 5^k) sum_(u∈C) 3^(-wt(u))
    = 3^s 5^r sum_(J⊂[r]) 2^|J| 5^(-rho(J))
    = 3^s 5^r (2/5)^k T_(M_C)(7/2,3).
```
Here m_A is both packing groupoid mass and Hamilton-path orbit count; c_A counts coarse packing orbits; T_M is the ordinary matroid Tutte polynomial. In particular c_A/m_A=3^l sum_C 3^(-wt).

Proof by two named observations. Burnside: a translation nonzero in wt(u) coordinates fixes 5 instead of15 packings there, and C3-triangle packings are fixed by the entire 3-group. This gives the weight enumerator formula after dividing by |A|. Alternatively let J be the set of coordinates where the packing belongs to the free R5 part. There are 5^(r−|J|)10^|J|3^s named objects with exactly this support. Their stabilizer order is 5^(k−rho(J))3^l, and orbit size is5^rho(J), because the only active action is the projection of C to J. The exact number of orbits at that named J is therefore 5^(r−|J|)10^|J|3^s/5^rho(J), proving the rank register. This gives every stabilizer-order histogram, not just the coarse count. Substitute x−1=5/2,y−1=2 in T_M=sum_J(x−1)^(k−rho(J))(y−1)^(|J|−rho(J)) to obtain the last formula.

## Sharp subgroup extremes (fixed r,k,l)

The maximal coarse-to-mass ratio is
```
3^l (7/3)^k.
```
For any k-dimensional code take an information set of k coordinates. Projection onto them is bijective, and each full word has weight at least its projected weight. Summing 3^(-wt) over the full code is at most the unrestricted k-coordinate weight sum (1+4/3)^k. This is attained by a coordinate subspace; equality requires all other columns zero, since every summand is nonnegative and decreases under any additional nonzero coordinate.

For k≥1 the lower bound is
```
c_A/m_A ≥ 3^l [1+(5^k−1) 3^(-4r·5^(k−1)/(5^k−1))].
```
Indeed each nonzero coordinate column is nonzero on exactly4·5^(k−1) codewords. Over the 5^k−1 nonzero words the mean weight is at most the exponent displayed; convexity of 3^(-w) gives the lower bound. Equality requires no zero columns and all nonzero words of equal weight. This happens precisely for equal repetition of every projective point of PG(k−1,5), up to scaling individual columns and choice of generator basis. To see necessity for k≥2, the number of columns in each projective hyperplane must be constant. Its point-hyperplane incidence matrix is invertible over Q: the diagonal of its Gram matrix is (5^(k−1)−1)/4 and off-diagonal (5^(k−2)−1)/4, whose difference 5^(k−2) is positive. Thus the projective multiplicities are constant. For k=1 the statement is immediate. Hence the bound is sharp whenever r is a positive multiple of (5^k−1)/4.

Examples: r=2,k=1,l=s=0 gives mass45. The coordinate subspace gives 105 coarse orbits, while the diagonal C5 gives only65. The same scalar mass and order of acting group conceal a genuine stabilizer-dependent difference. For the simplex code k=2,r=6,l=s=0 all nonzero words have weight5, giving mass455625 and coarse count500625, ratio89/81. Repeating its projective columns t times gives ratio1+24·3^(−5t)→1 despite the nonfree packing action (empty packing still fixed by the full subgroup). More generally repeated simplex codes exhibit relative agreement of mass and coarse count without an equivariant path/packing bijection or groupoid equivalence.

Verification: exact Burnside weight sums and independent support-projection cardinality counts agreed on 100 explicit systematic two-dimensional code matrices of lengths2..6, and the three special examples above. The all-order formulas and extrema are proved by the action and code arguments, not inferred from those finite checks.

## Crosswalk

* S232 source's mass-versus-coarse distinction now has a named primary-code register instead of only full product subgroups.
* S210 [odd-primary packing carrier](https://github.com/eliottcassidy2000/each-problem/commit/70b03661d700f71d5d173b6f4570070872cef216) keeps primary symmetry factors; here the code projection rank measures which of those factors really acts freely.
* S224 [exact SCC symmetry scaling](https://github.com/eliottcassidy2000/each-problem/commit/c46f0e7e51c17ca6d53f4c701f7b5c2c10158b5e) distinguishes ordered word counts from converse symmetries. The present quotient uses vertex actions, not converse, and retains the ordered SCC labels.
* S226 [integral lattice inverse](https://github.com/eliottcassidy2000/each-problem/commit/900151fe97b7870a61c28b345284910a327d2e0e) prices an exact primary register before physical realization; here the full support-rank histogram is an exact groupoid sidecar.
* Peer [S128 named reflection register](https://github.com/eliottcassidy2000/each-problem/commit/3906fd595af76667fae30202512fafc8e0d9e716) and [S197 path-pointed measure](https://github.com/eliottcassidy2000/each-problem/commit/7187dad2cf7b4b31a9344a2e17a52ea3dc3d408c) show that named subgroup actions cannot be replaced by an unmarked measure. The Tutte evaluation is a literal finite stabilizer dictionary, not a claim about general shtuka cohomology.

Next: investigate analogous codes for other prime-order automorphism blocks, using their full fixed-point spectra. The Hamilton-path orbit gaps remain intact, and Chan–Pak remains open.
