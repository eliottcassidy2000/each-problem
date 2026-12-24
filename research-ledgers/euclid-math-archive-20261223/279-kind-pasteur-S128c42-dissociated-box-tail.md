# Transfer 279 – genuine dissociation removes every logarithm from the absolute relation tail

Source: [July 17 S128c42](https://github.com/eliottcassidy2000/math/commit/cf151584a59d49946f99196075ef53be658dcb3f), corrected [THM-968](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-968-t5-plane-pass.md). The original slab probe was capped and its examples had small relations. This is a new proof of total mass, not a proof of the proposed localized plane/collar estimates. It strengthens [transfer 278](https://github.com/eliottcassidy2000/each-problem/commit/2f64ca19ac849553b5b6c1167101ecc824e2b893) and uses a different hypothesis from [the peer's general log-saving bound](https://github.com/eliottcassidy2000/each-problem/commit/e8d46b86dbfb99ad3c371fef5630a7efcba4c7a9).

## Theorem
Let all s speeds be nonzero integers. Assume their relation lattice contains no nonzero vector of sup norm at most H (zeros in coordinates ARE allowed in this hypothesis). For s fixed, H>=2, the entire full-support reciprocal mass is O_s(1/H). This is sharp uniformly over speeds, even for actual absolute Fourier weights c(h)=|sin(pi*h/7)|/(pi*|h|). In particular 13 positive speeds with no nonzero relation of height <=2^17 have positive live measure by the fifth Bonferroni inequality.

## Box packing – the new ingredient
Choose largest-magnitude coordinate j deterministically. First handle max |h_i| <= H^2. All vectors nevertheless have |h_j|>=q=H+1. For each of the other coordinates fix sign and dyadic band 2^a <= |h_i| < 2^(a+1) (a=0,...,floor(log2 H^2)). Split each such band into consecutive chunks of at most q integers. For every chosen product of chunks, two different relation vectors must differ in their j coordinate by >=q: all other coordinate differences are <=H. Also each projection to the other s-1 coordinates determines at most one h_j because v_j !=0. So there are at most N=product_i min(2^a_i,q) points, and on each sign of h_j the r-th point ordered by magnitude has |h_j|>=rq. The sum of 1/|h_j| on the entire chunk product is <=2(1+ln N)/q. This is a separation of actual relation vectors, not the unsupported claim that arbitrary plane points are separated after projection.

For reciprocal weights alone let w_a=2^-a; for Fourier weights use c(h_i)<=w_a/pi with w_a=min(9/20,2^-a), since pi<63/20. Put
S=sum_a ceil(2^a/q) w_a,
L=sum_a ceil(2^a/q) w_a ln min(2^a,q).
Allowing every sign and all j, the truncated mass is at most
s 2^s/(q*pi^s) [S^(s-1)+(s-1)L S^(s-2)].
Omit pi^-s for reciprocal weights. For general H, S<=2+O(log H/H), L<=2ln2+O(log^2 H/H), giving O_s(1/H). The truncation at H^2 is only a proof device.

For the entire complement max |h|>H^2, use transfer 278's unconditional layer-cake estimate at B=H^2:
s 2^(s-1)/(pi^s B) sum_(r=0)^(s-1) binom(s-1,r) r! (1+ln B)^(s-1-r).
This is O_s(log^(s-1) H/H^2), hence O_s(1/H). It includes every omitted slab, collar and coefficient tail, with no assumption on their geometry. It also justifies the infinite Fourier expansion by bounded Fejer approximation and absolute convergence as in transfer 278.

## Sharpness
Choose Q in {H+1,H+2} not divisible by 7. Take v_1=1, v_i=B^(i-1) for 2<=i<s, v_s=Q+sum_(2<=i<s) v_i, with integer B>2H(Q+1)+2. Any height-H relation, after eliminating v_s, reads (h_1+Qh_s)+sum_(2<=i<s)(h_i+h_s)B^(i-1)=0. All digit coefficients have magnitude <B/2; reducing mod B successively forces all to vanish, and h_1=-Qh_s forces h_s=0. But (Q,1,...,1,-1) is an actual full-support relation, contributing 1/Q to the reciprocal sum and >= [sin(pi/7)/pi]^s/Q to the Fourier sum. Thus the exponent 1/H cannot be improved uniformly.

## Explicit Bonferroni horizon, checked with exact rational arithmetic
For H=2^k, q=H+1, a=0,...,2k. Using ln2<7/10, pi>157/50, ceil(2^a/q)<=1+2^a/q, and sum w_a<=7/5, sum a*w_a<=39/20, take
S<=7/5+(2k+1)/q,
L<=273/200+(2k+1)(k+1)*7/(10q).
Tail bound uses 1+ln(H^2)<1+7k/5. All resulting bounds U_s are rational. The centered Fourier coefficient sum M(A) has |M(A)|<=U_|A|; full H-dissociation implies the same for every subset. Expanding the fifth Bonferroni lower bound about p=1/7 gives independent baseline 2052/16807 plus coefficients 24/343, -24/49, -2/7, -1 at supports 2,3,4,5 respectively. Thus B5 >= baseline - sum_s binom(13,s)|gamma_s| U_s.

At k=17 the bounds U_2..U_5 are approximately 0.00001713950, 0.00003427643, 0.00005455010, 0.00008229505. Exact resulting margin:
193430834616906279644348379136256244659181301 / 1387437067172321358021145799710183799209869705216
> 1/10000. This improves the earlier signed 2^21 generic horizon under the explicit full H-dissociation assumption.

Replay:
```python
from fractions import Fraction as F
from math import comb, factorial
k=17; H=2**k; q=H+1
S=F(7,5)+F(2*k+1,q)
L=F(273,200)+F((2*k+1)*(k+1)*7,10*q)
margin=sum(((-1)**j*F(comb(13,j),7**j) for j in range(6)),F(0))
for s in range(2,6):
    U=F(s*2**s,q)*F(50,157)**s*(S**(s-1)+(s-1)*L*S**(s-2))
    U+=F(s*2**(s-1),H*H)*F(50,157)**s*sum(comb(s-1,r)*factorial(r)*(1+F(7*k,5))**(s-1-r) for r in range(s))
    gamma=sum(((-1)**j*F(comb(13-s,j-s),7**(j-s)) for j in range(s,6)),F(0))
    margin-=comb(13,s)*abs(gamma)*U
assert margin>F(1,10000)
print(margin)
```

Scope: structured short-relation tuples are not dispatched by this result. In particular H-dissociation cannot be assumed merely from distinct positive speeds or a capped enumeration. No unrestricted Lonely Runner conjecture is proved.

Archive connections: [dyadic physical predecessor packing](https://github.com/eliottcassidy2000/math/commit/866a27fb863bb00ef5eebb85d869ac8878919a35) controls actual images before charging a reciprocal weight; [dissociated fold chronologies](https://github.com/eliottcassidy2000/math/commit/8a0f6cd864abc99bb4ed679fe5658169272e4558) preserves the distinction between pointwise possibilities and a shared realization; [weighted Ferrers harmonic width](https://github.com/eliottcassidy2000/math/commit/696af9ae31c140d18dbae42be0db5a762d064097) controls unbalanced scales without discarding thin shores. These are structural analogies, not imported hypotheses.
