# Asymptotic valuation-two layer of the physical flip Laplacian

Let V be the integral coinvariant lattice of labeled tournaments, N=A000568(n), L=sum_e(1-F_e). Write E_j for the integral elementary symmetric sum of the commuting x_e=1-F_e, and D_j for its reduction mod 2. Thus x_e^2=2x_e. This concerns the weighted physical quotient only, not the simple adjacency quotient.

**Theorem.** The number of finite Smith entries of L of exact 2-adic valuation two is N/8+O(N n^(-1/2+o(1))). The same estimate holds for rank(D_1 D_2 D_4). Combined with the [total index law](https://github.com/eliottcassidy2000/each-problem/commit/75c4e3771d80f00fdbe6526dbd426a2a0c8f41b7), the remaining entries of valuation at least three have conditional mean valuation tending to 12. This does not identify their distribution.

## I. Integral comparison to a seven-flip observer

By the [all-order half-rank](https://github.com/eliottcassidy2000/each-problem/commit/e2c74b90d60763cf35124d2376c24948e7ee82b2), choose a Z_2 basis (e_i,L e_i), where i runs through N/2 indices. In it
L = [[0,2A],[I,2C]].
Unit elimination reduces L to I plus 2A, so exact valuation two of L is exact valuation one of A. The identity E_2=(L^2-2L)/2 gives
E_2=[[A,2A(C-I)],[C-I,A+2C(C-I)]].
The elementary symmetric calculation E_2^2=4E_2+12E_3+6E_4 gives E_2^2/2 mod2 = D_4; in particular A^2 is even. The top-left block of E_2^2/2 is A^2/2+A(C-I)^2. Since A^2=0 mod2, multiplying this block by A kills the correction. All E_j commute with L, so their binary blocks commute with D_1=[[0,0],[I,0]]. Therefore
rank(D_1 D_2 D_4)=rank(A^3/2 mod2).
Also rank(D_1 D_2)=rank(A mod2).

For A, the ordinary Bockstein B:ker(bar A)->coker(bar A), [x]->[A lift(x)/2], counts exact valuation-one Smith entries by its rank. Its composition on each side with bar A has rank(A^3/2). Put h=dim ker(bar A)-dim im(bar A). Restricting the domain to im(bar A) loses at most h rank, and mapping the cokernel into the image by bar A loses at most h more. Thus
rank(D_1 D_2 D_4) <= # valuation-two factors of L <= rank(D_1 D_2 D_4)+2h.
The [quarter-rank proof](https://github.com/eliottcassidy2000/each-problem/commit/6ab03343766b852d72d641de89bf306f7f1a562e) bounds h=o(N); the improved error is given by the stable anchor argument below, which applies to both levels.

## II. Double local symplectic reduction

Take k=log n+O(1) with m=binom(k,2) odd, and use the marked space W in which an ordered k-set is fixed. It is the tensor of the m internal edge cube and the outside register. Over F2, the internal coordinate ring is the square-zero algebra on X_i. Write d,q,r for D_1,D_2,D_4, and use subscript A for internal and R for external parts.

As in the first-level anchor proof, choosing Z_i=X_i+X_m for i<m separates the degree-one coordinate d_A, and q_A=Σ_(i<j<m) Z_i Z_j. Since m-1 is even, this alternating form is nonsingular, so change to pairs U_i,V_i (s=(m-1)/2 pairs) with q_A=Σ_i U_iV_i. The degree-four operator r_A is the divided square of q_A, hence r_A=Σ_(i<j)Y_iY_j with Y_i=U_iV_i. Indeed the exterior divided-square operation is well-defined mod2 (lift a 2-form integrally, wedge with itself and divide by 2; changing the lift by twice a form leaves the reduction unchanged). It is natural under linear changes. For the original complete elementary quadratic its divided square has each four-set coefficient 3 mod2, exactly the fourth elementary sum.

Each pair space splits as active span{1,Y_i} and passive span{U_i,V_i}, invariant under multiplication by Y_i. On a sector with J active pairs, the active variables are themselves square-zero, so q_A=sum active Y_i and r_A=sum active pair-products. Choose an odd subcollection of size t=J if J odd, J-1 if J even and positive. When J=0 take projection identity. On that odd subcollection apply the very same separate-sum/symplectic transformation to the Y variables. The resulting homotopy H_r contracts the local quadratic multiplication apart from a projection of rank fraction 2^(-(t-1)/2), and acts only on its symplectic variables. It commutes with d_A and q_A, with the unused active variable, and all passive coordinates. The cross terms in r are e3_A d_R + q_A q_R + d_A e3_R; e3_A=d_A q_A mod2, so these commute with H_r. Extending by identity on external registers gives
H_r d+d H_r=0,
H_r q+q H_r=0,
H_r r+r H_r=1-P.
In each internal cube the J-sector weight is Bin(s,1/2), and its residual fraction is at most 2*2^(-J/2) (also true for J=0). Thus the total rank fraction of P is at most 2*((1+2^(-1/2))/2)^s, superpolynomially small for k≈log n.

## III. Stable score anchor and compression

Declare a class good when the top k+1 sorted score gaps all exceed 4k+20. The ordered top k vertices then remain the same under arbitrary internal changes and at most four further edge flips. The bad fraction is n^(-1/2+o(1)): choose a binomial threshold T for which expected #scores≥T is (log n)^3 up to a factor 1+o(1). Such a threshold exists by the binomial moderate deviation estimate, since consecutive tail probabilities have ratio 1+o(1) there. Individual tails are n^(-1+o(1)) and point masses above T-O(k) are n^(-3/2+o(1)). For fewer than k+1 exceedances, use exponential lower-tail Chernoff: for nonnegative decreasing functions f_i(score_i), E product f_i ≤ product E f_i. Integrate independent edge bits one at a time; each affects only its endpoint functions in opposite directions, so conditional product expectation is at most product of their conditional expectations, and the averaged endpoint functions preserve all remaining coordinate monotonicities. Iterating proves the inequality. Apply to f_i=exp(-1[score_i≥T]), obtaining exp(-Ω(log^3 n)). For a pair of high scores within O(k), condition on their mutual edge, leaving independent binomial sums. The bound is n^(-5/2+o(1)) per pair; union over n^2 pairs. Asymmetric labeled classes all have orbit size n!, and symmetric classes are exponentially negligible by the [Burnside estimate](https://github.com/eliottcassidy2000/each-problem/commit/75c4e3771d80f00fdbe6526dbd426a2a0c8f41b7): a symmetric orbit contributes at least 1/2 to the nonidentity normalized fixed-point count. Thus b=O(N n^(-1/2+o(1))) bad classes.

Use the canonical mark as section on good classes and arbitrary section on bad; forget with π as before. Let H=πH_r s and P'=πP s. The preceding three identities survive with errors of rank at most b each, because each D_j uses at most j<=4 physical flips. The projection rank is at most N times its internal residual fraction plus b: all internal completions of a marked external fiber meeting the good section retain the canonical ordered mark, so their forgotten images are distinct between such fibers as well as inside each one.

Let K=im(dq). The first-level argument with this same anchor gives dim K=N/4-O(b+N*2^(-s)). The commutator H dq+dq H has rank at most 2b by expansion in the two preceding commutators. Thus the image H(K) modulo K has dimension at most 2b. Since r preserves K, compress H to K with any projection onto K, and the last homotopy identity now differs from 1_K by rank at most rank(P')+3b. It follows that
2 rank(r|K) >= dim K-rank(P')-3b.
Also r^2=0, hence rank(r|K)<=dim K/2. Since rank(r|K)=rank(dqr), this gives N/8-O(Nn^(-1/2+o(1))) <= rank(dqr)<=N/8. Section I concludes the theorem.

The existing exact total index asymptotic gives total valuation 2N+o(N). Valuation-one factors consume N/4+o(N); valuation-two factors consume 2N/8+o(N). There are N/8+o(N) remaining even factors, so their mean tends to 12. Higher individual layers are separate because the next integral Bockstein can have additional correction terms.

Archive roots: [local edit/global read](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/local-update-global-read), [fault-tolerant support](https://github.com/eliottcassidy2000/math/commit/9654fd82e2cd7ccfd5dd7f7b355672e414e33a9e), [simplex-cuboid doubling](https://github.com/eliottcassidy2000/math/commit/4e696c02fc2433095ae27afd9e245d004376d7f5), and [Smith jets](https://github.com/eliottcassidy2000/math/commit/08451b3b896b2643dbd314cd86162c73554cad95). The genuinely transferred invariant is the Bockstein rank up to the preceding homology defect, not the rational spectrum.
