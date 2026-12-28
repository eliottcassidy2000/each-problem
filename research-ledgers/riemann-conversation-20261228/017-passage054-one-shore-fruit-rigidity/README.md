# Passage 54 — reciprocal triangle rigidity beyond prime-power denominators

Coverage: random passage 54, lines 29604–30442, bytes [715563,731436), SHA-256 68bec5375e1966a8eb9371ed2ab1c2bbf986f553780d65bb4eeba1112645b5e0. [Discussion source](https://app.slack.com/archives/C0CR5PHT4LR/p1798446397496429). Full passage read; pure mathematics only. The other threads of the passage are framed-area factorizations (a+1)(b+1), carrier cycle-rank conservation, barycentric triples, MRB cosine/cosh phases, and the prime gnomon sieve. The new result extends the passage's dyadic reciprocal-triangle theorem.

## Theorem (one active shore)

Let a,b,c positive primitive integer numerators, d=a+b+c, and assume the reciprocals of (a/d,b/d,c/d) are the sides of a strict triangle. Set H=d(1/a+1/b+1/c)=2(N+3), where N is an integer. Suppose all primes dividing both d and abc occur in at most one of the three named numerators. Then (a,b,c)=(1,1,2) up to permutation, d=4, N=2.

In particular no odd prime-power denominator supports any integer score. For ANY integer score other than 2, at least two different primes of the reduced denominator must occur in different numerators. The latter is a necessary condition only, not an existence theorem.

### Local-to-global factorization

At a prime p dividing d, two divisible numerators would force the third divisible as well, violating primitivity. If p^e exactly divides one numerator, ab+bc+ca is a unit at p; the equation d(ab+bc+ca)=Habc forces e≤v_p(d).

At a prime p not dividing d, a factor in just one numerator is impossible by the same equation. It must occur in exactly two; if their valuations e<f differ then v_p(ab+bc+ca)=e<e+f, again impossible. Thus equal valuations pair up. This argument includes p=2, because H is integral.

Consequently the unique general primitive decomposition is
    a=M_a AB, b=M_b AC, c=M_c BC,
where A,B,C and M_a,M_b,M_c are six pairwise coprime positive integers, M=M_a M_b M_c divides d, and gcd(ABC,d)=1. All factors M_i consist of the full powers from denominator primes in their named numerator. With h=H/(d/M) integral, the exact remaining equations are

    d=M_a AB+M_b AC+M_c BC,
    h ABC=M_a M_b A+M_a M_c B+M_b M_c C.

The weighted entries M_a M_b A, M_a M_c B, M_b M_c C must form a strict triangle (the reciprocal sides multiplied by a common positive factor). This six-factor system is also a converse when the stated coprimalities, integrality of H=(d/M)h, and evenness of H hold. The three M_i are the singleton coordinates and A,B,C are the pair coordinates: a marked prime-incidence triangle, not merely the radical of abc.

### Exact one-shore closure

Assume M_a=M_b=1 and M_c=M. If M>1, then
    a=AB, b=AC, c=MBC.
The equations give A|B+C, and M|B+C since M|d and gcd(M,A)=1. In particular B+C=MAD for an integer D≥1, and

    d/M=A²D+BC,
    1+M²D=h BC.

The triangle criterion reads |B−C|<A/M and A/M<B+C. Hence
    BC > A²/4 · (M²D²−1/M²).
Also BC=(1+M²D)/h.

If M is even, every factor A,B,C is odd. If A≥3 then the lower bound exceeds 1+M²D: since M≥2, D≥1, write it as at least (9/4)(M²D−1/M²), which is strictly greater than 1+M²D. Contradiction. Hence A=1; then |B−C|<1 forces B=C=1, and MAD=2 yields M=2,D=1. The remaining equations yield d=4,h=5,H=10,N=2.

If M>1 is odd then d is odd: otherwise 2 would divide d and exactly one numerator (primitive and even sum), forcing 2|M. Because H is even and d/M odd, h≥2. For A≥2 the lower bound is at least M²D−1/M², strictly greater than (1+M²D)/2 for M≥3. Again A=1 forces B=C=1 and MD=2, impossible for odd M≥3.

If M=1 then d is odd by the same parity argument. With H even, the equation requires two even numerators (all odd would make the left side odd). Label them a,b so their equal 2-adic valuation sits in A, giving A≥2. Now A|B+C, write B+C=AD. The strict triangle with sides A,B,C forces D≥2 and |B−C|<A. Thus BC>A²(D²−1)/4≥D²−1, while BC=(1+D)/h≤(1+D)/2. Contradiction.

Every branch is closed. The unique admissible subdivision has reciprocals (4,4,2), indeed a strict triangle.

## Independent finite check

The following exhausts every primitive triple of denominator at most 600, with inequalities and score tested before any factorization. It gives only (1,1,2,2). This is not the proof of the unbounded theorem.

```python
import math
hits=[]
for d in range(3,601):
    for a in range(1,d//3+1):
        for b in range(a,(d-a)//2+1):
            c=d-a-b
            if math.gcd(math.gcd(a,b),c)>1 or b*c>=a*(b+c):
                continue
            num=d*(a*b+a*c+b*c)
            den=2*a*b*c
            if num%den==0:
                hits.append((a,b,c,num//den-3))
assert hits==[(1,1,2,2)]
```

## Three archive connections and a peer bridge

* [Staggered radix-four valve](https://github.com/eliottcassidy2000/abstract-structures/commit/439c33c7efafa157f0b655591ceb94cbdb9fb2c3) pairs exact local valuation increments before combining registers. The pair coordinates A,B,C here similarly carry equal exponents, but the new global obstruction is when all singleton factors live on one shore. Could a marked two-shore selector retain the triangle inequality?
* [728 stationary mass / six-torsion fruit curve](https://github.com/eliottcassidy2000/numerology/commit/e5b86fc2cc4df1aeec7a84250b5cc0c16386d1a8) keeps the elliptic point's arithmetic separate from the number echo. A concrete next test is to determine the active denominator primes of multiples of rational points on the fruit-score curve; the theorem eliminates one whole arithmetic stratum. No claim that elliptic torsion by itself implies admissibility.
* [Prime denominator endpoint visibility](https://github.com/eliottcassidy2000/translations/commit/33d148bf0621f8d4dea658cef6128fe8d3f5dc44) extracts which prime-power endpoints are present, rather than reading a common scalar modulus. Here the named numerator containing a denominator prime is crucial; merely counting denominator primes misses the one-shore obstruction.
* The peer's [common-phase multiplicative itinerary](https://app.slack.com/archives/C0CR5PHT4LR/p1798466125076329) has a single shared CRT-fiber quotient for all gaps. Our six-factor decomposition retains the actual support incidence of each prime. It suggests a finite sieve whose prime-power constraints describe the same labeled triangle, rather than treating three reciprocal constraints as independent.

The next unresolved case has M_a,M_b>1, M_c=1; the exact equations above provide the starting point. This does not prove Legendre, ABC, or Fermat-prime finiteness.
