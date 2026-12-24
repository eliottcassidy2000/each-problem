# S306: exact clock-aware width and quadratic clockless memory for finite Collatz survivor tests

[Archive S306 Collatz language](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session306_relative_isolators_20261113/COLLATZ_LANGUAGE.md) proves the noncontracting parity-prefix language is neither regular nor context-free; it gives a linear lower bound on finite-horizon streamed states even with an external clock. We solve the clock-aware optimum exactly and prove a **quadratic clockless lower bound along an explicit infinite sequence of horizons**, matching the elementary quadratic upper order. This is a finite language observer, not a proof of ordinary positive Collatz convergence.

Let p=log(2)/log(3)≈0.6309297536. A word is safe iff every prefix of length k has count s of 1s satisfying s≥pk. Test must return the exact safe/fail bit after every prefix of length ≤N. No guarantee beyond N is required. A clock-aware test receives k externally and may use time-dependent state updates; a clockless one is a deterministic finite automaton with fixed state transitions, designed for N but with no externally supplied position.

## 1. Exact clock-aware minimum width

Let C=ceil(pN). At time k, among valid prefixes every weight s from ceil(pk) to k occurs (use s initial ones followed by zeros). Any s≥C is irrevocably safe through the horizon, because even all future zeros cannot exhaust that surplus. The remaining weights s<C must be kept individually: if s<s′ and s<C, append the smallest t≥1 with ceil(p(k+t))=s+1 (exists by k+t≤N). The smaller fails and the larger is safe. A previously failed prefix can never become safe again and needs its own state.

Thus at times k≥1 the exact layer width is

    1 + max(0,min(k,C−1)−ceil(pk)+1) + [k≥C],

where the first 1 is the fail state. At k=0 it is 1. These widths are nondecreasing until k=C and nonincreasing thereafter. At k=C the width is C−ceil(pC)+2. This is the exact minimum over all clock-aware streamed tests: the distinct classes within a layer give the lower bound; encode the current count truncated at C and fail flag, allowing relabelling by layer, for the upper bound.

So the minimum is exactly

    W_clock(N)=ceil(pN)−ceil(p ceil(pN))+2, N≥1,

asymptotic to p(1−p)N. This strengthens the archive's same-order lower bound without conflating binary registers with alphabet states.

## 2. Clockless residual geometry

A safe prefix (k,s) has surplus δ=s−pk≥0. A suffix with t letters and u ones, all its ones first, has maximal required surplus max(0,pt−u). Thus two safe prefixes with different δ are distinguishable by such a suffix whenever a realizable positive final deficit d=pt−u lies strictly between their surpluses, and the suffix fits both remaining horizons. This is not a claim that only the final deficit matters for an arbitrary suffix; the special monotone suffix realizes its maximum at the end.

Choose a lower continued-fraction convergent C_q/q<p, q≥2. Let ε=pq−C_q>0. By the best approximation property of convergents of the second kind, |pd−m|>ε for every integer m and 0<d<q. Strictness follows also from irrationality if equality held. There are infinitely many such lower convergents. Fix K<q, horizon N=q+K. Consider **all** prefixes in the triangular/Ferrers set

    0≤k≤K,   ceil(pk)≤s≤min(k,C_q).

Their surpluses are pairwise distinct (irrational p), and any two differ by more than ε: if their lengths coincide, their weights differ by a nonzero integer; otherwise use the convergent property since length difference<q.

Take two such prefixes, with δ smaller from (k,s) and δ′ larger. Append

    t=q−k,  u=C_q−s  ones followed by t−u zeros.

This is a valid binary suffix: u≥0 by the choice of s, and u≤t because k−s≤(1−p)k≤(1−p)q<q−C_q. Its maximum deficit is

    pt−u = δ+ε,

strictly between δ and δ′. The smaller prefix fails and larger survives. Its total length with either original prefix is ≤q+K=N. Consequently every prefix in the Ferrers set requires its own clockless DFA state, even though its test need only work up to N. No output or behavior beyond the promise horizon was used.

