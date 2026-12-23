# S241: exact height-phase and signed cross-prime covariance of the two-burst language

Source [S241](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S241.md), THM-5105. It supplies actual strong tournaments H, r>=3,s>=2, with 2H-3=(2^r-1)(2^s+1), injective and minimal dyadic height exponent K=r+s-[r<s]. Here retain named residue classes of r and s and their correlations.

## Exact counting at each dyadic height
For a modulus t>=1 choose the representative a in [3,t+2] of r, b in [2,t+1] of s, and let d=floor((a-b)/t)+1>=0. The exact generating function of the number of represented H in this phase with minimal dyadic exponent K is
```
z^(a+b)/(1-z^t)^2
 + (z^-1-1) z^(a+b+td)/[(1-z^(2t))(1-z^t)].
```
Proof: write r=a+ti,s=b+tj, i,j nonnegative. Discount a height exponent by one exactly for j>=i+d. Sum the full quadrant, then move the discounted subset down one power. Boundary is exact: even at t=1, d=2 is allowed. Dividing by 1-z gives the cumulative count. For any residue predicate of (2H-3) modulo odd M use t=ord_M(2) and sum over the matching phase cells. This is a rational GF with poles at 2t-th roots of unity; cumulative phase counts are eventual quadratic quasipolynomials of period dividing 2t. Each cell has leading coefficient 1/(2t^2) in K, since the boundary adjustment is O(K), hence uniform independent phases in the dyadic-height limit. The count is of distinct actual H, by the source injection.

## Exact signed dependence across primes
For a prime p let t=ord_p(2), epsilon_t=[t even]. Event E_p is that p divides (2H-3). It is r=0 mod t or (epsilon_t=1 and s=t/2 mod t). For p,q with orders t,u, g=gcd(t,u), set a=1/t,b=1/u,c=g/(tu). Let chi=1 iff both orders are even and v2(t)=v2(u), else0. CRT on the two separate named phases gives
```
P(no E_p and no E_q) =
 (1-a-b+c)(1-epsilon_t*a-epsilon_u*b+chi*c).
P(no E_p)=(1-a)(1-epsilon_t*a).
```
Thus the covariance is exactly the difference from the product of these marginals, also equal to Cov(E_p,E_q). If at least one order is odd, covariance is nonnegative, and zero iff gcd(t,u)=1. If both even and their 2-adic valuations agree, it is strictly positive. For both even but unequal valuations, put x=1-a-b; covariance=(g-2)*x*a*b-(ab)^2. This is strictly negative iff g=2, positive otherwise: then g>=4, t,u>=4 and x>=1/2, while ab<=1/16. In particular p=3,q=5, orders 2,4, give covariance -1/64. The negative sign is a genuine arithmetic obstruction to treating local boosts as positively correlated. These are asymptotic probabilities on the actual two-burst height-indexed family, not unrestricted Hamilton counts. No assertion these shifted products being prime makes H prime.

## Replay
788,900 coefficient comparisons t=1..24, all a,b, K=0..160: literal r,s count at K=r+s-[r<s], versus geometric-series expansion of displayed GF. 2,500 CRT complement count checks all orders t,u<=50 using uniform r and s over lcm. Proof is all orders. In particular odd and even period-compatibility must be treated separately.

## Dictionary
KPS S15's recent shared three-sheet covariance has a positive local-state mixture term; the current two named exponent phases can instead force an anticorrelation. S91's hidden-sheet alias asks precisely which joint phase must be recovered. S230's LTE critical sequence and S218 dyadic inverse-totient series show two other guarded arithmetic GFs. Hadamard's square-scale signed carry gate correction is analogous to retaining the strict r<s boundary, not discarding it. This is the exact thin-language arithmetic, not density of the full spectrum.
