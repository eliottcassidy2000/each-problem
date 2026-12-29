# A000568: higher odd Burnside sectors reduce to the three-cycle sector
2026-12-29. Transfer of [Opus S48's a(107) computation](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f). This is symbolic low-bit extraction, not an all-digit formula. Extend the previous [odd sector valuation](https://github.com/eliottcassidy2000/each-problem/commit/cd6a8), [even sector reduction](https://github.com/eliottcassidy2000/each-problem/commit/3e60ce) and [next even bit](https://github.com/eliottcassidy2000/each-problem/commit/7e3918).

Let B(n,c) be the Burnside contribution for c odd permutation cycles (all parts odd; n≡c mod2), and E(n,c)=(n−c)/2+binom(c,2)−v₂((c−1)!). For odd n>c≥5 define N=n−c+3, h=v₂(c−1), g=v₂(c−3), U=oddpart((c−1)!), K=(c−1)(c−2)/2. Also H(N)=B(N,3)/2^E(N,3), Q(M)=B(M,2)/2^(M/2). Define W(N+2) as the number of unordered partitions of N+2 into five distinct pairwise-coprime odd positive parts (at most one 1). Then in Z₂,
```
 B(n,c)/2^E(n,c)
 = U⁻¹ [K H(N) − (c−1)(c−3) Q(N−1)
          + (c−2)(c−3)/(2(N−2))]
   + 2^(h+g) W(N+2)                 mod 2^(h+g+1).
```
In particular through h+g bits the Q term and W term vanish, leaving only a three-cycle sector at smaller order and a rational correction. The first omitted bit counts five-part rather than four-part pairwise coprime partitions. For c=2^a+1 with a≥2, h=a, g=1, so this gives arbitrary low-bit precision of higher sectors from the three-cycle sector. The case n=c is the identity partition, not included.

## Proof
For partition (l_i), let s count its nonunit parts (parts >1), m_d their multiplicities, and J=Σ_(i<j)(gcd(l_i,l_j)−1). After extracting E(n,c) each term is
```
2^J (c−1)! / [U (c−s)! ∏_(d>1)d^m_d m_d!].
```
Every repeated nonunit contributes at least 2 binom(m_d,2), more than v₂(m_d!), so its net penalty is positive. Distinct nonunits have nonnegative gcd penalties. Ignoring these positive penalties, the factorial ratio has valuation 0 for s=1, h for s=2,3, and h+g for s=4,5. For s≥6 it also includes c−5, even, hence strictly exceeds h+g (when such s exists). Thus through the stated precision keep s≤5, and in s=4,5 keep only distinct pairwise-coprime nonunits. Removing c−5 singleton parts identifies those survivors exactly with W(N+2); their odd unit denominators give coefficient 1 modulo 2 after extracting 2^(h+g).

It remains to evaluate s≤3. Remove c−3 singleton parts, identifying them with the three-cycle sector at N. Relative to its normalized term, the normalized c-sector multiplier is 1/U for s=1, (c−1)/(2U) for s=2, K/U for s=3. The s=1 share of H(N) is 1/(N−2). Its s=2 share is 2[Q(N−1)−1/(N−2)]: remove the unique singleton and compare the two-cycle normalization. Consequently the combined s≤3 contribution equals
```
U⁻¹ [K H(N) + (1−K)/(N−2)
        + ((c−1)/2−K)·2(Q(N−1)−1/(N−2))].
```
Collect coefficients to obtain the displayed formula. The coefficient of Q is divisible by 2^(h+g), so disappears in the coarser precision exactly as claimed. All odd denominators are units. No cancellation assumption between different Burnside sectors is used.

## Replay
253 exact cases for every odd n from 7 through 49 and odd 5≤c<n, enumerating odd partitions and inverses of odd denominators mod 2²⁴; zero violations. Compute E before truncation, count W by increasing distinct parts and pairwise gcd=1. The theorem is algebraic; this finite check verifies the first new bit including the explicit rational corrections.

The next bit beyond this precision requires additional gcd/repetition marks, so it is not a simple universal binary read. This sharpens S48's a(107) exact enumeration by identifying which arithmetic partition statistics survive at low precision. It is not a proof of the Chan–Pak ordinary Hamilton spectrum.
