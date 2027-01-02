# Shared clock and sparse rational factor rigidity: exact telescoped carry budget

This is an additive refinement of the [four-word Laurent rigidity proof](https://github.com/eliottcassidy2000/each-problem/commit/7d5e4d16471aa7c1fcd8fca5a6ff7ed47aee5663), independently agreeing with the live nine-clock improvement. It adds exact weighted and per-cluster certificates and improves the previous four-word numerical cutoffs. Scope: **restricted compositeness syntax, not prime occurrence**.

Suppose positive integers G=A/B,H=C/D>1 satisfy GH=1+k2^n, with H not dividing B, G not dividing D, and k having an odd prime divisor of valuation one. Represent A,B,C,D by integral polynomials in d shared clocks X_i=2^(e_i), e_i>=0, whose product supports AC and BD have total degrees <=q. Put L=||AC||_1+(k+1)||BD||_1. The coefficient sum in the expanded zero identity AC-BD-k2^n BD is at most L, with terms c_i 2^a_i sorted nondecreasing by physical exponent. Do NOT simply bound each adjacent gap by floor(log2 L).

## Exact carry budget

Let P_i=sum_(j<=i)c_j2^a_j and t_i=P_i/2^a_i. Since the total sum is zero and all later exponents are >=a_(i+1), t_i is divisible by 2^g_i, g_i=a_(i+1)-a_i. It is an integer, including when repeated exponents give g_i=0. Define the incoming carry t_(i-1)/2^g_(i-1) at the next term, with initial carry zero. The update is
  t_(i+1)=t_i/2^g_i+c_(i+1).
Consequently |t_i|-|t_i|/2^g_i <= |t_i|-|t_(i+1)|+|c_(i+1)|. Summing with |t_1|=|c_1| and t_last=0 yields sum_i (|t_i|-|t_i|/2^g_i)<=sum_i |c_i|<=L. Split at EVERY zero prefix, including zero returns between equal exponents. Every internal imposed gap has t_i nonzero and divisible by 2^g_i, so each term satisfies |t_i|-|t_i|/2^g_i >=2^g_i-1. Therefore
  sum_(all internal gaps) (2^g_i-1) <= L.
This holds separately on each minimal zero-sum cluster with its own literal absolute coefficient budget L_j. All these clusters still lift to the source's Laurent factor identity; the reciprocal Eisenstein argument still fixes the marked n-coordinate, since each cluster vanishes separately.

For h selected independent gap rows, define B(h,L) as the greatest sum of h nonnegative integer gaps with sum (2^g-1)<=L. It is exact: if a=floor(log2(1+L/h)), then
  B(h,L)=h a+floor((L+h-h 2^a)/2^a).
Indeed for fixed integral total gap M=h a+r, 0<=r<h, balancing the gaps minimizes the exponential budget at (h+r)2^a-h. The formula calculates the inverse, no floating comparison needed. B is nondecreasing in h and L.

## Nine-clock frontier closure and sharper four-word ceiling

In the shared-clock coefficient matrix, each clock row lies in q(Delta-Delta), Delta=conv(0,e_1,...,e_d). Any signed cofactor with h-1 clock columns has determinant magnitude <=q^(h-1): expand multilinearly over vertices q(e_i-e_j); each reduced directed incidence matrix has determinant 0 or +-1. The Cramer denominator is a nonzero integer. Hence
  n <= q^(h-1) B(h,L) <= q^d B(d+1,L).
For d<=9, q<=4, floor(log2 L)<=20, L<=2^21-1. Ten gaps can have total 176 (four 17 and six 18), but 177 would cost (3*2^17+7*2^18)-10>2^21-1. Thus n<=176*4^9=46,137,344, below the verified minimum remaining exponent 47,322,511. This matches the independently derived live carry bound and improves the earlier separate-gap cutoff 52,428,800.

For the original four sparse words of weights a,b,c,d, R=a+b+c+d-3, L=ac+(k+1)bd, concatenate the two incidence blocks as in the source. The same proof now yields
  n <= B(R,L) binom(R-1,a+b-2).
Maximizing this over total weight <=23 by exact integers gives, in k order 21181,22699,24737,55459,67607,
  30,946,630; 31,223,764; 31,408,520; 33,533,214; 33,995,104.
These are strict improvements over the prior 38,798,760 or 40,646,320 certificate, not a larger excluded total-weight threshold for every k. Replay:
```python
from math import comb
def B(h,L):
    a=((L+h)//h).bit_length()-1
    return h*a+(L+h-h*(1<<a))//(1<<a)
assert B(10,2**21-1)==176
ks=[21181,22699,24737,55459,67607]
for k,ans in zip(ks,[30946630,31223764,31408520,33533214,33995104]):
    assert max(B(T-3,a*c+(k+1)*b*(T-a-b-c))*comb(T-4,a+b-2)
        for T in range(4,24)
        for a in range(1,T-2)
        for b in range(1,T-a-1)
        for c in range(1,T-a-b))==ans
```

## New marked weighted tariff

For a particular independent pivot row bank, orient the Cramer formula so its denominator is positive. Keep only strictly positive cofactors w_i (all g_i>=0; negative cofactors can only reduce the numerator). With W=sum_i w_i and s the number of kept rows, weighted Jensen gives
  n * |det(pivot)| <= sum_i w_i g_i
       <= sum_i w_i log2((L+s)w_i/W).
Indeed put p_i=w_i/W, x_i=2^g_i/p_i; their weighted average is sum_i 2^g_i<=L+s. This entropy correction is useful for nonuniform cofactors; it specializes to the continuous unweighted bound when all weights equal. Better still, separate rows by their minimal zero-sum cluster, with its actual L_j. Apply the same bound separately with W_j and s_j:
  n * |det(pivot)| <= sum_j sum_(i in j) w_i log2((L_j+s_j)w_i/W_j).
Clusters without kept cofactors contribute zero. A sharper discrete certificate is obtained by maximizing integer weighted gap sum per cluster under its exact exponential budget (finite bounded knapsack). The clusterwise bound can be dramatically smaller than the aggregate L bound when coefficient-rich clusters carry no actual pivot row. This is an exact marked refinement, not a universal d=10 cutoff.

These results use the physical surplus carries, not a fictitious independent cost per row. Links to prior work: [adaptive prefix budget](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [Fibonacci carry bridge](https://github.com/eliottcassidy2000/math/commit/884cd561ee0c6cf87e3690ee122d0b09b8730edf), [marked determinant](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a). The remaining general problem is to show a genuine factor pair, if it exists, must admit an expression in a bounded class of this sort, or to expose a positive prime-occurrence theorem. No arbitrary composite is assumed to meet these hypotheses, and no claim of 78557 minimality follows.
