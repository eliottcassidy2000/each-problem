# Exact rank-five test for the seven determinant charts through one smooth contact

This extends [the cofactor/Hessian normal-form proof](https://github.com/eliottcassidy2000/each-problem/commit/fd000122f8deb720938445aaac77bd9fbf6a17d5) and [the independent dual-triangle construction](https://github.com/eliottcassidy2000/each-problem/commit/3b6e6897e6b168d32a3aee876c853906b77cb294). These are determinant ranks, **not ranks of six star or six internal covectors**. The physical four-support vs two-support correction is untouched.

Fix a smooth contact H_i and its five-coordinate symmetric matrix chart W={Y in Sym_3: tr(BY)=0}, det B nonzero. Scale F|H_i=det Y and let x=h_i be its physical normal coordinate. The seven binary lines through i yield G_T=F−lambda_T h_i h_j h_k. All have rank-five/six symmetric determinant forms, and their first normal coefficients are
`Q_T=Q_F−lambda_T l_j l_k,`
where l_j,l_k are the restricted linear forms on W. By the cofactor theorem each Q_T uniquely equals tr(adj(Y)N_T); the rank of the extended matrix Y+xN_T is five iff tr(B N_T)=0.

## Compute this rank without solving six cofactor equations

Put beta(Y,Z)=tr(BYBZ) on W. This is nondegenerate. For a quadratic form Q let tr_beta Q mean the trace of its associated symmetric bilinear form against beta (no factor of two). Then
`tr_beta Q_T = −5/(6 det B) tr(B N_T).`
In particular every one of the seven normal forms is a cone precisely when its scalar trace vanishes. To verify, after congruence reduce B to I. On trace-zero symmetric matrices adj(Y)=Y²−tr(Y²)I/2. An orthonormal basis E_a of this five-dimensional quadratic space obeys sum E_a²=(5/3)I, by orthogonal invariance and trace. Hence the contracted quadratic form is (5/3−5/2)tr N=−5tr N/6. In general substitute Y'=S Y Sᵀ, N'=S N Sᵀ, SᵀS=B, so the determinant derivative scales by det B and beta becomes the ordinary trace form. This proves the formula algebraically over the original characteristic-zero field. Changing the chosen lift of the normal vector changes Q_F by tr(adj(Y)N_0) with N_0 in W, so its scalar trace is independent of that choice.

For linear forms l_A(Y)=tr(AY), l_C(Y)=tr(CY), the contracted product is
`tr_beta(l_A l_C)= tr(B^-1 A B^-1 C) − tr(B^-1 A)tr(B^-1 C)/3.`
Thus one scalar normal receipt and seven direct pair inner products recover all seven cone/noncone choices. No Hessian rank test at a chosen special point is required.

## A four-pair condition for equal cone tariffs

The eight singular points on C_i are the affine F2^3 of the local binary code. In each of its seven two-tetrad partitions the product lambda_T l_j l_k has the same restriction to C_i (it is the common normal derivative). Choose any two independent local binary cut directions. Their three nonzero sums give three partitions of the eight points into fours, obtained by combining the four two-point sets indexed by the joint binary values. Denote the four corresponding conic secant covectors by a,b,c,d in the three-dimensional parameter plane of the conic vᵀBv=0. The degree-two linear factors on this conic are exactly the sections aᵀv,bᵀv,cᵀv,dᵀv. Their paired products yield the four-point sections in the RNC4 embedding. After scaling to the common octic section, the three quadratic products are represented by AB|CD, AC|BD, AD|BC, with A the trace-free representative of (abᵀ+baᵀ)/2, etc.

Use dot(a,b)=aᵀB^-1 b. The pair inner product for AB|CD is
`J_ab|cd = ((a·c)(b·d)+(a·d)(b·c))/2 − (a·b)(c·d)/3.`
This follows by multiplying the two symmetric rank-two tensors and subtracting the trace projections. Therefore
`J_ab|cd−J_ac|bd=(5/6)[(a·c)(b·d)−(a·b)(c·d)].`
The analogous third difference is obtained by exchanging c,d. The common scale from the normal derivative is nonzero and is identical for the three products, so it cancels from their equality test.

It follows that the three cone tariffs are equal iff
`(a·b)(c·d)=(a·c)(b·d)=(a·d)(b·c).`
In particular, if all seven charts through H_i are cones, these equalities must hold for every four-pair bank arising from the affine binary cuts (seven pair directions). Any single bank violating one equality certifies at least one rank-six chart. Equal tariffs alone certify equal scalars, not that their value is zero; that last check is the trace of one actual Q_T.

When all six off-diagonal dot products of a bank are nonzero, the equalities say precisely that those six entries of the Gram matrix have a common scalar times an outer-product factorization (possibly over a quadratic extension). For instance fix u_1=1 and solve for the scalar from G_12 G_13/G_23; the other entries then follow. The diagonal entries remain free. No independence of separate pair banks is assumed.

## Scope

This replaces a repeated full matrix-extension solve by a named orthogonal Gram test and a single first-normal receipt. It does not claim the seven equalities are impossible on eight distinct conic points, nor that a rank-six chart alone gives a rational point on F. It is a potential local proof route to constrain which of the 35 determinant-minus-product charts can be cones.

Three archive connections: [selective rank-loss tangent pencils](https://github.com/eliottcassidy2000/math/commit/3e38ac60b5960a20821b0209d91ea01b5b974c48) distinguish identical restricted products from their extension ranks; [residual normal coefficient](https://github.com/eliottcassidy2000/math/commit/bae8fd99aa1c5f642c24d9226c9539e388496212) isolates the actual degree-two normal read; [Vandermonde secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602) similarly retain endpoint pair marks rather than only a sum. Here the exact difference is an invariant of four named secant covectors, not a geometric incidence guess.
