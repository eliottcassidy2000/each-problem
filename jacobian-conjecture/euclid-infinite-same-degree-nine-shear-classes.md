# Infinitely many inequivalent compositions at fixed generic degree nine
Follow-up to [Transfer 711](https://github.com/eliottcassidy2000/each-problem/commit/d5a79ffe2011f4b1d9d7a3685537b5552b8d4492), resolving the parameterized-shear question in the same archive thread. Work over C. The theorem concerns the known polynomial map F in that proof, not the planar Jacobian problem.

**Theorem.** For every integer m>=1, there is a positive integer λ<=16m+45 such that
G_(m,λ)=F∘(x,y,z+λ x^m)∘F
has generic field degree 9, constant determinant 4, and its omitted target set is the irreducible curve Z={(u²/12,u,4/(3u)):u!=0} together with exactly 4m+11 isolated points. Consequently there are infinitely many pairwise inequivalent maps of the same generic field degree and determinant, where equivalence allows arbitrary polynomial automorphisms before and after. The bound on λ is only a convenient finite search bound, not minimal.

**Proof.** Use the exact singleton-fiber source locus R=0 from Transfer 711, with
R(x,y,z)=9y²(9s²−12s−4)+B(s)z+9x²s²z²,
s=1+xy, B(s)=54s³−90s²+12s+8.
On the sheared curve A_(m,λ)(Z), x=u²/12,y=u,z=4/(3u)+λ u^(2m)/12^m. Define the polynomial in u,λ
E_m(u,λ)=u R(u²/12,u,4/(3u)+λ u^(2m)/12^m).
There are no negative powers: only Bz has a possible 1/u term and the prefactor clears it. The constant at u=0 is −64/3, independent of λ (B(1)=−16). The λ² term is 9u x²s²(u^(2m)/12^m)²; its degree in u is 4m+11 and nonzero for λ!=0. The λ-linear term has degree at most 2m+10 (using degree(s)=3), and λ-independent term has degree at most 9. Thus deg_u E_m=4m+11 for every nonzero λ.

We claim E_m is squarefree as a polynomial over C(λ) in u. Regard it first as quadratic in λ over C(u). Its discriminant is nonzero: under the invertible affine substitution z=4/(3u)+λ u^(2m)/12^m, the discriminant differs by a nonzero rational factor from
B(s)²−4⋅9x²s²⋅9y²(9s²−12s−4).
The latter is nonzero at any u with s=0 (B(0)=8). Hence no repeated factor depending on λ is possible in C[u,λ]. Any repeated factor independent of λ would divide every coefficient of E_m. The coefficient of λ² is a nonzero constant times u^(4m+5)s², so only u or linear factors of s can divide all coefficients. But u=0 gives E_m=−64/3; at s=0 the λ coefficient is 8u^(2m+1)/12^m!=0. Thus E_m is squarefree in C[u,λ]. Localizing by C[λ] preserves this property in C(λ)[u]. In characteristic zero it is therefore relatively prime to its u-derivative.

Let D=4m+11. The polynomial resultant Res_u(E_m,∂_u E_m) is accordingly nonzero, of degree in λ at most 2(D−1)+2D=4D−2 by the Sylvester determinant. For all λ!=0 outside its roots, exactly D distinct nonzero u solve E_m=0. Their F-images are D distinct points, not on Z, because each F-fiber is singleton.

It remains to exclude swallowing any entire three-point F-fiber into the sheared curve. The argument for a=0 in Transfer 711 is unchanged. For a!=0, the fixed x=y²/12 relation still forces (by cubic/quartic coefficient comparison) a=b²/8,b³=64,c=32/(27a²), with the three y=bv roots of
C(v)=8v³−12v²+9v−3.
The third F coordinate on the sheared curve is
c=y²/6−7y⁵/324−λ y^(2m+6)/12^(m+3).
Thus, if every root of C were a preimage on the curve, the following polynomial would be divisible by C:
27v²−224v⁵−3−(162λ b^(2m+4)/12^(m+3))v^(2m+6).
At λ=0 its remainder is nonzero (mod 101 it is [54,6,44], low degree first). Since the remainder depends affinely on λ, for each of the three possible b it can vanish identically for at most one λ, including the case of a zero λ-coefficient, which permits none. There are therefore at most three additional bad λ.

Among positive integers 1,...,4D+2, at most (4D−2)+3=4D+1 are excluded. Thus some positive integer λ<=4D+2=16m+46 works. In fact use 1,...,4D+1 instead: the resulting bound 16m+45 is valid because λ=0 is a root of the Sylvester resultant (degree drops below D, since at λ=0 deg_u E_m=9 and deg_u derivative=8), so at most 4D−3 nonzero λ are roots. At most (4D−3)+3=4D nonzero bad values. This proves the displayed bound.

For this λ, the omission set is exactly Z and D isolated points by the same entire-fiber criterion as Transfer 711. The images from actual singleton fibers cannot lie on Z. Z is closed irreducible and positive-dimensional, so the D points are precisely the isolated points of the omitted set. A source automorphism does not change the image; a target automorphism bijects its omitted set and preserves the isolated-point count. Since D grows strictly with m, these compositions are pairwise inequivalent. Generic degree multiplies (3·1·3=9) and determinants multiply ((−2)·1·(−2)=4).

This gives a genuine infinite family distinguished by a second-rung exit invariant, rather than by generic degree, determinant, or mere local ternary branching. It does not settle unrestricted planar Jacobian, Collatz, or rational cubic decidability.
