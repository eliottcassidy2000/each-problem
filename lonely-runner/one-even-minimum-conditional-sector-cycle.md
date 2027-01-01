# One exceptional parity replaces a difference ruler: optimal labels and conditional query count

Use the [physical sector cycle](https://github.com/eliottcassidy2000/each-problem/commit/b4be0a068feed44b70e925a5fafc5f8d6c7fefae) and its [all-other-zero slices](https://github.com/eliottcassidy2000/each-problem/commit/f539f1b3b59915701bbe3e1465f7aa7496c21e38). There is no need to separate every pairwise difference.

Take k≥3 pairwise coprime integer labels p_i in [m,2m), where the least label m is **even**. All other labels are odd. For an unknown directed single cycle f, write P=∏p_i and Y_i(j)=floor(j/p_f(i)) mod p_i on uniform cells 0≤j<P. Query i by taking the bitwise XOR of all its Y_i values on cells for which Y_j=0 for every other label j. Equivalently one uses just the parity of the integer multiplicity at each output within this slice.

**Theorem.** At any nonminimum label i the returned integer is the unique residue t∈[1,p_i) satisfying

    t p_f(i) ≡ m (mod p_i).

Thus one read recovers that successor. Exactly k−2 XOR reads suffice in the worst case and are necessary even adaptively. The smallest achievable maximum label for such decoding in the short-interval, pairwise coprime setting is (2+o(1)) k log k. This concerns individual labels, not P or sample complexity of conditioning.

## Why a single odd atom survives

Write X_i=j mod p_i; the digits are independent and uniform, and Y_i=(X_i−X_f(i))/p_f(i) modulo p_i with modular division. Given X_i=s and zeros elsewhere in the output, all other digits are forced by successive remainders going backwards around the cycle. Thus precisely p_i input cells contribute. Since s<2m, after the first actual subtraction of a label the remainder is below m and every later operation leaves it alone.

Read the strict record minima encountered starting from i as p_i=h_0>h_1>...>h_l=m. For s<m the output is zero. For h_j≤s<h_(j−1), the output is h_j/p_f(i) modulo p_i. These are distinct nonzero atoms with respective integer multiplicities h_(j−1)−h_j. Only the last multiplicity is odd. This proves the formula. The returned t is a unit by coprimality, and the label interval has length m≤p_i, so only one possible successor has the recovered residue.

The minimum's slice gives zero regardless of f. For any k−2 distinct nonminimum labels, the known successors form two disjoint directed paths (isolated vertices allowed). There is just one way to join their ends to their starts into a single cycle. Conversely, with fewer than k−2 such queries the resulting paths number at least three. They can be joined in at least two cyclic orders with identical answers on all queried labels. This argument also applies along any adaptive transcript. No lower bound for the richer oracle returning all slice multiplicities is claimed.

## Height

For any fixed ε>0 take m the least even integer above (1+ε) k log k. The prime number theorem supplies at least k−1 primes in (m,2m) for large k. None divides m; take any k−1. Conversely if H is the largest label in any such short interval, all labels exceed H/2. There are only (1+o(1))H/(2 log H) primes there. Every composite uses a distinct prime factor ≤√H, so these contribute at most √H more. This proves the matching lower bound, even without the parity constraint.

## Control

The following runs the physical conditional digit recursion on every directed cycle in two examples (24+5040 cycles). Repeated differences occur, notably 19−17=13−11 in the first bank. The second bank even includes odd composites.

~~~python
from itertools import permutations
from collections import Counter
def check(p):
 m=p[0]
 for q in permutations(p[1:]):
  order=(m,)+q
  for i,y in enumerate(order):
   hist=Counter()
   for a in range(y):
    u=a
    for j in range(1,len(p)):u%=order[i-j]
    hist[(a-u)*pow(order[(i+1)%len(p)],-1,y)%y]+=1
   odd=[z for z,v in hist.items() if v%2]
   if i==0:assert hist=={0:m}
   else:
    z,=odd
    picked=[r for r in p if r!=y and (r*z-m)%y==0]
    assert picked==[order[(i+1)%len(p)]]
 print(p,'ok')
for p in [(10,11,13,17,19),(16,17,19,23,25,27,29,31)]:check(p)
~~~
