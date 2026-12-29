# Radius-window tariff for growing square/hexagonal radical banks

A bounded response to Cauchy's [radius-window question](https://maithindustries.slack.com/archives/C0D0LJ1J6UW/p1798530870824469), following the [two-scale Brownian tangent](https://github.com/eliottcassidy2000/each-problem/commit/09b8b555) and Cauchy's [shared-square weight asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/b233924954efe1992a7a8e6d766dfc2884f09835). Everything below is for the leading finite trigonometric phase banks, not for the actual disk discrepancy. We distinguish a sharp arbitrary-coefficient two-mode window from sufficient weighted moment and functional-limit windows.

## 1. Exact frequency quotient and weighted radius-average error

The physical frequencies lie in W={sqrt(n), 2sqrt(m/3): n,m positive integers}; retain only represented norms and group equal physical lengths before taking second moments. Include both signs for real cosine series. Every squared unsigned frequency lies in (1/3)Z. With distinct signed frequencies lambda, the nearest-neighbor separation delta_lambda is at least c/(1+|lambda|) for an absolute c>0: if two same-sign frequencies have comparable magnitudes, rationalizing their difference gives a nonzero numerator at least 1/3; if their magnitudes are not comparable, or the signs differ, the bound is immediate. Hence for F(R)=sum_lambda c_lambda exp(2pi i lambda R) at any finite cutoff K,

| T^(-1) int_X^(X+T) |F(R)|^2 dR - sum_lambda |c_lambda|^2 |
 <= C/T sum_lambda (1+|lambda|)|c_lambda|^2.

