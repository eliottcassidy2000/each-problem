# The free-entry million-target row 237 needs an additional guard

On the [million-target range](https://github.com/eliottcassidy2000/each-problem/commit/1164214f57d6c43a443324d87cc4f738dd9afeb2), the minimum **number** of extra primes beyond 3,5,7 for the uniform row-237 binary conclusion is exactly one. The cited computation gives the upper bound with 53. Here is a small independently replayable lower bound. It does not assert uniqueness of 53, nor failure at row 238.

Use precisely the [program's bands](https://github.com/eliottcassidy2000/each-problem/commit/4ff0c8dce2846c5fab597ee8718ba1e40d73d670): preserve parity and the least power of two ≥ the positive half-gap, i.e. bit length of **gap minus one** in half-gap units. Index odd primes from p₀=3. The entry H_d(t) is d successive absolute differences on gaps t−d through t, inclusive.

**Witness.** At t=14,625,913 the actual H₂₃₇ is 0. The replacement below makes it 2. Start at the actual p₁₄₆₂₅₆₂₄=268334623. Replace 290 gaps (52 lead-in, 238 core); after this keep every other half-gap unchanged. All new endpoints are units mod 105. The right endpoint is the true one plus **420**. Hence even arbitrarily long further actual gap collars are admitted: their endpoints are translated by 420, preserving the baseline residues. The left side is literally unchanged. This also works with true residue pins mod 105, not necessarily pins of absolute endpoint values. The 238-gap core alone sees every residue mod 53, so no choice of phase could rescue this word under the extra guard.

**How to find it.** For a cone (h,u) with a spike h on the left and 237 other gaps u, let d_j be the first entry after j differences on u, j=0,…,236. If h≥2+Σd_j then the left branch never switches: by induction the apex is exactly h−Σd_j. All d_j mod 2 are known from the tape by XOR, even before choosing the gaps. Deduct their sum as bits up front, then append one gap at a time, paying only the even excess d_j−(d_j mod 2) when the new first entry becomes determined. Cut off a prefix over budget; test endpoint phases for extendibility by backwards reachability. One may also reverse the cone. This is a sufficient search strategy, not a characterization of all large apices. Here the initial payment is 116, the extra payment 8, and h=126 replaces 66. This explains why searching only at the [worst site under 53](https://github.com/eliottcassidy2000/each-problem/commit/344b07d58b07dac126df970948368430085e3911) misses the obstruction.

### Independent replay (Python + SymPy)

```python
from sympy import primerange, primepi
from math import gcd
from itertools import accumulate
w=list(map(int,"""62 7 3 11 1 14 15 16 8 6 15 31 11 4 23 12 3 6 6 6 12 3 12 28 3 32 3 12 30 27 1 6 18 2 3 13 29 30 21 4 3 30 3 2 15 30 1 29 28 3 9 2 126 4 5 1 8 12 9 15 18 21 7 9 14 15 7 23 9 21 36 39 7 5 18 9 13 14 15 3 7 6 27 6 12 5 13 15 14 3 4 3 2 16 5 13 14 1 21 71 3 4 12 5 21 3 1 14 1 3 3 8 7 5 9 9 7 18 5 22 9 3 30 8 7 3 23 6 4 9 11 10 17 57 3 3 7 9 3 3 3 2 3 10 20 19 3 17 6 1 14 15 6 13 8 4 3 11 7 14 3 3 4 14 31 3 5 16 12 2 1 35 6 33 13 9 14 7 9 6 14 1 32 1 17 27 1 6 33 6 14 6 1 6 3 12 20 4 11 9 16 9 8 22 6 15 15 8 7 15 3 6 3 5 1 9 6 5 16 14 4 12 5 6 7 3 17 1 5 7 8 9 13 5 10 8 1 14 7 9 8 6 4 12 36 5 3 6 4 5 6 28 8 3 1 3 11 1 14 25 14 3 7 2 4 41 15 1 12 2 1 12 41 4 3 9 26 4 3 17 1 14 4 6 9 9 12 11 3 6""".split()))
p=268334623
assert primepi(p)==14625624+2  # p_0=3
P=list(primerange(p,p+10000))[:291]
assert len(P)==291 and len(w)==290 and P[0]==p
def band(a):return ((a-1).bit_length(), a%2)
g=[(y-x)//2 for x,y in zip(P,P[1:])]
assert all(a>0 and band(a)==band(b) for a,b in zip(w,g))
Y=list(accumulate([p]+[2*x for x in w]))
assert all(gcd(y,105)==1 for y in Y)
assert Y[-1]==P[-1]+420
def D(v):return [abs(x-y) for x,y in zip(v,v[1:])]
def apex(v):
 while len(v)>1:v=D(v)
 return v[0]
assert len({y%53 for y in Y[52:]})==53
a=w[53:]; cost=0; bits=0
while a:
 cost+=a[0]; bits+=a[0]%2; a=D(a)
print(g[52],w[52],bits,cost,apex(g[52:]),apex(w[52:]),Y[52],Y[-1])
print([q for q in primerange(11,240) if len({y%q for y in Y})==q])
print([q for q in primerange(11,240) if len({y%q for y in Y[52:]})==q])
assert (g[52],w[52],bits,cost,apex(g[52:]),apex(w[52:]))==(66,126,116,124,0,2)
```

The last two lists report all full-coverage primes ≥11 below 240 on the replacement and on the core separately. This is a counterword for a finite decoder, **not** a counterexample to Gilbreath for primes.
