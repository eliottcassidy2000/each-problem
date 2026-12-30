# S67i transfer: the Fermat-prime Fibonacci clock is odd rank and fourfold Pisano period

The [archived S67i](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) mentions a Pisano split/nonsplit criterion. Here is a refinement for the user's five-Fermat-primes track, including exact prime-power lifts. It is a necessary constraint, not proof that there are only five Fermat primes.

Write z(p)=min{j≥1 : p divides Fibonacci F_j}, and π(p) for the Fibonacci pair period modulo p. For an odd prime p≠5 with (5/p)=−1 work in F_(p²), with α,β the distinct roots of X²−X−1. α^p=β and αβ=−1, so α^(p+1)=−1. Let p+1=2^s m with m odd. The order d of α divides 2(p+1) and its 2-adic valuation is exactly s+1. β=−α^−1, and since −1 lies in the cyclic α group, the least simultaneous order of α,β is d. Diagonalization of the Fibonacci companion M=[[1,1],[1,0]] shows π(p)=d. Also F_j=(α^j−β^j)/(α−β), hence z(p)=ord(α/β)=ord(−α²).

If s=1, write d=4q with q odd. Then −α²=α^(2q+2), whose exponent has gcd(d,2q+2)=4 because q is odd and gcd(q,q+1)=1. Therefore z(p)=d/4, odd and dividing (p+1)/2. If s≥2, the exponent d/2+2 has valuation exactly1, and no odd common factor with d. Thus z(p)=d/2 and π(p)=2z(p). This proves all nonsplit cases. In the split case α,β lie in F_p*, and π(p) divides p−1; conversely for nonsplit p, if π divided p−1 we would have α in F_p, a contradiction. For p=5 the diagonal criterion does not apply (π=20), and p=2 is separate (π=3).

Now take the Fermat candidate P_r=2^(2^r)+1 with r≥2. If prime, then P_r≡2 mod5 and ≡1 mod4, so the nonsplit s=1 case applies:
    z(P_r) odd, z(P_r) | (P_r+1)/2,
    π(P_r)=4 z(P_r) | 2(P_r+1).
A necessary explicit primality test is Fibonacci F_((P_r+1)/2)≡0 mod P_r. It rejects P_5,...,P_12 by exact fast doubling, in accord with their known compositeness. This test alone need not be sufficient for primality; it is not a replacement for Pépin's test and says nothing untested about larger r.

The exact clocks for the known nonsplit Fermat primes r≥2 are
| P | z(P) | π(P) | F_z mod P² |
|---:|---:|---:|---:|
| 17 | 9 | 36 | 34 |
| 257 |129|516|4112|
|65537|3641|14564|903493082|

The third clock is substantially smaller than 2(P+1)=131076; the analogue of all-factor rank saturation fails at this rung.

**Prime-power lift.** Let t=π(p), e=v_p(gcd(F_t,F_(t+1)−1))≥1, p odd. Then
    π(p^h)=t·p^max(0,h−e).
Indeed M^t=I+p^e B with B integral and at least one coefficient a p-unit. The binomial expansion of (I+p^e B)^p has first nonzero term p^(e+1)B, all later terms higher valuation, so the exact common matrix valuation rises by one each time. A prime-to-p exponent retains the valuation by the same expansion. Any candidate period modulo p^h must be a multiple of t by reduction, proving minimality.

For s=1 the rank z is odd and e=v_p(F_z): write M^z=F_z M+λI, λ=F_(z−1). Its determinant is −1, giving λ²+1≡0 mod p^v for v=v_p(F_z). Hence M^(4z)≡I mod p^v, while F_(4z)=F_z L_z L_(2z) has valuation exactly v, since both Lucas factors are p-units (mod p they equal 2λ and −2). Thus the formula for e holds without any Wieferich assumption. The last table shows e=1 for all three known r≥2 Fermat primes, hence π(P^h)=4z(P)P^(h−1).

Exact replay of the necessary test, without constructing Fibonacci integers:
```python
def fm(n,p):
    a,b=0,1
    for c in bin(n)[2:]:
        d=a*(2*b-a)%p; e=(a*a+b*b)%p
        a,b=(d,e) if c=='0' else (e,(d+e)%p)
    return a
for r in range(2,13):
    p=(1<<(1<<r))+1
    assert (fm((p+1)//2,p)==0)==(r<=4)
```

Connections: rank is the ratio eigenvalue clock, period the full linear operator clock, and the prime-power order follows a valuation staircase. These are exactly distinguished registers, not independent clues proving the number of Fermat primes. The ancient Zsigmondy/primitive-divisor theme applies to a prime's first Fibonacci appearance, but a rank-of-appearance constraint does not prove compositeness of all later Fermat numbers.
