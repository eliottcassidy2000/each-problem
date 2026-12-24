# S177 — Primitive-order divisibility register and exact valuation coupling

Status: proved reduction on any specified odd-prime support; finite test below. Neither odd-perfect existence nor novelty in the classical factor-chain literature is claimed.

## 1. Recover the missing cyclotomic directions before choosing an exponent

Let S be finite odd primes, q∈S with q≡1 (mod 4), n_p=a_p+1. The Euler form demands n_q≡2 (mod 4) and every other n_p odd ≥3. Define O_p={ord_r(p): r∈S\{p}} (these are literal orders, not the order-one denominator-adjusted labels of S177's neighborhood theorem).

**Primitive-order register theorem.** Every odd perfect number of this support satisfies
D_p={n∈O_p: n satisfies its role, and every d>1 dividing n belongs to O_p}, n_p∈D_p.

Proof: sigma(p^(n−1)) contains (p^d−1)/(p−1) for every d|n,d>1. Bang–Zsigmondy gives an odd r of exact order d, except when d=2 and p+1 is a power of two, or (p,d)=(2,6). The second cannot occur; the first cannot occur either because only q has even n, and q≡1 mod4 implies q+1≡2 mod4 and q+1>2. Thus r is a divisor of sigma and must belong to S, and distinct d require distinct r. Conversely this register certifies that every cyclotomic order has at least one named potential supplier target, not that all factors are in S. Indeed any r of order d divides the sum for n multiple of d. This is an exact cover of the primitive-order *requirements*. The actual sigma can still have additional factors. □

Consequences: for P=max S, all ordinary n_p≤(P−1)/2 (r−1 is a positive even multiple of the odd n_p); n_q≤P−1. Also τ(n_p)−1≤ actual outdegree, so the sum of these counts is bounded by the number of allowed arcs. The old LCM closure is still valid, but when several orders are required, their lcm must fit inside one element of D_p; it is no longer enough that the corresponding chosen arcs are individually permitted. The actual witness for an LCM-forced missing order is an exterior prime or an impossible exponent. In the inherited 3→{11,13} example the required n multiple of 15 must contain order 15, whether or not the named support already contains 4561. The exponent cap follows directly without factoring any sigma or increasing exponent ceilings iteratively.

## 2. A finite exact polynomial for the budgets

For r≠p, with d=ord_r(p), define w_{pr}(n)=v_r(sigma(p^(n−1))).
If d=1, w=v_r(n); if d>1 and d|n, w=v_r(p^d−1)+v_r(n/d); otherwise w=0. These follow from the odd-prime lifting-the-exponent formula. Put w_pp=0. Use a variable X_r for each named prime and the Laurent polynomial

    G(X)= ∏_{p∈S} [ Σ_{n∈D_p} X_p^{−(n−1)} ∏_{r∈S}X_r^{w_pr(n)} ].

Every coefficient is a nonnegative integer. Its constant term counts precisely role-compatible assignments in these finite domains that meet all named valuation budgets. There is no cancellation or multiple counting. For a chosen monomial tuple the exponent at r is exactly v_r(sigma(N))−v_r(N). Moreover v_2(sigma(N))=1 (the ordinary components are odd, Euler role contributes exactly one by LTE). Hence a constant-term witness has sigma(N)/N=2M, with M an odd positive integer coprime to N.

Let t be the least odd prime outside S and C=∏p/(p−1). If C≤2t, then any constant-term witness is **an odd perfect number**, because its abundancy is strictly less than C and M>1 would force M≥t. Conversely any odd perfect number gives such a witness. Thus on this whole support class the coefficient is the exact number of odd perfect numbers with that marked support. For arbitrary support one can evaluate each surviving assignment's exact rational abundancy to finish the decision; no exterior factorization is necessary. This is a finite named-register reconstruction, not a uniform proof ruling out unbounded supports.

## 3. Fast local sumset elimination

A cheap necessary condition for each r is n_r−1∈Σ_{p≠r} W_{pr}, where W_{pr}={w_pr(n):n∈D_p}. Retain the same physical source choice across all target tests by iteratively pruning: for each (r,i), delete a choice n∈D_i unless one can satisfy the r equation with that choice fixed and the other choices free. Compute each set sum by a bitset. If a real global solution existed, each step would keep its entire tuple, by induction. The fixed point alone is not sufficient; the constant term above handles all remaining correlated choices. This is precisely the difference between a single marginal and joint reconstruction.

## 4. Test

Six-prime sets containing 3 and 5, all primes <120; mark each q≡1 mod4. Apply exact rational ceiling C>2, then strong connectivity of the maximal Euler-aware order graph, then D_p nonemptiness, then the local sumset pruning. Counts (support, marked q):
- 43,136 after ceiling.
- 5,836 after strong connectivity.
- 541 after primitive-order register (5,295 rejected).
- 0 after valuation budgets, all 541 rejecting in the first sweep.

These are a test of the extra information after the graph filter, not an improvement on known prime-count bounds. For example S={3,5,7,11,13,29}, q=13 has domains ordered by S: {3,5},{5},{7},{3},{2},{3}, yet no budget-compatible assignment. The tests used exact BigInt sigma divisions for named valuations independently of LTE; exact rational ceiling count was separately replayed.

Replay pseudocode (all loops finite; sums are integer sets):
```python
from itertools import combinations
from math import prod
P=[p for p in range(3,120) if all(p%d for d in range(2,1+int(p**.5)))]
def order(p,r):
    x=p%r; k=1
    while x!=1: x=x*p%r; k+=1
    return k
O={(p,r):order(p,r) for p in P for r in P if p!=r}
def strong(S,q):
    for p in S:
        seen={p}; todo=[p]
        while todo:
            u=todo.pop()
            for r in S:
                if r!=u and r not in seen and O[u,r]%(4 if u==q else 2)!=0 and (u==q or O[u,r]%2==1):
                    seen.add(r); todo.append(r)
        if len(seen)!=len(S): return False
    return True
def domain(S,p,q):
    E={O[p,r] for r in S if r!=p}
    return {n for n in E if n>1 and (n%4==2 if p==q else n%2==1)
            and all(n%d or d in E for d in range(2,n+1))}
def v(z,r):
    k=0
    while z%r==0: z//=r; k+=1
    return k
def prune(S,D):
    V={(p,n,r):v((p**n-1)//(p-1),r)
       for p in S for n in D[p] for r in S}
    changed=True
    while changed:
        changed=False
        for r in S:
            for i in S:
                W={0}
                for j in S:
                    if j!=r and j!=i:
                        W={w+V[j,n,r] for w in W for n in D[j]}
                keep={n for n in D[i] if (n-1 in W if i==r else
                    any(m-1-V[i,n,r] in W for m in D[r]))}
                if not keep: return False
                changed |= keep!=D[i]; D[i]=keep
    return True
counts=[0]*4
for B in combinations([p for p in P if p not in (3,5)],4):
    S=(3,5)+B
    if prod(S)<=2*prod(p-1 for p in S): continue
    for q in S:
        if q%4!=1: continue
        counts[0]+=1
        if not strong(S,q): continue
        counts[1]+=1
        D={p:domain(S,p,q) for p in S}
        if not all(D.values()): continue
        counts[2]+=1
        if prune(S,D): counts[3]+=1
assert counts==[43136,5836,541,0],counts
```

## Cross-register connections

* [S177 LCM closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/oddperfect/lcm_neighborhood_closure.md): lcm joins refined by compulsory divisor-order ideals; a finite domain instead of an unrestricted multiples family.
* [S177 classical amicable deficiency](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session177_odd_perfect_20261104/adjacent/AMICABLE_DEFICIENCY_BRIDGE.md): kernel fixes a finite divisor-pair menu, here the named order spectrum fixes a finite exponent menu. Both require the residual guard.
* [S176 two-hole factorial tariff](https://github.com/eliottcassidy2000/each-problem/commit/a76e66fccb1c2d73486037751ad3b1a43a5b92fb): marked slots cannot be replaced by independent marginals. In the new polynomial each source chooses one entire vector just as the old context must preserve actual exterior names.
* Historical Zeckendorf/Ferrers guarded addresses: the order set is not an arbitrary binary subset; it must contain the whole divisor ideal of the maximal selected exponent index. The guard is divisibility rather than adjacency.
* [Erdős common-clock hole nerve](https://github.com/eliottcassidy2000/each-problem/commit/573305ec071485cea721f0ae05bd7a61c855f77a): arbitrary local intersections do not imply a shared clock. Constant-term extraction is the exact joint analog, while sumset pruning supplies a cheap relaxation.
* Classical Bang–Zsigmondy: see the theorem statement and primitive cyclotomic interpretation in [Kondrat'ev et al., MathNet](https://www.mathnet.ru/links/824b090083bf85d9ea11bf08b5119230/adm552.pdf) and [the formal theorem reference](https://www.cslib.io/cslib-frontier/CslibFrontier/Foundations/NumberTheory/ZsigmondyWolstenholmeAndPepinKorselt.html). No new proof of that theorem is claimed.

The next target is an all-support obstruction to nonzero constant term, preferably one that compresses source correlations without dropping the exterior-cofactor guard.
