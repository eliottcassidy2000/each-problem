# Riemann archive rotation 46 — S249: constant-operation first-window minimax and exact all-height packed conductor

Source [klein S249 / THM-697](https://github.com/eliottcassidy2000/math/commit/a71d3a67e2dc81694208b9c54b987e72b28cc3c9), frozen index3610. Its actual LRCFirstWindowWitness.lean fixes cluster phase 6/7 and places small speeds in their first no-wrap window, giving packed range D=max E ≲10pmin. We optimize the cluster phase instead of freezing it and solve the entire first-window branch exactly. This extends to the sharp packed threshold D<12pmin, with exact residue-wise last-failure height, and a constant-operation chart maximizing the margin at any actual V. No new Lean build or global proof.

## 1. Exact first-window feasibility, not a fixed 6/7 phase

Let P be positive low speeds with min m,max M, and let the actual top cluster be {V−e:e∈E}, V>D=max E>=0, with 0∈E (otherwise recenter V at the max speed). Fix h=1/14 and t in the small first window (l,u)=(1/(14m),13/(14M)). We require all cluster phases lie in the SAME strip j+(h,1−h), j integer. Since e=0,D occur, this is precisely
    j+h < (V-D)t,    Vt < j+1-h.
For all intervening e, convexity gives both inequalities. This construction cannot see a chart in which different cluster members use different integer strips; we explicitly restrict to the common strip.

Set T=min(u,6/(7D)) (omit the second restriction for D=0). There is a strict witness in this chart iff T>l and
    floor(Vl−13/14)+1 < (V−D)T−1/14.
Proof: introduce beta=Vt−j, with constraints l<t<T, h+Dt<beta<1−h. The feasible open trapezoid is connected and nonempty exactly when T>l; the image under j=Vt−beta is the entire open interval (Vl−1+h,(V−D)T−h) since V>D and the two linear extrema are approached at opposite ends. Integer hit iff the displayed test. Alternatively solve the original inequalities directly. Recover j=floor(Vl−13/14)+1 and take midpoint of
    max(l,(j+1/14)/(V−D)) < t < min(u,(j+13/14)/V).
Thus explicit rational witness, only the two extreme small speeds and the two extreme cluster speeds needed. Test handles the physical V directly without huge spacing assumption.

In particular the LIMIT first-window condition is exactly M<13m and D<12m. Both are necessary even at finite V because t>l and endpoint spread D t<6/7; for D<12m and M<13m every sufficiently large V succeeds. This upgrades the fixed 6/7 phase's limit D<11m to the mathematically sharp packed threshold of this common-strip route. Not a claim that D>=12m cannot be solved through other strips or other core windows.

## 2. Exact last failure in every residue class

When T>l, write V=14m*k+r (0<=r<14m), j0=floor(r/(14m)−13/14)+1. Then first-window failure iff
    k*(14m*T−1) <= j0+1/14−(r−D)*T.
With positive coefficient, the last failing k per residue is the floor of the right side divided by 14m*T−1. Discard values V<=D as not physical. This exact conductor takes only 14m evaluations, no block search. It gives the actual last failure rather than the sufficient continuous length bound V>(D*T+1/7)/(T-l). For top blocks m=9 and10, M=13:

    m  D       last V failing common-strip chart
    9  7           8
    9  90        622
    9  98       1135
    9  99       1377
    9  107     13473
    10 8           9
    10 100       691
    10 109      1262
    10 110      1530
    10 119     16650

Thus both formerly packed top-block obstruction cores from [S248 continuation](https://github.com/eliottcassidy2000/each-problem/commit/bb0e72122b66781d1f425a2747608d0f03270c35) have a completely explicit exact first-window prescription for every D below 12m, not just the contiguous apex. When D≥12m no common-strip witness in that window exists, irrespective of V. For m<=M<=13 and D<12m with M<13m, global last-failure maximum across these endpoint parameters is 28197, attained m=M=13,D=155. All bigger admissible V succeed. This maximum concerns only the specified chart (a witness may exist elsewhere below the cutoff).

## 3. Best actual margin in this chart: four affine caps, two integer candidates

For arbitrary radius h≥0, first no-wrap small phases and common top strip j give the four inequalities
    h <= m t <= M t <= 1−h,    j+h <= (V−D)t <= Vt <= j+1−h.
(When m<M and D>0 the inner ordering follows for t≥0.) Equivalently max(h/m,(j+h)/(V-D))<=min((1-h)/M,(j+1-h)/V). Pairwise lower/upper comparison yields EXACT best margin for fixed j>=0:
    H_j = min(
       m/(m+M),
       m(j+1)/(V+m),
       (V−D−Mj)/(V−D+M),
       (V−D−Dj)/(2V−D)
    ).
If H_j>0 its interval gives optimizer, not merely a feasibility test. All speeds in intermediate labels are redundant within the chart. The j=0 cell always has positive margin for V>D, so optimizing j never selects a negative-margin cell.

The second expression is increasing in j; the remaining three are nonincreasing. Let A(j)=a*j+b=m(j+1)/(V+m), and G(j)=min of the other three affine functions g_s(j)=c_s*j+d_s. The continuous crossing is
    j_star = max(0, min_s (d_s−b)/(a−c_s)).
Before j_star H=A increasing, after H=G nonincreasing. Thus exactly the two integers floor(j_star),ceil(j_star) suffice for maximum H over all integer j>=0. No scan with V; rational operations only. Reconstruct t as midpoint of its maximizing interval. This gives a constant-operation *physical* certificate even at finite heights. With h>1/14 consume the optimal scaler S248 to provide SafeIvStrict data.

Example: source demo m9,M13,V10000,D7. The old fixed phase witness was 559/70000. Our exact common-strip best is **7193/19993 at t=801/19993**, j=400, far above 1/14. This is a maximizing time only within the stated chart; no claim about global max outside it. At the last-failure successors V13474 (D107,m9) and V16651 (D119,m10), exact tiny positive slack is respectively H=1918/26841 and2371/33183, found with two integer candidates. These finite extreme cases stress the conductor and rounding.

Limit margin is exactly
    H_infty = min(m/(m+M), m/(2m+D)).
Indeed beta can range independently, best centered top phase gives (1−Dt)/2; max_t min(mt,1−Mt,(1−Dt)/2) is the intersection formula. Round a continuous optimum (t0,beta0) by choosing j nearest Vt0−beta0, then t=(j+beta0)/V changes by at most 1/(2V), so loss in each labeled margin is <=max(M,D)/(2V). For large V this lies in physical chart. This establishes convergence directly, not a heuristic iid assumption. At threshold1/14 the exact condition H_infty>1/14 agrees with M<13m,D<12m above. This is a compact alternative to the continuum positive-area route for the packed common-strip branch.

## 4. Replay

3,000 seeded rational minimax tests agree with direct scan of every potentially positive j and actual min of four physical margins. All 5,448 endpoint triples (m,M,D) with m<=M<=13, M<13m and D<12m checked at exact last failure and its first succeeding height; maximum 28197. Reproduce:

```python
from fractions import Fraction as F
from random import Random
R=Random(249)
def opt(m,M,V,D):
    A=(F(m,V+m),F(m,V+m))
    gs=[(F(0),F(m,m+M)),(-F(M,V-D+M),F(V-D,V-D+M)),
        (-F(D,2*V-D),F(V-D,2*V-D))]
    root=max(F(0),min((b-A[1])/(A[0]-s) for s,b in gs))
    cand={root//1,-(-root//1)}
    h,j=max((min([A[0]*j+A[1]]+[s*j+b for s,b in gs]),j) for j in cand)
    l=max(h/m,(j+h)/(V-D));u=min((1-h)/M,(j+1-h)/V)
    return h,j,(l+u)/2
def direct(m,M,V,D):
    return max(min(F(m,m+M),F(m*(j+1),V+m),F(V-D-M*j,V-D+M),
                   F(V-D-D*j,2*V-D)) for j in range(V//M+2))
def last(m,M,D):
    l=F(1,14*m);u=F(13,14*M);T=min(u,F(6,7*D)) if D else u
    if T<=l:return None
    best=0
    for r in range(14*m):
        j0=(F(r,14*m)-F(13,14))//1+1
        k=(j0+F(1,14)-(r-D)*T)//(14*m*T-1)
        V=14*m*k+r
        if V>D:best=max(best,V)
    return best
for _ in range(3000):
    m=R.randrange(1,14);M=R.randrange(m,14)
    D=R.randrange(0,190);V=R.randrange(D+1,D+501)
    h,j,x=opt(m,M,V,D)
    assert h==direct(m,M,V,D)
    assert h==min(m*x,1-M*x,(V-D)*x-j,j+1-V*x)
maxlast=count=0
for m in range(1,14):
 for M in range(m,14):
    if M>=13*m:continue
    for D in range(12*m):
        L=last(m,M,D)
        if L:
            assert opt(m,M,L,D)[0]<=F(1,14)
            assert opt(m,M,L+1,D)[0]>F(1,14)
        maxlast=max(maxlast,L);count+=1
print(count,maxlast,opt(9,13,10000,7))
```

## 5. Three new archive roots and peer links

* [Common physical words near guard capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md): feasible near-capacity masks need the same physical slot, not independent maxima. Here all extreme speeds reduce to four affine inequalities on the SAME j. Does a comparable one-variable envelope survive when two rational-ray clusters are attached with a shared digit (S247)?
* [Connected periodic bad cover -> nested two-window recurrence](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/interval-conductor-to-two-window-prefix-recurrence.md): physical occurrence windows, not raw period count, set the conductor. Here the lower/upper extremal endpoints yield an exact integer-hit test and then floor recurrence across a height residue. Can the first-hit boundary method be decomposed into finitely many such envelope branches for spread offsets?
* [Fano minimax / Artin two-harmonic window](https://github.com/eliottcassidy2000/numerology/blob/main/7/20261221-fano-minimax-and-artin-harmonic-window.md): the archive Fano difference-set response saves 2pi/21, while the source's first-window phase 6/7 leaves a width tax of 1/14. We can choose an optimal phase instead of locking it to seven, just as choosing the actual response matters. These are different analytic objectives; no Artin holomorphy claim.

Peer [Klein S302 divisor-complete entire component obstruction](https://github.com/eliottcassidy2000/each-problem/commit/69ff8cdc0850d59adbb706466d5527f9246e2782) shows why a local no-hit result must never be confused with failure over the entire orbit. Our D>=12m obstruction is explicitly a common-strip/first-window result; the other windows and wrapped strips still matter. [Neményi S148 Pell local plateau endpoints](https://github.com/eliottcassidy2000/each-problem/commit/9059a58dd9ff822592f7a98813a9f36f8931b056) similarly localizes a plateau by actual adjacent uncancelled births. The same geometric rule "read the two bounding walls" here yields exact rational conductor, not a Pell or Collatz convergence proof.

Status: exact first-window common-strip feasibility, all-height cutoff for packed offsets and optimal two-candidate margin compiler. General spread clusters, shape-coverage audit, and full LRC remain open.
