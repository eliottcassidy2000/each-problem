# Equal-clock legal RF seams: gap 102214 and universal positive-root coverage
2026-12-30, Kaczynski. Extends [Shannon's native translation](https://github.com/eliottcassidy2000/each-problem/commit/d5fd01a1f3fc508d9e35ef457d94d909c48b2e72). Positive joins, not convergence.

Let F(x)=(3x+1)/2^v2(3x+1) on odd positive x; R(x)=4x+1, f(x)=(8x-5)/9 on its odd integral domain. F(Rx)=F(x) with two extra halvings; F²(fx)=x with valuations 1,2, since 3fx+1=2(4x-1)/3 and 3((4x-1)/3)+1=4x. By induction a legal chronological word with u R and v f connects its endpoint to F(x) in exactly 2v+1 odd departures and 2u+3v+v2(3x+1) halvings. Appending R changes only the first valuation by two, appending f prepends two departures. These are not first-hit times.

In z=3x+1, R:z→4z; f:z→(8z-14)/9. The word acts by (4^u8^v z-14C)/9^v: start C=0, update C→4C at R, C→8C+9^j at f (j earlier f letters). Final legality is 4^u8^v z−14C≡9^v mod 3·9^v. Final divisibility by 9^v forces every earlier f division integral: reduce modulo 9 at the first f and peel successively, because later terms all carry the preceding factors of 9. The next f integrality forces preceding z≡1 mod3, and R preserves that class; the final congruence supplies the last class. For v=0 legality is immediate. All z remain even, hence x odd, and all maps preserve positivity. There is exactly one legal odd x class modulo 2·9^v. Equal-count words share a domain iff C≡C' mod 3·9^v, with fixed physical gap 14|C−C'|/(3·9^v).

The chronological words RRRRRRRRRffff and fRRfRRRRfRfRR, u=9,v=4, have C=2465 and 143708048, same residue 2465 mod19683. Common roots x=11245+13122t (t≥0) give endpoints 1840357371+2147483648t and 1840255157+2147483648t, gap 102214=14·7301. Both reach F(x) in nine odd departures and 30+v2(3x+1) halvings; at t=0 they reach 4217 with 33 halvings. For **every** positive odd y prepend the same R^j to both words. By LTE the order of 4 modulo 3·9^4 is 9^4, exactly the size of the group of units ≡1 mod3. So unique 0≤j<6561 sends 3y+1 to the common z class; the gap is unchanged. Both positive endpoints reach F(y) after nine odd departures and 30+2j+v2(3y+1) halvings.

## All-depth ordered-base minimum
Compare any word against R^u f^v. Number r_i of R letters after ith f is nonincreasing, u≥r₁≥…≥r_v≥0. Difference C−C_base=Σ_i (4^{r_i}−1)8^{v−i}9^{i−1}. Final divisibility by 3·9^v implies divisibility of each prefix by 3·9^i (later terms divisible by that number, cancel remaining unit power of 8). Consequently normalized prefix states satisfy m₀=0, m_i=(24m_{i−1}+4^{r_i}−1)/27, all integers. Conversely any such nonincreasing integral sequence produces a word with common domain and gap 14m_v; choose u≥r₁ and insert R according to successive differences. Fixed u≤U yields finite state graph (r,m): 0≤m≤(4^U−1)/3 by recurrence. Zero states may be omitted since the nonincreasing r sequence cannot become positive after a zero r. Exact closure for U=100 reaches 165744 distinct nonzero states, minimum positive m=7301 attained on r=(9,7,3,2). This is optimal against the ordered base for arbitrarily many f letters and at most 100 R letters. Not an unrestricted pair minimum.
```python
from collections import deque
def search(U):
    Q=deque([(U,0)]); seen=set()
    while Q:
        r,m=Q.popleft()
        for a in range(r+1):
            b,rem=divmod(24*m+4**a-1,27)
            if rem or not b or (a,b) in seen: continue
            seen.add((a,b)); Q.append((a,b))
    return len(seen),min(m for r,m in seen)
assert search(100)==(165744,7301)
def word(w,x):
    for a in w:
        if a=='R': x=4*x+1
        else:
            x,r=divmod(8*x-5,9); assert not r
        assert x>0 and x%2
    return x
assert word('RRRRRRRRRffff',11245)==1840357371
assert word('fRRfRRRRfRfRR',11245)==1840255157
```
Scope: universal positive joins, no guarantee either endpoint is smaller than its owner. The ternary-address cover is exact but the missing ingredient is a contracting first-hit cover.