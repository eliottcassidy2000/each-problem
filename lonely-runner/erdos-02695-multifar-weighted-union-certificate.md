# KPS S3: whole-set weighted comb certificate, including the six-far stress core

Source: [KPS July 1 S3](https://github.com/eliottcassidy2000/math/commit/140365413694e807100bdc22213fe75ab472f22b). The source tests three AP-like cores, the spread two-far core, and worst sampled cores for 3–6 far speeds. Its widest-hole union bound fails in the sampled stress cases. Its finite exact pair sweeps do not establish arbitrary pair survival. Also the single-comb equality is a limit, not exact at finite W; the source's assertion of previously proved unrestricted smaller-runner conjectures is not needed here.

## Theorem (fixed named cores)
For each of the six cores below, EVERY choice of r=13−|C| distinct integer speeds >=183 has a common time with all 13 distances strictly greater than 1/14. In particular the archived hardest sampled six-far core is closed by a reweighted, first-moment certificate; no pair moments or singular-series sign assumption is required.

Let D(x)=1[||x||<1/14], d=1/7 and G(x)=integral_0^x D(u)du. Then F(x)=G(x)-dx is periodic with range 6/49: its slope is 6/7 on the danger interval of circular length 1/7 and −1/7 on the complementary arc. Therefore on ANY interval I, |integral_I D(Wt)dt−|I|/7|<=6/(49W), sharp. If a nonnegative weight f equals w_i on disjoint intervals I_i contained in the core-safe set and is zero elsewhere, put M=sum w_i |I_i|, K=sum w_i. For every W,
danger fraction <= 1/7+6K/(49WM).
If the sum of the r largest possible danger fractions is <1 then the union of the r danger combs cannot exhaust the positive measure. Strict clearance follows by avoiding finitely many endpoints. This works even for exact resonance, and provides a finite tail cutoff for fixed positive-measure cores and r<7. For a general fixed core and weights, W_min>6rK/[7(7−r)M] suffices. The sharp oscillation improves the old single-window threshold by 6/7.

## Exact finite/infinite bank
Unweighted, among W=183,...,cap the r largest danger fractions are compared with the uniform bound for W>cap. Use their maximum with that bound in each ordered slot. The following rounded-up sum bounds are rigorously certified by the integer replay:
- C=[1,2,3,4,5,6,7,8,9,10,11], r=2, cap=500; sum < 0.445.
- C=[1,26,74,94,122,130,161,172,174,176,177], r=2, cap=2472; sum < 0.464.
- C=[1,25,64,89,98,145,162,174,180,181], r=3, cap=3588; sum < 0.576.
- C=[1,21,124,133,137,173,175,176,181], r=4, cap=6088; sum < 0.724.
- C=[1,68,120,121,154,158,161,175], r=5, cap=10296; sum < 0.917.
For the last core, [1,83,131,149,163,170,175], r=6, the unweighted top-six sum exceeds 1 (1.02424). Instead keep the 174 intervals in [0,1/2] in increasing order and assign the following positive integer density weights:
```
8968,8275,9335,8418,6724,8968,10236,12745,9510,9903,8767,6619,4553,9082,10462,12180,10643,7185,10570,10538,10473,11573,8759,10625,11102,8042,13484,8013,12543,9732,9359,5284,14101,8164,10556,10090,8393,15087,8868,9513,9758,9123,7361,6180,10626,8968,9659,6615,9834,9662,11950,8263,10294,8098,9829,10451,13402,8370,7804,10556,10925,8857,10407,10373,10516,7841,10955,10177,9365,10499,11542,8263,10580,9990,10758,11786,9766,13648,6695,11634,9338,9995,13987,8839,9716,11397,5992,8995,11147,14511,8299,6940,10632,8772,15373,9934,11997,8263,11634,7300,14841,9887,9819,12215,6959,12372,11148,10167,10485,10384,8566,10547,6338,13644,8476,6625,9271,9794,6424,12745,9323,9758,8721,15373,6261,9758,14862,13402,9064,14161,11723,8518,9015,11846,7976,6763,13107,11759,9463,6463,9716,11283,8534,13644,10689,15373,6487,9737,9719,8618,12745,11601,13109,9074,11098,13750,7914,9256,10917,9147,9568,11634,10351,15373,9204,14178,8937,8018,10643,9927,13993,10654,12216,10832
```
A numerical multiplicative-weights search located these weights; validity is established entirely in exact integers below. For all W=183..9000 the largest weighted danger fraction is 79948008989457088/480007349052411661 at W=312 (<1/6). For W>=9001 the tail upper bound is 365493484753102156897/2326447926288100117279 (<1/6). Hence six arbitrary distinct (or even repeated) combs cannot cover this weighted core-safe set. No assertion about the other cores of size seven or the unrestricted LRC follows.

## Replay (Python, integer arithmetic)
```python
from math import lcm
from fractions import Fraction as Q
def core_arcs(C):
    L=lcm(*(14*v for v in C)); A=[(0,L)]
    for v in C:
        B=[((14*j+1)*(L//(14*v)),(14*j+13)*(L//(14*v))) for j in range(v)]
        R=[]; i=j=0
        while i<len(A) and j<len(B):
            a=max(A[i][0],B[j][0]); b=min(A[i][1],B[j][1])
            if a<b: R.append((a,b))
            if A[i][1]<B[j][1]: i+=1
            else: j+=1
        A=R
    return L,A
def verify(C,cap,r,bound,weights=None):
    L,A=core_arcs(C)
    if weights is not None:
        A=[(a,b) for a,b in A if 2*b<=L]
        assert len(A)==len(weights)
    else: weights=[1]*len(A)
    M=sum(w*(b-a) for (a,b),w in zip(A,weights)); K=sum(weights)
    def G(x,W):
        q,u=divmod(W*x,L)
        return 2*q*L+min(14*u,L)+max(0,14*u-13*L)
    top=[]
    for W in range(183,cap+1):
        N=sum(w*(G(b,W)-G(a,W)) for (a,b),w in zip(A,weights))
        top=sorted(top+[(Q(N,14*W*M),W)],reverse=True)[:r]
    tail=Q(1,7)+Q(6*K*L,49*(cap+1)*M)
    assert sum(max(x,tail) for x,_ in top)<bound
    return top,tail
verify([1,2,3,4,5,6,7,8,9,10,11],500,2,Q(445,1000))
verify([1,26,74,94,122,130,161,172,174,176,177],2472,2,Q(464,1000))
verify([1,25,64,89,98,145,162,174,180,181],3588,3,Q(576,1000))
verify([1,21,124,133,137,173,175,176,181],6088,4,Q(724,1000))
verify([1,68,120,121,154,158,161,175],10296,5,Q(917,1000))
w=[8968,8275,9335,8418,6724,8968,10236,12745,9510,9903,8767,6619,4553,9082,10462,12180,10643,7185,10570,10538,10473,11573,8759,10625,11102,8042,13484,8013,12543,9732,9359,5284,14101,8164,10556,10090,8393,15087,8868,9513,9758,9123,7361,6180,10626,8968,9659,6615,9834,9662,11950,8263,10294,8098,9829,10451,13402,8370,7804,10556,10925,8857,10407,10373,10516,7841,10955,10177,9365,10499,11542,8263,10580,9990,10758,11786,9766,13648,6695,11634,9338,9995,13987,8839,9716,11397,5992,8995,11147,14511,8299,6940,10632,8772,15373,9934,11997,8263,11634,7300,14841,9887,9819,12215,6959,12372,11148,10167,10485,10384,8566,10547,6338,13644,8476,6625,9271,9794,6424,12745,9323,9758,8721,15373,6261,9758,14862,13402,9064,14161,11723,8518,9015,11846,7976,6763,13107,11759,9463,6463,9716,11283,8534,13644,10689,15373,6487,9737,9719,8618,12745,11601,13109,9074,11098,13750,7914,9256,10917,9147,9568,11634,10351,15373,9204,14178,8937,8018,10643,9927,13993,10654,12216,10832]
top,tail=verify([1,83,131,149,163,170,175],9000,6,Q(1),w)
assert top[0]==(Q(79948008989457088,480007349052411661),312)
assert tail==Q(365493484753102156897,2326447926288100117279)
assert top[0][0]<Q(1,6) and tail<Q(1,6)
```

The comparison uses literal interval endpoints, not Fourier phase independence. In particular the weighted measure converts a family of constraints into a positive dual certificate: seek a common weight on core-safe cells so that every individual far column has cost below 1/r. It is a sufficient condition, not a necessary one for survival. The finite cutoff applies to the smallest far speed, not the largest. For multiple scales, one can freeze a slow far speed into the bounded core and repeat; global uniform bounds require an actual certificate on every residual core, not a claim that the random stress cores exhaust them.

Archive connections: [signed interval discrepancy](https://github.com/eliottcassidy2000/math/commit/719989a2cfe67dc98542f771a1811546816ddb8f), [dyadic blocker weighted cover decoder](https://github.com/eliottcassidy2000/math/commit/b963a6c9339503c252de3b26661b22330b27de5c), [localized two-resonance defect](https://github.com/eliottcassidy2000/math/commit/80613168d45c6ad32e1c1ce2b52ceb75856f245e). Each points toward preserving individual interval labels, using an explicit weight to certify cover impossibility, and keeping the localized residual rather than using independence as a surrogate. The [sharp Ferrers repair](https://github.com/eliottcassidy2000/proven-conjectures/commit/99dc8c1cafedc56cb2549ddb59c540ccd46c4f4e) is another finite boundary certificate: exact degree deficits force every chosen arc there; here weighted cost prevents choosing any r combs that exhaust the prescribed boundary measure. No logical implication between the tournament and LRC statements is asserted.
