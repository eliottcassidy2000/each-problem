# Two distinct optima for four Euler divisibility marks

Consider an interval of consecutive odd roots $a=a_0+2j$ with nonnegative weights on $0\le j\le h$. Span means index diameter, not the number of occupied sites. We ask to reproduce all single and pair probabilities for four tests $a^2\equiv A\bmod q_i$, with the uniform CRT law as reference. These are the $q_i\mid F$ tests when $A=N$, or the $q_i\mid F-1$ certificate tests when $A=N-2$, where $F=(N-a^2)/2$.

**Two different problems.** If the same weights must work at every odd translate, there is an exact minimum span and unique optimal distribution for any four pairwise coprime odd moduli $1<p=q_1<q_2<q_3<q_4$ whose solution sets are each one or two residues. In contrast, if one fixed starting location can be chosen, two physical examples have optimal spans just 38 and 50. No independence of prime values is used.

## Translation-uniform theorem

Set
$$D=\sum_i(q_i-1)+\sum_{i<j}(q_i-1)(q_j-1).$$
The minimum span is $D+2(p-1)$. The unique optimizer up to shift and scaling is specified below.

**Why the Boolean tests already force all residues.** For a pair $i,j$, let $d=q_iq_j$. The indicator of the simultaneous test on the circle of $d$ indices factors in CRT coordinates. Its Fourier transform is nonzero everywhere: on an odd cycle a sum of two roots of unity cannot vanish, and one never vanishes. If convolution with the weight vector is constant under all shifts, the weight vector is uniform modulo $d$. Conversely full pair uniformity gives the claimed moments. It suffices to have at least $d$ consecutive translates for each pair; no infinite physical root range is necessary. A missing local root set would invalidate this implication.

Write $[s](z)=1+\cdots+z^{s-1}$ and let $P$ generate the weights. Pair uniformity is equivalent to divisibility by each $[q_i q_j]$. Their monic least common multiple $C$ has degree $D$ and constant 1. Indeed nontrivial root orders involving exactly one modulus occur three times, and mixed orders just once. Thus
$$ C=\frac{\prod_{i<j}[q_iq_j]}{\prod_i[q_i]^2}
  =\frac{(1-z)^2\prod_{i<j}(1-z^{q_iq_j})}{\prod_i(1-z^{q_i})^2}.$$
It is reciprocal. Unlike a signed filter, a probability law must pay for its negative coefficients.

Take $P=CQ$, with nonnegative coefficients in **$P$**, not necessarily $Q$, trimming empty endpoints. Put $e=\deg Q$. Write $b_j=[z^j](1/C)$, with $b_j=0$ for $j<0$. Direct expansion gives $b_j=j+1$ for $0\le j<p$ and $b_p=p-1$.

Average $P$ with its reversal. The new quotient is symmetric of degree $e$ and its coefficients are strictly increasing up to index $p-1$, by convolution with the above first $p$ coefficients and positivity of the constant term. Thus $e\ge2(p-1)$: any shorter symmetric sequence would already have stopped increasing. At equality its coefficients at $p$ and $p-2$ agree. In their difference the constant input cancels ($b_p=b_{p-2}$), but every coefficient of $P$ at indices $1,\ldots,p$ has a strictly positive multiplier. Hence all those input coefficients vanish, even before averaging, and so do the corresponding ones at the far end. The original quotient therefore begins with $P_0(1,2,\ldots,p)$ and ends with $P_h(p,\ldots,2,1)$. The common middle entry forces $P_0=P_h$, giving $Q=P_0[p]^2$.

**Attainment.** Orient the six edges on the four moduli by pointing away from $p$ and cyclically on the remaining three. For each edge $q_i\to q_j$ use the nonnegative factor $[q_i](z^{q_j})=[q_iq_j]/[q_j]$. The three larger vertices each have indegree two and the smallest has indegree zero, so the product is exactly $C[p]^2$. This also constructs the optimal distribution by summing six independent, differently spaced uniform indices. Powers inside a modulus do not count as additional independent marks.

## Exact single-location tests

