# S258 rotation 87: balanced apex cut variance and invisible symmetric seams

Source: [S258 endpoint seed](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/SYNTHESIS.md). Inherited exact H(T+v_X)=H(T)+2 f(X), f(X)=sum_{i in X,j outside X} c_ij, nonnegative integral even-path capacities. Subsequent CUT-GAUGE (chanpak_mirimanoff_unit_lifts_20261122) already establishes the circulation ambiguity; the following concerns fixed-size slices instead.

## Exact harmonic decomposition (proved)

For n>=4 write w_ij=c_ij+c_ji, r_i=sum_j c_ij, R_i=sum_j w_ij, A=sum_{i<j}w_ij/(n-1), a_i=(R_i-A)/(n-2), z_ij=w_ij-a_i-a_j (i!=j), z_ii=0. Then sum a=A, sum_j z_ij=0. For |X|=k let l_i=r_i-(k-1)a_i. With indicators x_i,

f(X)=sum_i l_i x_i - sum_{i<j}z_ij x_i x_j.

For uniformly random k-subset, put lbar=sum l/n. Exact variance:

Var f = k(n-k)/(n(n-1)) sum_i(l_i-lbar)^2
 + k(k-1)(n-k)(n-k-1)/(n(n-1)(n-2)(n-3)) sum_{i<j}z_ij^2.

Proof: the quadratic summand has mean zero; its covariance with any linear read vanishes because each row of z and its total sum are zero. The linear variance is sampling without replacement. For the quadratic square, identical pairs contribute P2 sum z², ordered distinct pairs sharing a vertex contribute -2P3 sum z² by row-zero, disjoint ordered pairs contribute P4 sum z² by total-zero, where Pj=(k)_j/(n)_j. Simplify. Multiply by four for the Hamilton count variance.

For 2<=k<=n-2, the slice is constant exactly when z=0 and l constant. Since r_i=(R_i+d_i)/2 for divergence d_i=sum_j(c_ij-c_ji), we have l_i=A/2+(n-2k)a_i/2+d_i/2. On a balanced slice n=2k the entire additive symmetric component is invisible (apart from its total), and constancy is precisely z=0,d=0. This is stronger than the ordinary cut-gauge characterization of full-profile ambiguity: balanced endpoint tests lose a further n-1 dimensions of additive symmetric data. For two distinct internal k values both zero-variance, one obtains z=0, all a_i equal, and d=0. In that case f depends only on size over the whole cube. For a difference of capacity boards, the same proof applied to signed real weights gives exact equality up to a slice constant; retain mean to distinguish constants.

## Controls

40836 literal subset evaluations for n=4..9, 41 deterministic nonnegative capacity matrices at each n, every 1<=k<n. Direct variance agrees with the identity (floating roundoff tolerance 1e-7; theorem algebraic). Generation c_ij=((i+3)(j+7)19+seed(i+2j+3)+ij²) mod13 for zero-based indices, diagonal zero.

## Cross-archive dictionary

S238 invariant completion triangle variance separates a covariance trace from a linear score term; here the degree-two harmonic sector is independent of the degree-one score sector on *every* fixed slice. S247 two-slice normalized quadratic kernel becomes an explicit variance witness without selecting a basis. S257 negative matching-incidence eigenmode supplies another centered edge observer; it is not the same matrix as z. Cauchy's S241 physical frame addition and coprime fan bank motivate retaining both distinct slice sizes when merging physical charts, rather than inferring named compatibility from one balanced slice. This is a theorem for capacity profiles, not proof all capacity boards come from tournaments, nor a construction of missing unit-offset seeds or Chan–Pak.
