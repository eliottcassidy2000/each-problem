# Euler 8n+3: exact primitive three-square local proportion and joint mark law

The intended conjecture is that N=8n+3, n≥1, has N=a²+2p with p prime; N=3 is excluded. It remains open ([Euler problems survey](https://hexagonmath.org/pdf/2612.07130v3), problem 11). The screenshot's class-number proportion and prime-pair fluctuation questions suggest retaining actual triples rather than independent prime guesses. This note proves an exact local law, not a global prime-count asymptotic.

For odd prime q let χ=(N/q), σ=(-1/q) be Legendre symbols. On the finite set of triples (a,b,c) modulo q satisfying a²+b²+c²=N and not all coordinates zero, say a mark a survives if (b²+c²)/2 is nonzero modulo q; similarly for b,c. Let T be the total number of primitive triples, B the number failing a particular mark, and D the number failing a particular pair of distinct marks.

**Theorem 1.** The exact proportion surviving one marked test is
```
F_q(N) = C_q (1−χ/(q−1))(1−σχ/q),
C_q = 1                 if q≡3 mod4,
C_q = (q−1)/(q+1)       if q≡1 mod4.
```
This holds for all N, including q|N, and for the primitive solution set modulo every q^e, with the guard interpreted modulo q.

Proof. In F_q, the equation b²+c²=u has q−σ solutions if u≠0, and q+(q−1)σ if u=0. This follows directly from the split linear factorization if σ=1, and the surjective quadratic-extension norm with kernel q+1 if σ=−1. There are 1+χ values of a with a²=N. Thus
T=q²+qσχ−1[χ=0], and the safe count is (q−1−χ)(q−σ). For χ≠0 use (1+σχ/q)^−1=(1−σχ/q)/(1−1/q²); for χ=0 the primitive total is q²−1. Both give exactly the stated C_q. A primitive triple has nonzero partial derivative 2a, 2b, or 2c; every lift from q^e to q^(e+1) has exactly q² possibilities, by one nonzero linear equation in three new digits. Hence primitive prime-power frequencies are unchanged.

Consequences:
- An inert prime q≡3 mod4 contributes exactly 1 when χ∈{0,−1}, and 1−2/[q(q−1)] when χ=1. The first-order fluctuations cancel *exactly* on the primitive Gaussian norm carrier. All inert factors together are bounded below by a positive absolute constant independently of N.
- For q=3,11 the combined worst fixed-mark factor is (2/3)(54/55)=36/55. The q=2 guard is automatic on odd triples with N≡3 mod8. The historical {2,3,11} bracket is a different arithmetic predicate, not the source of a prime witness.

## Joint mark theorem (no independence assumption between marks)

The one-mark failure count is
B=(1+χ)(q+(q−1)σ)−1[χ=0].
For two distinct failed marks, e.g. a and b, a²=b²=−c²=N. If N≠0 this has 8 solutions exactly when χ=σ=1; otherwise none. If N=0 only the removed origin is possible. Thus D=8·1[χ=σ=1]. All three marks can fail only at the origin, excluded. The exact counts for each *specific* bad-mask are therefore

| bad mask | count |
|---|---:|
| empty | T−3B+3D |
| one named failure | B−2D |
| two named failures | D |
| all three | 0 |

For an odd modulus with prime factors Q, uniform primitive triples in its CRT product have independent local masks across primes, not independent marks. Put s_1=1−B/T, s_2=1−2B/T+D/T, s_3=1−3B/T+3D/T for each prime. The probability of at least one mark surviving the full bank is exactly
3∏_{q∈Q}s_1(q)−3∏s_2(q)+∏s_3(q).

For Q={3,11} at worst nonzero square residues for both primes, exactly one mark survives with probability 2/55 and exactly two with probability 53/55: mod3 precisely one failure occurs, and mod11 a different mark fails with probability 4/110. In all cases some mark survives; a specified mark has probability at least 36/55. This refines Hadamard's deterministic two-inert-prime clearance by the entire joint finite distribution. For q=5, if N is a nonzero square mod5, every primitive local triple has at least one failing mark, but never three, demonstrating why the split primes behave differently.

## Normalization and the two L-values

The finite CRT product for a specified mark is EXACTLY ∏F_q. Divide by ∏C_q, which depends only on the prime bank, not N. For every odd q write

(1−χ/(q−1))=(1−χ/q) R_q,

where R_q is 1−1/(q−1)² for χ=1, 1+1/(q²−1) for χ=−1, and 1 for χ=0. The product of these R_q is absolutely convergent and uniformly bounded above and away from zero. For squarefree N≡3 mod8, N>3, the quadratic characters of discriminants 4N and −N restrict on odd primes to χ and σχ. Their Euler products at 1 (in increasing prime order, via PNT in progressions for each fixed field) consequently give

lim_{z→∞} (∏_{3≤q≤z} F_q(N))/ (∏_{3≤q≤z} C_q)
 = (2/3) [∏_{q odd} R_q(N)] / [ L(1,χ_(4N)) L(1,χ_(−N)) ].

The factor 2/3 removes the q=2 Euler factor: χ_(4N)(2)=0 and χ_(−N)(2)=−1.

This is a rigorous origin for the TWO L-values in the suggested proportion formula: the normalized local primitive-three-square sieve has precisely that dependence, and the inert prime's leading fluctuations cancel. It does NOT establish that integral sphere points are equidistributed at a growing modulus, that the sieve has no parity obstruction, or that the product predicts individual prime representations with controlled error. A finite local survivor can still be composite. The raw product decays as the split-prime sieve cutoff grows; never interpret the normalized positive limit as a prime probability.

For comparison each positive a with actual prime p=(N−a²)/2 supplies exactly 16 ordered signed triples with the first coordinate distinguished, by Fermat's two-square theorem and the map (u,v)↦(u+v,u−v). Those triples are primitive, since a common odd divisor of all coordinates would force its square to divide p. Their total is a genuinely global arithmetic mark, not the local density above. The full Euler assertion is still open.

## Exact controls

The following integer-only replay exhausts 385,032 nonzero triples for all odd primes 3..47 and checks every N residue, every individual mask, and the character formula.

```python
from math import isqrt
for q in range(3,48,2):
    if any(q%d==0 for d in range(2,isqrt(q)+1)): continue
    squares=[a*a%q for a in range(q)]
    C=[[0]*8 for _ in range(q)]
    for a in range(q):
      for b in range(q):
        for c in range(q):
          if not (a or b or c): continue
          x,y,z=squares[a],squares[b],squares[c]
          m=int((y+z)%q==0)+2*int((x+z)%q==0)+4*int((x+y)%q==0)
          C[(x+y+z)%q][m]+=1
    sigma=1 if q%4==1 else -1
    for N,row in enumerate(C):
        chi=0 if N==0 else (1 if N in squares else -1)
        T=q*q+q*sigma*chi-int(N==0)
        B=(1+chi)*(q+(q-1)*sigma)-int(N==0)
        D=8*int(chi==sigma==1)
        assert row==[T-3*B+3*D,B-2*D,B-2*D,D,B-2*D,D,D,0]
        assert (T-B)*q*(q-1)*(q+1)==T*(q-sigma)*(q-1-chi)*(q-sigma*chi)
```

Three reviewed archive sources: [weighted 2,3,11 bracket and its prime-power lift](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/session74_eleven_mechanisms_20261027/session74-arithmetic/README.md) motivates retaining residue multiplicities and zero axes; [2311 marked Pell bridge](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/research/square-sum-2311-sharp-pell-bridge-only-prime-scale.md) separates an exact quadratic representation from primality of a marked parameter; [Liouville transport / Möbius guards](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/results/liouville_mobius_eleven_20261027/README.md) motivates preserving the literal failing mark and not merely its scalar average.

Independent mathematical audit checked the exact proportion, primitive lifting, CRT law, joint mask counts and L-value normalization. No new global equidistribution estimate or universal prime certificate is claimed.
