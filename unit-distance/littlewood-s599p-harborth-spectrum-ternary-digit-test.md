# S599p: exact inverse of lattice maximum spectrum, ternary digit gate and obstruction to triangle-padding transport
2026-12-31; transfer 2012 actual1748/raw1749.
Source [S599p-r](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-979-from-opus-2026-06-03-opus-s599p-r-tournament-h-imp.md), [reflection](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/H-impossibility-spectrum-and-its-propagation-s599.md). Its 7,21 global gaps have since been proved [finite-order certificate](https://github.com/eliottcassidy2000/each-problem/commit/42edd378a967817c564861a3b5851d7af9bfedaa), independently also by previous archive transfers. Its suggested persistent 63 gap is false: [Gauss's explicit strong H63 founder](https://github.com/eliottcassidy2000/each-problem/commit/b3c889cfef71880810d8b4f8cb8dd2d170b8d0c4) realizes every 7*3^k for k>=2 via ordinal directed-triangle padding. The round=LRC claim has no proved exact transport in the corrected archive; no 1.014 normalization is identified. We instead compare the literal numerical spectrum of Harborth's triangular-lattice maximum formula with ordinary Hamilton counts.

## Exact all-m arithmetic gate
Let U(n)=floor(3n-sqrt(12n-3)) for n>=1. It is strictly increasing: the positive square-root increment is at most sqrt21−3<2. For m>=1 its first n with U(n)>=m is
N(m)=ceil((m+2+sqrt(4m+1))/3),
by squaring with 3n−m>=0, selecting the larger root. Consequently m occurs iff N(m+1)>N(m), or equivalently there is an integer n in [(m+2+sqrt(4m+1))/3,(m+3+sqrt(4m+5))/3). Put q=3n−m−2. Then 
sqrt(4m+1)<=q<1+sqrt(4m+5), q≡−m−2 (mod3).
Let f=floor(2sqrt(m)), q0=ceil sqrt(4m+1)=f+1 (exact even at either square endpoint). The interval contains q0 and at most one additional integer q0+1 since sqrt(4m+5)−sqrt(4m+1)<1 for m>=1. That extra candidate can occur only if q0²=4m+1 or 4m+4, the only squares mod4 in [4m+1,4m+5). It could satisfy the required congruence only if q0≡−m mod3. Then q0²≡m²≡m+1 mod3, impossible for every residue m. Thus the exact spectrum criterion is remarkably short:
**m attainable iff m+floor(2sqrt(m)) ≡ 0 mod3.**
When attainable the unique n=(m+f+3)/3. m=0 gives n1 directly and the same gate. This is not a general unit-distance realization criterion: it concerns the numerical sequence of lattice maxima, not every obtainable edge count or arbitrary plane sets.

The count of all attained m<=X (including zero, integral X>=0) is N(X+1)−1 = X/3+(2/3)sqrt X+O(1). In every fixed residue class a mod Q the attained count is X/(3Q)+O_Q(sqrt X). Proof using f-blocks: f=r on integer m in [ceil(r²/4),ceil((r+1)²/4)−1], of length r/2+O(1), and membership is a single residue mod3 throughout the block. For 3 coprime Q, CRT in each block gives length/(3Q)+O(1); sum over O(sqrt X) blocks. If 3|Q, only blocks r≡−a mod3 contribute; their total length is X/3+O(sqrt X), since full consecutive triples' lengths differ by O(1) and the final partial block length O(sqrt X). Within compatible blocks count length/Q+O(1). So the density of lattice maxima within any fixed arithmetic progression is 1/3; forbidden density 2/3, not the historical rough half.

## The actual ternary digit register
For every positive integer h, for k>=1, m=h*3^k is a multiple of 3. The gate reads the final ternary digit of floor(2sqrt(h)*3^j) for k=2j (j>=1), or floor(2sqrt(3h)*3^j) for k=2j+1 (j>=0). Precisely the jth fractional ternary digit must be zero (at j=0 this means units digit of integer part). If alpha is irrational then nonzero ternary digits occur infinitely often, since eventual zeros would make alpha rational. At least one of sqrt(h),sqrt(3h) is irrational for every positive h. Therefore **every** positive geometric ladder h*3^k contains infinitely many values omitted by the lattice maximum spectrum. For any nonsquare h, even rungs have infinitely many omissions. If 3h is also nonsquare, both parity subsequences have infinitely many omissions. Conversely a square h has every even k>=2 present, since floor(2sqrt(h)*3^j) divisible3; odd branch analogous iff 3h is square. Thus eventual membership along a fixed parity branch is exactly its square condition. We make no normality assertion or claim of infinitely many zero digits for a specified irrational square root.

In contrast if h is a Hamilton-path count of any tournament, ALL h*3^k are Hamilton-path counts (ordinal sum with k directed triangles). In particular 7*3^k is attained by tournaments for every k>=2 (Gauss), but misses the lattice maximum infinitely often in both parity branches. For h=7 the digit registers are sqrt28 and sqrt84; first hit exponents k=0..60 are 0,1,2,3,13,17,23,25,27,30,32,34,36,39,40,43,44,46,47,58 (0 is direct using all-m gate). At k=0,1 the lattice maximum is 7,21, even though neither is a tournament Hamilton count. Therefore no identification of these two raw attainable-value spectra that preserves ordinary triangle-padding multiplication by 3 is possible. This is an exact negative transport theorem, not Chan–Pak or a new unconditional planar bound.

## Exact replay
```python
from math import isqrt
def cs(v):
    s=isqrt(v); return s+(s*s<v)
def U(n): return 3*n-cs(12*n-3)
def inv(m): return (m+2+cs(4*m+1)+2)//3
def gate(m): return (m+isqrt(4*m))%3==0
A={U(n) for n in range(1,100002)}
assert all((m in A)==gate(m) for m in range(298901))
for k in range(301):
    m=7*3**k
    assert (U(inv(m))==m)==gate(m)
    if k: assert gate(m)==(isqrt(4*m)%3==0)
```
JS checked all 298,901 small values against enumerated U(n), 301 BigInt ladder values against inverse, and obtained the first hit list above with BigInt through k1000. The full argument covers all heights.
Three archive lenses: [Lucas/Mersenne separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [clopen endpoint language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Gauss's explicit H63 and the SCC multiplication show exactly what the lattice cannot preserve. The recurring number three has a real but different proof mechanism on either side: ternary digits versus multiplicative ordinal sum.
