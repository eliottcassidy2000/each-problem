# Transfer 2297 — all-height three-tail AP theorem and exact packet tariff

## Source and priority
The two S39 notes ([archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53961), HYP-2664 shell-1 frontier and residual/plateau packet tax) propose a finite comb after a shell conservation gate. Earlier [HYP-2663](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2663-lrc14-ap-tail-root-packet-scout.md) already found the first-ranked candidate through tail 35 and its exact mass. The new result removes **all** height bounds, independently of the unproved general shell conservation premise, and identifies the next two ranks.

## Theorem
Let A={1,...,13} minus a four-element hole set H. For distinct integers 14<=r<s<t define C=A union {r,s,t}, and G(C)={x in [0,1]: ||vx||>=1/14 for every v in C}. Among all such C, without any upper bound on r,s,t, the three smallest masses, each attained uniquely, are:

| rank | H | tails | exact mass |
|---:|---|---|---:|
|1|(3,4,10,12)|(17,19,20)|4309/255255|
|2|(3,4,10,12)|(17,19,50)|881857/48498450|
|3|(4,6,9,12)|(18,23,25)|604531/32232200|

There are exactly these three below 19/1000 and none equal to 19/1000 in the explicitly scanned bank. For the infinite unscanned part the lower bound is >=19/1000, so the top-three assertion does not require classifying equality at that threshold outside the bank. In particular every such C has mass at least 4309/255255, exceeding the AP-second threshold 426/35035 by 59/12495. The first-to-second gap is 3007/2309450; the second-to-third gap is 17874631/31233001800. Replacing weak inequalities by strict ones does not change these masses.

