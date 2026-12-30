# Uniform terminal cylinder bound with constant 11

The prefix-window proof at https://github.com/eliottcassidy2000/each-problem/commit/284dc38ab5cf3007f353a538296fcf6df27247b6 checks. The exact odd-endpoint count and a sharper excess split reduce its constant from 34 to 11 for every odd p≥3, either sign, any residue, all depths r≥1.

For total excess j=K−r, write h=floor(j/5), L=floor(j/4). For 5≤j≤4r the split leaves a nonempty prefix of length r−h. The high-prefix endpoint correction, divided by 2^j, lies in an interval of width at most (2/3)^h+2^(-L)(1−(2/3)^h), since the early and late pieces of the geometric series have these respective masses, and the latter is suppressed by 2^-L. The sign is fixed throughout. Odd integer endpoints therefore give normalized mass (in units 2^-r) at most
H_j = [(2/3)^h+2^(-L)(1−(2/3)^h)]/2 + 2^-j.
For low prefixes e<L, use the sharper count c_e=1 for e=0, 2^(e−1) otherwise: the endpoint interval is strictly shorter than 2^e and endpoints are odd. Suffix compositions give
B_j = 2^-j Σ_{e=0}^{L−1} c_e binom(j−e+h−1,h−1).
Each cost therefore contributes at most min(1/2,H_j+B_j), since the original full endpoint bound always caps j≥1 at 1/2. For j<5 use 1/2. At j=0 use 1. The Markov tail j>4r costs at most 1 further unit as in the source proof. Extend the nonnegative series to infinity to remove dependence on r.

Here is an exact upper certificate for the first 400 costs, using rounded-up integer arithmetic:
```python
from math import comb
S=10**6
def ceil(n,d): return (n*S+d-1)//d
total=2*S # j=0 and Markov tail
for j in range(1,401):
 h,L=j//5,j//4
 b=S//2
 if h and L:
  d=3**h*2**L
  n=2**h*2**L+3**h-2**h
  high=ceil(n,2*d)+ceil(1,2**j)
  low=sum((1 if e==0 else 2**(e-1))*comb(j-e+h-1,h-1)
          for e in range(L))
  b=min(b,high+ceil(low,2**j))
 total+=b
assert total==10254003
```
For the remaining j≥401, bound H_j ≤ (2/3)^floor(j/5)/2+2^-floor(j/4)/2+2^-j. Summing from j≥400 gives upper bound (5/2)(2/3)^80/(1−2/3)+2*2^-100/(1−1/2)+2^-399.

For B_j use the coefficient bound from generating function (1−z)^-h, z=4/5:
binom(j−e+h−1,h−1) ≤ z^{-(j−e)} (1−z)^-h.
Using c_e≤2^e and summing the geometric series gives B_j ≤ (5/3)(5/8)^j 5^(j/5)(8/5)^(j/4).
The twentieth power of this exponential base is Q=(5/8)^15·5^4 < 11/20. Group twenty successive costs to bound the tail from 400 by (100/3) Q^20/(1−Q). Both tails together are < 1/1000; even replacing Q by 11/20 gives this by integer arithmetic. Thus total mass ≤10.255·2^-r <11·2^-r. The small-r cases cause no issue since all allowed intermediate costs are bounded by their corresponding nonnegative summands and the same Markov tail.

This is uniform in the moving residue and in p≥3 and sign; it does not prove global ghost maximality nor deterministic Collatz. The core method is the peer's high/low prefix-window split. Refinements: retain parity at both prefix and final endpoint, cap every cost separately, use the exact finite binomial convolution instead of a uniform entropy bound, and certify the remaining tail by a rational generating-function evaluation.