Use the [physical ten-variable example](https://github.com/eliottcassidy2000/each-problem/commit/ba9607546e9f9d8c7eef503d8c8298e432714c75):
$$N=1231152108171886005591707415943605683913340885298859683795797760041032334678452878747.$$
The [full divisor census](https://github.com/eliottcassidy2000/each-problem/commit/8757b8ae930172e3963d84fcc5f97414ffa5eed0) makes the distinction between an actual divisor of $F$ and an available divisor of $F-1$ important.

| Mark | Ordered moduli | Period | Uniform span | Best fixed span | First root of one optimizer |
|---|---|---:|---:|---:|---:|
| $F-1$ | 11,13,19,23 | 62491 | 1478 | 38 | 58205 |
| $F$ | 19,29,31,41 | 700321 | 5076 | 50 | 272805 |

**Both fixed designs use the fewest possible occupied sites, eleven.** The first bit corresponds to the first listed prime, with mask order $0,1,2,4,8,3,5,6,9,10,12$. Entries below are offsets $j$ and masses, divided by the corresponding period. Directly check each using $a=a_0+2j$.

~~~
F-1: j = 1 21 12 11 31 10 19 38 8 23 0
     w = 35855 7430 6018 3798 3038 1748 1196 1012 988 836 572
F:   j = 1 19 18 10 50 38 16 47 0 9 41
     w = 520073 60282 37742 35106 26006 5084 4756 3116 3596 2356 2204
~~~

All local probabilities are $p_i=2/q_i$. Assign $p_i p_j$ to each pair-only site, $p_i(1-\sum_{j\ne i}p_j)$ to each singleton, and the remaining mass to the empty mask. These are positive. For any valid design, the empty mask and all four singleton masks must occur by the union bound. Every pair must occur. And if one pair has strictly greater target mass than another, it must occur somewhere without the lighter pair. Checking these necessary conditions on **every** cyclic window of one site less than the proposed optimum leaves zero possibilities. Shorter windows extend to such a window and cannot succeed either. No numerical linear-program tolerance is involved.

For minimal support, the six pair masses must lie in the span of the pair-incidence columns of occupied masks of weight at least two. There are eleven possible columns. For each of the 462 choices of five, the target is outside their span modulo 1009 after clearing the period. This also excludes rational or real span: the column rank does not fall modulo 1009, because every nonzero minor of at most five binary columns has absolute value below 1009 by Hadamard. Five smaller masks are compulsory, so there must be at least $5+6=11$ support sites.

### Reproducible pure integer checks

~~~python
from itertools import combinations
from math import prod
N = 1231152108171886005591707415943605683913340885298859683795797760041032334678452878747
pairs = [3,5,6,9,10,12]
small = [0,1,2,4,8]
large = [x for x in range(16) if x.bit_count() >= 2]

def rank(cols):
    piv = {}
    for col in cols:
        v = [x % 1009 for x in col]
        for i in range(6):
            if v[i] == 0: continue
            if i not in piv:
                piv[i] = v
                break
            w = piv[i]
            v = [(a*w[i]-b*v[i]) % 1009 for a,b in zip(v,w)]
    return len(piv)

for sub,Q,span,a0,off,expected in [
 (2,[11,13,19,23],38,58205,[1,21,12,11,31,10,19,38,8,23,0],(58844,752,0)),
 (0,[19,29,31,41],50,272805,[1,19,18,10,50,38,16,47,0,9,41],(669292,712,0))]:
    M = prod(Q)
    assert all(sum((u*u-N+sub)%q==0 for u in range(q))==2 for q in Q)
    def mask(a):
        return sum(1<<i for i,q in enumerate(Q) if (a*a-N+sub)%q==0)
    assert [mask(a0+2*i) for i in off] == small+pairs
    assert (a0+2*span)**2 < N-2
    target = [4*M//prod(q for i,q in enumerate(Q) if u>>i&1) for u in pairs]
    cols = [[int(x&u==u) for u in pairs] for x in large]
    for sel in combinations(cols,5):
        assert rank(list(sel)+[target]) > rank(sel)
    events = [sum(1<<x for x in large if x&u==u) for u in pairs]
    tests = [a & ~b for i,a in enumerate(events) for j,b in enumerate(events)
             if target[i]>target[j]]
    counts = [0,0,0]
    last = [-2*M]*16
    for t in range(M+span-1):
        last[mask(2*t+1)] = t
        if t < span-1: continue
        seen = sum(1<<x for x in range(16) if last[x]>t-span)
        if not all(seen>>x&1 for x in small): continue
        counts[0] += 1
        if not all(seen & a for a in events): continue
        counts[1] += 1
        if all(seen & a for a in tests): counts[2] += 1
    assert tuple(counts)==expected
~~~

These designs have exactly the independent first and second moments for any linear combination of the four indicators. They put zero mass on triple hits, in contrast with the product law. In particular a certificate requiring all four marks has probability **zero** in the displayed fixed design despite its exact pair statistics. This is a concrete failure of lifting pair compatibility to simultaneous certification, not a primality test or an Euler proof.
