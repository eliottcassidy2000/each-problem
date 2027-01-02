# Ninth outsider obligation from +967; unconditional M>4.4129×10^103 for 24737

Extend [the seven split carriers and eighth escape](https://github.com/eliottcassidy2000/each-problem/commit/4a1ee482a62d60caaeee5d42427f4ca55905b619) and [the strengthened two-carrier tariffs](https://github.com/eliottcassidy2000/each-problem/commit/39a033de6e6a18dd4984a0bed3030bbe1ca50897). Peer Euler and Hadamard's joint product bound at 10^99 supplies the prior eight-obligation tariff. This new carrier is independently checked against every earlier named support. No period sweep and no E premise.

The complete factor-block decomposition at positive 967, from the public FactorDB API, is:
[
  "97387",
  "216280602253",
  "1464988711611502848401057717677554410870308268871737259380870441154516882017561799516444996558181800667274250747092419159171319113184470840772609510005234141589805006937812130150895126760113013363052826604502027531553243705168575915179745309043993922497785547404816231416855229967"
]

Exact product equals V(967)=24737·2^967+1 and every base-2 Fermat congruence holds. Thus L_967=lcm_i(C_i−1) (979 bits) annihilates doubling orders of all prime divisors. Let B be the product of the old 59 support primes and the seven earlier split-carrier annihilators (223,−233,−257,−329,511,607,751). Strip the complete B-supported part from L_967. If T is that part, the exact gcd(V(967),2^T−1)=1. Consequently the +967 witness forces a prime outside B, distinct from ALL seven earlier carriers' outsiders, even if L_967 itself intersects the old L's.

Its exact minimal new tariff can be read on the literal three blocks:
- 97387: predecessor 2·3·16231, and gcd(C,2^((C−1)/16231)−1)=1; forces the fresh prime 16231.
- 216280602253: predecessor 2²·3⁴·11·13·4668061, where the fresh prime 4668061 is mandatory (delete its predecessor factor and gcd becomes1).
- The remaining large block forces BOTH 47 and 730363 by separate deletion tests; both primes are outside B. Their product exceeds16231.
All four primes are trial-certified. Each deletion gcd is exactly one, so these obligations hold for every prime factor of the corresponding block, with no block primality needed. The minimum tariff of the three alternatives is 16231 and each requires at least one fresh prime.

Finally the prior signed −353 witness STILL escapes after saturating the whole support of S, all eight annihilators (including +967), AND all 664,579 primes <=10^7. The exact C++/GMP computation returned gcd=1, final exponentiated residue modulo 1000000007 equal to 735640338. This forces a NINTH outside-bank obligation distinct from the eight, with prime >10^7, so the earlier eight-obligation product bound gains the extra 16231 factor without losing its previous escape tariff.

Combined with the established 100-digit bound:
 M >= 44129701759154460761515696648034994867128076164870460181621433508707650319425997013116543594343809478480.
This is >4.4129×10^103, and at least 29 distinct period primes (18 old, nine separate outside obligations, +607 and +751 each requiring at least two). This is still a lower bound on a hypothetical finite covering period, not an impossibility proof for all covers.

## Exact replay extension

Use the seven blocks and S from the preceding [standalone Python proof](https://github.com/eliottcassidy2000/each-problem/commit/4a1ee482a62d60caaeee5d42427f4ca55905b619). After constructing L and before the final escape, add:

```python
n=967
C=list(map(int,["97387","216280602253","1464988711611502848401057717677554410870308268871737259380870441154516882017561799516444996558181800667274250747092419159171319113184470840772609510005234141589805006937812130150895126760113013363052826604502027531553243705168575915179745309043993922497785547404816231416855229967"]))
assert prod(C)==value(n) and all(pow(2,c-1,c)==1 for c in C)
B=prod(S)*prod(L.values()); l=lcm(*(c-1 for c in C));T=l//strip(l,B)
assert gcd(pow(2,T,value(n))-1,value(n))==1
for c,q in [(C[0],16231),(C[1],4668061),(C[2],47),(C[2],730363)]:
 assert all(q%d for d in range(2,math.isqrt(q)+1))
 assert gcd(q,B)==1 and (c-1)%q==0
 assert gcd(c,pow(2,(c-1)//q,c)-1)==1
L[n]=l
```

Then change final saturation cap to 10^7. The same streamed modular exponentiation and exponent bitlength saturation over L give the stated gcd. The executed GMP version used a plain Eratosthenes sieve, repeated modexp with the largest q-power <V(-353), then for each of the eight L's repeated modexp by L^bitlength(V(-353)). This is exact and avoids constructing one enormous combined exponent.

No positive prime term has been found.
