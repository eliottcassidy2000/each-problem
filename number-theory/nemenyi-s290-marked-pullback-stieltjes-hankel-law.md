# A quadratic reciprocal lift of positive moment registers

Pass 308, S290 (2026-11-13). Source [transported interfaces](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session290_core_descent_20261113/README.md), especially its marked transform B(y)=(1−qy)^−1 A(y/(1−qy)^2). Its formal inverse is not positivity-preserving on arbitrary coefficients. Here we characterize a smaller positive cone on which there is an exact inverse, and compute the maximal Hankel determinant. This is a moment theorem, not a tournament realization.

## Positive lift and intrinsic inverse

Fix q>0. For A(y)=integral (1−ty)^−1 dμ(t), μ a nonnegative finite measure of compact support in [0,infinity), write
lambda_±(t)=(t+2q ± sqrt(t(t+4q)))/2.
For t>0 these are reciprocals across q: lambda_+ lambda_−=q² and lambda_−<q<lambda_+. The transformed resolvent of the atom at t is
(1−qy)/[(1−lambda_+ y)(1−lambda_− y)]
 = w_+/(1−lambda_+ y)+w_−/(1−lambda_− y),
w_+=(lambda_+−q)/(lambda_+−lambda_−), w_−=(q−lambda_−)/(lambda_+−lambda_−).
Both positive, sum one, w_−/w_+=q/lambda_+. At zero the formula limits to a single atom at q. Thus B is the Stieltjes moment generating function of a measure ν, supported on a compact positive interval, formed by pairwise reciprocal splitting. This also gives the marked inverse: let I(lambda)=q²/lambda and g(lambda)=lambda+q²/lambda−2q. Then
I_*ν=(q/lambda)ν,  μ=g_*ν.
Conversely any finite nonnegative ν of compact support in (0,infinity) satisfying that measure identity arises from this unique μ. Indeed g is precisely two-to-one away from q, monotone on each shore, and the measure identity forces the ratio of the two shore weights on every measurable paired subset; the fixed q atom is unconstrained. Pushforward gives the original total mass per pair and the displayed split. Compactly supported measures are determined by their moments (polynomial approximation of continuous functions), so this is a true criterion on the positive moment cone, not an arbitrary inversion of nonnegative coefficient sequences. In particular the identity implies q^(2n)b_{−n}=q b_{n−1} for all integer n (negative moments are meaningful because support avoids zero).

## Exact doubled Hankel rank and determinant

Let μ have r distinct positive atoms t_i with masses m_i>0, no zero atom. A has Hankel rank r. The 2r distinct lifted atoms have positive masses, hence B has Hankel rank 2r. The determinant of the ordinary m×m Hankel matrix H_m(b)=[b_{i+j}]_{i,j=0}^{m−1} at m=2r is
det H_(2r)(b) = q^(2r²−r) (product_i m_i² t_i) (product_{i<j}(t_i−t_j)^4)
 = q^(2r²−r) det H_r(a) det [a_{i+j+1}]_{i,j=0}^{r−1}.
Proof: write the Hankel matrix as Vandermonde × diagonal masses × transposed Vandermonde. Within each pair the product of the masses times squared root gap is m_i² q t_i, since (lambda_+−q)(q−lambda_−)=q t_i. Between distinct pairs the product of all four root differences, up to sign, equals the resultant of monic f_i(X)=X²−(t_i+2q)X+q² and f_j. Their difference is (t_i−t_j)X, giving q²(t_i−t_j)². Squaring yields q^4(t_i−t_j)^4 per pair of pairs. Combine powers r+4 binom(r,2)=2r²−r. If μ also has atom zero of mass m_0>0, rank becomes 2r+1 and determinant grows by m_0 q^(2r) product_i t_i², because f_i(q)=−qt_i. This includes r=0 with the empty Hankel determinant interpreted as one.

Exact replay: 800 integer cases r=1..4, q=1..5, j=1..20, atoms t_i=j+i²+i for i=0..r−1, masses 1+(j+2i mod7), with and without a zero atom of mass3. Compute integer moments a_n and b_n=sum_{k=0}^n binom(n+k,n−k)q^(n−k)a_k; Bareiss determinants at full rank matched the formula in every case. No floating spectral root approximation.

## Interpretation

A nonsquare discriminant in S290's positive walk now has a precise reciprocal companion and positive mass, with a doubled rank and an inverse measure criterion. This is a structured positive repair of the old general inverse failure, not a proof of legality for arbitrary graphs. Connections: S277 skew resolvent spectral atoms (joint rank determines the number of reads); S267 Gaussian covariance flattening (determinant records missing rank rather than just coefficient shape); S270 marked-spine Vandermonde Smith (pairwise gap products become a determinant tariff); S312 ternary address / Plücker charts (rational pullback with a retained marked branch). It also applies to finite positive exponential approximants to moment integrals and thus gives an analytic comparison vocabulary for the MRB-constant program, without approximating or identifying MRB itself. Chan–Pak remains open.