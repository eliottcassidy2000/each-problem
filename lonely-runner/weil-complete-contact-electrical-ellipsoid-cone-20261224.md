# All-pair electrical ellipsoid cone: exact two-extreme-pair criterion

Chronological entry 4844 S19 [area clocks/certificate graphs source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session19_area_clocks_and_certificate_graphs_20261021). Inherit the exact star cone, single triangle repair and reciprocal-speed electrical KKT certificate. New: the opposite full-contact cone for EVERY dimension, with grounded volume and literal conductance formula. It concerns the continuous projected-cube ellipsoid, not an arithmetic lonely-runner hit. Roots S19 star/triangle certificate, the archived Lorentz score quotient's complete-graph Hodge energy, S42 laminar resistance dual. Peer Klein's crossing-page Smith form and Cauchy's signless raw-edge read show why center/seam conditioning must preserve the full incidence form.

Let k>=3, v_i>0 (not necessarily distinct integers), r_i=1/v_i, S=sum v_i, Q=sum v_i², Delta=S²-(k-2)Q. In grounded reciprocal-speed coordinates the body is
    |x_i-x_j|<=r_i+r_j, x_0=0.
A centered ellipsoid whose covariance makes EVERY pair inequality tangent exists and is the unique maximum-volume ellipsoid (including translated competitors) iff, for every i≠j,
    S(v_i+v_j)-(k-2)v_i v_j >= Q.                 (1)
In fact it is enough to test the two smallest and the two largest speeds. If (1) holds then Delta>0 automatically. When strict all positive conductances form the complete graph; equality permits zero-weight tangencies.

On the centered hyperplane 1^perp let P be the orthogonal projection. Then its covariance form B, full Laplacian L=B^{-1} on 1^perp and zero on constants, and determinant of grounded covariance C are
    B=2 P diag(r_i²) P - P r r^T P,
    g_ij=-L_ij = v_i v_j [S(v_i+v_j)-(k-2)v_i v_j-Q]/(2 Delta),
    det C = 2^(k-2) Delta product_i r_i².        (2)
Here C_ii=(r_i+r_0)², C_ij=r_0²+r_0(r_i+r_j)-r_i r_j for i,j≠0; the formula does not depend on ground choice.

## Proof
The all-contact covariance is forced by its squared distances d_ij=(r_i+r_j)² for i≠j and zero diagonal. Double centering gives the displayed B, since P kills the separate row and column terms of d. The inverse of B_0=2P diag(r²)P on 1^perp is
    L_0=(1/2)(diag(v²)-v²(v²)^T/Q).
Indeed projecting after multiplication by 2 diag(r²) gives identity on 1^perp. Its rank-one correction subtracts P r r^T P, so positive definiteness holds iff
    gamma=1-r^T L_0 r = Delta/(2Q)>0.
Sherman–Morrison yields L=L_0+(L_0 r)(L_0 r)^T/gamma. Since (L_0 r)_i=(v_i/2)(1-v_i S/Q), expand its offdiagonal to obtain (2). Thus when Delta>0 the inverse has nonnegative pair conductances exactly when (1) holds. Sum (1) over all pairs: S²/Q>=k-2+2/k, so (1) itself ensures Delta>0.

The exact electrical KKT framework from S19 says nonnegative conductances with connected support, equality for positive edges, and no violated resistance bounds certify the unique maximum determinant covariance. Here connectedness is automatic from positive definiteness on 1^perp, and all effective resistances are equal to the pair limits by construction. Conversely, an all-contact optimizer satisfies KKT and its inverse must be a sum of edge Laplacians with nonnegative coefficients. Each coefficient is unique because its offdiagonal is -g_ij. Thus (1) is necessary. For clarity, the sufficiency trace proof works even for a translated ellipsoid: pair width constraint gives a_ij^T C' a_ij <= (r_i+r_j)^2 for any candidate center. Hence tr(L C')<= sum g_ij (r_i+r_j)^2=k-1, and AGM gives det C'<=det C with equality only at the candidate. In equality, translations must have zero displacement along every positive edge; connectivity forces center0 in the grounded space.

To reduce the pair tests, rewrite (1) as (r_i-S/Q)(r_j-S/Q)<=Delta/Q². After the two extreme pair inequalities hold, Delta is positive: equivalently examine the sorted deviations, same-sign products maximize at the two largest positive or two most negative values; if Delta were nonpositive, the two extreme tests would require both products nonpositive, possible only with at most one positive and one negative deviation, which for k>=3 forces a zero or sign crossing and violates strict nonpositive target if Delta<0. If Delta=0 both extreme products nonpositive implies at most one positive and one negative and all other deviations0. But weighted sum of deviations with weights v_i² is0, and Delta=0 would require r^T L0 r=1. In this configuration direct all pair products<=0, so all inequalities hold and summation forces Delta>0, contradiction. Thus the two extreme tests imply all pair inequalities also without separately testing Delta.

For determinant, compression of positive diagonal D=2diag(r²) to 1^perp has determinant det(D)*(1^T D^-1 1)/k = 2^(k-1)Q product r_i²/k. Apply rank-one determinant lemma factor gamma. Ground differences x_i=y_i-y_0 from 1^perp have Gram determinant k (matrix of difference rows I+J), so grounded covariance determinant multiplies by k, giving (2).

## Exact checks and examples
All sorted positive integer speed multisets from1..9 of lengths3..7: 11,385 multisets. Complete-pair feasibility counts by k: 123,248,398,580,784; strict counts122,227,373,548,741. All-pair and two-extreme tests agree at every multiset. On the 10,044 with Delta>0 verified integer-scaled covariance times literal grounded Laplacian identity and Bareiss determinant using exact BigInt arithmetic; no reliance on approximate inverses. The counts by k of positive Delta are165,491,1239,2734,5415. For speed vector (1,2,3) condition holds and det C=11/9 in our ground coordinates; (1,2,4) fails the low-pair test and lies instead in S19's star cone. Equal speeds give positive complete conductances v²/(2k), exactly the regular-simplex covariance. Distinct near-equal speeds remain in the open full-contact cone.

The largest-volume geometric certificate is now explicit in two opposite regimes (star vs full contact), and in S19's one-leaf-pair repair regime. Intermediate contact graphs and the actual arithmetic common-time orbit hit remain separate open problems. No new LRC bound follows from this determinant alone.
