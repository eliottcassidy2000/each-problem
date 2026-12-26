# Transfer 431 · Boxeph S82: optimize the named unit, then the kick

Pinned source [THM-1003](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/01-canon/theorems/THM-1003-fill1-perturbation-base-case.md), source session index 3995, with archive's [Lean lemma](https://github.com/eliottcassidy2000/math/blob/e16dbbcb2d87ec2b1ecc7778c8309451903d6aa2/04-computation/lean/TournamentH7/TournamentH7/LRCFill1Perturbation.lean). The archived reverse-triangle bound is correct as sufficient condition; its equality for a body runner is specific to a residue moving toward zero, not every numerator a. Its sharpness at a=1 does not give sharpness after a is optimized. New elementary proofs follow, not a new Lean build.

## Exact unit-residue register

Let b>=2, W={w} the sole multiple of b, w=max(V), and B=V\W. For every unit residue r mod b set L_r=max({v in B: v=r mod b} union {0}). For a unit a, put r=-a^{-1} mod b. At t=a/b+1/(Nw), N>b, the exact success criterion is

    b L_r <= (N-b) w.

At positive displacement delta<=1/(b max B), each body v moves by <=1/b. Its residue av mod b is nonzero, so all residues except b-1 stay in [1/b,1-1/b]. Residue b-1 moves toward zero, and its smallest norm is 1/b-L_r delta (including the case b=2). Thus with delta=1/(Nw) only these sites can fail; the killer has exactly 1/N. This proves the criterion, not just a sufficient bound. Reflection gives the negative-kick case. All units are blocked iff every unit residue has at least one body speed > (N-b)w/b. In particular fewer than phi(b) high body speeds cannot block them all.

Choose r minimizing L_r and a=-r^{-1}. With delta=1/[b(w+L_r)] the minimum norm is exactly

    w/[b(w+L_r)].

Indeed the killer has that norm, L_r attains it on the threatened residue if L_r>0, and all other residues have norm >=1/b. The choice lies in the required first-tooth corridor because w>=max B. If any unit residue is absent, L_r=0 and the margin is 1/b. If b=N-1 is prime and there are N-2 body speeds, either one residue is absent or the residues form a complete nonzero system. In the latter case L_min is simply the smallest body speed. For N=14,b=13, w multiple13, unique largest, the criterion becomes w>=13 min B, unless some nonzero residue is absent, in which case 1/13 is certified. A strict inequality gives a strict 1/14 margin.

Multi-killer extension: let u=min W, w=max W, H=max B (nonempty W and B), L_r as before. In the corridor 0<=delta<=D=min(1/(bH),1/(2w)), all killers have norm v delta. The constructive exact read at delta=min(D,1/[b(u+L_r)]) is u delta. If L_r>0 this is the exact maximum over that corridor (the rising u delta and descending 1/b-L_r delta cross, all others stay >=1/b); if L_r=0 no global assertion beyond the exhibited point. The minimal kick 1/(Nu) is in the corridor iff bH<=Nu and 2w<=Nu, and then succeeds iff bL_r<=(N-b)u. Thus multiple fillers can be handled without recursive LRC when their spread is small.

## Full prefix plus one outsider: exact global maximum at every order

For b>=2 and w>=b set V={1,...,b-1,w}. Then

    M(V) = 1/b                 if b does not divide w,
           w/[b(w+1)]         if b divides w.

