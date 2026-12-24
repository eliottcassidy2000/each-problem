# S244: exact sharp fiber capacity for the structured good set

Chronological index3658, [Opus July 11 S244](https://github.com/eliottcassidy2000/math/commit/a30212c6b64a783aa92e8915b0eff7c5c7170e6f). The earlier source treated a sampled conditional danger mass .23 as evidence for a universal spread-core nonblanketing argument. We replace this with a pointwise theorem and sharp physical obstruction, including arbitrary nonunit reduced orders. Recall S243 already disproved a universal <=6 P-coprime count; here h is a hypothesis, not a consequence of DC. Also a positive-measure good set is equivalent to *strict* loneliness at 1/14; the closed LRC criterion is nonemptiness (the tight AP can have isolated witnesses).

## Sharp fiber law
Let S be any nonempty structured set divisible by g>=2 with G={t: all ||st||>=delta}, delta=1/14. For a base y mod1 with each s/g safe, the entire fiber t_j=(y+j)/g, j in Z/g, is S-safe. If w is an outside speed coprime to g, its values along the fiber are a translated equally spaced g-grid (permutation by w). The bad arc (-delta,delta) has length 1/7 and is open. Thus at most c_g=ceil(g/7) fiber sites fail this speed. For h outside speeds, all coprime to g,
```
uncovered fiber sites >= max(0,g-h ceil(g/7)).
```
Consequently if |G|>0 the conditional good mass in G is at least max(0,1-h ceil(g/7)/g); positivity gives strict M>1/14 since finitely many equality times have zero measure. Even without positive measure, a nonempty G and positive fiber budget give closed loneliness. This is an all-height certificate without independence or anti-concentration of the core.

Full list of bad g>=2 where no positive pointwise guarantee can be made:
```
h=1: none
h=2: 2
h=3: 2,3
h=4: 2,3,4,8
h=5: 2,3,4,5,8,9,10,15
h=6: 2,3,4,5,6,8,9,10,11,12,15,16,17,18,22,23,24,29,30,36
```
In particular universal onset g>=37 for six outside speeds, g>=16 for five, g>=9 for four. For general 1<=h<7 this follows by splitting g=7q+r; at r=0 the deficit positive, at r>0 it is (7-h)q+r-h. This also explains holes below the onset.

### Sharpness in actual integer DC families
For every g>=2 and 1<=h<=6 there are primitive DC 13-speed sets with a structured safe fiber attaining the lower bound (including full local blankets at every exceptional g). Let k=13-h, L0=360360, S=g times {1,...,k-1,L0}. Its quotient has strict safe point y0=1/(k+1)+1/(2L0): first k-1 phases are safe with slack (1/(k+1)-1/14 exceeds the perturbation), L0 phase=1/2 because k+1<=13 divides L0. Choose prime Q sufficiently large avoiding g,P,L0, a nearest integer to Q y0, y=a/Q, still strict safe. With L=lcm(g,30030), each w=1+Lz has w coprime to g and P, and w*y/g modulo1 ranges over a translated Q-grid as z varies modulo Q. Hence we can physically set each w phase arbitrarily close to any desired offset. Select c_g consecutive fiber indices starting at j=i c_g for w_i (i=0..h-1), placing the phase at minus the midpoint divided by g. The extreme covered sites lie at distance (c_g-1)/(2g)<1/14, and the adjacent omitted sites at (c_g+1)/(2g)>1/14 unless the full g-grid is already covered. Approximation is strict, so the union covers exactly min(g,h c_g) sites. Add independent multiples LQ to ensure distinct speeds and positive order. S and any w have gcd1 (structured gcd=g), and gL0 ensures DC. If g has a prime factor of P, S lies in the global noncoprime stratum and W is exactly the original core. Otherwise the theorem applies to the specified structured side but is not that P-cut. In either case the bad fiber is a real rational slice, not a free phase chart. For the full-blanket cases strict inequalities persist on an open y interval. This does not show a blanket over the whole G or disprove LRC. The archived AP-only obstruction intuition cannot be used on *individual* DC fibers even under its six-core restriction.

## Mixed prime-axis extension
For general w not necessarily unit, d=gcd(w,g), m=g/d: bad fiber sites are inverse images in Z/g of a subset of Z/m of size <=ceil(m/7), because w/d is a unit mod m. Group the outside speeds by connected components of the graph joining reduced orders m_i,m_j when gcd(m_i,m_j)>1. Distinct components have pairwise coprime least common multiples, and CRT gives exact factorization of the good-site fractions over components for EACH y. In each component the union bound gives max(0,1-sum_i ceil(m_i/7)/m_i), multiply these nonnegative factors. Thus with one outside speed on each of orders2,3,5,7 at g210, a global union bound is not useful, but pointwise good fraction >=(1/2)(2/3)(4/5)(6/7)=8/35. (An outside order1 speed simply must be included on the structured side or separately tested; no positive guarantee for it.)

Literal DC example: S=210*{1,2,3,4,5,6,7,11,13}, W={105,70,42,30}. G contains an open neighborhood of quotient y=1/12. gcd of all speeds1, all divisors <=14 represented. Exact interval sweep gives |G|=5386/35035 and |G intersect W-good|=3876/49049, so the actual conditional good fraction=9690/18851=.514031085884038 (above 8/35). This is a distinct .23-scale number from the archive's mean danger density, not an identification. Importantly, W here has no P-coprime speeds at all: the mixed-axis theorem uses a different partition from the original global coprime split.

## Archive roots and peer
- [Boolean degree partial-tournament chart cover](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/boolean-degree-partial-tournament-cover.md): full coverage needs enough actual coset chart capacity; this is the cyclic-grid rather than polynomial-degree version.
- [S146 safe-fibre singleton decoder](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s146-safe-fibre-singleton-decoder.md) reads a named speed bit with physical times; we realize arbitrary *fiber* danger starts by physical congruence lifts, retaining names.
- [210 Ferrers/triangular double](https://github.com/eliottcassidy2000/numerology/blob/main/210/README.md) gives T20=210=2*T14; the same numeral is the squarefree 2*3*5*7 carrier of the old Boolean divisor lattice. We use this CRT factorization, not Pell triangularity, for independent axes.
- [Peer Parmenides S168 mixed Cayley-Dickson sign kernel](https://github.com/eliottcassidy2000/each-problem/commit/ffed9c2127e75128a9db06085e2af59e42ca3e0f) tracks even parity per W-coset; changing the marked newest direction changes which read budget applies. Our structured time fibers similarly retain all reduced orders, and named cosets price coverage. No equivalence of the two theories.

## Replay
30,294 exact physical fiber-site controls for h1..6 and g2..100. General proof is independent of cutoff. This improves S244 on the common-gcd stratum only; when gcd(S)=1 no nontrivial fiber exists. The arbitrary residue-position anti-concentration problem remains.

```python
from math import gcd,lcm,isqrt
from fractions import Fraction as F
P=30030;L0=360360;Q=10000019
assert all(Q%d for d in range(2,isqrt(Q)+1))
ncheck=0
for h in range(1,7):
    k=13-h
    y0=F(1,k+1)+F(1,2*L0)
    a=round(Q*y0)
    assert 0<a<Q
    y=F(a,Q)
    assert all(F(1,14)<min((v*y)%1,(-v*y)%1) for v in list(range(1,k))+[L0])
    for g in range(2,101):
        L=lcm(P,g);s=(L//g)*a%Q
        inv=pow(s,-1,Q)
        c=(g+6)//7
        S=[g*v for v in list(range(1,k))+[L0]]
        W=[]
        for i in range(h):
            phase=-F(2*i*c+c-1,2*g)
            r=round(Q*(phase-F(a,g*Q)))%Q
            w=1+L*((r*inv)%Q+(i+1)*Q)
            W.append(w)
        assert len(set(S+W))==13 and gcd(*(S+W))==1
        assert all(gcd(w,P)==1 for w in W)
        assert all(any(v%d==0 for v in S+W) for d in range(2,15))
        D=set()
        for j in range(g):
            t=(y+j)/g
            assert all(F(1,14)<min((v*t)%1,(-v*t)%1) for v in S)
            if any(min((w*t)%1,(-w*t)%1)<F(1,14) for w in W):D.add(j)
            ncheck+=1
        assert len(D)==min(g,h*c),(h,g,len(D))
print('exact physical checks',ncheck)
for h in range(1,7):
    print(h,[g for g in range(2,101) if h*((g+6)//7)>=g])
```
