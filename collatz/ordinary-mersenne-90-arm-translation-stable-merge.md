# Translation-stable ninety-arm Mersenne merge before denominator cancellation

2026-12-28. Extends the [rational decoder](https://github.com/eliottcassidy2000/each-problem/commit/3a312ce7f3210f8a2c9b818cc7b64a88718e17d3) and [Euler's 92-arm replay](https://app.slack.com/archives/C0CR5PHT4LR/p1798492086202629). The full 92-arm terminal bank includes two trivial arms; this result identifies a much earlier **common meeting of all 90 nontrivial arms**, with the missing denominator still present.

## Marked lift theorem

Let (T(x)=x/2) on even 2-adic integers, (T(x)=(3x+1)/2) on odd ones. For (h\ge2), use seed (r_h=3^{-h}-1). For the first (t) steps record the odd count (k_h) and integer intercept (g_h), initialized at (-1), unchanged on an even step and changed to (3g_h+2^i) on an odd step at time (i). Then

```
T^t(r_h) = (3^(k_h-h) + g_h)/2^t.
```

For any finite bank with equal pairs ((h-k_h,g_h)=(d,g)), the following hold.

1. For every integer (M\ge0) divisible by (2^{\max(1,t-2)}), all translated seeds (r_{h+M}) have the same first (t) parity bits as their respective originals. This follows from (3^M=1\pmod{2^t}) for that modulus and the usual parity-cylinder induction. Hence the same marked pairs become ((d+M,g)), and they merge exactly in (t) steps. If (d>0), rational equality of the original states with uncancelled denominator is already sufficient to recover both marks: the denominator is exactly (3^d) in lowest terms since the numerator (1+3^d g) is prime to three. At earlier rational times, equality of denominator and state forces the intercept.
2. For any sufficiently large (K\equiv0\pmod{2^{\max(1,t-2)}}), the positive Mersenne starts (2^{K-h}-1) reach (3^{K-h}-1) after (K-h) odd shortcut steps. Their following (t)-step words coincide with the corresponding rational words by the same congruence, giving the **literal common positive integer** ((3^{K-d}+g)/2^t). All vertices during the first ascent are at least the start, and during the fixed post-ascent interval are at least ((3^{K-h}-1)/2^t>2^{K-h}-1) once (K-h) is sufficiently large. Thus all join before their first descent, even though their ascent lengths are different. This is not a statement about simultaneous total elapsed time.
3. If (g>0,d>0), the translated common rational state is positive. With odd denominator a power of three, every succeeding odd step cancels a factor of three until the denominator is one; all intervening even runs are finite for a nonzero numerator. Consequently after denominator cancellation every member is on one and the same positive integer orbit. **Conditional on ordinary Collatz**, each translated bank reaches one, with a common number of total post-ascent steps and a common excess of odd count over its initial denominator exponent. The excess need not be one; this does not extend the fixed terminal bank (B_v) or prove unbounded multiplicity.

## Exact 90-arm certificate

Take all even offsets in the set
```
3000,3006,3008,3012,3014,3018,3024,
3030,3032,...,3100,3104,3106
```
and each one's odd successor. There are 90 members. The exact common marked state first occurs at (t=4196); (d=938) and (g>0). In particular every offset translate by a multiple of (2^{4194}) has the same rational merger clock, and the 90 corresponding true Mersenne starts merge before their first descent for arbitrarily large (K\equiv0\pmod{2^{4194}}). The earlier 6075 clock is a terminal property, not the first meeting. Immediately before the common meeting only two rational states remain. The last few distinct-state counts are at times 948:6, 1355:5, 1469:4, 1846:3, 3856:2, 4196:1. All 90 later cancel their denominators at time 6071, landing at 4; the remaining 4 steps (4,2,1,2,1) have exactly one further odd input.

Exact replay (no huge physical Mersenne seeds required):
```python
H = [3000,3006,3008,3012,3014,3018,3024] + list(range(3030,3101,2)) + [3104,3106]
H = [j for h in H for j in (h,h+1)]
assert len(H)==90
def replay(h):
    d=3**h
    n=1-d
    k=0
    g=-1
    prev=None
    for i in range(6076):
        if i==4195: prev=(d,n)
        if i==4196: mark=(h-k,g,d,n)
        if i==6071: assert (d,n,k)==(1,4,h)
        if i==6075:
            assert (d,n,k)==(1,1,h+1)
            return prev,mark
        if n%2:
            k+=1
            g=3*g+2**i
            if d>1:
                d//=3
                n=(n+d)//2
            else:
                n=(3*n+1)//2
        else:
            n//=2
rows=[replay(h) for h in H]
assert len({r[0] for r in rows})==2
assert len({r[1] for r in rows})==1
e,g,d,n=rows[0][1]
assert e==938 and d==3**938 and g>0
assert n*2**4196==1+d*g
```

This is a direct transfer of the archive's distinction between a raw product-height ledger and its rational projection ([Farey prime budget](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_farey_prime_budget_20261207/FAREY-BUDGET.md), [height/tilt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/erdos50_farey_prime_budget_20261207/HEIGHT-AND-TILT.md)). The two coordinates remain essential if the denominator has already canceled. The exact finite witness gives an infinite family of physical 90-arm mergers, not unbounded arm multiplicity or convergence.