This gives the rigorous lower bound
    W_no_clock(q+K) ≥ Σ_(k=0..K) max(0,min(k,C_q)−ceil(pk)+1).

An elementary clockless automaton storing (k,s) plus failure, with arbitrary behavior beyond horizon, has O(N²) states. The lower bound above therefore matches its order for an infinite sequence of N: choosing K=floor((1+p)q/2) gives, by a Riemann sum on the two triangular regions k≤p q and k>p q,

    W_no_clock(N) ≥ (p(1−p)/(2(3+p)) + o(1)) N².

Indeed with α=K/q≥p the asymptotic area is (p/2)((1−p)−(1−α)²)q²; substituting α=(1+p)/2 and N∼(1+α)q yields the coefficient. This lower-bound constant is not claimed optimal. For horizons far between consecutive convergents, the theorem gives the valid lower bound from any smaller such horizon by monotonicity; no uniform Θ(N²) lower bound in every N is asserted.

Consequently there is a literal resource separation: along these horizons the exact test needs log₂ N+O(1) stored bits **in addition to a supplied clock**, or 2 log₂ N+O(1) total stored bits without one. The test with one counter and a clock is still a simple arithmetic program.

## 3. Exact examples, no floating-point thresholds

For lower convergents (C_q,q)=(5,8),(41,65),(306,485), choose K=6,53,395 respectively (the stated α rounding). The horizon, certified pairwise-distinguishable clockless prefix count, and exact clock-aware width are

    N=14:    ≥11 versus 5.
    N=118:   ≥478 versus 29.
    N=880:   ≥25,059 versus 207.

The finite check below verifies all needed best-approximation inequalities directly by integer powers, so these numerical examples do not rely on rounding p or a continued fraction routine. For 0<d<q and m=floor(pd), the two inequalities tested are equivalent to pd−m>ε and m+1−pd>ε. Comparisons of 3^a and 2^b also give exact ceil(pk).

```python
def ceilp(k):
    if k==0:return 0
    lo,hi=0,k
    while lo<hi:
        m=(lo+hi)//2
        if 3**m>2**k:hi=m
        else:lo=m+1
    return lo
for C,q,K,lower,width in [(5,8,6,11,5),(41,65,53,478,29),
                            (306,485,395,25059,207)]:
    assert ceilp(q)==C+1
    for d in range(1,q):
        m=ceilp(d)-1
        assert 2**(q-d)<3**(C-m)
        assert 2**(q+d)<3**(C+m+1)
    N=q+K
    assert sum(max(0,min(k,C)-ceilp(k)+1)
               for k in range(K+1))==lower
    c=ceilp(N)
    assert c-ceilp(c)+2==width
```

## Retrieval links

* S305 exact cap-three first-hit cylinder with 631,528 distinct affine states through50: keeping the clock/valuation position in a state is substantive, not a harmless unnamed bit. This survivor language differs from the signed capped search.
* S297 physical blue-origin divisor clock: optimal information bounds depend on the legal query alphabet. Here a suffix family realizes the distinguishers, rather than postulating arbitrary separating tests.
* S295 uniform context quotient: minimal finite state observers count semantically distinct future responses, not just current output value.
* Old Farey/continued-fraction grid and the Zeckendorf Ferrers staircase: a lower convergent supplies a common small positive displacement across every candidate prefix. No assumption of random prime parity or independence is used.
* Gauss's latest 14-obstruction finite chart and Weil's observed graph spectral predictor separate actual marked geometry from a marginal profile. Here the external time register is precisely what an observation model must specify before comparing compression bounds.

Open: tight clockless width at every horizon and finer continued-fraction phase law, cap-three uniform signed descent itself, and ordinary positive Collatz. No claim that finite binary memory or this exact slope language settles the positive-integer problem.
