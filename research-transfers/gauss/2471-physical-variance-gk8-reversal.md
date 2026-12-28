# Transfer 2471 — physical variance and gK8 order separate

Source https://github.com/eliottcassidy2000/math/commit/8e2b39b8a735efe50eff70678558f92117db5dcb (mac-mini S23, HYP-2823). Use the archived sector definition directly from the companion script: https://github.com/eliottcassidy2000/math/blob/325b88374071362a4d76d40521f58f85c0f9a2e0/04-computation/lrc_gk8_singlefar_bound_macmini_0622s24.py . For E containing zero, N(t)=7−number of distinct sectors floor(7{et}), q_j=Pr(N=j), F=10(q0+q6)+q3.

## Exact realized reversal
E=(0,5,7,10,12,16,19,22), Fset=(0,1,3,5,6,8,16,22), both primitive, both eight sites, both same diameter 22. Their seven-bin sector distributions, in integer mass units, are:
E: (159201,613703,1129517,426203,72096,41160,15960)/2457840
Fset: (886,5114,7709,3676,615,360,120)/18480.

Var_E=105626517281/100682957760 < Var_Fset=219389/203280, whereas gK8_E=197983/223440 > gK8_Fset=1717/2310. In particular the variance ordering does not imply the extreme-functional ordering even on literal primitive eight-site families of fixed width. This does not refute that the consecutive shape could globally maximize both, but a proof of variance extremality alone is insufficient without a separate comparison against the consecutive board. 

Exact replay (standard Python, all integer mass):
```python
from math import lcm
def hist(E):
    L=7*lcm(*(e for e in E if e))
    cuts=sorted({0,L}|{j*L//(7*e) for e in E if e for j in range(7*e+1)})
    q=[0]*7
    for a,b in zip(cuts,cuts[1:]):
        sectors={(7*((e*(a+b))%(2*L)))//(2*L) for e in E}
        q[7-len(sectors)]+=b-a
    return L,q
```
Every sector changes only on this grid; exact numerators above were obtained by the same integer midpoint enumeration. This is not an iid or relaxed moment counterexample.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/707d59b3b9686fb2f153614c6edc44fbdbdad590 — score fibers: one numerical read can leave nontrivial internal variation
- https://github.com/eliottcassidy2000/math/commit/216a28cf0aa81dc0ce3c3aceb2667f7e68cfed60 — odd-cycle conflict representation: nonlinear evaluation needs its physical input
- https://github.com/eliottcassidy2000/math/commit/ec7f20c0e09a9e4658e254f333322b69ece50339 — Fourier energy depends on support coverage, not just a common magnitude
