# Actual 67607 quartic class probe: eliminating the dyadic order alias

The prior rank-content compiler handles odd class orders by taking a fixed odd exponent. A distinct argument handles the remaining C4 generator phase in the actual prime-eligible odd-exponent 67607 lane.

Let k=67607 (prime, k≡3 mod4), N=k2^n+1, and let F be a degree-four real-subfield resolvent of the unramified cyclic C4 class extension of K=Q(√−135214) (D=−540856). For a good odd rational prime p|N, split in K, with ideal class of order four in this quotient, the residue algebra is F_(p^4). Let θ be an integral primitive element with monic polynomial f, excluding primes dividing its monogenic index/discriminant.

**Theorem.** If θ^N=θ modulo N, then θ² lies in F_(p²) at every such hypothetical p. In particular the residue power rank of (1,θ²,θ⁴) is at most two. Thus p divides the static gcd of the two odd coefficients of the monic quartic f. This eliminates every full-order-four class divisor if that gcd has no odd prime divisors.

Proof. The order t of nonzero θ mod p divides k2^n and p⁴−1. Its odd part is 1 or k. If k divides p⁴−1, the order of p modulo k divides both 4 and k−1, which has v₂=1, so k divides p²−1. In addition v₂(p⁴−1)=v₂(p²−1)+1 since p odd and p²+1≡2 mod8. Therefore t/gcd(t,2) divides p²−1, so θ²∈F_(p²) (zero is also harmless). This uses the *odd part of N−1*, not a bound on the potentially large dyadic part. If f(X)=X⁴+c₃X³+c₂X²+c₁X+c₀ then θ⁴=−c₃θ³−c₂θ²−c₁θ−c₀. In the good power basis the exact rank-drop content of the three columns 1,θ²,θ⁴ is gcd(c₁,c₃), because the first two columns select distinct coordinate rows. Equivalently degree four would force a relation of degree two on θ², impossible unless both odd coefficients vanish modulo p.

The same argument works for a class-order 2^a phase (a≥2) provided no prime divisor q of the odd k can support order 2^a, i.e. 2^a∤q−1 for all such q. Then the odd part of t divides p^(2^(a−1))−1 and the dyadic part drops by at most a factor 2, giving θ² in the half-degree subfield. In a degree-d good chart a necessary rank drop is rank(1,θ², ..., θ^d) ≤ d/2 in the full-order phase. No corresponding statement for a=1 follows, since v₂(p²−1)−v₂(p−1) can be greater than one.

## Actual fixed chart computation

The shared seven-resolvent coefficient archive contains the degree-four polynomial file `cassidy_cm_540856_4.json` (SHA256 3c0a29ad59a0f062d29147ea0a6a1158a55c7bd06d06edce02ea05d8c3ac734e), constructed by the other researcher's CM coset interval algorithm. I downloaded the actual file, checked hashes for all seven coefficient JSONs, and independently performed the following exact arithmetic on the quartic, without running the supplied generator or verifier. Divide its primitive element by 5184=2^6·3^4. Every coefficient is exactly divisible by 5184^(4−i), giving a monic integer quartic after scaling. The gcd of the two odd coefficients is **exactly 4**. The scaled polynomial's absolute discriminant has bit length 27,853, and its ratio to 8·540856 is an exact integer square (index bit length 13,916), matching the stated field discriminant. 67607 primality independently checked by trial or deterministic small integer test. Reproduction (file is the specific supplied coefficient chart):
```python
import json, math
from sympy import Poly, symbols, isprime
a = list(map(int,json.load(open("cassidy_cm_540856_4.json"))["coefficients_low_to_high"]))
s=5184
b=[z//s**(4-i) for i,z in enumerate(a)]
assert all(x*s**(4-i)==y for i,(x,y) in enumerate(zip(b,a)))
assert b[4]==1 and math.gcd(b[1],b[3])==4
assert isprime(67607) and 67607%4==3
D=abs(int(Poly.from_list(b[::-1],symbols("x")).discriminant()))
q,r=divmod(D,8*540856)
assert r==0 and math.isqrt(q)**2==q
```
The large polynomial's identification as the unramified C4 quotient is inherited from the supplied certified-interval CM construction, not independently re-proved here. Conditional only on that field identification, ordinary odd N plus exclusion of the fixed chart bad/index primes makes this one quartic powering sufficient to eliminate every order-four class factor. No shift bank and no dynamic projective-order calculation are needed. At primes dividing the chart discriminant use an actual gcd and handle gcd=N separately.

For 67607, Cl(K)≅C300 from the independent class census, so once its C3 and C25 coordinates are trivial and its C4 coordinate is not a generator (order at most two), every factor's class lands in Cl[2]. This is exactly the odd-lane quotient Cl/Cl[2] needed by the norm uniqueness argument. The C3/C25 projective odd orders have no k-supported odd prime alias (k−1 not divisible by 3 or5); at good chart primes the usual probes therefore eliminate those nontrivial phases. This gives all three necessary class screens with actual supplied fields, including the previously missing dyadic phase. It still does NOT provide a norm uniqueness proof on any positive candidate, or establish a positive prime witness. Passing the screens alone is not primality.

As independent check on the earlier odd-order charts: actual supplied 22699 C9 polynomial scaled by 884736=2^15·3^3 with exact divisibility. A separate GMP C++ modular-polynomial powering over Z computed θ'^22699 with nonconstant-coefficient gcd 1 (constant coefficient bit length 15,046,875). For 24737 C9, using the original unscaled θ and exponent 853, the gcd is exactly 2^6761·3^2537. These independently corroborate the full-order9 rejection at good chart primes, without claiming to have replayed the rectangular rank-three minors or CM construction.
