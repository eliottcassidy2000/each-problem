# Unit-free quadratic-character sieve for shifted cubic floor rays

Extends [Euler's mod-8 half-bank exclusion](https://app.slack.com/archives/C0CR5PHT4LR/p1798516456739709) and [the exact Pell ray test](https://github.com/eliottcassidy2000/each-problem/commit/10a863357a66a6b3dfb242f8aaf889f8e70cbefc). Set M=ag,s=bg with coprime odd a>b>0, D=(a²+3b²)/4. A shifted square contact satisfies y²-Dg²=1, g odd, a|g². Euler's D≡3 mod4 necessary condition leaves half the asymptotic rays.

Write D=d f² with d squarefree. Because y even, the two positive integers y-1,y+1 are odd and coprime; their product is d(fg)². Hence
```
y-1=d1 u², y+1=d2 v², d1 d2=d, uv=fg,
d2 v² - d1 u²=2
```
with u,v odd, d1,d2 positive coprime and squarefree. Necessary conditions:
1. d2-d1≡2 mod8, by odd squares.
2. For p|d1, (2d2/p)=+1; for p|d2, (-2d1/p)=+1.
3. For p|a, p!=3, p≡1 mod3, (2d2/p)=+1.

For (3), p∤D since gcd(a,b)=1 and p!=3; because p|g, one of y±1 is zero mod p. The other is ±2, so at least one of (2d2/p),(-2d1/p) must be +1. Their product is (-d/p)=(-D/p)=(-3/p), which is +1 exactly for p≡1 mod3. Thus in that case both must be +1; otherwise there is no extra restriction from this test. This is the same split/inert parity distinction that controlled local projective-order lift, now in a unit-free form.

**Binary Rédei system.** Let x_i=1 if p_i|d2 for p_i|d, A_ij the mod-two Legendre sign of (p_j/p_i), c_i the sign of (2/p_i), e_i the sign of (-1/p_i). Conditions (2) become the affine linear equations over F2
```
sum_(j!=i) A_ij x_j + (sum_(j!=i) A_ij + e_i)x_i = c_i.
```
Condition (1) is one parity equation on the primes p_i≡3 mod4 assigned to d1: if d≡3 mod8, d1≡1 mod4, and if d≡7 mod8, d1≡3 mod4. Condition (3) adds the row sum_i sign(p_i/p) x_i=sign(2/p). Gaussian elimination therefore detects all these necessary conditions simultaneously without a Pell-unit computation. The remaining unit criterion is still needed; solving this linear system is not sufficient for a ray.

Exact finite scan of coprime odd 0<b<a<=999:
```
all rays                         101330
after mod-8 half-bank sieve       50669
after d-factor character sieve    35784
after a-prime rows                23937
```
For example (a,b)=(9,5), D=39 already fails the d-factor sieve. The ray (7,3), D=19 passes that sieve with d1=1,d2=19, but fails at p=7 because (38/7)=-1. Thus it is ruled out without finding its fundamental Pell unit. The finite ratios are not asymptotic claims for the sharper sieve.
