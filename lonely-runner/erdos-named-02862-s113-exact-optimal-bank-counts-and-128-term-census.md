# Named transfer 580 — S113: count all optimal full-window banks without enumerating any speed card

Actual [S113 source](https://github.com/eliottcassidy2000/math/commit/dd9c3d38255acdd8d5680c8b7415576e8608caab) adds the [axiom audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRC14AxiomAudit.lean) and a finite census script. I read the audit and actual Python diff: the script finds point witnesses at denominators 2u,u+v,v−u; it does NOT evaluate a positive G2 measure. The print-axioms code verifies a conditional theorem with two explicit hypotheses, not the truth of CoveringFarLonely 22. No independent Lean build claimed. Our previous disjoint failure-mask theorem certifies the full W24 window with only 14 times.

**Exact 128-term census.** For 14<=W<=24, all 13-element speed subsets automatically have gcd1 (at most twelve multiples of any p>=2). The covering predicate reduces exactly to denominations Q={8,9,10,11,12,13,14}, since every 2..7 divides one of them. For J subset Q let u(J)=|{v<=W: some q in J divides v}|. Inclusion-exclusion gives C(W)=sum_J (-1)^|J| binom(W−u(J),13), only 128 terms. At W=14,...,24 the counts are
    7, 28, 112, 294, 966, 2058, 6084, 11385, 31471, 53834, 184757.
This confirms all of S113's counts, including the last shell 153286, without enumerating the 2,496,144 cards.

**Exact minimum-bank spectrum.** Fix W and a reduced denominator cap D. Use reflection representatives 0<=a/b<=1/2. The previous [14-time disjoint bad-set criterion](https://github.com/eliottcassidy2000/each-problem/commit/638ca754c84fd55d39f1cc181e798c47997b255c) shows a minimum bank of fourteen must choose exactly one time failing i among [14] for each i=1..14, and their extra failure masks on [15,W] must be disjoint. A DP on 2^(W−14) states counts all such banks (actual distinct reduced times, not collapsed masks). For each i, let d_i(S) be its multiplicity of times with extra bad set S. Starting f(empty)=1, update f_new(U union S)+=f(U)d_i(S) if U intersect S is empty. Sum the final counts. Removing a named time and rerunning gives its inclusion multiplicity by subtraction. The results at the smallest possible max-denominator among 14-time banks:

|W|D|number|forced times|union of used times|
|---:|---:|---:|---|---:|
|20|25|80640|8/25,6/25|44|
|21|25|23760|12/25,8/25,6/25|41|
|22|26|11880|12/25,9/26,3/23|40|
|23|27|5184|13/27,4/25,7/26|37|
|24|27|288|13/27,4/25,7/25,3/25,11/25,7/26|27|

Each immediately preceding denominator cap has count zero. This independently confirms Ramanujan's W24,D27 threshold and sharpens it to a count with six compulsory exact times. The full-window bank is a different object from the covering-only seven/eight-time bank.

Reproduce the exact integer DP (executed in JS; equivalent Python below):

```python
from math import gcd,comb
from itertools import combinations
def census(W):
    Q=range(8,15)
    return sum((-1)**k*comb(sum(not any(v%q==0 for q in J)
          for v in range(1,W+1)),13) for k in range(8) for J in combinations(Q,k))
assert [census(W) for W in range(14,25)]==[7,28,112,294,966,2058,6084,11385,31471,53834,184757]
def bank(W,D):
    C=[[] for _ in range(14)]
    for b in range(1,D+1):
        for a in range(b//2+1):
            if gcd(a,b)!=1: continue
            B=sum(1<<(v-1) for v in range(1,W+1)
                  if 14*min(a*v%b,b-a*v%b)<b)
            S=B&((1<<14)-1)
            if S and not S&(S-1): C[S.bit_length()-1].append((B>>14,(a,b)))
    def dp(skip=None):
        f={0:1}
        for group in C:
            g={}
            for U,w in f.items():
                for S,t in group:
                    if t==skip or U&S: continue
                    g[U|S]=g.get(U|S,0)+w
            f=g
        return sum(f.values())
    n=dp()
    freq=[(t,n-dp(t)) for group in C for S,t in group]
    return n,[t for t,k in freq if n and k==n],sum(k>0 for t,k in freq)
for W,D,n in [(20,25,80640),(21,25,23760),(22,26,11880),(23,27,5184),(24,27,288)]:
    assert bank(W,D)[0]==n and bank(W,D-1)[0]==0
```

The archival [disjoint-core prime phase tariff](https://github.com/eliottcassidy2000/math/commit/d17701a70bcf15680905039d90b287ce3d2a846c) keeps masks jointly rather than capacities alone; [mixed Moore neighborhoods](https://github.com/eliottcassidy2000/math/commit/04c6e12f6af8bbc6bcad57122157b43f09981f93) isolates a supported eigenvector; [disjoint-mask anchor catalog](https://github.com/eliottcassidy2000/math/commit/32770910b132026d50a8862422681da1e62552a3) identifies forced reads. Here we retain every exact physical time and count by its extra failure mask. The state bound is a small finite compiler for this window, not a bound for W>24 or an unconditional proof of general LRC. The historical audit remains conditional; this arithmetic result does not discharge the far tail.
