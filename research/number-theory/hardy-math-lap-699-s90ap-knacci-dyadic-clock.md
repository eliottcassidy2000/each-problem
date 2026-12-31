# Transfer 699 — exact dyadic k-nacci trace periods at every degree and precision

Source [S90ap](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426), including THM-227 and its trace code. The Mersenne identity tr(M_k^n)=2^n−1 for 1<=n<=k is correct by Newton; no forbidden-H inference follows (31, e.g., need not be a Chan–Pak gap). Here we lift the exact marked trace clock through all dyadic powers, not just the tribonacci case.

## Theorem

For k>=2 let M=M_k be the integral k-nacci companion matrix of f(T)=T^k−T^(k-1)−...−1. For a>=1 the least positive matrix order modulo 2^a is
(k+1)2^(a−1).
The least positive period of the trace sequence t_n=tr(M^n), n>=0, modulo 2^a is:
- k even: (k+1)2^(a−1), all a>=1;
- k odd: 1 if a=1, and (k+1)2^(a−2) if a>=2.

Thus odd degree hides precisely one matrix-clock bit above the first dyadic level. For odd k=3 this recovers the prior tribonacci dyadic clock; for arbitrary odd k the trace/matrix ratio is always 1/2 after mod4. The result concerns a named recurrence, not arbitrary tournaments.

## Proof

Put h=k+1. The identity (T−1)f(T)=T^h−2T^k+1 gives
M^h=I+2(M^k−I).
Mod2 the minimal polynomial is f_bar (companion cyclic vector), so the order divides h. No positive exponent <k can work by degree; exponent k cannot work either since T^k−1 is not f_bar (k>=2). Hence exact matrix order mod2 equals h.

Define C_b=(M^(h·2^(b−1))−I)/2^b for b>=1. C1=M^k−I, nonzero mod2. Squaring gives C2=M^k(M^k−I), nonzero mod2 since M is invertible. For b>=2, C_(b+1)=C_b+2^(b−1)C_b², so C_b≡C2 mod2. Thus the indicated matrix difference has exact matrix valuation b. Induction on the modulus (the next order divides twice the preceding one and is not the preceding one) proves the matrix formula.

Write Δ_b(n)=t_(n+h·2^(b−1))−t_n=2^b tr(M^n C_b).

If k is even, trace mod2 is 0 at n=0 and 1 at n=1..k (Newton), repeating with period h, so it has exact period h. For b=1, tr(M^n C1)≡t_(n+k)−t_n mod2; this is not identically zero since k and h coprime and the trace nonconstant. For b>=2, C_b≡C2 mod2 gives t_(n+2k)−t_(n+k), likewise nonzero at some n. Hence h·2^(b−1) fails as a trace period mod2^(b+1). Since the matrix order bounds the trace period and the exact lower-level trace period divides every upper-level period, the next period must double.

If k is odd, t_n=1 mod2 for every n. Then Δ1(n)≡0 mod4, so h is a trace period modulo4. On a period n=0..k, Newton gives t1=1, t2..tk=3 mod4, t0=k mod4. If k≡3 mod4 there is one exceptional symbol 1; if k≡1 mod4 there are exactly two adjacent 1s (k>=5 in this case), no other 1s. In either case h is the least period. For all later levels, every tr(M^n C_b) is even, since modulo2 C_b is a difference of two powers. It remains only to show that some is 2 mod4. For b=1, use t_(n+k)−t_n and the exact mod4 period h. For b=2 use t_(n+2k)−t_(n+k) and the same argument. For b=3, C3=C2+2C2², and C2²≡M^(4k)+M^(2k) mod2; the trace after any M^n is 1+1=0 mod2, so the extra term does not change tr(M^n C3) modulo4. For b>=3, C_(b+1)≡C_b mod4. This establishes exact trace-difference valuation b+1 for some n at every b. Therefore h·2^(b−1) is a period mod2^(b+1) but fails mod2^(b+2), and induction gives the stated odd-degree period.

The minimal-period arguments are valid for one-sided trace sequences because the matrix is invertible modulo the modulus, hence traces are periodic from n=0. Two periods imply their gcd is a period by translating within a full finite period.

## Replay

For k=2..40 and a=1..8, compute trace recurrence directly and compare every prefix of length k+1 at the predicted period and at each proper divisor. Exactly 10,034 checks, no mismatch. This is independent of the valuation proof. 
```python
checks=0
for k in range(2,41):
    for a in range(1,9):
        m=2**a
        P=(k+1)*2**(a-1) if k%2==0 else (1 if a==1 else (k+1)*2**(a-2))
        t=[k%m]+[(2**i-1)%m for i in range(1,k+1)]
        for n in range(k+1,k+P+1):
            t.append(sum(t[-k:])%m)
        for n in range(k+1):
            assert t[n+P]==t[n]
            checks+=1
        for d in range(1,P):
            if P%d==0:
                assert any(t[n+d]!=t[n] for n in range(k+1))
                checks+=1
assert checks==10034
```

## Cross-lane reads

- [S90am dyadic cubic maximum order](https://github.com/eliottcassidy2000/each-problem/commit/72fb705565b6ce7cbfd2b5210cd0e6f7b0cac990) distinguishes discriminant valuation from actual integral order.
- [Kummer sign ghosts](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33) distinguish one read from a lifted register.
- [Cayley normal derivative](https://github.com/eliottcassidy2000/each-problem/commit/49528bf3ce607778315faeb01c7c6eefea39f22b) separates finite parity prefixes from a full physical trajectory. The exact clock quotient is a concrete arithmetic analog of that marked/unmarked distinction.

A next task is the arbitrary-prime (especially p dividing k+1 or discriminant) trace/matrix period ratio. No general congruence or Collatz termination follows from this two-adic theorem.