## Proof of finite reduction
For a finite union V of c disjoint positive-length intervals with mass M, the centered bad indicator b(u)=1_{||u||<1/14}-1/7 has a continuous periodic primitive with oscillation exactly 6/49. To see this, one period of the circular bad arc has length 1/7, with positive slope 6/7 and negative slope -1/7 on its complement; its rise is 6/49. Under scaling v, integration over any interval differs from length/7 by at most 6/(49v). Summation over components bounds the bad mass of one new tail by M/7+6c/(49v). This sharp oscillation, already used for the [two-tail comb](https://github.com/eliottcassidy2000/each-problem/commit/320b166ecf123814f274f2cde0d2cf031bfb0979), is smaller than the coarse tariff in S39.

For k distinct increasing remaining speeds with smallest at least R, the union bound proves

    new safe mass >= (1-k/7) M - (6c/49) sum_{i=0}^{k-1} 1/(R+i).

No independence between tails is assumed. Fix target Q, and define cut(V,k,L) as the least integer R>=L satisfying this displayed lower bound >=Q (return infinity if the limiting mass (1-k/7)M<=Q; for our nonempty positive-mass banks every computed cut is finite). For every hole set clip the nine base constraints exactly. Compute R=cut(V,3,14); all r>=R are certified. For every r=14,...,R-1 clip r and compute S=cut(V_r,2,r+1), certifying every s>=S. For every s=r+1,...,S-1 clip s and compute T=cut(V_rs,1,s+1); every t>=T is certified. Finally clip each t=s+1,...,T-1. This partitions all increasing triples into either a certified region or a literal finite candidate, without any promise that all three tails themselves lie below R. In particular it does not use the source's heuristic count binom(R-14,3) as an upper bound for the actual nested enumeration.

Exact counts (first nodes, second nodes, final clipping evaluations):
| Q | first | second | final | below Q | infinite-cut nodes |
|---|---:|---:|---:|---:|---:|
|426/35035|37065|561651|415344|0|0|
|17/1000|39906|690863|635475|1|0|
|19/1000|41175|755826|764523|3|0|

The first cutoff maximum at the AP-second threshold falls from the archived crude 308 to 131 (holes 4,5,6,13); for the 126 shell-full bases (holes disjoint from {1,2,4,8}), it falls from 239 to 102 (holes 3,5,6,13). Counts restricted to the shell-full subset of the universal tree, with the same cutoff rule, at Q=426/35035 are 6,407/89,899/54,830; at 17/1000, 6,846/107,891/78,526; at 19/1000, 7,033/116,545/91,508. The other 589 bases are actually checked as well, not discarded on the strength of the conjectural HYP-2661 gate. At 19/1000 the complete first-cut maximum is 152, attained at holes (3,4,10,12) and (4,6,10,12); shell-full max 111 at (3,5,6,13). All tested masses and cut comparisons use integers.

### Reproducible exact replay
Represent a set V by disjoint integer intervals [a,b] over common denominator D (endpoints alone do not contribute to Lebesgue mass). The following reference pseudocode uses exact integer and rational arithmetic:
```python
from fractions import Fraction as F
from itertools import combinations
from math import lcm

def clip(V,D,v):
    E = lcm(D,14*v); m = E//D; u = E//(14*v)
    B=[]
    for a,b in V:
        a,b = a*m,b*m
        for k in range(a//(14*u),b//(14*u)+1):
            lo,hi=max(a,(14*k+1)*u),min(b,(14*k+13)*u)
            if lo<hi: B.append((lo,hi))
    return B,E

def mass(V,D):
    return F(sum(b-a for a,b in V),D)

def cut(V,D,k,L,Q):
    M=mass(V,D); c=len(V); gap=F(7-k,7)*M-Q
    if gap<=0: return None
    def ok(r):
        return F(6*c,49)*sum(F(1,r+i) for i in range(k)) <= gap
    lo,hi=L,L
    while not ok(hi): hi*=2
    while lo<hi:
        mid=(lo+hi)//2
        if ok(mid): hi=mid
        else: lo=mid+1
    return lo

def check(Q):
    first=second=final=0; low=[]; equality=[]
    for H in combinations(range(1,14),4):
        V,D=[(0,1)],1
        for v in range(1,14):
            if v not in H: V,D=clip(V,D,v)
        R=cut(V,D,3,14,Q); assert R is not None
        for r in range(14,R):
            first+=1; B,E=clip(V,D,r)
            S=cut(B,E,2,r+1,Q); assert S is not None
            for s in range(r+1,S):
                second+=1; W,Fd=clip(B,E,s)
                T=cut(W,Fd,1,s+1,Q); assert T is not None
                for t in range(s+1,T):
                    final+=1; U,J=clip(W,Fd,t); mu=mass(U,J)
                    if mu<Q: low.append((mu,H,r,s,t))
                    if mu==Q: equality.append((mu,H,r,s,t))
    return first,second,final,sorted(low),equality
```
The exact integer-tick implementation of this recurrence produced the table and the three fractions. The data for Q=17/1000 already isolate the global minimum; Q=19/1000 gives the top three. All cut nodes are finite by the explicit tested gap, not an implicit unbounded search.

## Separate exact residual packet bound
For the other S39 note, let g_s(y)=G_0(y-s/7) with G_0 the primitive of 1_[0,1/7)-1/7. For each phase packet y and its signed endpoint counts n_s, project n by subtracting the QR (s=1,2,4) and NQR (s=3,5,6) class means, obtaining z_s summing to zero separately on each class. The intra-quadratic endpoint residual is sum_y sum_s z_s g_s(y). Each group with sum zero obeys

    |sum z_s g_s| <= (max g_s-min g_s)/2 * sum |z_s|.

This bound retains the exact phase-dependent kernel oscillation before summing and is sharp on abstract signed zero-sum class vectors. At y=j/7 all g_s are 0 if j=s mod7 or (7-((j-s) mod7))/49 otherwise. Between these knots each g_s is affine. Thus maximum QR and NQR ranges are both 6/49, attained at j=2 and j=6, respectively. The uniform class-L1 bound is 3/49 times the total class L1, strictly below the direct kernel sup 10/147 (read by subtracting class means at the same knots). Both constants are sharp in their respective abstract norms; we do not assert physical endpoint realization of the sharp abstract vectors. The resulting inequality is an endpoint tariff, not a proof that it is controlled by p1. The raw tax p1/3, 3p1/8 and global 2p1/5 have known subsequent archive counterexamples, so this transfer does not invoke any of them. Likewise the exact three-tail theorem is a restricted almost-consecutive family and not a general lonely runner result.

Independent replay using direct exact integer interval clipping agrees with all three threshold counts, the three ranked rows, and the Q=426/35035 shell-full counts. The known finite first-ranked row is credited to HYP-2663; the unrestricted height certification and next ranks are the extension.
