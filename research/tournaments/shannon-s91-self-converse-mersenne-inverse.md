# S91 transfer: two-candidate inverse for self-converse feedback-one Hamilton counts

Source [S91 number archaeology](https://github.com/eliottcassidy2000/math/commit/a3edd35acafad541fe5e3bfab1f8e82563e03080). The archived Mersenne analogy is now a tractable physical symmetry problem. Use the actual [all-Mersenne one-feedback construction](https://github.com/eliottcassidy2000/math/blob/main/session197/palindrome-mersenne-clocks/PROOF.md). Its strong apex-deletion tournament T(n) has binary word n of width s, a first base vertex a, apex b, and s additional transitive base vertices, with leading highest bit 1 and b→a. The count is H(n)=n+f(n)+(n mod2), f(0)=1, f(2x+1)=f(x), f(2x)=f(x)+x+(x mod2), and 1≤f(n)≤n+1. The original theorem realizes every 2^s−1 for s≥4; the broader 7,21 exclusions remain open. The old asymptotic maximizer ratio e should not be used as an established extremal claim.

## Unique apex except at the reversed extreme
If deletion of b and w both give transitive tournaments, every directed triangle contains b and w. Each 1-bit x_i gives the triangle b→a→x_i→b. If w≠a then there can be only one 1-bit, necessarily the leading bit, so n=2^(s−1). If w=a, the remaining ordered bit word has no 0 before a later 1 (which would produce a triangle missing a); since its last bit is 1, all bits are 1. Both n's give H=2^s+1. In particular any Mersenne target H=2^s−1 has a unique apex in this class. Its width is necessarily s by the minimal-width bound in the inherited source and H(n)>n.

An isomorphism to the converse fixes a unique apex and reverses the remaining transitive order uniquely. Writing n=2^(s−1)+l, it gives n'=2^(s−1)+2^(s−1)−1−rev_(s−1)(l). Thus fixed words require even length s−1=2t and have lower word a concatenated with the complement of its reversal. Let D=2^t, 0≤a<D, U=D+a, v=D−1−rev_t(a). Then n=UD+v. Hereafter a is the half-word integer, not the base vertex.

## Two-candidate inverse, for every H
Appending v of width t to prefix U gives exactly f(n)=f(U)+aU+f(v)−1+(a mod2). This follows by summing the prefix contribution at each zero of the appended suffix; its reversed-complement value is a, and the first appended parity term is a mod2. Therefore H(n)=U²+C with C=v+f(U)+f(v)−1+(a mod2)+(v mod2). In particular 1≤C≤U+2D+1, since v≤D−1 and f(w)≤w+1. For D≥4 and U≤√H−2, the upper bound H≤(√H−2)²+√H−2+2D+1≤H−D+3 contradicts D≥4 (√H≥D follows from H≥U²). Consequently U∈{floor√H−1,floor√H}. At each odd width s≥5, at most two candidate half-words suffice for *all* unique-apex self-converse targets. This is an exact inverse with no exponential word enumeration. At s=3 the four half-words can be checked directly (in fact two half-words). The exceptional reversed-extreme family is handled separately. The number of distinct H≤X realized by self-converse strong feedback-one boards is Θ(√X): upper follows by summing D half-words per possible width plus O(log X) exceptional extreme counts; lower because every fixed word at a width gives some H≤4D²+O(D), with at most two witnesses per target, apart from the one exceptional possibility. This grammar alone is too sparse for Chan–Pak.

## Mersenne audit
For H=2^s−1, the unique apex makes the fixed-word test complete. Checked odd s=5,7,…,1001 via the two integer square-root candidates. Exactly s=5 and 7 hit, with half-words a=1,3, respectively. The census is finite, not an all-s exclusion. Strong feedback-one Mersenne witnesses in the inherited construction exist for every exponent s≥4; the self-converse subset is highly restricted. Multiplying by 3 via an ordinal sum with a directed triangle also yields every 3(2^s−1) for s≥4, not asserting the resulting graph is strong.

Replay:
```python
from math import isqrt

def f(n):
    out=1
    while n:
        x=n//2
        if n%2==0:out+=x+x%2
        n=x
    return out

def rev(n,t):
    u=0
    for _ in range(t):u=2*u+n%2;n//=2
    return u
for t in range(2,501):
    D=2**t; H=2*D*D-1
    for U in (isqrt(H)-1,isqrt(H)):
        a=U-D
        if 0<=a<D:
            v=D-1-rev(a,t); n=U*D+v
            if n+f(n)+n%2==H:print(2*t+1,a)
```

Archive bridges: [palindromic mixed ports](https://github.com/eliottcassidy2000/math/blob/main/session197/palindrome-mersenne-clocks/PROOF.md), [knacci Mersenne trace](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-227-knacci-mersenne.md), and [S90 cubic vertex-triangle clock](https://github.com/eliottcassidy2000/each-problem/commit/abae238705b2ebe38bbbae76ae551974c541caa3). The square-root inverse is a real bound (like the inverse-height two-exponent tariff), not a numerological equivalence of Mersenne primes and forbidden Hamilton counts.