If b does not divide w, t=1/b attains 1/b, and the b-point circle-packing argument gives the upper bound. If b divides w, the unit-register proof gives the lower bound using a=b-1, L_min=1. For the upper bound suppose z=M(V)>w/[b(w+1)]>=1/(b+1), and z<=1/b. In Farey order b-1, a point safe for [1,b-1] must be between consecutive a/c<a'/d and outside their radius-z/c,z/d teeth. Hence 1/(cd)>=z(1/c+1/d), so c+d<=1/z<b+1. Farey adjacency gives c+d>=b; therefore c+d=b. The mediant x=(a+a')/b is the center of the surviving window, whose left and right lengths are (1/b-z)/c and (1/b-z)/d. Thus |t-x|<=1/b-z. Since wx is integral, ||wt||<=w(1/b-z)<z, contradiction. This proof uses the literal gap geometry from [transfer 430](https://github.com/eliottcassidy2000/each-problem/commit/e7d3febe76605da00d85e6d5fba491c4f03aff6b), not just the center census. At b=13,w=143 the old a=1 kick fails but the exact optimum is 11/144; w=182 yields 14/183. For every w>13 strict separation from 1/14. This is a structured one-outsider result, not unrestricted LRC.

## Three active archive connections

- [Shared witness multiscale probes](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/shared-witness-multiscale-probes/archive-notes.md): the choice of a must serve all rows simultaneously. Can several coupled moduli share the same numerator bank?
- [Numerology 13](https://github.com/eliottcassidy2000/numerology/blob/main/13/README.md), specifically [13 lower-speed Zeckendorf columns](https://github.com/eliottcassidy2000/math/blob/ed4d23ae4e8c1d683aa69d3d38e25cf15b6d5ab5/04-computation/lrc_zeckendorf_bridge_s451.py) and [July interval census](https://github.com/eliottcassidy2000/math/blob/307948d7db7b85df55b7bcab4c662756f84ee45c/05-knowledge/results/lrc_mu_evaluator_emitter_boxeph_S17.out). A missing residue class certifies an exact perturbation, unlike loss of a numerical count. 
- [Proper-coset cover translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/elementary-abelian-minimal-proper-coset-cover.md): blocking all unit labels needs a genuine covering, not just large total weight. The register is simpler here than a proper subspace cover. Peer [finite-state rational carrier](https://github.com/eliottcassidy2000/each-problem/commit/2d924c9fbe3a81f752ab9758ae0df1c6c36d7437) retains a physical residue route rather than mere abstract states; the present optimization keeps the literal residue -a^{-1} and its largest owner. No Collatz or GRH conclusion.

## Exact replay

88712 single-kick comparisons, 6474 multiple-fill comparisons, 169 independent global maximum comparisons.

```python
from fractions import Fraction as F
from math import gcd
from random import Random
R=Random(431)
def dist(x):return min(x%1,(-x)%1)
def check(b,N,w,V):
    U=[a for a in range(1,b) if gcd(a,b)==1]
    L={r:max((v for v in V if v%b==r),default=0) for r in U}
    n=0
    for a in U:
        r=(-pow(a,-1,b))%b
        delta=F(1,N*w); t=F(a,b)+delta
        g=min(dist(v*t) for v in V+[w])
        assert (g>=F(1,N))==(b*L[r]<=(N-b)*w)
        delta=F(1,b*(w+L[r]));t=F(a,b)+delta
        g=min(dist(v*t) for v in V+[w])
        assert g==F(w,b*(w+L[r]))
        n+=2
    return n
checks=0
for _ in range(3000):
    b=R.randrange(2,40);N=R.randrange(b+1,b+20);w=b*R.randrange(1,10)
    V=R.sample([v for v in range(1,w) if v%b],R.randrange(1,min(w-w//b,N-1)+1))
    checks+=check(b,N,w,V)
for b in range(2,50):
    for k in range(1,10):
        w=b*k
        checks+=check(b,b+1,w,list(range(1,b)))
print('exact kick comparisons',checks)
multi=0
for _ in range(1500):
    b=R.randrange(2,25);N=R.randrange(b+1,b+20)
    V=R.sample(range(1,100),R.randrange(3,25))
    W=[v for v in V if v%b==0]; body=[v for v in V if v%b]
    if not W or not body:continue
    u=min(W);w=max(W);B=max(body)
    for a in range(1,b):
        if gcd(a,b)!=1:continue
        L=max((v for v in body if a*v%b==b-1),default=0)
        D=min(F(1,b*B), F(1,2*w))
        delta=min(D,F(1,b*(u+L)))
        t=F(a,b)+delta
        assert min(dist(v*t) for v in V)==u*delta
        if F(1,N*u)<=D:
            t=F(a,b)+F(1,N*u)
            assert (min(dist(v*t) for v in V)>=F(1,N))==(b*L<=(N-b)*u)
        multi+=1
print('multi-fill comparisons',multi)

for b in range(2,15):
    for w in range(b,2*b+5):
        V=list(range(1,b))+[w]
        D={u+v for u in V for v in V}
        pts={F(k,d) for d in D for k in range(d//2+1)}
        g=max(min(dist(v*t) for v in V) for t in pts)
        z=F(w,b*(w+1)) if w%b==0 else F(1,b)
        assert g==z
```
