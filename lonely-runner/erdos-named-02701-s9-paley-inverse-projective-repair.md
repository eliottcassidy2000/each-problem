# Named archive transfer 419 (S9): inverse-arc defect and the missing projective vertex

Source session kind-pasteur:2026-07-01:S9, logical index 2701, [frozen receipt](https://github.com/eliottcassidy2000/math/commit/66ef67461d4085e7785039a87ccb9af3c0bd5ce1). Read its session-log proof, script and output, and reflection. The exact 7-site atom circle is valid; a general unit set is not an entire regular polygon. More importantly arithmetic inversion is NOT a different dihedral element on the heptagon. Here is the exact obstruction and its natural repair, extending the archive's geometric vs multiplicative action distinction.

## Geometry
Identify the odd residues mod 2p with F_p by a=p+2x (mod 2p), so p is the center mark x=0. The odd residues form a p-gon, but its p-1 units omit that mark. Multiplication by units acts x↦ux; rotations act x↦x+c. Their generated group is AGL_1(p), order p(p−1). The intersection of the multiplier group with the geometric dihedral group is precisely {±1}: any geometric motion fixing 0 is identity or reflection. Arithmetic unit inversion extends by fixing 0 as x↦1/(4x) for nonzero x. For p>3 this is not affine: if it were ux then x² would be constant on F_p^*, impossible. At p=3 it is identity. Thus in the heptagon the source's two involutions are not both dihedral permutations. This does not change its finite LRC census or prove its two-clash step.

## Exact Paley edge tariff
Let q≡3 mod 4 be any odd prime power, m=(q−1)/2. Orient F_q by sign χ(y−x), χ quadratic. Let J(0)=0, J(x)=c/x with c any nonzero square (the odd-residue inverse uses c=1/4). For x,y≠0,
χ(J(y)−J(x))=−χ(x)χ(y)χ(y−x).
For edges at 0, χ(J(y))=χ(y). Consequently the inversion reverses precisely the edges internal to the two quadratic shores, i.e. exactly 2 binom(m,2)=(q−1)(q−3)/4. Edges meeting 0 and cross-shore edges are unchanged. For q=7 this is six reversals, not the 21 reversals of geometric reflection.

The minimum number of additional flips to make J(Paley) a cut-switching of the converse is exactly m. Switching the nonzero vertices according to χ makes the entire nonzero subboard agree. Assigning the sign at 0 either way leaves m discrepant root arcs. Conversely compare any switching to that reference and let k be the smaller number of changed signs among the 2m nonzero vertices, so 0≤k≤m. If k≥1 the internal disagreement is k(2m−k)≥2m−1>m for q≥7. If k=0 the root disagreements are exactly m. Thus precisely two switching classes attain the optimum (normalized at 0). At q=3 the minimum is one but three classes attain it. Direct replay: 21,096 arc checks across 14 primes and all 263,236 marked switches at q=3,7,11,19.

## One extra vertex repairs the twisting exactly
Use the projective line P¹(F_q), representatives v_x=(x,1), v_∞=(1,0). Set S_xy=χ(det(v_y,v_x)) off the diagonal, 0 on it. This is a skew-sign matrix extending the finite tournament. For A∈GL₂, write A v_x=λ_x v_{g(x)} where g is the associated projective map and λ_x≠0. Then
S_{g(x),g(y)}=χ(det A) χ(λ_x)χ(λ_y) S_xy.
Thus all PGL₂ motions are signed switching symmetries, with determinant quadratic character deciding whether the operation additionally takes converse. This statement is projectively well-defined since multiplying A by a scalar changes det by a square and the two endpoint factors cancel. The inversion matrix [[0,c],[1,0]] has nonsquare determinant −c, sends 0↔∞, and has λ_x=x at finite nonzero x. The two shores' sign pattern is the exact switching mark; retaining the extra vertex eliminates the root-arc defect. The finite inverse J fixes 0 artificially, which is why it pays the m-edge repair.

This is the archive's p-gon/tournament action made genuinely equivariant, not a claim that a unit polygon alone determines safe measure. It is also a finite local GL₂ analogue of keeping determinant and endpoint weights in actual GLn source; the folded cubic mod-four decoder separately distinguishes all lost signs. See [GLn cubic decoder](https://github.com/eliottcassidy2000/each-problem/commit/646e48b53d3d2e2271155ce8c83f8104aa8bd9ae).

Three source roots:
- [Named cyclotomic orbit of an AP](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/01-canon/theorems/THM-403-cyclotomic-witness-orbit-of-the-AP.md): geometric translation versus multiplier.
- [Integral signed cut-cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md): retain named switches, not just scores.
- [Paley difference-set coverage](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be): support and homological distinctions. The p=7 extension has an actual 7→8 mark, independent of conjectural Moore 3→5 analogies.

Next: does the geometric vs full projective tournament observer yield a sharp literal safe-set certificate beyond the full-orbit LRC census? The numerical pentagon minimum and unrestricted LRC remain distinct.
