# Transfer 315 / 5,047 — boxeph S41: a primitive ray defeats the missing absolute J constant, but its floor is safe

Source: [S41 consumption semantics](https://github.com/eliottcassidy2000/math/commit/285d8c6304ef5702a63f4e321fd029068f8436e7). The exact Phi-error is not automatically a J-error. [Klein S273](https://github.com/eliottcassidy2000/math/blob/58016febb5a8bbefc9353e8ed369ff384ae2b787/07-reflections/the-two-scale-constant-is-small-and-adversarial-robust-the-gap-is-cross-sector-cancellation-klein-S273.md) explicitly proposed a uniform absolute constant C_J (empirical target 17) independent of the slow cluster. This is false even for primitive cores and w/diam tending to infinity. The J floor is separately proved on the whole following ray family. This does not settle all nine-cores, the eigen-transfer, or LRC(14).

## Exact consumption identity and finite cell bank

Split the circle into seven half-open sectors. Write P_E(x) for the missing sectors, N=|P|, J(E)=integral f(N) with f(n)=n(7-n). If a new independent uniform phase is adjoined, the conditional mean is G(n)=f(n)+n(f(n-1)-f(n))/7=(41n-5n²)/7. Thus J_inf(C)=integral G(N_C). For a deterministic fast speed w, the exact difference is

    J(C+[w])-J_inf(C) =
      integral (2N_C-8) * (1[frac(wx) is in P_C] - N_C/7) dx.

In particular this is not the same integrand as the one-missing-sector cover error. More generally, for ANY observable h(n) on the missing count, replace 2N-8 by h(n-1)-h(n) and G by T h(n)=h(n)+n(h(n-1)-h(n))/7. On a constant-palette cell (a,b), set
    g_s(u)=clip({u}-s/7,0,1/7)-{u}/7.
Then the error multiplied by w is exactly the sum of (h(n-1)-h(n)) * sum_{s in P}(g_s(wb)-g_s(wa)) over cells. Every breakpoint denominator divides D=7 lcm(C\{0}), so the signed numerator is exactly D-periodic in w. This is a finite exact bank for any fixed C, not a uniform bound as C changes. A cellwise bound is |w error| <= sum_cells |h(n-1)-h(n)| n(7-n)/49: the primitive of the union of n sectors has total positive rise n(7-n)/49, bounding its oscillation.

## Primitive counterexample and repaired floor

Let B={0,1,...,6}, C_d=dB union {7d+1}, w=Kd with integers d>=1 and K>=24. gcd(C_d)=1, and for fixed K>=25 the ratio w/diam(C_d) exceeds 3.4 for d sufficiently large. Set y={dx}. Conditional on y, x=(j+y)/d with j uniform 0,...,d-1. The extra phase frac((7d+1)x) is frac(7y+(j+y)/d), an exact translated d-grid. All other phases on B and K depend only on y. For each union of n missing sectors the grid probability differs from n/7 by at most min(n,7-n)/d (each connected arc has discrepancy <=1/d, and the complement can be used). For h=f, the product |h(n-1)-h(n)| min(n,7-n) is at most 8. For h=G it is at most 52/7. Consequently:

    |J(C_d+[Kd]) - integral G(N_{B+[K]})| <= 8/d
    |J_inf(C_d) - integral T G(N_B)| <= 52/(7d).

The limiting J error is therefore delta(K)=integral G(N_{B+[K]}) - integral TG(N_B) with error <=108/(7d). The finite cell bank on B has period 420. Exact results:
    integral TG(N_B)=66733/10290.
    min_K>=24 integral G(N_{B+[K]})=9383/1470, attained at K=26.
    delta(26)=-526/5145.
    min/max of K*delta(K) over one 420-residue period: -247/42, 11968/1715.
The minimum follows by considering the first representative K>=24 of every residue: if the numerator is negative, later representatives only increase the value; if positive they stay above the independent limit.

Hence fixed K=26 gives a negative error tending to -526/5145 as d grows; w times its magnitude is unbounded. Stronger: choose K=26+420r and d=K³. Then K delta(K) is exactly the same nonzero constant -26*526/5145, and the error in K times the actual difference is <=108K/(7d)->0. Thus even w/diam(C_d)->infinity cannot yield a uniform C_J/w. A concrete exact d=20,K=26: J=16383271/2566200, J_inf=8962753/1381800, error=-152741/1496950, |w error|=610964/11515 >53. This also exceeds 0.2729 diam(C_d)=0.2729*141, so transferring the old Phi constant directly to J is false.

**Positive repair:** for every d>=5 and K>=24, J>=9383/1470-8/d >432/91. The four remaining d=1,2,3,4 use the cellwise bound to close all K beyond 40,35,41,42 respectively; the 66 exact K checks through those thresholds give minima 257/42, 1327/210, 44167/6930, 2014003/316680. All exceed 432/91. We thus close this entire primitive AP7+point+far-multiple family independently of the false uniform constant. This is a safe family, NOT a failure of the J floor itself.

## Independent archive lenses and active cross-repository work

* [Gilbreath terminal parity seam](https://github.com/eliottcassidy2000/math/blob/main/research/gilbreath-terminal-parity-pooling-with-endpoint-seam.md): the end parity is retained after the interior pools mix; here a common d clock still determines the K phase after the coprime extra point mixes.
* [Fermat four bits](https://github.com/eliottcassidy2000/math/blob/main/research/fermat-four-bits.md): the named mixed difference detects collapse even when scalar probes lose it. Here the actual named missing palette, not just its count, determines the translated-grid residual. These are structural analogies, not Fermat/Gilbreath proofs.
* [420 projective third shell and aliquot image](https://github.com/eliottcassidy2000/numerology/blob/main/420/projective-third-shell-and-aliquot-image-364.md): 420 counts independent triples (15·14·12/6), and is s(364); in this calculation it is instead the endpoint denominator 7·lcm(1,...,6), because all sector walls belong to that rational grid. Coincidence; no implication from the other two identities.
* [Conditioned count/hidden phase](https://github.com/eliottcassidy2000/abstract-structures/blob/main/conditioned-count-hidden-phase/README.md): a mark can be deterministic if a phase relation survives conditioning. The exact quotient y separates the uniformly translated d-grid from the retained K phase.
* [Normalized-gap resonance-line translation](https://github.com/eliottcassidy2000/translations/blob/main/erdos-s252-normalized-gap-to-single-resonance-line.md): replace the naive independent model with its rank-one resonant core, then use finite rational checks. Here the residual is nonzero even on primitive cores. The [mixed-chart fixed local profile obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798191443185669) is a complementary peer warning: growth alone cannot remove a named old interaction; there the unchanged mixed coefficient defeats local binary induction, here the common phase defeats the absolute 1/w law.
* [Endpoint factor exit carry](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-2878-endpoint-factor-exit-carry-transducer-and-flat-vertex-boundary.md): retain the oriented transition rather than just one scalar vertex projection. Our periodic numerator likewise retains endpoint phase.

## Reproducible exact arithmetic

No floating point or Lean verification is claimed. The small bank uses rational breakpoint integration, including direct cross-validation on K=24..99.

```python
from fractions import Fraction as F
from math import lcm,ceil
def cells(E):
    D=7*lcm(*(e for e in E if e))
    pts=sorted({0,D}|{k*D//(7*e) for e in E if e for k in range(1,7*e)})
    for a,b in zip(pts,pts[1:]):
        P=set(range(7))-{(7*e*(a+b)//(2*D))%7 for e in E}
        yield F(a,D),F(b,D),P
def J(n): return n*(7-n)
def G(n): return F(41*n-5*n*n,7)
def G2(n): return G(n)+F(n,7)*(G(n-1)-G(n))
def avg(E,f):return sum(( (b-a)*f(len(P)) for a,b,P in cells(E)),F(0))
def prim(s,u): 
    u=u%1
    return min(max(u-F(s,7),0),F(1,7))-u/7
def const(C,K,f):
    return sum(((f(len(P)-1)-f(len(P)))*sum((prim(s,K*b)-prim(s,K*a) for s in P),F(0)) for a,b,P in C), F(0))
B=list(range(7)); C=list(cells(B))
g2=avg(B,G2)
cs=[const(C,r,G) for r in range(420)]
assert min(cs)==-F(247,42) and max(cs)==F(11968,1715)
assert min((g2+cs[k%420]/k,k) for k in range(24,444))==(F(9383,1470),26)
for k in range(24,100):
    assert avg(B+[k],G)==g2+cs[k%420]/k
assert g2==F(66733,10290)
assert cs[26]/26==-F(526,5145)
for d in range(1,5):
    E=[j*d for j in B]+[7*d+1]; C=list(cells(E)); jinf=avg(E,G); margin=jinf-F(432,91)
    # primitives union P have oscillation <= N(7-N)/49 (rise length N/7 times 1-N/7).
    bound=sum((abs(J(len(P)-1)-J(len(P)))*F(len(P)*(7-len(P)),49) for a,b,P in C),F(0))
    kmax=max(24,ceil(bound/(margin*d)))
    out=[(jinf+const(C,k*d,J)/(k*d),k) for k in range(24,kmax+1)]
    print(d,'Jinf',jinf,'C',bound,'tail K',kmax,'min',min(out),'ncheck',len(out))
    assert min(out)[0]>=F(432,91)
print('done')

```

Next: a genuinely uniform floor via resonant-cluster chart, with ratio scale and core-specific actual margin charged separately. The actual k=9 observable has now been identified; the unconditional uniform constant asserted as a missing citation cannot be supplied.
