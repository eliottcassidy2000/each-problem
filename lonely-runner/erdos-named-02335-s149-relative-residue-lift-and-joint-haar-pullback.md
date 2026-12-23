# S149: exact finite-spectrum preservation, relative maximin saturation, and joint Haar pullback

Logical 2335, lap 53/5413. Source [S149 skeleton gate](https://github.com/eliottcassidy2000/math/blob/29b23a0df5eea11b6f070ad93a0d82c418d4ed15/07-reflections/lrc14-skeleton-gate-missing-picture-codex-s149.md), [missing-picture bridge](https://github.com/eliottcassidy2000/math/blob/5cd4d964be8f86c64dc18e81161a9ff1711a3f95/07-reflections/lrc14-missing-picture-bridge-codex-s149.md) and [source-spectrum pullback](https://github.com/eliottcassidy2000/math/blob/b29d2a92727cc1cc3a239cfb6a874a01120b9ec6/07-reflections/lrc14-source-spectrum-pullback-codex-s149.md) distinguish qdiv=14 boundary sources from qdiv>14 covering sources. Here we supply an actual source-spectrum pullback with rigorous quantitative Haar control, and prove why no finite residue-plus-core boundary ledger can force tightness by itself.

## Relative saturation with a fixed physical core and arbitrary congruence bank

Let nonempty C be a fixed finite set of positive integer speeds, T=max C, and t0=a/b a reduced rational time (choose it to maximize the core if desired; rational maximizers exist by the finite affine graph). Let rho=min_{v∈C}||v t0||. Prescribe any modulus L>=1, m additional marked slots, residues r_i∈[0,L-1], and arbitrary lower height bounds. Choose distinct positive integers k_i satisfying

    k_i ≡ b−2a r_i (mod 2b),

possible greedily with k_i<=2bm. For every sufficiently large integer M divisible by lcm(L,b) define the physical new speeds W_i=M k_i+r_i, and retain C unchanged. M>=L and M>T guarantee the new slots are distinct and disjoint from C. Their residues are exactly r_i modulo L. At

    t_M = t0 + 1/(2bM)

we have W_i t_M ≡ 1/2+r_i/(2bM) modulo one, because M k_i a/b is an integer and (2a r_i+k_i)/(2b)≡1/2. Each fixed runner moves by at most T/(2bM). Hence the full row V_M=C∪{W_i} has

    rho − max(T,max r_i)/(2bM) <= min_{v∈V_M}||v t_M|| <= M(V_M) <= M(C).

If t0 is an actual maximizing core time (rho=M(C)), maximin tends exactly to the fixed core optimum as M→infinity. If 1∈C, the row is primitive. More generally when prescribed residues and C force gcd1, every lift is primitive; no universal gcd claim is needed.

This preserves the *entire labelled distance vector* at every rational phase whose denominator divides L, exactly, not approximately. It preserves every finite modulus-based filter simultaneously by including all its moduli in L. In particular if L contains all q through the original qdiv (first q>=2 with no speed divisible by q), qdiv is unchanged. C27 and U14 scores, capped residue/valuation tests at any specified precision, and every witness on a bounded denominator grid survive. At a chosen grid phase where only fixed core runners bind, the old active speed identities and local signed slopes survive, with possibly shrinking inactive slack neighborhoods. Any such finite bank is therefore insufficient to establish *global tightness* whenever the fixed core already has a strictly larger maximin. This is not a claim that a bank including the exact global maximum loses that maximum.

## Actual source pullback, without independence assumptions

For the same family, regard s=Mt modulo1. Let G_delta(t,s) be the indicator of all fixed phases ||v t||>=delta (v∈C) and all additional phases ||r_i t+k_i s||>=delta. This is Borel and has polygonal boundary on the two-dimensional torus. The actual 1D safe set is exactly the pullback along t→(t,Mt):

    μ_M(delta)=∫_0^1 G_delta(t,Mt) dt.

The full 2D Haar integral is a valid limit with explicit absolute error:

    | μ_M(delta) − ∫∫ G_delta(t,s) dt ds |
        <= (4Σ_{v∈C} v + 4Σ_i |r_i|)/M.

Proof: sample j uniformly in {0,...,M−1} and independent s,x uniformly in [0,1]. The graph point ((j+s)/M,s) has exactly the physical 1D distribution; the point ((j+x)/M,s) has product Haar distribution. Their first coordinates differ by at most 1/M. Each fixed constraint may change truth only when its phase at the product point lies within v/M of the boundary of ||·||>=delta; this phase is uniform mod1. Each mutable constraint similarly has probability of change <=4|r_i|/M since k_i≠0 makes r_i t+k_i s uniform under product Haar. Sum the bounds by the union inequality. This holds for every delta and every positive integer M with the physical row so defined. There is NO substitution of an independent variable per runner; all added runners share the same fast clock s. The error prices the marked slow coefficients and is independent of the fast k_i.

For delta<rho and the chosen congruences on k_i, the product torus contains the open rectangle centered at (t0,1/(2b)) of half-widths

    A=(rho−delta)/(4 max(T,max_i |r_i|,1)),
    B=(rho−delta)/(4 max_i k_i).

On that rectangle the fixed phases move by at most a quarter of the slack, and mutable phases by at most half, from exact value1/2 at its center. Thus the product Haar integral is at least 4AB. More directly, on an interval of length2A around t0 the shared fast clock traverses at least 2AM−2 complete periods, so μ_M(delta)>=4AB−4B/M (and in particular >=2AB if M>=2/A). The construction certifies positive physical strict-safe mass uniformly over arbitrarily large heights; it does not merely assert the existence of one far denominator.

## Explicit LRC14 examples: boundary, covering, and arbitrary finite grid blindfold

Take C={1,3,5,9,11,13}, t0=1/2 so rho=1/2, δ=1/14, L=lcm(1,...,28)=80313433200 (includes 27), M=L. Start from AP, GW 12→24, covering 12→84, or 12→L. Choose for each other speed its residue mod L, and the least positive unused k with k≡2−2r mod4. The exact witness is t=(2M+1)/(4M). All four rows have distinct lifted speeds and keep the actual six odd binders. The following integers give their exact observed margins, without claiming these are the maximizing phases:

```
base replacement 12: qdiv 14->14; margin 160626866387/321253732800; new row 1,3,5,9,11,13,160626866402,481880599204,803134332006,321253732807,1124388064808,1445641797610,1766895530412
base replacement 24: qdiv 14->14; margin 160626866376/321253732800; new row 1,3,5,9,11,13,160626866402,481880599204,803134332006,321253732807,1124388064808,1445641797610,1766895530424
base replacement 84: qdiv 15->15; margin 160626866316/321253732800; new row 1,3,5,9,11,13,160626866402,481880599204,803134332006,321253732807,1124388064808,1445641797610,1766895530484
base replacement 80313433200: qdiv 29->29; margin 160626866387/321253732800; new row 1,3,5,9,11,13,160626866402,481880599204,803134332006,321253732807,1124388064808,1445641797610,1766895530400
```

The AP and GW lifts retain qdiv14, both the modulo-14 and modulo-27 fingerprints, exact distances at every denominator<=28, and the same six physical unit boundary binders. The covering lift of 12→84 retains qdiv15, and 12→L retains qdiv29, hence **every** rational grid denominator <=28 is blocked while a near-half witness exists. Replacing L by lcm up to arbitrarily large Q (also including 27) gives the same obstruction to a universal finite denominator atlas. This reinforces S47's translated-block obstruction without moving the physical core. In the AP and GW example, the original closed unit points where both physical binders are active remain exact local contacts, but the global positive-mass witness is far from them.

## Reproducible integer replay

```python
from math import gcd,lcm
def normnum(v,a,b):
    z=v*a%b
    return min(z,b-z)
def construct(C,rs,L,a,b,M):
    assert M%lcm(L,b)==0
    used=set();ks=[]
    for r in rs:
        k=(b-2*a*r)%(2*b) or 2*b
        while k in used:k+=2*b
        used.add(k);ks.append(k)
    V=[M*k+r for k,r in zip(ks,rs)]
    return V,ks
checks=0
for b in range(3,24):
    for a in range(1,b):
        if gcd(a,b)!=1:continue
        C=[1,2,3];L=30;rs=[0,1,7,29];M=lcm(L,b)*100
        V,k=construct(C,rs,L,a,b,M)
        p,q=2*a*M+1,2*b*M
        rho=min(normnum(v,a,b) for v in C)
        F=min(normnum(v,p,q) for v in C+V)
        assert F>=2*M*rho-29
        assert [v%L for v in V]==rs
        assert len(set(C+V))==len(C+V)
        checks+=1
assert checks==170
C=[1,3,5,9,11,13]
L=lcm(*range(1,29));M=L
assert L==80313433200
def qdiv(V):
    q=2
    while any(v%q==0 for v in V):q+=1
    return q
for w,d in ((12,14),(24,14),(84,15),(L,29)):
    A=[w if v==12 else v for v in range(1,14)]
    rs=[v%L for v in A if v not in C]
    V,k=construct(C,rs,L,1,2,M)
    assert qdiv(C+V)==qdiv(A)==d
    p,q=2*M+1,4*M
    f=min(normnum(v,p,q) for v in C+V)
    assert f>=2*M-max(max(rs),13)
    for b in range(1,29):
        for a in range(b):
            assert sorted(normnum(v,a,b) for v in A)==sorted(normnum(v,a,b) for v in C+V)
    print(w,qdiv(C+V),f,q)
```

170 generic exact lift controls, four 13-speed examples, and 1624 rational-grid fingerprint checks (406 phases times four rows). The Haar estimate is a direct coupling proof, not a sampled integral.

## Historical mechanism bridges

* [Gilbreath rational phase physical lift](https://github.com/eliottcassidy2000/math/blob/572182fe2ac12eb611305b61dd380e9575fba742/research/gilbreath-rational-phase-always-lifts-and-intermediate-frontier.md): finite wheel admissibility allows any nonzero rational phase with a constructive drift. Here all finite rational observations lift exactly while an independent physical fast clock changes global safe geometry. Neither construction implies actual consecutive-prime occurrence.
* [Off-apex +2 bridge with unrestricted binary tail](https://github.com/eliottcassidy2000/math/blob/f561435fc5134f2f0c620122fc3b580bf1220ac0/05-knowledge/results/off_apex_binary_tail_unit_bridge_20261202/README.md): preserve a named core while moving arbitrary tail heights, so a source interface can support genuinely different physical targets. Our bound keeps actual *speeds* of the core, and new phase is explicitly tunable rather than inferred from a scalar signature.
* [S47 translated-block witness atlas](https://github.com/eliottcassidy2000/each-problem/commit/1960c9a52a265347b86fcd3440d724a13ca2c93c) certifies every rational denominator obstruction for translated AP rows. The present theorem is complementary, retaining a fixed core instead of translating all labels and preserving any prescribed finite rational grid.
* Peer [S301 finite relation-chamber approximation](https://github.com/eliottcassidy2000/each-problem/commit/29007dce31fb9938ba8cf886d1081500cbd2880f) bounds global safe measure by an effective finite height atlas. Here the explicit two-coordinate coupling uses a common single fast clock, not independent slot noise, and shows how rigorous source pullback can keep a joint event. Exact equality of a finite rational grid does not imply equality of the bounded integer relation signature needed by that approximation.

To use the proposed HYP-2953 source-spectrum functor for unrestricted LRC14, the missing theorem must constrain the **actual** graph t→(t,Mt) or its relation lattice for arbitrary V. This proof constructs strict families, not all residuals. No general LRC or other conjecture resolved.
