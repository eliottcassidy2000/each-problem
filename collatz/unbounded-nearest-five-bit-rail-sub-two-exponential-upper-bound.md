# Improved uniform upper bound for nearest displacement on the unbounded five-bit rail

Applies to the [unbounded finite nearest-displacement family](https://github.com/eliottcassidy2000/each-problem/commit/18b79cb4fddaf79f002ef485f395d52c6818d53f), with source word (110)^r00001 for r≥24. Its original explicit rival gives d_r≤2^r−5. The exact ancestry gates reduce the relevant magnitude q=5+d to a positive 3x−1 shortcut trajectory reaching 1 with E=r (the gate 00100), or E=r+1. Here we construct a root meeting E=r for EVERY r, with a strictly better uniform exponential upper bound.

**Theorem.** There is an absolute constant C with

d_r+5 ≤ C r^(1/6) [2(2/3)^(1/3)]^r,    r≥24,

where the exponential base is about 1.74716, in place of 2. This is an upper bound on the true nearest gap, not a uniform lower bound.

## An inverse itinerary with at most three evens per odd

Write U(m)=m/2 for m even and (3m−1)/2 otherwise. Start the inverse trajectory at 1 and move first to 2, using one even predecessor. Thereafter keep m>1 and m≠0 mod3. A block first doubles m j times, then takes the odd inverse z=(2^(j+1)m+1)/3. Choose:

| m mod3 | additional condition | j |
|---|---|---:|
| 1 | m≠1 mod9 | 2 |
| 1 | m≡1 mod9 | 0 |
| 2 | m≠2 mod9 | 1 |
| 2 | m≡2 mod9 | 3 |

Every choice makes z a positive odd integer not divisible by 3. This follows by direct reduction mod 9: in the exceptional j=0 case the numerator is 3 mod9; in the exceptional j=3 case it is 6 mod9. Also z>1. The zero-even block strictly decreases m (and when selected m≥10); consecutive such blocks cannot last indefinitely. Thus the accumulated even count grows without bound. Choose complete blocks until the next block would exceed E=r; pad by at most two individual doublings to reach exactly r. If the even budget is already attained, stop. With K odd inverse steps, r≤1+3K+2, so K≥(r−3)/3. All inverse states are physically valid, not just affine candidates. No state beyond the starting 1 can repeat: a repeat would be a cycle of the deterministic forward U map, contrary to its reaching 1. In particular the resulting q has exactly E=r evens before its first hit of 1.

## Size of the constructed ancestor

For each odd inverse step let M_i be its input magnitude after that block's doublings. It is ≡1 mod3 and >1, and the M_i are all distinct. Therefore

q=2^r (2/3)^K ∏_(i=1)^K (1+1/(2M_i)).

Ordered increasingly, M_i≥3i+1. The product is at most exp((1/6)H_K)≤e^(1/6)K^(1/6). Also every M_i≥4, so the ratio of its odd inverse is at most 3/4. Then 1≤q≤2^r(3/4)^K, giving K≤r ln2/ln(4/3). Combining the upper product bound with K≥(r−3)/3 proves the displayed theorem, with explicit C=(3/2)e^(1/6)(ln2/ln(4/3))^(1/6).

## Why this root is an eligible rival at the named clock

The forward U itinerary from q first reaches 1 with r evens and K odds. Since q>5 for r≥24 (the smaller roots hit 1 with fewer evens or remain on a different cycle), that itinerary never visits 5 or 7 and has at most one odd step at magnitude 3. Every other odd magnitude is ≥9. If K≥2r−2, its total forward multiplier is at least (4/3)(13/9)^(2r−3)/2^r, which exceeds 1/6 already at r≥1, contradicting 1/q≤1/6. Thus K≤2r−3 and the first hit occurs by 3r. Padding at the fixed point 1 supplies exactly 2r odds by time 3r, so the five-step rival gate 00100 gives the required equal-clock and equal-count join with source word 00001 after the repeated-110 prefix. The root is positive in the literal positive lift: even the weaker q≤2^r bound is far smaller than the source x≥8^r−5. The new bound therefore applies to the existing d_r rather than a new clock.

This is constructive for all r and relies on no negative-map convergence assumption. It complements, but does not replace, the [two-depth-per-ghost lower-tail obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798488888955979). Unboundedness remains known; the pointwise lower growth rate of d_r is still not derived here. Ordinary Collatz remains open.


## Exact residue macros: uniform base 1.445963

Euler's [four-odd/eight-even finite macro certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798489284605089) gives a further improvement. A variable-length residue cover achieves a stronger uniform ratio: from EVERY integer m>1 coprime to3 there is a valid inverse macro of K≤18 odds and positive even budget E with **4E≤5K**, endpoint again a unit mod3.

One odd inverse after j doublings maps m to (2^(j+1)m+1)/3. Existence and unit status of a K-step macro depends only on m mod3^(K+1). Lift only uncovered residues at each new depth: a macro valid on an earlier residue class works on all its lifts. Here is the complete arbitrary-integer replay:

```python
from functools import lru_cache
bad=[1,2]; M=3; counts=[]
for K in range(1,19):
    candidates=[m+j*M for m in bad for j in range(3)]
    M*=3
    cap=(5*K)//4
    @lru_cache(None)
    def search(m,k,e):
        if k and e and 4*e<=5*k:return True
        if k==K:return False
        modulus=3**(K-k)
        for j in range(cap-e+1):
            y=(m<<(j+1))+1
            if y%3:continue
            z=(y//3)%modulus
            if z%3==0:continue
            if search(z,k+1,e+j):return True
        return False
    bad=[m for m in candidates if not search(m,0,0)]
    counts.append(len(bad))
    search.cache_clear()
assert counts==[4,7,17,32,82,212,542,701,1466,3108,6392,2464,2847,3241,3221,23,1,0]
```

The starting precision is 3^(K+1), one digit is lost on each exact division by3, and all unit tests are therefore valid for every lift. Restricting e to cap cannot omit a valid macro, since cost is nondecreasing. Early success gives a shorter admissible macro. The exact BigInt recurrence above achieves zero uncovered classes at depth 18.

Start at 2 and iterate positive-even-budget valid macros. Each macro costs at most floor(5·18/4)=22 evens. Stop before overshooting r and pad by at most 21 doublings. Thus K_total≥4(r−22)/5. Apply the same exact distinct-input product estimate and physical gate as above to obtain

**d_r+5 ≤ C' r^(1/6) [2(2/3)^(4/5)]^r**,

base 1.4459623616…, with C'=e^(1/6)(ln2/ln(4/3))^(1/6)(3/2)^(88/5). This is a constructive upper bound for all r, not a pointwise lower bound and not Collatz convergence.
