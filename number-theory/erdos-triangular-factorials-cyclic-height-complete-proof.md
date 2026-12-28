# The triangular factorials are exactly 1, 6 and 120

**Status: complete mathematical deduction using the pinned, independently kernel-checked cyclic height result of OpenAI, plus a classical explicit prime estimate and two independently executed exact finite sieves.** Not a new first proof: Kika Zen-U Hotta already states the same classification as Theorem 1.4 in [The Brocard–Ramanujan Equation and the Separation of Factorials from Perfect Powers](https://hexagonmath.org/pdf/2612.02559v1), 2026-12-15. The present proof uses a simpler diagonal local gain rather than Hotta's optimized weight table. This is a written proof from the source theorem, not a claim that the triangular-factorial statement itself was formalized in Lean or kernel-replayed here. No ABC conjecture or IUT assumption is needed.

**Theorem.** For nonnegative integers n and positive integers u, n!=u(u+1)/2 if and only if (n,u)=(0,1),(1,1),(3,3),(5,15). Thus the values are 1,6,120.

## 1. Precise external theorem and verification

Use OpenAI's [pinned Beal Main.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Main.lean), specifically its proof term `global_of_spectral @Spectral.inequality localBridge` of type `Global Shape.Local`. Its theorem declaration is in [Cyclic/Bridge.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Bridge.lean), with exact hypotheses and conclusion in [Cyclic/Global.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Global.lean). The relevant exact definitions are [Cyclic/Cover.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Cover.lean), [Cyclic/Local.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Cyclic/Local.lean) and [Jets.lean](https://github.com/openai/math/blob/d8a83e95f2784780115951f4e26343f0de305676/lean/OAI/NumberTheory/Beal/Jets.lean). These are not axioms or comparator placeholders. [Andrew Sutherland's independent MIT verification report](https://math.mit.edu/~drew/beal/) records that every imported module passed Lean and lean4lean kernel replay and the Beal theorem uses only propext, Classical.choice and Quot.sound. The [module list](https://math.mit.edu/~drew/beal/logs/modules.txt) includes Global, Bridge, Cover, Local and Jets. His result concerns the Beal/FLT challenge, not Hotta's subsequent deduction. Here we directly match the hypotheses of the intermediate theorem and prove the remaining deduction.

Take shape hex (n_shape=3, e=1, delta=log(sqrt(3))), w a primitive third root of unity, R={t,t^(-1)}, and a singleton index set. If R is stable under every Qbar ring endomorphism and inversion, neither point is 0 or ±1, and t=a/b for the singleton pair, the root and inverseStable and ratio hypotheses hold. For rational q>1 and finitely supported gains g_p and caps cap_p, suppose that for every complex embedding

  log(|a|^(2/3)+|b|^(2/3)) ≤ A,

and for every p and every embedding into the p-adic algebraic closure, some local gain d_p is available in Shape.Local for t, with

  (2/3) min(v_p(a),v_p(b)) ≤ cap_p,
  g_p ≤ d_p+(2/3) min(v_p(a),v_p(b)).

If 9+Σ cap_p log p ≤ A, the theorem gives

  Σ g_p log p ≤ A + log(sqrt(3)) + max(0, log(3)+budget(q)),

where budget(q)=2 log q+2[q log q/(q−1)−log(q−1)]−4.83. This is the literal singleton specialization; no condition that the pair's prime valuations be at least three is in this theorem.

The local conditions for hex are as follows (v is normalized by v(p)=1). Set w_p=1[p=3], vd=w_p/2; the short flag epsilon=+1 has vf=w_p/2 and weightLog=(log(4/3))/4; the long flag epsilon=−1 has vf=0 and weightLog=(log 12)/4. Hence the depth is h−3w_p/2 for short and h−w_p/2 for long. Define JBound(x,h,k) by v(x)≥h and v(Dx)≥k for **every** approximate derivation D from the p-adic algebraic closure to the completed algebraic closure. The exact norm formulation in Jets.lean permits v=+∞ at zero. JExact requires v(x)=h instead.
* Inactive: JExact(t,h,h−L), L≥0, gives any gain ≤ min(−vd,vd−w_p−L+|h|/3).
* Light: JBound(t−epsilon,h,h−1), h>3w_p/2, gives gain 2vf+min(0,depth−1).
* Active: same JBound and strict inequality, choose 0≤d≤c≤depth and d≤depth−1. Gain
  2vf+2[exp(−weightLog/2) sqrt(q) sqrt(d(2c−d))−c]/(q−1)
  is available.

## 2. A uniform local calculation for consecutive integers

Suppose n≥10^6 and u(u+1)=2n!. Write B=u, C=u+1, P=BC. We will use both orderings of B,C, separately, in the theorem. They are coprime and |C−B|=1.

Put a=sqrt(C)+sqrt(B), b=sqrt(C)−sqrt(B), t=a/b. Both a,b are nonzero algebraic integers, ab=C−B=±1, so they are units at every finite embedding: min(v(a),v(b))=0 and cap_p=0. Each embedding of Qbar changes the signs of the square roots at most, so t maps to t or t^(-1), and t≠0,±1. Thus R has size two and satisfies inverseStable even without using the condition on w.

Write v(Dz) for the jet valuation and L(z)=max(0,v(z)−v(Dz)) for z≠0. The defining jet addition and product estimates in Jets.lean say
  v(D(x+y)−Dx−Dy)≥min(v(x),v(y)),
  v(D(xy)−xDy−yDx)≥v(x)+v(y).

From the product with 0, D0=0; from the product with 1, v(D1)≥0. Addition proves v(Dm)≥0 for all ordinary integers m, including negative m (use x+(−x)=0). The product inequality gives L(xy)≤max(L(x),L(y)); writing x=(x/y)y and solving the derivative equation also gives L(x/y)≤max(L(x),L(y)). If an integer m≠0 is p^e m_0 with v(m_0)=0, L(m_0)=0 and L(p)≤1, so L(m)≤1. For z^2=m the product inequality implies v(2zDz)≥min(v(Dm),v(m)), giving L(z)≤L(m)+v(2). In particular the loss on a square root of a p-adic unit integer is at most v(2).

These estimates apply to each choice of embedded square roots, with the same bounds. As b is a unit and the two square roots are integral, its derivative valuation is at least −1−v(2) by the addition estimate; hence L(b)≤1+v(2). At p|P exactly one of B,C is divisible by p. Write m=v_p(P)>0. If p|B use epsilon=+1, since t−1=2 sqrt(B)/b. If p|C use epsilon=−1, since t+1=2 sqrt(C)/b. Both formulas hold at every embedding. The valuation is m/2+v(2), and the loss is at most 1+v(2) by the product/quotient rule. Consequently

  JBound(t−epsilon,m/2,m/2−1)

holds even at p=2. At primes outside P, because n≥10^6, p is odd and not 3; both square roots and a,b are units with integral derivatives, so L(t)=0 and the inactive gain zero is available.

Fix q=13/4. Let

  lambda_short = [sqrt(q)(3/4)^(1/8)−1]/(q−1),
  lambda_long  = [sqrt(q)(1/12)^(1/8)−1]/(q−1).

The exact rational inequalities lambda_short>0.32, lambda_long>0.14 follow by raising the equivalent positive inequalities to the eighth power:
  3*13^4*25^8 > 4^5*43^8,
  13^4*200^8 > 12*4^4*263^8.
Thus their mean exceeds 23/100.

If p≠3 divides P, local depth=h=m/2. For m=1 the light gain is −1/2. For m≥2 take c=d=m/2−1, which is nonnegative and at most depth−1. The active gain is lambda_flag*(m−2). In the two separate global applications the flags are interchanged at EVERY prime, because the order of B,C is reversed. Hence the mean of the gains at each p≠3 is ≥(23/100)m−73/100: at m=1 equality is −1/2, and for m≥2 the stronger bound with error 46/100 holds.

At p=3, m≥5 (indeed v_3(n!)≥floor(n/3)). Set h=m/2 and take c=d=(m−5)/2. The active strict inequality h>3/2 holds, and d≤depth−1 even for the short flag (depth=m/2−3/2). The gains are ≥lambda_flag*(m−5), since 2vf≥0. Averaging the two orders gives ≥(23/100)m−115/100, i.e. only 42/100 weaker than the common bound.

These choices are uniform in the embedding. At every place take g_p exactly the available lower gain, d_p=g_p; min(v(a),v(b))=0, so the local summation condition holds. All g_p vanish off the finite prime support of P. We have used two whole global inequalities, not chosen the better flag independently at each prime.

## 3. Excluding the whole infinite tail

For either ordering, let H=log(max(B,C)). Every complex embedding satisfies |a|,|b|≤2 sqrt(max(B,C)), so log(|a|^(2/3)+|b|^(2/3))≤H/3+(5/3)log 2. Take A=H/3+9, meeting both archimedean and cap conditions. Since q=13/4, log(q)<6/5, log(3)<6/5, q/(q−1)=13/9<3/2, q−1>1,
  budget(q)<2(6/5)+2(3/2)(6/5)−4.83=1.17.
Thus delta<0.6 and the entire max term is <2.37, giving the global upper bound H/3+12. Also max(B,C)≤sqrt(2P) for consecutive positive integers. Therefore the common upper bound is <(log P)/6+13.

On averaging the two global inequalities and applying the lower local gains we get
  (23/100)log P − (73/100)theta(n) − (42/100)log 3 < (log P)/6+13,
where theta(n)=Σ_(p≤n) log p because rad(P)=∏_(p≤n)p. Rearranging and using log 3<6/5,
  (19/300)log P < (73/100)theta(n)+14.

Now the classical [Rosser–Schoenfeld (1962), Theorem 9 / (3.32), page 71](https://denisevellachemla.eu/Rosser-Schoenfeld-1962.pdf#page=8) gives theta(n)<1.01624 n<1.017 n. The integral of log x gives log P>log(n!)≥n(log n−1). Since n≥10^6>2^19 and log 2>69/100 (e.g. the first three positive terms of 2 atanh(1/3)), log n−1>1211/100. Therefore
  (19/300)log P > (23009/30000)n,
  (73/100)theta(n)+14 < (74241/100000)n+14.
The first exceeds the second for n≥10^6 (difference of slopes >0.024). Contradiction. All numerical constants are deliberately rounded outwards; log 3, log q<6/5 follows from e^(6/5)>1+6/5+(6/5)^2/2+(6/5)^3/6+(6/5)^4/24>13/4, and log2<1. No fitted numerical weights or unverified asymptotic error term are used.

## 4. Exact finite certificate

A solution must have 8n!+1=(2u+1)^2. For each listed prime above 10^6, discard an index if this number is not a quadratic residue modulo the prime (allow zero). Every integer solution necessarily survives each such test. Trial division certifies the primes. The factorial is updated modulo p, so no factorial is rounded or approximated.

Independently executed two finite scans, one marking residues by all squares 0…(p−1)/2 and one using Euler's criterion only on surviving indices. Both obtained exactly the same counts (including n=0):

| modulus | remaining indices |
|---:|---:|
| 1000003 | 499710 |
| 1000033 | 249995 |
| 1000037 | 125185 |
| 1000039 | 62500 |
| 1000081 | 31131 |
| 1000099 | 15502 |
| 1000117 | 7664 |
| 1000121 | 3847 |
| 1000133 | 1975 |
| 1000151 | 991 |
| 1000159 | 488 |
| 1000171 | 228 |
| 1000183 | 123 |
| 1000187 | 61 |
| 1000193 | 37 |
| 1000199 | 17 |
| 1000211 | 14 |
| 1000213 | 13 |
| 1000231 | 6 |
| 1000249 | 5 |
| 1000253 | 5 |
| 1000273 | 5 |
| 1000289 | 5 |
| 1000291 | 4 |

Survivors: 0,1,3,5. Direct substitution gives square roots 3,3,7,31, and thus u=1,1,3,15 respectively. This completes the proof.

### Standalone verifier (Python 3, integer arithmetic)

```python
N=1_000_000
primes=[1000003, 1000033, 1000037, 1000039, 1000081, 1000099, 1000117, 1000121, 1000133, 1000151, 1000159, 1000171, 1000183, 1000187, 1000193, 1000199, 1000211, 1000213, 1000231, 1000249, 1000253, 1000273, 1000289, 1000291]
def prime(p):
    return p>=2 and all(p%d for d in range(2,__import__('math').isqrt(p)+1))
assert all(prime(p) and p>N for p in primes)
# The slope and flag checks used above.
assert 3*13**4*25**8 > 4**5*43**8
assert 13**4*200**8 > 12*4**4*263**8
assert (23009*100000-74241*30000)*N > 14*30000*100000
live=bytearray(b'\x01')*(N+1)
for p in primes:
    qr=bytearray(p)
    for a in range((p+1)//2):
        qr[a*a%p]=1
    f=1
    for n in range(N+1):
        if n: f=f*n%p
        if live[n] and not qr[(8*f+1)%p]:
            live[n]=0
    print(p,sum(live))
assert [n for n in range(N+1) if live[n]]==[0,1,3,5]
```

Archive cross-check: [prior cyclic-height cutoff 5956 and independent larger sieve](https://github.com/eliottcassidy2000/math/commit/27b738c354ca11960a11847f09e90f753c7873c4), [prime cut shore budgets](https://github.com/eliottcassidy2000/each-problem/commit/ad599567d1f9caac0d9bfa447c82a832b3aaa0b3), [Hardy's ten-million check](https://github.com/eliottcassidy2000/each-problem/commit/f336d31230111e0ad6fb9334ca8d784f8437ace7). The present proof is an independent simpler deduction once the cyclic height theorem is known, not a discovery or priority claim. The global height theorem supplies the cross-prime constraint that all fixed-modulus and prime-shore certificates alone lack.
