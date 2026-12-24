# KPS S31aq: exact eventual moment dual ladder for every odd sector count

Source [S31aq](https://github.com/eliottcassidy2000/math/blob/55a4a2a3612c26971d28bead7545d0fa4d7e218e/agents/broadcast/MSG-1373-from-kind-pasteur-2026-06-28-kps-s31aq-the-route-sharpened.md) proposes a cyclotomic apex moment-order ladder d=(p+1)/2, reflecting the centered variable by u→-u. Previous [all-depth seven-sector result](https://github.com/eliottcassidy2000/each-problem/commit/f3851035b83ee75abb8bfe7f4586b146e50a73d0) gives an asymmetric quartic optimal on independent digits. We generalize the moment dual to every odd sector count, every moment order, and prove exact dominance thresholds for the archived apex orders. There is no primality requirement.

## Actual independent digit family

Take p=2m+1 odd >=3, M=p-1, E_D={0,1,p,...,p^(D-1)}. Uniform phase gives D independent base-p digits, so the number t of missing nonanchor sectors has probabilities
 q_t=C(M,t) sum_i (-1)^i C(M-t,i)((p-t-i)/p)^D.
For each t, as D→infinity,
 q_t ~ C(M,t) ((p-t)/p)^D.
In particular q_j/q_t→infinity when j<t. This precise hierarchy permits an eventual contact interpolation theorem.

## Full moments: every degree d=1..M

U_d=max mass at 0 among laws on {0,...,M} matching moments through d. A majorant polynomial g_d is
```
d even: g_d(t)=product_(i=1)^d (1-t/i)
d odd:  g_d(t)=(1-t/M)*product_(i=1)^(d-1)(1-t/i).
```
It equals one at zero, zero at its displayed integer roots, and nonnegative on the entire integer grid: beyond the consecutive roots there are an even number of negative factors and the optional terminal factor is nonnegative. Hence U_d<=E g_d. Contact levels J are {0,1,...,d} if d even, or {0,1,...,d-1,M} if d odd. Transport every omitted mass q_t to the contacts by the unique degree-d Lagrange weights L_j(t)=product_(i in J minus j)(t-i)/(j-i). The resulting law preserves every moment through d, and at each contact j except a terminal M, any negative contribution comes only from indices t>j. Exponential dominance q_j>>q_t makes those coordinates positive for all D sufficiently large. At a terminal M, L_M(t)>0 for all omitted t, so no negative contribution occurs. Thus the resulting law is nonnegative eventually and attains the dual by equality on contacts. Conversely whenever a transported coordinate is negative no law supported on contacts can be feasible, by uniqueness of Vandermonde interpolation; hence the particular dual is not optimal. This is an exact feasibility criterion, not just sufficient.

The leading asymptotic excess for d<M is
```
d even: U_d-q0 ~ q_(d+1)
d odd:  U_d-q0 ~ (1-d/M) q_d .
```
The smallest omitted level supplies the leading term. At d=M the full histogram is determined, U_d=q0 exactly.

## Even-only fold: exact eventually, different scale

Let u=t-m and keep only powers u^(2i), i<=r=floor(d/2). The merged pair masses indexed j=0..m are A_j=q_j+q_(M-j) for j<m and A_m=q_m. In decreasing variables y_j=(m-j)^2, the objective max q0 equals max A0, since all pair mass may be assigned to t=0 within the outer pair. Apply the same contact logic to j:
* r even: contact j=0..r.
* r odd: contact j=0..r-1,m.
Majorant in y is the product over positive-index contacts i of (y-y_i)/(y_0-y_i). Signs are nonnegative at every omitted y_j because y decreases with j; an optional terminal y_m=0 replaces one of the negative factors. For all sufficiently large D the transported A-j law is nonnegative by the same hierarchy, so the dual is sharp. If r=m, exact merged histogram gives U_even=A0=q0+q_M. If 1<=r<m, its excess over q0 decays at scale q_(r+1) for even r or q_r for odd r, with constant equal to the displayed polynomial evaluated at that first omitted level. The q_M contribution is exponentially smaller. Thus on this physical family a reflected fold generally loses an asymptotic exponential scale compared with the full moment dual, despite reducing degree exactly by two. The probabilities are not a symmetric law and no cyclotomic field computation fixes this deficit.

These formulas work for every odd p, including composite p; analogous full-moment proof works for any integer sector count p>=2. The degree ceiling is a chosen moment constraint, not an obstruction from a cyclotomic field degree.

## Certified final stabilization depths at archived apex d=(p+1)/2

For p=3,5,7,11,13,17,19, we checked d=m+1, full and folded. The first D>=M from which the displayed dual is optimal forever:
```
p    d   full   even-only
3    2     2        2
5    3     4        4
7    4     6        7
11   6    11       15
13   7    15       22
17   9    21       31
19  10    23       34
```
These are *final* thresholds (not assumed monotonic below them), with exact Lagrange feasibility on every prefix and a dominance tail inequality. At p7 d4, the full dual agrees with peer's all-depth independent-kernel result; the even-only contact pair differs from the archived symmetric quartic. Exact finite certificate data (dom=first use of simple dominance bound, lastFailure exact prefix):
```json
[
 {
  "p": 3,
  "d": 2,
  "even": false,
  "anchor": [
   0,
   1,
   2
  ],
  "dom": 2,
  "lastFailure": null,
  "firstStable": 2
 },
 {
  "p": 3,
  "d": 2,
  "even": true,
  "anchor": [
   0,
   1
  ],
  "dom": 2,
  "lastFailure": null,
  "firstStable": 2
 },
 {
  "p": 5,
  "d": 3,
  "even": false,
  "anchor": [
   0,
   1,
   2,
   4
  ],
  "dom": 5,
  "lastFailure": null,
  "firstStable": 4
 },
 {
  "p": 5,
  "d": 3,
  "even": true,
  "anchor": [
   0,
   2
  ],
  "dom": 4,
  "lastFailure": null,
  "firstStable": 4
 },
 {
  "p": 7,
  "d": 4,
  "even": false,
  "anchor": [
   0,
   1,
   2,
   3,
   4
  ],
  "dom": 9,
  "lastFailure": null,
  "firstStable": 6
 },
 {
  "p": 7,
  "d": 4,
  "even": true,
  "anchor": [
   0,
   1,
   2
  ],
  "dom": 10,
  "lastFailure": 6,
  "firstStable": 7
 },
 {
  "p": 11,
  "d": 6,
  "even": false,
  "anchor": [
   0,
   1,
   2,
   3,
   4,
   5,
   6
  ],
  "dom": 21,
  "lastFailure": 10,
  "firstStable": 11
 },
 {
  "p": 11,
  "d": 6,
  "even": true,
  "anchor": [
   0,
   1,
   2,
   5
  ],
  "dom": 22,
  "lastFailure": 14,
  "firstStable": 15
 },
 {
  "p": 13,
  "d": 7,
  "even": false,
  "anchor": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   12
  ],
  "dom": 28,
  "lastFailure": 14,
  "firstStable": 15
 },
 {
  "p": 13,
  "d": 7,
  "even": true,
  "anchor": [
   0,
   1,
   2,
   6
  ],
  "dom": 30,
  "lastFailure": 21,
  "firstStable": 22
 },
 {
  "p": 17,
  "d": 9,
  "even": false,
  "anchor": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   16
  ],
  "dom": 42,
  "lastFailure": 20,
  "firstStable": 21
 },
 {
  "p": 17,
  "d": 9,
  "even": true,
  "anchor": [
   0,
   1,
   2,
   3,
   4
  ],
  "dom": 43,
  "lastFailure": 30,
  "firstStable": 31
 },
 {
  "p": 19,
  "d": 10,
  "even": false,
  "anchor": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10
  ],
  "dom": 50,
  "lastFailure": 22,
  "firstStable": 23
 },
 {
  "p": 19,
  "d": 10,
  "even": true,
  "anchor": [
   0,
   1,
   2,
   3,
   4,
   9
  ],
  "dom": 50,
  "lastFailure": 33,
  "firstStable": 34
 }
]
```

Tail certification: conditional on a fixed j-subset remaining unhit, union bound on an additional unhit sector gives
 h_j=p^D q_j >= C(M,j)[(p-j)^D-(M-j)(p-j-1)^D],
 h_t <= C(M,t)(p-t)^D.
For folded A_j the same lower bound applies and upper bound doubles the binomial constant for t<m. Restrict to negative L_j(t). Verify the lower bound plus those negative weights times upper bounds is nonnegative at D0. Divide by (p-j)^D; the lower expression is nondecreasing with D, as every subtracted ratio is in [0,1) (all negatively weighted t>j). Hence the inequality persists on the entire tail. Finite prefix evaluated with exact rational weights.

Standalone short replay:
```python
from math import comb
from fractions import Fraction as F
def hist(p,D):
    M=p-1
    return [comb(M,t)*sum((-1)**i*comb(M-t,i)*(p-t-i)**D for i in range(p-t)) for t in range(p)]
def audit(p,d,even):
    m=(p-1)//2;M=p-1;s=d//2 if even else d;end=m if even else M
    J=list(range(s+1)) if s%2==0 else list(range(s))+[end]
    T=[t for t in range(end+1) if t not in J]
    y=lambda t:(m-t)**2 if even else t
    def L(j,t):
        w=F(1)
        for i in J:
            if i!=j:w*=F(y(t)-y(i),y(j)-y(i))
        return w
    W={(j,t):L(j,t) for j in J for t in T}
    def feasible(D):
        h=hist(p,D)
        if even:h=[h[j]+(h[M-j] if j<m else 0) for j in range(m+1)]
        return all(h[j]+sum(W[j,t]*h[t] for t in T)>=0 for j in J)
    def dominant(D):
        for j in J:
            neg=[t for t in T if W[j,t]<0]
            if not neg:continue
            assert all(t>j for t in neg)
            low=comb(M,j)*((p-j)**D-(M-j)*(p-j-1)**D)
            if low+sum(W[j,t]*comb(M,t)*(2 if even and t<m else 1)*(p-t)**D for t in neg)<0:
                return False
        return True
    D=M
    while not dominant(D):D+=1
    fail=[h for h in range(M,D) if not feasible(h)]
    return D,(max(fail)+1 if fail else M)
for p in (3,5,7,11,13,17,19):
    d=(p+1)//2
    print(p,d,audit(p,d,False),audit(p,d,True))
```

The actual bridge is a finite-grid positivity and interpolation lemma plus a physical independent digit large-depth hierarchy. No proof of general coverage extremality, cyclotomic recursion, or larger-runner LRC follows.
