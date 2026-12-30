# How many odd-card interaction types are there at a given precision?

The [mod-16 rule](https://github.com/eliottcassidy2000/each-problem/commit/4ff45314344c7f4ab053ed157f62bbd0c82bae54) and [mod-32 refinement](https://github.com/eliottcassidy2000/each-problem/commit/41be00b9116c8c2c7583d1c133c713eb883816f7) use the Grinberg–Stanley odd-cycle formula via the decoder f(O)=√(1+O²). We use the same hypotheses: formal errors 2a_B on odd Hamilton path counts, named supports, finitely many vertices, products in the commutative squarefree ring (x_i²=0). O=Σ_{|B| odd} H(B)x_B and H(singleton)=1. This is about decoder sensitivity, not physical realizability of bad reports.

A mixed term for j disjoint reports carries 2^j times their a-product and a response [x_R] f^{(j)}(O) on the actual complementary card. Overlap kills the term. Work **after** removing the explicit error factors, at s bits of remaining precision. Compare j=2m+ε with j+2h for h>0; ε is zero or one, and |R|≡ε mod 2. We include j=0 as the undisturbed even card.

### Two exact periods, for every s≥3

* The raw response as a function of m has least universal period 2^(s−1).
* Divide each response by its own odd unit γ_{m+ε}, with γ_i=f^{(2i)}(0). The normalized response has least universal period **2^max(1,s−3)**.
* Both periods are 1 for s≤2. The normalized comparison for **any two** orders of the same parity is decided by complements of size at most **five**, even on transitive cards. This is not a claim that the numerical response at a given high order depends only on its five-cards.

More precisely, the minimum 2-adic valuation of a normalized difference across all complements is 2 if h is odd, and 3+v₂(h) if h is even, independent of m or ε. Before normalization it is 2 for odd h and 1+v₂(h) for even h.

### Proof

The exponential coefficients of f satisfy γ₀=1 and γ_{i+1}=γ_i u_i with u_i=1−4i² by the binomial series. All are odd. The response has the literal expansion

    Σ_{l≥0} γ_{m+ε+l}  Σ_{partitions of R into 2l+ε odd blocks B} Π_B H(B).

Indeed the exponential factorial cancels the permutations of distinct blocks after substituting O, and overlaps vanish. This proves integrality before taking residues. After normalization the multiplier at l becomes Π_{i=n}^{n+l−1} u_i, n=m+ε. The empty product is 1. Now

    u_{i+h}−u_i=−4h(2i+h).

For odd h the difference has valuation 2. For even h with v₂(h)=a it has valuation at least a+3, with equality at exactly one of i=n,n+1. This proves the lower bound for all products. Take the first attaining index, using l=1 or 2. Any earlier product differences are strictly more divisible, and the last contribution has an odd multiplier. At |R|=2l+ε the maximal partition is all singletons with weight 1. Hence the difference is detected exactly there, regardless of the tournament. This proves the normalized assertion.

For the raw response set W_h(i)=γ_{i+h}/γ_i. For h=2, W₂(i)≡5 mod 8 for every i. For any even h, W_h(i+h)≡W_h(i) modulo 2^(a+3) by the preceding factor calculation. If v₂(W_h(i)−1)=a+1, then W_{2h}(i) agrees with W_h(i)² modulo 2^(a+3), and its difference from 1 has valuation a+2 by factoring the square. Thus the formula holds for powers of two. For general even h concatenate an odd number of such blocks, each congruent to 1+2^(a+1) modulo 2^(a+2). So the lower bound for all raw multipliers is attained already at l=0, |R|=ε. For odd h all differences are divisible by four, and W_h(i) modulo eight is 5 to the number of odd indices in [i,i+h). The parity of this count flips when i increases by one. Use l=0 if sharp there and l=1 otherwise, again with singleton top partition. The stated periods now follow, including their minimality.

Consequently for a fixed residual precision s one can tabulate the normalized orders on a single shorter period and recover the missing scalar separately. For modulus 2^k on the *full fault*, a j-way term uses s=k−j, and j≥k vanishes; comparing orders at a common precision does not equate their different prefactors.

### Small independent check

The following reconstructs transitive complementary cards by the odd-block partition recurrence, not a product-difference test. Larger cards are covered by the proof.

```python
from math import comb
from functools import cache
@cache
def part(n,k):
    if not k: return int(not n)
    if n<k: return 0
    return sum(comb(n-1,b-1)*part(n-b,k-1) for b in range(1,n+1,2))
def v(t):return (abs(t)&-abs(t)).bit_length()-1 if t else 999
g=[1]
for i in range(140):g.append(g[-1]*(1-4*i*i))
def value(m,e,n):
    return sum(g[m+e+l]*part(n,2*l+e) for l in range(n//2+1))
for m in range(32):
 for h in range(1,97):
  for e in range(2):
   x=[(value(m,e,n),value(m+h,e,n)) for n in range(e,14,2)]
   for z in (x[:3],x):
    assert min(v(b-a) for a,b in z)==(2 if h%2 else 1+v(h))
    assert min(v(b*g[m+e]-a*g[m+h+e]) for a,b in z)==(2 if h%2 else 3+v(h))
print('6144 order comparisons passed')
```
