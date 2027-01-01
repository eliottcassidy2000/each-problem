# KPS S19: exact common finite optimizer and runner-up gaps for cover and plateau

The [actual S19 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1166-from-kind-pasteur-2026-06-20-kps-s19-lrc14-finite-half-p.md) and its [output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc14_finite_half_span14_kps.out) verify the finite half for k=8..12. Independent exact integer replay extends the full finite primitive census to k=7..15 and resolves the exact first gap of BOTH the full cover p0 and the one-extra-clock iid plateau Phi=p0+p1/7.

Use primitive anchored E⊆{0,...,14}, |E|=k, containing 0. The same UNIQUE E maximizes both p0 and Phi in every size 7..15. At k=12,13,14 it is not consecutive; the named omitted clocks matter.

|k|primitive sets|unique maximizer of both|p0|max−runner-up p0|Phi|max−runner-up Phi|
|---|---:|---|---:|---:|---:|---:|
|7|2996|0,1,2,3,4,5,6|31/210|1/40|289/1470|13/392|
|8|3431|0,1,2,3,4,5,6,7|481/1470|3/56|621/1715|52/1029|
|9|3003|0,1,2,3,4,5,6,7,8|2447/5880|71/5880|1229/2744|391/41160|
|10|2002|0,1,2,3,4,5,6,7,8,9|8899/17640|187/17640|65599/123480|1051/123480|
|11|1001|0,1,2,3,4,5,6,7,8,9,10|3419/5880|41/2940|14873/24696|116/15435|
|12|364|0,1,2,3,4,5,6,7,8,9,10,12|11381/17640|11/2940|27247/41160|89/61740|
|13|91|0,1,2,3,4,5,6,7,8,9,10,12,14|12023/17640|121/76440|17221/24696|17/6552|
|14|14|0,1,2,3,4,5,6,7,8,9,10,12,13,14|20344/28665|5/10296|193477/267540|16859/17657640|
|15|1|0,1,2,3,4,5,6,7,8,9,10,11,12,13,14|61211/84084|—|435199/588588|—|

The 449 actual rational wall endpoints can all be placed on denominator D=7*lcm(1,...,14)=2522520. Each open cell has constant six-bit covered-sector mask; exact numerator counts use positive integer cell widths. The plateau numerator is 7p0_numerator+p1_numerator at denominator 7D. One shared grid gives every row and also identifies distinct maxima and all runner-up gaps. The original reported cover maxima and the Q(k−1) values match exactly; its margin is cap minus plateau at preceding size, not cap minus the maximum p0 at the same size. In particular this is NOT a global plateau maximality proof, and neither finite extremal ranking nor gap says that a far element preserves the optimum. The [new single-far gK8 result](https://github.com/eliottcassidy2000/each-problem/commit/2b5f760fd336fbdf57d0ebbad937a02daa9063fe) treats a different payoff and has a separate scope.

## Replay

```python
from math import lcm,gcd
from itertools import combinations
from functools import reduce
from fractions import Fraction as F
D=7*lcm(*range(1,15))
cuts=sorted({j*D//(7*i) for i in range(1,15) for j in range(7*i+1)})
assert len(cuts)==449
rows=[]
for lo,hi in zip(cuts,cuts[1:]):
    x=lo+hi
    sectors=[(i*x%(2*D))*7//(2*D) for i in range(15)]
    rows.append((hi-lo,[0 if s==0 else 1<<(s-1) for s in sectors]))
for k in range(7,16):
    out=[]
    for E in combinations(range(1,15),k-1):
        if reduce(gcd,E)!=1:continue
        p0=p1=0
        for w,s in rows:
            mask=0
            for i in E:mask|=s[i]
            if mask==63:p0+=w
            elif mask.bit_count()==5:p1+=w
        out.append(((0,)+E,p0,7*p0+p1))
    mx=max(v[1] for v in out); my=max(v[2] for v in out)
    I=[v[0] for v in out if v[1]==mx]; J=[v[0] for v in out if v[2]==my]
    assert I==J and len(I)==1
    p=sorted({v[1] for v in out},reverse=True)
    q=sorted({v[2] for v in out},reverse=True)
    print(k,len(out),I,F(mx,D),F(my,7*D),
          F(p[0]-p[1],D) if len(p)>1 else None,
          F(q[0]-q[1],7*D) if len(q)>1 else None)
```

Actual JavaScript integer replay used the same grid and all primitive subsets. It gives 12,903 exact subset reads across nine sizes. The common-optimizer property is stronger than the separate source maxima. Three lenses: [fixed-ray transport](https://github.com/eliottcassidy2000/each-problem/commit/fad8073f2fda0b14134e2feb5b6b24428a3f11d7), [exact cell losses](https://github.com/eliottcassidy2000/math/commit/6c7b222b7fcde30e9530592b03f58cbc1157563f), [finite Fourier profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df). No all-span or unrestricted LRC claim.
