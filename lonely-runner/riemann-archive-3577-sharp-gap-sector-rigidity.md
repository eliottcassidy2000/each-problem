# S198: sharp all-arity gap separation and equality structure

Source: [opus-2026-07-09-S198](https://github.com/eliottcassidy2000/math/commit/5a347221e32dd397ffcb91439f68a299db9ed1b8). The archived Lean theorem bounds restricted pair burden by 3n−7 when a gap is greater than half the diameter (the sum of both shore spans). This pass strengthens the *geometric hypothesis*, gives the exact universal separation cutoff for arbitrary arity, and classifies equality. The old Lean build is reported by the archive; the new proof below is mathematical, not a claimed Lean build.

## Sharp separated-shore theorem

Let A=L union R be an ordered real set, with a=|L|, b=|R|, n=a+b, gap g=min R−max L>0, shore spans ell and rho. For arity 2<=k<=n−2 write R_k(A) for distinct k-fold sums. Let feasible t range from t0=max(0,k−a) through t1=min(k,b); t is the number of selected elements on the right. Set S_t=R_{k−t}(L)+R_t(R), with R_0={0}. Define

    Q_t = min(k−t−1, a−k+t)*ell + min(t,b−t−1)*rho
    Q = max Q_t over t0<=t<t1.

Then g>=Q is sufficient for strictly disjoint and strictly ordered ranges of all S_t. It is the **sharp universal condition for that range ordering** given the two spans, sizes and gap, over real sets. In particular if both shores have >=2 points, under the condition

    |R_k(A)| >= sum_{t0<=t<=t1} [(k−t)(a−k+t)+t(b−t)+1].

Equality holds iff both shores are arithmetic progressions of the same positive step. This includes arbitrary feasible k, not just k=2,3. The cardinality lower bound itself holds whenever the actual S_t are disjoint, even if the universal g test fails. Singleton shores still obey the sum bound, but the common-step statement uses a,b>=2.

If a,b>=k the bound simplifies to

    (k+1) [ k*n/2 − k*(2k+1)/3 + 1 ].

Examples: k=2 gives 3n−7; k=3 gives 6n−24; k=4 gives 10n−55. For k=2, a,b>=2, Q=max(ell*1[a>=3],rho*1[b>=3]); hence g>=max(ell,rho), not g>ell+rho, already suffices, and two-point shores need no corresponding separation budget. With a singleton shore the sharp bound is 3n−6 for k=2. For n=7 pair burden <=13 requires g below Q at every split (or below the singleton-specific Q); the boundary g=Q also excludes that low burden. For n=13, the same improvement applies to the 32 floor. These do not settle the general no-large-gap branch.

## Proof of sharp range cutoff

Translate L to x_1=0<...<x_a=ell, R to g+ell+y_j with y_1=0 and y_b=rho. For adjacent t and t+1 set s=k−t. The difference between the next block minimum and previous block maximum is exactly

    Delta_t = g+ell + (min R_{s−1}(L) − max R_s(L))
                      + (min R_{t+1}(Y) − max R_t(Y)).

Cancel common indices in the lowest s−1 and highest s selections. What remains is the sum of the lowest q=min(s−1,a−s) sites minus the sum of the highest q+1 sites. It is >=−(q+1)ell, strictly if q>=1 because the upper q+1 distinct sites cannot all equal ell. For Y cancel in the lowest t+1 and highest t selections: the remaining lowest q'+1 minus highest q', q'=min(t,b−t−1), is >=−q'rho, strictly if q'>=1. Therefore Delta_t>=g−Q_t, with strict inequality whenever Q_t>0. When both q,q'=0, Delta_t=g>0. This proves strict order at the weak cutoff g>=Q.

Sharpness is in the universal sense: for fixed valid positive spans and respective counts, choose the uncancelled lowest and highest groups arbitrarily close to their respective endpoints (placing unused middle points anywhere strictly between them). Singleton spans are zero. Their contributions approach −(q+1)ell and −q'rho simultaneously. Consequently for any g<Q there are ordered real sets with the given spans and counts for which some Delta_t<0. This rules out any weaker universal range-order condition. It does not assert actual collision at every smaller gap or a lower bound on cardinality after the ranges overlap. A finite integer-grid version may allow additional separation due to minimum spacing.

## Cardinality and equality

For a finite increasing m-set, rank-chain increments give |R_j|>=j(m−j)+1 for 0<=j<=m. For nonempty real finite sets U,V, |U+V|>=|U|+|V|−1 by a monotone path along their sum grid. If both contain at least two points, equality forces identical consecutive increments: every elementary square in the grid can be traversed by either of its two monotone two-edge routes, extending to the full bottom-to-top path. At equality their sole differing intermediate values must coincide. Thus U,V are APs with the same step. Applying these inequalities to each S_t and summing disjoint cardinalities proves the formula.

Suppose equality holds with a,b>=2 and 2<=k<=n−2. There exists a feasible t satisfying 1<=k−t<=a−1 and 1<=t<=b−1. Equality in the overall bound forces equality in each separate inequality, including both restricted-sumset lower bounds in this t block and their cross addition. Hence both restricted sumsets are APs with the same step d>0 and cardinalities exactly the rank-chain floors.

**Pullback lemma (independent of the k>=5 pair rigidity caveat):** if R_j(X) is an AP with step d and its size is j(m−j)+1 for 1<=j<=m−1, then X is an AP of step d. For any x,x' in X, select j−1 other sites and swap x for x'. Their difference is a multiple of d. Every consecutive gap is therefore a positive integer multiple of d. The difference of the maximum and minimum j-sums is the weighted sum of these gaps with strictly positive coefficients min(i,j,m−i,m−j) for i=1,...,m−1; their total is j(m−j). The measured span is exactly j(m−j)d. All gaps must equal d. This also handles the four-site bi-arithmetic exception: minimal pair count alone lacks rigidity, but count *and arithmetic spacing of the sumset* restore it.

Apply the pullback lemma to both shores. Conversely two APs with the same step yield every S_t an AP at exactly the lower bound for its cardinality (including singleton sumsets), and disjoint ranges give equality. It follows the bound is optimal as a function of the populations, using sufficiently separated APs.

## Exact replay

1,037 integer fixtures satisfying the cutoff, 165 equality cases, exhaustive up to 9 sites in [0,11] with min 0, both populations >=2, all interior arities. The cancellation inequality was checked also for every excluded fixture.

```python
from itertools import combinations
def R(a,k): return {sum(x) for x in combinations(a,k)}
def ap(a): return len(a)<=2 or len(set(y-x for x,y in zip(a,a[1:])))==1
N=E=0
for n in range(4,10):
  for A0 in combinations(range(1,12),n-1):
    A=(0,)+A0
    for a in range(2,n-1):
      L,Rr=A[:a],A[a:]; b=n-a; g=Rr[0]-L[-1]; ell=L[-1]; rho=Rr[-1]-Rr[0]
      for k in range(2,n-1):
        t0=max(0,k-a); t1=min(k,b)
        Q=[min(k-t-1,a-k+t)*ell+min(t,b-t-1)*rho for t in range(t0,t1)]
        B=[{x+y for x in R(L,k-t) for y in R(Rr,t)} for t in range(t0,t1+1)]
        assert all(min(B[i+1])-max(B[i])>=g-q for i,q in enumerate(Q))
        if g<max(Q,default=0): continue
        assert all(max(B[i])<min(B[i+1]) for i in range(len(B)-1))
        bound=sum((k-t)*(a-k+t)+t*(b-t)+1 for t in range(t0,t1+1))
        actual=len(R(A,k)); assert actual>=bound
        equal=ap(L) and ap(Rr) and L[1]-L[0]==Rr[1]-Rr[0]
        assert (actual==bound)==equal
        E+=equal; N+=1
print(N,E)
```

## Archive dictionary and peer connections

* [Gauss's Collatz excess tariff](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-collatz-excess-tariff-transfer-leading-families.md) keeps waiting budgets after cancellation. Here the two overlapping selections cancel exactly to a q+1/q extremal packet; this is the sharper boundary tariff rather than using total spans.
* [32: Golay six-face projection](https://github.com/eliottcassidy2000/numerology/blob/main/32/README.md): 32 even-subset patterns share the number with the 13-site restricted-pair threshold. The question is whether selection-size sectors can be compared via the retained parity projection; the cardinality coincidence itself is not a theorem.
* [Permanent bank reshuffle rank](https://github.com/eliottcassidy2000/translations/blob/main/moore-permanent-banks-to-additive-reshuffle-rank.md): disjoint named banks justify additive rank, not merely having twelve changing colors. Here disjoint named sum sectors justify additive cardinality. The converse needs a physical separation check, not a scalar total.
* [S123 sharp dyadic merge deficit](https://github.com/eliottcassidy2000/each-problem/blob/main/ramsey-c5-capacity/s123-sharp-additive-gluing-defect.md) similarly prices the gluing using cancellation; unlike its discrete mask deficit, our sharp cutoff is a real range-order threshold. The next target is an exact overlap penalty when g<Q, without forcing all sector pairs disjoint.
