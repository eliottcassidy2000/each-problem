# S146: sharp all-order safe-set reconstruction and exact AP/GW separating thresholds

Logical 2332, lap 50/5413. [Historical S146](https://github.com/eliottcassidy2000/math/blob/a469eb6c57df7c28ae607b3c47facfacf496b085/07-reflections/lrc14-haar-baire-taut-boundary-finite-check-codex-s146.md) reports identical boundary-owner skeletons for AP and GW, and asks whether hidden transfers can be reconstructed rather than counted. The prior verified S51 single-swap result in the rotation ledger is a separate theorem, linked below. This session takes a different all-order inverse problem: how far down in threshold must an observer look to guarantee recovering any bounded speed set?

## Sharp one-threshold, one-bit-per-site inverse

For integer B>=2, let V be any subset of [1,B] (empty set has entire safe circle by convention). Define the *closed* safe set S_delta(V)={t mod1 : ||vt||>=delta for every v in V}. For any 0<delta<=1/B, the following B **fixed named time probes** recover V exactly:

    t_q = 1/q + delta/(2q),   if 1<=q<=B/2;
          1/q,               if B/2<q<=B.

Specifically t_q belongs to S_delta(V) iff q is absent from V. Proof: in the first case speed q gives norm delta/2<delta. If v is a different multiple kq, k>=2, the norm is k delta/2 (<=1/(2q)<=1/2), hence >=delta. If q does not divide v, original distance at 1/q is >=1/q and the extra perturbation has size v delta/(2q)<=1/(2q), leaving norm at least 1/(2q)>=1/B>=delta. In the second case no other v<=B is divisible by q, and every other v gives norm at least 1/q>=1/B, whereas q gives zero. This defines the exact inverse from B binary safe-set memberships, independent of the number of speeds and with no knowledge of their actual values. At delta=1/B the probes are rational of denominator at most B², namely (2B+1)/(2Bq) or 1/q.

For the strict safe set the same result holds for delta<1/B, by increasing the shifted time slightly from 1/q+delta/(2q), uniformly enough to make all other multiples' norms strictly greater than delta and small enough that the q-runner still fails; the nonmultiples have positive slack because delta<1/B. The closed version includes the exact endpoint.

This threshold is **sharp universally**. For delta>1/B, V={1,...,B−1} and W={1,...,B} have empty closed safe sets. Indeed the first B points 0,t,...,(B−1)t on the circle cannot be mutually separated by more than 1/B; their index differences give V, and V⊂W. The lower bound B bits is information-theoretic for 2^B choices, or 2^B−1 nonempty choices. Thus the bank simultaneously attains the sharp universal threshold and minimal worst-case binary read count. This is a reconstruction theorem when B is supplied, not an existence theorem at delta=1/(|V|+1) for unbounded B.

An independent broader inverse from the full function f_V(t)=min ||vt|| is immediate: near 1/v each v in V uniquely realizes f_V, since nonmultiples are bounded away from zero and higher multiples have larger absolute slopes. Every speed occurs as an absolute slope, and no other slopes arise. This makes the full function lossless even without a known height bound.

## AP/GW: first separation below the tight face

Let A={1,...,13}, G=A\{12}∪{24}. S145 proved equality of their small-phase response. We now obtain exact unshifted directional ceilings:

    sup { f_G(t) : f_G(t)>f_A(t) } = 2/29,
    sup { f_A(t) : f_A(t)>f_G(t) } = 1/17.

First is attained at t=12/29,17/29: f_G=2/29, f_A=1/29. The second is only approached from one side at t=5/17,12/17, where the functions agree at 1/17. Consequently the closed safe sets coincide for every delta>2/29 (including 1/14); at delta=2/29 the GW set first gains the two closed points. The strict sets still coincide at delta=2/29. For all 1/17<=delta<2/29, the AP closed safe set is a proper subset of the GW closed safe set: the two t=12/29,17/29 have AP value 1/29. Below 1/17 there are AP-exclusive fronts arbitrarily close to the threshold.

Proof by complete rational breakpoint fence: both f functions are minima of affine pieces ±v t+c with integer c. All their folds, slope-owner intersections, and mutual crossings are in F_48 (max v=24). Between consecutive Farey fractions both functions and their difference are affine, so a midpoint sign determines the whole open cell. Include its two endpoint function values even if their difference is zero there. This last precaution makes 1/17 a *supremum*, rather than the erroneous 2/41 obtained by inspecting only vertices with strict difference. F_48 has 713 points, 712 cells; 22 cells with AP>GW and 24 with GW>AP. The maximum and next distinct endpoint values on these cells are respectively 1/17 and 1/19, 2/29 and 3/46. Exact replay below computes these.

Moreover the directional exclusive Haar opening laws are exactly linear for 0<h<=1/1000:

    μ(S_{2/29−h}(G) \ S_{2/29−h}(A)) = (29/60)h,
    μ(S_{1/17−h}(A) \ S_{1/17−h}(G)) = (17/84)h.

For GW the two peaks have positive binder 5 and negative binder 24 at 12/29 (opposite at its mirror), so each grows by h(1/5+1/24); AP stays strictly below, since its local value at the peak 1/29 and slope <=13 give a margin throughout the small piece. For AP at 5/17 the left branch has slope7, the right slope−10, while GW has additional left slope24 there. Thus exactly h/7−h/24 is AP-exclusive on the left and nothing on the right; reflection doubles it. The second-highest endpoint bounds guarantee no other cells participate in these respective windows, which proves exactness. This is a real separating test, not a claim that new tight rows are automatically excluded.

## Replay (Python)

```python
from fractions import Fraction as F
from math import gcd
def norm(v,t):
    r=v*t%1
    return min(r,1-r)
# Each site probe has exactly one blocker.
count=0
for B in range(2,81):
    for q in range(1,B+1):
        t=F(2*B+1,2*B*q) if 2*q<=B else F(1,q)
        for v in range(1,B+1):
            assert (norm(v,t)<F(1,B))==(v==q)
            count+=1
assert count==173879
A=list(range(1,14));G=[24 if v==12 else v for v in A]
def f(V,t):return min(norm(v,t) for v in V)
P=sorted({F(p,q) for q in range(1,49) for p in range(q+1)})
assert len(P)==713
cells=[0,0]; values=[set(),set()]
for a,b in zip(P,P[1:]):
    t=(a+b)/2; x,y=f(A,t),f(G,t)
    if x==y:continue
    k=int(y>x);V=(A,G)[k]
    cells[k]+=1;values[k].update((f(V,a),f(V,b)))
assert cells==[22,24]
assert [sorted(v,reverse=True)[:2] for v in values]==[[F(1,17),F(1,19)],[F(2,29),F(3,46)]]
def safe(V,d):
    S=[(F(0),F(1))]
    for v in V:
        T=[]
        for j in range(v):
            L,R=(j+d)/v,(j+1-d)/v
            for a,b in S:
                c,e=max(a,L),min(b,R)
                if c<=e:T.append((c,e))
        S=T
    return S
def measure(S):return sum(b-a for a,b in S)
def overlap(S,T):
    return sum(max(F(0),min(b,d)-max(a,c)) for a,b in S for c,d in T)
for j in range(1,101):
    h=F(j,100000)
    for peak,rate,k in ((F(1,17),F(17,84),0),(F(2,29),F(29,60),1)):
        SA,SG=safe(A,peak-h),safe(G,peak-h)
        assert measure((SA,SG)[k])-overlap(SA,SG)==rate*h
```

173,879 direct probe blocker tests, 712 rational cells, 200 exact exclusive-area checks.

## Three historical mechanisms and peer link

* [Hamilton-support orientation reconstruction](https://github.com/eliottcassidy2000/math/blob/1b61c5c884a290d83e6271fad144cdfe669252a4/05-knowledge/results/growing_sieve_path_20261026/README.md): absent arcs are forced by named one-vertex cuts, not by the number of path words. Here every site speed has a physically named singleton-blocking probe, even when a high-threshold support has hidden its existence.
* [Apex-7 floor Lean certificate](https://github.com/eliottcassidy2000/math/blob/4c3c590d7c6ac95331deaeb7f1a1027f24ed97dc/04-computation/lean/TournamentH7/TournamentH7/LRCApex7Floor.lean) isolates the exact obstruction v divisible by14 at denominator14. The first branch of the present dictionary perturbs 1/q just enough to isolate the primitive q from its multiples, reversing this old ambiguity.
* [S51 all-height single-swap rigidity](https://github.com/eliottcassidy2000/each-problem/commit/bbe5f6863f2ad6152b11663f0ffd9a7ee648cd3d): prior chronological lap already closes true one-removal tightness at arbitrary heights. This inverse does not repeat that classification: even arbitrary subsets of [1,B] are decoded at a lower universal threshold, and the two named tight rows are separated at their exact directional ceilings.
* Peer [S62–63 twisted pair phase-rank follow-up](https://github.com/eliottcassidy2000/each-problem/commit/0d7ddf630993329e09dec3cac40447ff61598c07) correctly answers our S145 same-orbit question: the full integer-speed orbit permits only a global time shift, with rank([C;L])−rank(C) accessible contrast directions for a *relaxed* relation bank. Thus lower-threshold reads are a genuine unshifted observation, unlike phase noise which changes the orbit. A low-threshold inverse does not by itself force a high-threshold contact.

No full classification of unbounded multi-swap residuals or general LRC is asserted.
