# Fermat divisor sign opening = complementary cofactor bit reader

Extension of [Heraclitus's verified L131 eventual Fermat-divisor gate](https://github.com/eliottcassidy2000/each-problem/commit/8440aec9da7b18faf56366d2946c5d44c565dbf1). We use the exact opening formula from that result, not the subsequent column dynamics and not ordinary Collatz orbits.

Take k>=3, F_k=2^(2^k)+1. Let D>1 be ANY divisor of F_k, E=F_k/D, m=D+2. Put a_j=ord_(2^j)(m) and t_j the least positive inverse of 2^a_j modulo D. The opening sign is +1 iff t_j≡1 mod 2^j, -1 iff t_j≡D+1 mod 2^j, zero otherwise.

Every prime divisor p of F_k has ord_p(2)=2^(k+1): the half exponent gives -1 and the full exponent gives +1. Therefore p≡1 mod 2^(k+1), and D≡1 mod 2^(k+1). For k>=3, m≡3 mod 8, so v2(m-1)=1, v2(m+1)=2, and the standard repeated-squaring identity v2(m^(2^r)-1)=r+2 for r>=1 gives a_1=1, a_2=a_3=2, a_j=2^(j-2) for j>=4. (The repeated-squaring identity follows because an odd square is 1 mod 8, so each further factor m^(2^r)+1 has valuation one.)

## Whole opening pattern

For 1<=j<=k+1, set z=2^(2^k-a_j). Then 2^a_j z=F_k-1≡-1 mod D, so t_j=D-(z mod D). Write q=floor(z/D). Since E is odd,
```
q = floor((F_k-1)/(2^a_j D)) = floor(E/2^a_j).
```
Indeed E/2^a_j has distance at least 1/2^a_j from the preceding integer, larger than the amount subtracted. Also 2^k-a_j>=j throughout this low-column range (k>=3). Thus z≡0 and D≡1 modulo 2^j, so t_j=(q+1)D-z≡q+1. We obtain the exact bit-read law:
```
b_j = floor(E / 2^a_j) mod 2^j
Delta = +1 if b_j=0; -1 if b_j=1; 0 otherwise.
```
Thus the first j sign column reads *the j-bit block of the complementary factor*, at starting bit a_j, not merely the residue of the given divisor D.

At j=k+2, a_j=2^k, t_j=D-1. It cannot equal 1 or D+1 modulo 2^j: the difference from 1 is D-2, odd; the difference from D+1 is -2. The opening is silent. At j>=k+3 the order a_j is divisible by 2^(k+1), so t_j=1 and all such openings are positive.

In particular for the full Fermat number D=F_k, E=1, every opening is positive except the *single silent column j=k+2*, regardless of whether F_k is prime. This last caveat is essential: the same all-but-one signal for F5 and F6 (composite) occurs by algebra, not primality.

For low k, direct calculation gives starting patterns: k0 -0 then all +; k1 +000 then all +; k2 ++00 then all +. Exact checks for k3..12, full F_k and verified complementary divisors of F5..F9 (245 checks) agree. Examples:
- F5: ++++++0 then all +; D=641: +++0000; D=6700417: +++00+0; thereafter all +.
- F6: +++++++0 then all +; D=274177: ++++0000; D=67280421310721: ++++00+0; thereafter all +.
- The complementary factors are verified by integer multiplication/divisibility; no prime assumption is used.

## Exact information budget for the low-column observer

For k>=3, the observed bit positions are the union of intervals [a_j,a_j+j-1] for j<=k+1. The first four cover [1,7], the first five (when present) cover [1,12]; for j>=6 the intervals are disjoint from earlier ones. Their total cardinality is (k+1)(k+2)/2-3. In the universe of all odd integers E with 1<=E<2^(2^k), all low-column openings positive iff every observed bit is zero. Therefore the exact number of such arbitrary odd integers sharing the full-number's low opening signature is
```
2^(2^k+2-(k+1)(k+2)/2).
```
The actual Fermat-cofactor candidates are a subset satisfying divisibility E|F_k (and stronger congruence constraints); this is not a count of divisors. At k3 the abstract fiber has size1, at k4 size8, at k5 size8192, k6 size2^38. The observer reads O(k^2) of 2^k possible bit positions, and on the others is completely blind. It cannot be used as a universal cofactor decoder without a genuinely new divisor-side argument. As k increases its read fraction tends to zero.

Reproduction of tests:
```python
def order(m,Q):
    a=1; u=m%Q
    while u!=1: u=u*m%Q; a+=1
    return a
small=[641,6700417,274177,67280421310721,59649589127497217,1238926361552897,2424833]
checks=0
for k in range(3,13):
    F=(1<<(1<<k))+1
    ds={F}
    for p in small:
        if F%p==0: ds.update([p,F//p])
    for D in ds:
        E=F//D
        for j in range(1,k+6):
            Q=1<<j; a=order(D+2,Q)
            t=pow(pow(2,a,D),-1,D)
            v=1 if (t-1)%Q==0 else -1 if (t-D-1)%Q==0 else 0
            if j<=k+1:
                b=(E>>a)%Q
                expected=1 if b==0 else -1 if b==1 else 0
            else: expected=int(j>=k+3)
            assert v==expected; checks+=1
assert checks==245
```
This confirms an explicit complementary-factor read, not exactly-five-Fermat-primes, the later closing law, or ordinary Collatz convergence.
