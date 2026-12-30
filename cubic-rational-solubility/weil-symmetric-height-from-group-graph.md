# Symmetric height comparison from a projective group graph

2026-12-30. Supplemental cubic witness session. The additional input is an actual projective group presentation of A/K, with finite equations for inversion and doubling graphs. No precomputed canonical height comparison is needed.

## 1. Symmetric embedding
From any projective embedding A -> P^r with very ample H, use x -> (x,[-1]x) and Segre coordinates. Its line bundle L=H tensor [-1]^*H is symmetric and very ample. The image ideal and graph of [2] in the new coordinates are obtained by bounded elimination of the supplied graph equations. (All equalities below are on A; saturate projective ideals or use the finitely many affine charts.) Let a regularity bound m0 ensure that for j>=m0 ambient homogeneous degree-j forms restrict surjectively to H^0(A,L^j); the regularity bound is obtained from the homogeneous presentation by standard bounded syzygies/Groebner degrees. Take m>=max(1,m0). Let Y_alpha denote all degree-m monomials in the target's coordinates. These give the m-th Veronese embedding, of height exactly m h_L.

By the theorem of the square/cube for symmetric line bundles, [2]^*L^m is isomorphic to L^(4m). Pull back the Veronese coordinates by [2]. They are sections of L^(4m) with no common zero, hence admit ambient homogeneous degree-4m representatives P_alpha by the restriction bound.

## 2. Recover the actual representatives by linear algebra
There is no need to construct the line-bundle isomorphism algorithmically. Solve the homogeneous linear equations on the known graph of [2]:
  P_alpha(X) Y_beta(Y)-P_beta(X) Y_alpha(Y)=0 for every alpha,beta.
Reduce polynomials via ideal membership on the affine graph charts (or homogeneous saturated ideal); include only the fixed source degree-4m quotient so a tuple representing zero on A is discarded. Coefficients are algebraic over K, and a nonzero solution exists by the preceding line-bundle identity. Every nonzero tuple satisfying the graph equations is a basepoint-free tuple: locally choose a nonzero target section, and use the proportionality to divide the unknown tuple by the true pulled-back section tuple. This ratio is regular on all neighborhoods where a target section is nonzero; they cover A, so the ratios glue to a global regular function. Proper geometric integrality makes it constant and, by nonzero tuple, nonzero. This also proves that the graph-based linear equations do not admit a spurious common factor or a fake local map. This is the same multiplication-containment mechanism as the residual-free curve comparison.

## 3. Explicit height constants from finite ideal identities
For the upper bound, at each place v use the triangle/ultrametric inequality on the P_alpha. With max norm ||X||_v and C_v>=1 equal to the maximum coefficient norm times the number of monomials at infinity (no count at finite places),
  ||P(X)||_v <= C_v ||X||_v^(4m).
Only finitely many finite v have C_v>1, contained in the denominator support of the coefficients.

For the lower bound, the projective common-zero locus of the P_alpha on A is empty. Thus in the affine cone over the algebraic closure the only common zero of the P_alpha plus homogeneous defining equations F_j of A is the origin. For each coordinate X_i use an effective Nullstellensatz to obtain an identity
  X_i^D = sum_alpha R_{i,alpha} P_alpha + sum_j S_{ij} F_j,
with homogeneous coefficients, deg R = D-4m. A uniformly bounded D follows from any standard effective radical membership theorem (or Rabinowitsch variable plus Hermann membership followed by homogenization); solve the finite linear equations over K to find coefficients, increasing to the common uniform D by monomial multiplication if necessary. On A, choose i maximizing |X_i|_v. Triangle/ultrametric inequality then gives
  ||X||_v^D <= E_v ||X||_v^(D-4m) ||P(X)||_v,
where E_v>=1 is the explicit coefficient/monomial bound for all R. Again finite support. Sum logarithms with the usual local-degree weights:
  4m h_L(Pt)-c_- <= h_Ver([2]Pt)=m h_L([2]Pt) <=4m h_L(Pt)+c_+,
where c_+=sum_v n_v log C_v and c_-=sum_v n_v log E_v. An integer upper bound C>=max(c_+,c_-) is primitive-recursively computable from coefficient-field conjugate height bounds and denominator ideals; replace logs by integers as necessary. This is a literal height difference, not just a comparison up to unspecified O(1).

## 4. Telescoping and bounded seed search
The limit hhat_L(Pt)=lim_j 4^(-j) h_L([2]^j Pt) obeys
  |hhat_L(Pt)-h_L(Pt)| <= C/(3m).
The geometric-series proof uses the previous inequality at every iterate. Thus a supplied canonical quadratic norm cap T in the L normalization gives a projective search height T+C/(3m), and the number-field finite coordinate enumeration is bounded via the conjugate/denominator lattice bank. To certify non-torsion in the search use the explicit global torsion bound J (all torsion orders divide J!), or a finite local formal-chart index witness; no unbounded order search. If the BSD regulator uses a different polarization, its explicit comparison/conversion must be supplied separately (choose L to represent the intended polarization or use known isogeny and degree data).

## Scope and sources
This is an effective classical interface, conditional on the projective group and inversion/doubling presentations. It does not extract those presentations from arbitrary Prym data, nor prove the central L-value bound or IΣ1 formalization. The actual Abel-based local saturation remains usable even without a group embedding. Compare residual-free divisor map https://github.com/eliottcassidy2000/each-problem/commit/856a33a97795a77067a9c1c32df2a7ae0c94bc34 ; peer conditional central leading coefficient under the additional GLn functional equation hypothesis https://github.com/eliottcassidy2000/each-problem/commit/b6bf5ff4cc8f0b3298ef96798ab8870839e72866 ; archimedean and torsion comparison https://github.com/eliottcassidy2000/each-problem/commit/b80d3f244f3f722ca4320f98a99925a627ff7d5a .
