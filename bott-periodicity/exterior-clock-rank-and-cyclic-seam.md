# Exterior nilpotent clock: exact ranks and the forced cyclic seam

2026-12-28. New deduction from corpus C004 (lines 1201–1600): exterior degree three, octagonal phases, lifted period eight versus projected four, and Bott's independent nilpotent class. Only the mathematical clock is analyzed here; no claim about psychology or an identification with the KO element eta.

Let V be a d-dimensional vector space with fixed basis e_0,...,e_(d−1) and W=exterior algebra V. On a cyclic N-site clock take a word c_i in {0,...,d−1} and define D(i,w)=(i+1 mod N,e_(c_i) wedge w), extended linearly. This works over every field, including characteristic two (exterior squares vanish by definition). The source's three-generator interaction is the case d=3.

**Rank theorem.** For 0≤k≤d, let a_k be the number of cyclic rooted windows of length k with all distinct labels (a_0=N). Then rank D^k=2^(d−k) a_k, and D^(d+1)=0. Indeed each source site maps to a different target site, so ranks add; the wedge of k distinct basis vectors has rank 2^(d−k), while any repeated label gives zero. The complete Jordan block multiplicities are b_k=rank D^(k−1)−2rank D^k+rank D^(k+1). Consequently the named rainbow window ledger, not just the phase order, gives the actual nilpotent capacity.

**Sharp seam for d=3, N≥4.** If 3 divides N, an all-rainbow schedule exists (six named colorings, two directions and three starting colors). If 3 does not divide N, at most N−2 of the N cyclic triples are rainbow, and that bound is attained while every adjacent pair is distinct. Indeed encode colors in Z/3. With adjacent labels distinct the successive increments are ±1. A triple is rainbow iff its two increments agree; thus the non-rainbow triples are the sign changes on a cyclic binary word, necessarily even. Zero sign changes would force N=0 mod3. Two sign changes are attainable by a single negative block of length k in 1..N−1 with N−2k=0 mod3. For arbitrary schedules containing an equal adjacent pair, that pair already destroys the two cyclic triples containing it; this gives the same upper bound. Hence a single bad triple can never be the entire cyclic defect.

Among no-adjacent-repeat schedules attaining the sharp N−2 count, the exact number of named colorings is 3N times #{1≤k<N: 2k≡N mod3}, since there is one positive and one negative run and its unique negative start can be chosen in N ways. When N=1 mod3, additional maximizers with exactly one equal adjacent pair exist: the remaining increments must be constant, giving 6N colorings. When N=2 mod3, no such single zero increment can close. Two zero increments destroy at least three distinct triples, so this is the complete census.

At N=8 the ideal open three-color period cannot close without two bad triple windows. Among fully adjacent-distinct cyclic schedules the ranks are (64,32,16,6,0), hence Jordan block counts (16,6,4,6) for sizes 1,2,3,4 respectively. There are 72 optimal named colorings (negative run lengths 1,4,7; three possible initial colors and eight starts). In contrast an open chain with eight sites and periodic three-color labeling has ranks (64,28,12,5,0), giving (20,9,2,5). This distinguishes the cyclic spinorial reset from a fresh exterior interaction; period eight does not independently certify full threefold interaction at every root.

**Check:** exhaustive ternary words on N=4,...,9 confirm the stated maximum and census (29,484 schedules, see simple replay below). The case N divisible by 3 has 6 maximizers; otherwise the no-repeat census and possible 6N extra schedules as above.

```python
from itertools import product
for n in range(4,10):
    best=-1; cnt=0; nr=0
    for c in product(range(3),repeat=n):
        a=sum(len({c[i],c[(i+1)%n],c[(i+2)%n]})==3 for i in range(n))
        r=all(c[i]!=c[(i+1)%n] for i in range(n))
        if a>best: best=a;cnt=nr=0
        if a==best: cnt+=1;nr+=r
    if n%3==0: assert (best,cnt,nr)==(n,6,6)
    else:
        target=3*n*sum((2*k-n)%3==0 for k in range(1,n))
        assert (best,cnt,nr)==(n-2,target+(6*n if n%3==1 else 0),target)
```

Connection to Collatz and tournaments: local renewal can make a maximal nonzero move possible indefinitely without making it a single operator iterate; the named reset seams must be paid. This is an exact example of a cyclic register giving both a local rank bound and a global obstruction. It is not a proof of Collatz or a topological theorem about Bott periodicity.
