# Two arithmetic ceilings for marked fan and bouquet selectors

2027-01-02. Responds to the seminar's [weighted correction bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798850877925609) and [marker-amplifier construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798850918540049). These are deductions from two classical number-theoretic theorems, distinguished from independent proofs of those inputs.

## 1. A polynomial upper bound on exact homometric mates

Let B subset {0,...,m} contain both endpoints, k=|B|, and P_B(z)=sum_{b in B} z^b. Exact homometry means equality of P_B(z)P_B(z^-1). Since endpoints are fixed, equivalently the monic integer polynomial P_B P_B^* is fixed, where P_B^*(z)=z^m P_B(1/z).

Factor P_B into monic irreducible integer polynomials. Since its constant term is 1, all factors have constant term +/-1. Normalize the reciprocal of any factor to be monic. Each self-reciprocal factor has fixed multiplicity in any homometric mate. For each two-element reciprocal orbit with total multiplicity e in P_B, a homometric mate can only redistribute the e copies between the two irreducibles, giving at most e+1 choices. Unique factorization therefore bounds the total number by product(e+1) <=2^(sum e). The sign/0-1-coefficient conditions can only decrease this number.

By [Smyth's nonreciprocal Mahler-measure theorem (1971)](https://doi.org/10.1112/blms/3.2.169), every nonreciprocal irreducible monic integer polynomial with nonzero constant coefficient has Mahler measure at least theta=1.324717957..., the positive root of x^3-x-1. Mahler measure is multiplicative and every monic integer polynomial has measure >=1. Jensen's inequality on the unit circle and Parseval give

theta^(sum e) <= M(P_B) <= ||P_B||_2 = sqrt(k).

Hence every normalized full homometry fibre has at most

k^(log 2/(2 log theta)) = k^1.232482628...

members, in particular O(m^1.232483). This proves that the full-autocorrelation method cannot give superpolynomial fans with identical complete pair-distance records. The known base-four homometric bank is consistent with this ceiling. It does NOT bound a fibre of the single weighted scalar C, because different autocorrelations can yield the same scalar. The scalar question stays open.

## 2. Remove the coprime marker restriction, reach the 3-clock rate

In the strong bouquet formula H=A_payload A_R^q + 2^s B_payload b_R^q, let
A_R=1+2^R, b_R=2^(R+2)+2*3^R-2 and g_R=gcd(A_R,b_R).
There is no need for g_R=1: g_R^q divides H, and

H/g_R^q = (A_R/g_R)^q A_payload mod (b_R/g_R)^q.

The marker factor A_R/g_R is coprime to the new modulus base b_R/g_R, so invert and recover the exact payload whenever A_payload<(b_R/g_R)^q. This works despite repeated prime factors.

Since reducing b_R modulo A_R gives 6(3^(R-1)-1), the gcd g_R divides 6*gcd(2^(2R)-1,3^(R-1)-1). By [Corvaja–Zannier, Corollary 1, S-unit gcd bound](https://arxiv.org/pdf/math/0311030), for multiplicatively independent S-unit integers u,v in a fixed finitely generated group, log gcd(u-1,v-1)=o(max(log|u|,log|v|)) away from finitely many exceptions as their heights grow. Apply to u=2^(2R), v=3^(R-1), R>=4, independent by unique factorization. Thus log g_R=o(R). It follows that

log_2(b_R/g_R)/(R+2) -> log_2 3.

For each fixed marker R, put gamma_R=log_2(b_R/g_R), choose q=ceil(M/gamma_R), and spend M sites on payload intervals, q(R+2) on fixed markers, plus two global endpoints and any unused spectator padding. The payload consists of a multiset of integers r_i+2>=6 of total size at most M. Its product A_payload=prod(1+2^r_i)<2^M and is uniquely decoded as a multiset by descending largest primitive divisors (Bang-Zsigmondy supplies a prime of order 2r for r>=4; a smaller positive r cannot have that prime dividing 2^r+1). Fixing the number of payload intervals by pigeonhole costs only a polynomial factor; every resulting strong tournament has the same rooted bouquet shadow of the given order and interval count.

For fixed R, M/n tends to gamma_R/(gamma_R+R+2). The usual partition asymptotic for parts >=6 gives log count >=(pi sqrt(2 gamma_R/[3(gamma_R+R+2)])-o(1))*sqrt(n). Taking R large first, then n large, yields the unconditional lower constant

pi sqrt( 2 log_2(3) / [3(1+log_2(3))]) = 2.008568351...

in the liminf lower bound on log count / sqrt(n). It improves the explicit R=64 constant 2.0003888 without claiming any infinite sequence of coprime markers or effective quantitative S-unit cutoff. The fan selector remains larger in scale. Within this marker construction, the modulus bit rate cannot asymptotically exceed log_2 3 since g_R>=1 and b_R grows like 2*3^R.

This is not a general upper bound on bouquet decoders, on Hamilton-value spectra, or a proof of Chan–Pak.