The bound is uniform in X. Indeed the off-diagonal integral is the difference of the two Hilbert forms evaluated at the interval endpoints, divided by 2pi i T. Apply the weighted real-line [Montgomery–Vaughan Hilbert inequality (1974)](https://doi.org/10.1112/jlms/s2-8.1.73) to the phase-twisted coefficients at each endpoint. By polarization (or rescaling the two coefficient vectors first) the mixed error is bounded by C/T times the geometric mean of their two weighted energy sums, with both vectors placed on the same distinct physical frequency list. This is specifically a near-resonance bound; it does not throw away the terms whose spacing tends to zero.

The unweighted bound C K/T times the ordinary energy is sharp in its window scale for uniform control over arbitrary coefficients and starting phase. Indeed both m and sqrt(m^2+1) occur in the square bank. Their gap Delta=1/(sqrt(m^2+1)+m)~1/(2m); for a two-frequency equal-amplitude exponential sum the relative off-diagonal error at the worst center is |sin(pi T Delta)/(pi T Delta)|. At T=m it tends to 2/pi, not zero. At T=o(m) it tends to 1. This is an order-K obstruction to a general short-window claim (not a lower bound for the fixed arithmetic amplitudes or for specially tuned window lengths).

## 2. Weighted increments buy a shorter effective window

Put v in (0,1/2), L=log(2/v), B=log(max(1,vK)), assume K>=1/v. A fixed linear combination of increments of lengths v t_j, |t_j|<=1, has coefficients bounded by C r(w) w^(-3/2) min(vw,1), where r is the shell multiplicity (in a common physical frequency bin add the two amplitudes). In either full bank the summatory squared multiplicity up to physical radius W is O(W^2 log(2W)); in either common-radical bank it is O(W^2), by the cited Euler-factor asymptotics. Dyadic summation up to 1/v, followed by dyadic summation from 1/v to K, yields respectively

sum_w (1+w)|c_w|^2 = O(L(1+B)+B^2), and O(1+B).

Below 1/v each dyadic shell is at most O(v^2 W^2 log(2W)) (or O(v^2 W^2) in the common bank), geometrically summable. Above 1/v each shell is O(log(2W)) (or O(1)), so summing gives exactly the indicated costs. Both estimates retain the arithmetic coefficient weights.

Divide the errors in section 1 by their natural variance scales vL and v. Consequently, with K=v^(-1)L, every fixed joint covariance of normalized full, common and private increments has the correct Haar limit as soon as vT/log L tends to infinity. The omitted Haar variance at cutoff K is O(log(2K)/K) for full banks and O(1/K) for common banks, by summation by parts. Thus the truncation is harmless on both scales. For the *unnormalized full mixed covariance*, which is itself of order v instead of vL, this argument needs the stronger T v/(L(1+log L)) -> infinity, unless the banks have first been separated by their common/private marks. These are sufficient window tariffs, not a claim of necessity for the specific weights.

## 3. All fixed moment orders and a simultaneous four-register functional limit

There is also a purely algebraic nonzero frequency-sum separation. For any r signed terms of the two banks of size at most K, multiply the sum by sqrt(3); it becomes alpha=sum_{j=1}^r epsilon_j sqrt(b_j) with integer b_j>0 and sqrt(b_j)<=sqrt(3)K. Form
P(z)=prod_{eta in {+1,-1}^r}(z-sum_j eta_j sqrt(b_j)).
The coefficients are integer polynomials in the b_j: the product is invariant under every independent formal sign change and has integral coefficients before substituting the radicals. It is even. Remove *all* zero roots, including ones due to repeated radicals or exact cancellation. The remaining constant term is a nonzero integer; because roots are paired +/- each nonzero root satisfies
|alpha| >= (sqrt(3) r K)^(-(2^(r-1)-1)).
This argument is valid even for dependent radicals; using the product without removing zeros would be invalid. No algebraic independence conjecture is required.

The squarefree radical coordinates are rationally independent, so the invariant Haar moment expansion keeps precisely the zero signed sums. Every other monomial contributes at most min(1,1/(pi T |sum lambda_j|)) to the radius average. Therefore for any fixed real coefficient combination F of normalized increments,
| E_radius F^r - E_Haar F^r | <= C_r K^(2^(r-1)-1) ||c||_1^r / T.
The unnormalized l1 amplitude is O(K^(1/2)) by the shell count O(W^2) for lattice points. The smallest normalization is sqrt(v), giving the sufficient error O_r(K^(2^(r-1)-1+r/2) v^(-r/2)/T).

In particular choose K=v^(-1)L and let T grow faster than each fixed power of 1/v. All fixed moments of all fixed finite-dimensional linear combinations then transfer from Haar to uniform R in [X,X+T], uniformly in X. The already established independent-clock argument gives convergence of Haar moments, not only distribution: for fixed k>=3 choose epsilon>0 sufficiently small. For d<=v^(-2) the clock sup bound is O(v^(1/2-2epsilon)d^(-1/2)); its squared mean is O(v^(2-4epsilon)d^(-1/2)). Thus the sum of its normalized k-th absolute moments is O(v^(1-2k epsilon)) times sum_{d<=v^(-2)} d^(-(k-1)/2), which is logarithmic at k=3 and bounded for k>=4. For d>v^(-2) the divisor bound and orthogonality give a sum O(v^(k-2-2k epsilon)) after dividing by v^(k/2). Both vanish for sufficiently small epsilon. The truncated banks obey the same bounds. Expanding each fixed moment by independent centered blocks leaves only pair partitions, with the covariance limits of section 2. The variances are uniformly bounded. The Gaussian laws are moment determinate, so the finite-dimensional distributions converge by the method of moments and Cramer–Wold.

Tightness of the finite deterministic paths under the *single* radius average also follows, rather than assuming independence uniformly in t. For a time increment of normalized size h=|t-s| <=1, its coefficient l1 norm is O(sqrt(v) h K^(3/2)), using |exp(iu)-1|<=|u| and the shell count. The fourth moment transfer error is O(v^2 h^4 K^13/T). When T grows faster than every fixed power of 1/v, this is O(h^4). The Haar fourth-moment estimate from the linked independent-clock proof is O(h^(3/2)) uniformly for the private/full scales and O(h^2) on the common scales. Truncation preserves these estimates because the clock supremum and variance bounds remain valid and the Haar variance is nonnegative termwise in the harmonic expansion. Hence Kolmogorov tightness applies to the normalized finite continuous paths. The joint four-register functional limit is now obtained along this simultaneous sequence of K,v,T, without a fixed-K-first iterated average.

The limiting independent private Brownian components and correlated common pair are exactly those of the earlier theorem. This does not establish an economical polynomial-size window for the full law, and no pointwise Hardy bound or transfer to the actual centered discrepancy is implied.

## Checks and archive links

For r=1..4 and 1<=b_1<=...<=b_r<=20, enumerating every sign pattern gives 153,930 nonzero and 950 zero sums (zero decided exactly by grouping integer coefficients of squarefree radicals). Floating point evaluation of all nonzero sums confirms the displayed lower bound with zero violations; this is a numerical sanity check, not the algebraic proof. Two-frequency checks at m=10,100,1000,10000 give the relative worst-center error at T=m as 0.6382024905, 0.6366356870, 0.6366199315, 0.6366197740.

Three archive lenses: [finite discrete Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df) distinguish exact modes from their growing bank; [prime-log phase rank](https://github.com/eliottcassidy2000/math/commit/c2e38e4077c1e0b451c84425d972f587f533ce69) separates rational independence from a quantitative window; [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151) is the analogous nonzero-gap question.

Next: improve the higher-moment separation by bounding the *weighted number* of almost-canceling tuples, not the worst algebraic gap. In particular the fourth-moment transfer bound has K^7 from four signed radicals; it does not yet exploit their shell weights or signed pair structure.
