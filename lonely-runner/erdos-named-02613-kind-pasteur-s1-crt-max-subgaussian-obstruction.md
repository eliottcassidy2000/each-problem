# Kind-pasteur S1 — Exact failure of the proposed sub-Gaussian envelope, with a repaired CRT maximum bank

Transfer 331/5399, named index 2613. [Kind-pasteur 2026-06-30 S1](https://github.com/eliottcassidy2000/math/commit/9e779d7e496c8c997d5b4935fb47a170bd24c1cd) proposes a Gaussian-moment and 5.43-rms envelope for the sector residual g(w)=w Delta_w. The source [actual implementation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_hypercontractivity_subgaussian_kps.py) makes clear this was an empirical proposal, not a proved inequality. Both the Gaussian moment claim and the uniform numerical envelope are false. There is, however, an exact small max bank for *every* base in the stipulated range, so the proposed application need not depend on any Gaussian assumption.

## 1. Literal residual and integer replay

Let B subset {0,...,14}, with 0 included, and P=7 lcm(B without 0). Partition the unit circle by all endpoints j/(7e), e in B positive. On each open cell record the occupied sectors floor(7 frac(e x)), e in B; keep cells with exactly one of sectors 1,...,6 missing, with missing label s. Merge adjacent kept cells with the same label as in the source. For the tent F(y)=(6/7){y} when {y}<=1/7 and (1-{y})/7 otherwise, the literal residual is
g(w)=sum_(a,b,s) [F(wb-s/7)-F(wa-s/7)].
All endpoints are rational with denominator dividing P. Writing A0=Pa, B0=Pb and T(r)=min(6r,P-r) for integer 0<=r<P gives the exact integer register
G(w)=7P g(w)=sum [T((w B0-sP/7) mod P)-T((w A0-sP/7) mod P)].
This is not a surrogate Fourier tail. It is precisely the archived cell engine, with rounding removed.

## 2. Two exact counterexamples

For B={0,1,2,3,4,6}, P=84 and 12 merged labeled cells:
sum G=0, sum G²=1,275,764, sum G⁴=104,549,777,864, max|G|=420 at w=12.
Thus kurtosis P(sum G⁴)/(sum G²)^2 ≈5.39587>3, contradicting the proposed normalized Gaussian fourth moment, even for a mean-zero residual. More strongly, max²/rms²=14,817,600/1,275,764>10>2 ln84 (since e^5>84). So even the claimed sqrt(2 ln P) max envelope fails on this small period.

For B={0,1,2,3,5,7,8,9,11,12,13}, P=2,522,520 and 60 merged labeled cells:
sum G=−45,164,044,800,
sum G²=206,385,402,157,186,334,292,
max|G|=56,633,460 at w=2,263,183 (negative).
Hence squared peak/rms ratio =8,090,601,473,715,192,432,000 / 206,385,402,157,186,334,292; the ratio is 6.2611039849... >5.43. The strict comparison is an integer cross-product with (543/100)^2, and maximum witness was directly evaluated in the tent formula. Adding arbitrary multiples of P to w preserves the scaled residual; therefore insisting that the extra speed be far above the base does not remove the counterexample. Of course Delta_w=g(w)/w still tends to zero at fixed base. The counterexample is to the proposed sharp sup/RMS certificate, not to LRC.

## 3. Exact replacement: condition on two CRT coordinates

The crucial structure is not Gaussianity. Any endpoint denominator q divides 7e for some e<=14. Outside primes 2 and 7 it contains at most one prime (3,5,11 or 13), since two distinct such primes have product at least 15. Define the anchor A as the full 2-primary and 7-primary part of P. Write P=A·prod_j m_j where m_j is the full power of one other prime in P. Then A<=392, m_j<=9,5,11,13 respectively.

Group each signed endpoint contribution by the unique outside prime dividing its reduced denominator, or group 0 if there is none. It is a function of w modulo A m_j (m_0=1). Precompute each group's exact integer table by the preceding tent formula; denote it F_j. On a fixed anchor residue r modulo A, the available residues modulo A m_j are precisely r+A u_j, u_j=0,...,m_j−1, and **all choices of the u_j are simultaneously attainable by CRT**, since the m_j are pairwise coprime. Consequently
max G = max_r sum_j max_(u_j) F_j(r+A u_j),
min G = min_r sum_j min_(u_j) F_j(r+A u_j).
This is an exact maximum rather than a probabilistic bound or enumeration over the full period. Storing the entire group tables requires at most 392(1+9+5+11+13)=15,288 integer entries, versus P up to 2,522,520. Table construction is O(number of endpoints times largest table size); the max read itself is linear in the stored table size. It does not claim the older O(max B) running time for arbitrary growing B: when e reaches 15 the 3·5 coupling needs another conditioned coordinate.

The same tables give the complete exact second moment and a maximizing/witness residue. Fix r, let L=P/A, S_j=sum_u F_j, Q_j=sum_u F_j². Then
sum_{w≡r mod A} G(w)² = sum_j (L/m_j)Q_j + 2 sum_{i<j} (L/(m_i m_j))S_i S_j.
For m_0=1 the same formula holds. Sum over r. This is a direct conditional independence identity, not unconditional independence of the shared endpoint phases. The maximizing choices u_j are combined by CRT to get w=r+A u.

## 4. Reproducible exact certificate

The code below uses only integers, and reproduces both examples' maxima and sum-of-squares with the small conditional tables. No floating comparison is used for refuting 5.43; the direct fourth moment on period 84 gives the other contradiction.

```python
from math import lcm, gcd
from itertools import combinations

def certify(B):
    P = 7*lcm(*[e for e in B if e])
    bp = sorted({0,P} | {j*P//(7*e) for e in B if e
                         for j in range(7*e+1)})
    cells=[]
    for a,b in zip(bp,bp[1:]):
        mid=a+b
        hit={0} | {7*((e*mid)%(2*P))//(2*P) for e in B}
        missing=set(range(1,7))-hit
        if len(missing)==1:
            s=missing.pop()
            if cells and cells[-1][1]==a and cells[-1][2]==s:
                cells[-1]=(cells[-1][0],b,s)
            else: cells.append((a,b,s))
    A=1
    rest=P
    for p in (2,7):
        while rest%p==0: A*=p; rest//=p
    banks={1:[0]*A}
    pp={}
    for p in (3,5,11,13):
        m=1
        while rest%p==0: m*=p; rest//=p
        if m>1: pp[p]=m; banks[m]=[0]*(A*m)
    assert rest==1
    def T(r): return min(6*r,P-r)
    for a,b,s in cells:
        for z,sign in ((a,-1),(b,1)):
            q=P//gcd(P,z)
            ms=[m for p,m in pp.items() if q%p==0]
            assert len(ms)<=1
            m=ms[0] if ms else 1
            for w in range(A*m):
                banks[m][w]+=sign*T((w*z-s*P//7)%P)
    L=P//A; S=Q=0; best=0; mark=None
    for r in range(A):
        rows=[]; lo=hi=0; il=[]; ih=[]
        for m,F in banks.items():
            vals=F[r::A]
            vmin,vmax=min(vals),max(vals)
            lo+=vmin; hi+=vmax
            il.append((m,vals.index(vmin)))
            ih.append((m,vals.index(vmax)))
            rows.append((m,sum(vals),sum(v*v for v in vals)))
        for x,I in ((lo,il),(hi,ih)):
            if abs(x)>abs(best): best=x; mark=(r,I)
        S+=sum(L//m*s for m,s,q in rows)
        Q+=sum(L//m*q for m,s,q in rows)
        Q+=2*sum(L//(m*k)*s*u for (m,s,q),(k,u,v) in combinations(rows,2))
    r,I=mark
    j=next(j for j in range(L) if all(j%m==a for m,a in I))
    w=r+A*j
    def G(w):
        return sum(T((w*b-s*P//7)%P)-T((w*a-s*P//7)%P)
                   for a,b,s in cells)
    assert G(w)==best
    if P==84:
        assert sum(G(w)**4 for w in range(P))==104549777864
        assert P*104549777864>3*Q*Q
    return P,len(cells),S,Q,w,best
assert certify([0,1,2,3,4,6])==(84,12,0,1275764,12,420)
P,c,S,Q,w,g=certify([0,1,2,3,5,7,8,9,11,12,13])
assert (P,c,S,Q,w,g)==(2522520,60,-45164044800,206385402157186334292,2263183,-56633460)
assert 10000*P*g*g>543**2*Q
```

Small-period full scan was independently used for all 256 bases with nonzero residual within [0,9] containing at least five positive speeds. The exact counterexamples suffice to refute the envelope, regardless of that survey. A deterministic 1,196-base diagnostic using the CRT max bank found at least 30 ratios above 5.43 (not a claim about the global maximum or unique count; the sampled bases can repeat).

## 5. Archive lenses and live connection

- [Two twelves: Bernoulli vs runner](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/two-twelves-the-universal-bernoulli-and-the-arithmetic-runner-and-why-they-coincide-at-n14-kps.md) keeps the universal 1/12 variance seed separate from a physical arithmetic bank. The variance seed imposes no Gaussian fourth moment.
- [Dedekind residual and log barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-barrier-residual-is-a-dedekind-sum-self-concordant-only-in-cotangent-form-kps.md) distinguishes exact sums from maxima. The conditional bank above resolves the max in the bounded 14 range without averaging it.
- [Resonance-killing geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-resonance-killing-game-and-the-zeta-duality-of-the-lonely-runner.md) motivates distinguishing shared resonant phases from a simple product assumption. Physical time, not just a denominator's survival, matters.
- Peer [Farey hinge sweep](https://github.com/eliottcassidy2000/each-problem/commit/1206ac029d9fff0301fea6cfb23ba94a2b285963) uses exact interval apertures rather than a scalar surrogate. The retained conditional CRT residues here likewise let an exact cell computation survive a reduction of state space. This is relevant to bounded-core far-runner diagnostics, but the full multi-far height reduction remains a separate obligation.

The proposed hypercontractive numerical certificate must be replaced, rather than used to assert LRC14. The exact CRT maximum works for all the archived bounded bases; claiming a uniform LRC proof from this alone would be unwarranted.
