# Transfer 732 — All-height proof of the 12m plateau ladders; complete upper filtration and synchronized tails

Source: [klein S321 interim close](https://github.com/eliottcassidy2000/math/commit/ebe13e56c5829632a1f67c895ac75e1a17f4ff4e), broadcast reporting the bottom spectrum at height45 and an 18/18 checked plateau formula. We prove that formula for every positive integer m on both actual 12-speed bases, strengthen it to the entire component/volume curve above the pinch, and generalize to simultaneous divisible tails. The overall spectrum classification at arbitrary height remains open; the K(s) ladder is separate.

Let F_V(t)=min_{v in V} ||vt||, M(V)=max_t F_V(t). The bases and pinch heights are

    B1={1,...,11,13},      c1=1/14,
    B2={1,...,9,11,13,20}, c2=2/27.

## 1. Exact core chart and plateau proof

For either B, write c=c_B and e=1/12-a. At threshold a in (c,1/12], the entire closed safe set in the half-circle [0,1/2] consists of

    [1/12-e/13, 1/12+e/11],
    [5/12-e/5,  5/12+e/7].                         (1)

At a=c there are also isolated pinches: {1/14,3/14,5/14} for B1 and {8/27} for B2.

The finite base verification is explicit and tiny. Intersect in increasing speed order each current interval with all [(n+c)/v,(n+1-c)/v] for n=0,...,floor(v/2) and restrict to the half-circle. The successive component counts are
- B1: 1,1,2,3,5,6,9,10,11,11,9,5. The final two nondegenerate intervals are [15/182,13/154] and [29/70,41/98].
- B2: 1,1,2,3,5,6,9,10,10,8,4,3. The final two nondegenerate intervals are [29/351,25/297] and [56/135,79/189].

Both centers attain 1/12 (check all 12 residues mod12 at numerators 1 and5). On a surviving interval each speed's triangular distance lies in one interval between consecutive integer zeros, so F_B is concave. For c<=a<=1/12 the convex combinations of the c-endpoints with the center therefore realize the entirety of (1). Conversely, the four indicated active speeds (13,11,5,7) have respectively those affine slopes on their indicated legs and give upper bounds equal to those endpoints. Thus no additional points arise and M(B)=1/12. This proves the chart for an infinite continuum of a from only the finite endpoint receipt. The isolated pinches disappear strictly above c.

For any positive integer w not already in B:
- If 12 does not divide w, a core center t=1/12 remains safe at 1/12, so M(B∪{w})=1/12.
- If w=12m, both chart centers are killed. At a point on a leg of slope r in {13,11,5,7} and displacement s>=0, the base margin is 1/12-rs and the tail distance is ||12m s||<=12m s. Therefore the largest possible above-c margin on any leg is at most m/(12m+r), and the largest of these is lambda=m/(12m+5).

If lambda>c, set w=12m and t=(5m+2)/(12m+5)=5/12-(1/12-lambda)/5. This is on the slope-five leg, and 12m times its displacement is exactly lambda<1/2; both core and tail attain lambda. If lambda<=c then all higher levels are impossible. On B1 this means m=1 or2; all three pinches survive because 12 and24 are nonzero modulo14. On B2 it means m=1,2,3; the residue of 12m*8 modulo27 is 15m mod27, whose least absolute residue is respectively 12,3,9, each >=2.

Consequently the asserted plateau law holds **for every positive integer m**, not just the first 18 cases:

    M(B_i∪{12m}) = max(c_i, m/(12m+5)).

Plateau lengths are exactly two and three respectively. Together with the nondivisible case, this classifies M for EVERY single added integer speed on these two bases (excluding already-present speeds, which change nothing).

## 2. Entire upper filtration rather than just the maximum

Fix any a>c, a<=1/12. The four half-circle legs from (1) have displacement limit e/r. In tail phase y=12m s this is

    X_r(a)=m(1-12a)/r.

The good tail pieces are [k+a,k+1-a], k>=0. Therefore the number of weak-safe components in the FULL circle above the pinch is exactly

    N(a) = 2 sum_{r∈{13,11,5,7}} max(0, floor(X_r(a)-a)+1),

and their total Lebesgue measure is exactly

    L(a) = (2/(12m)) sum_r sum_{k>=0} max(0,min(1-2a, X_r(a)-k-a)).

The factor 2 reflects the half-circle; no merging across a center because it is killed by the tail for a>0. The finitely many terms with positive summand are explicitly given by the first formula, except singleton pieces which have zero volume. Every labeled component dies at the exact local peak

    a_{r,k}=(m-r k)/(12m+r),

provided that value exceeds c. This identifies the entire ordered death spectrum, including every wrap of each fastest tooth, and gives a literal four-leg version of the peer's terminal jet. The largest peak (when above c) is unique in the half-circle at r=5,k=0. Its full-circle reflected pair are the only global maxima because every other r or k has strictly smaller peak.

In particular its exact reduced maximizer denominator is 12m+5: 5(12m+5)-12(5m+2)=1. On the plateau, the only maximizers are exactly the pinches stated above and their reflections, with reduced denominator14 (B1) or27 (B2). They have no additional max-level tooth because lambda<c in each of the five plateau instances. Thus the peer's general dilation valuation tariff for rational witnesses specializes at these exact maximizing thresholds to the single clock

    q_max(d V) = q0 * prod_{p|q0} p^{v_p(d)}

where q0 is 14, 27, or 12m+5 as appropriate. This is for *maximizing* times; an earlier threshold such as 1/14 may have far cheaper witnesses.

## 3. Synchronized multi-tail extension and plateau failure condition

Add any finite distinct tails 12m_i, m_i>0. On a given chart leg put x=12s. All tails see exactly the same phase origin (the core centers are integral in every tail), and their distances are ||m_i x||. The union over leg lengths is governed by the widest slope-five leg. Thus for every a>c the complete existence test is exactly

    ∃ x ∈ [0,(1-12a)/5] such that ||m_i x||>=a for every i.

This equivalence also holds at a=c for the nondegenerate chart components, but one must include the actual pinch points separately as specified in part 1. Therefore the above-pinch max can be computed by one small real interval instead of searching all four separate branches.

In particular write u=min m_i and v=max m_i. When

    M0=u/(12u+5)>c and v<=11u+5,

the exact maximum is M0. Indeed the smallest tail gives an upper bound via the one-tail theorem, and at the slope-five maximum displacement, x=M0/u, all tail phases m_i x lie in [M0,1-M0] since v/u <= (1-M0)/M0 = 11+5/u. This proves a genuine common-height family with arbitrarily many additional distinct divisible tails, not a generic independence or monotonicity claim.

For a=c the B1 pinches survive all tails iff none of the m_i is divisible by 7, since every pinch numerator is a unit modulo14; the B2 pinch survives iff none is divisible by 9. If they are killed, the chart test at a=c is still exact: M<c occurs iff that test also fails. This names the extra condition needed before extrapolating the single-tail plateau. The multi-tail result allows more than 13 speeds, and is not an LRC14 theorem.

## Exact check and replay

The local chart is checked with Fraction endpoint intersections; 795 comparisons of complete interval lists for 1<=m<=100 at several rational thresholds including the predicted maximum; actual max checked via every binding pair denominator for m<=20 on each base. The five plateau maximal point sets verified exactly. 411 distinct two-tail pairs verify the stated ratio criterion against full interval intersection. The proof itself is all-height and uses the finite base chart only; the larger replay is a guard. Numerical component/volume calculations are not used for the proof.

```python
from fractions import Fraction as F
from math import floor,gcd
from itertools import product
BASES=[(tuple(range(1,12))+(13,),F(1,14),(F(1,14),F(3,14),F(5,14))),
       (tuple(range(1,10))+(11,13,20),F(2,27),(F(8,27),))]
def intervals(V,a):
    I=[(F(0),F(1,2))]
    for w in V:
        J=[]
        for l,r in I:
            for n in range(floor(w*l),floor(w*r)+1):
                L=max(l,(F(n)+a)/w);R=min(r,(F(n+1)-a)/w)
                if L<=R:J.append((L,R))
        I=J
    return I
def basechart(c,p):
    if c==F(1,12):p=()
    return sorted([(t,t) for t in p]+[(F(1,12)-(F(1,12)-c)/13,F(1,12)+(F(1,12)-c)/11),(F(5,12)-(F(1,12)-c)/5,F(5,12)+(F(1,12)-c)/7)])
def half_layers(m,a):
    out=[]
    for t,r,sign in [(F(1,12),13,-1),(F(1,12),11,1),(F(5,12),5,-1),(F(5,12),7,1)]:
        L=12*m*(F(1,12)-a)/r
        for k in range(max(0,floor(L-a)+1)):
            lo=(k+a)/(12*m);hi=min(k+1-a,L)/(12*m)
            p=t+sign*lo;q=t+sign*hi
            out.append((min(p,q),max(p,q)))
    return sorted(out)
def maxmargin(v):
    # all maxima are at reduced denominators dividing a speed pair sum or 2v
    qs=set(i+j for i in v for j in v)
    return max((F(min(min(a*w%q,q-a*w%q) for w in v),q),F(a,q)) for q in qs for a in range(1,q//2+1))
cases=0;multi=0
for B,c,p in BASES:
    assert intervals(B,c)==basechart(c,p)
    assert intervals(B,F(1,12))==basechart(F(1,12),())
    assert intervals(B,F(1,12)+F(1,10000))==[]
    for m in range(1,101):
        V=B+(12*m,)
        # check the literal layer intervals at 4 thresholds, including top peak and component boundaries
        peak=F(m,12*m+5)
        for a in {c+(F(1,12)-c)/4,c+(F(1,12)-c)/2,c+3*(F(1,12)-c)/4,peak}:
            if not c<a<=F(1,12):continue
            real=sorted(intervals(V,a)); predicted=half_layers(m,a)
            if real!=predicted: raise ValueError((B,m,a,real,predicted))
            cases+=1
        # full max check first 20 to avoid quadratic high denominator scans
        if m<=20:
            M,t=maxmargin(V)
            assert M==max(c,peak)
            if peak>c: assert t==F(5*m+2,12*m+5)
        if peak<=c:
            assert intervals(V,c)==[(t,t) for t in p]
    for m,n in product(range(1,19),range(2,25)):
        if n<=m:continue
        peak=F(m,12*m+5)
        if n*peak/m>1-peak or peak<=c:continue
        V=B+(12*m,12*n)
        assert intervals(V,peak)==[(F(5*m+2,12*m+5),)*2]
        assert intervals(V,peak+F(1,100000))==[]
        multi+=1
print('exact filtration comparisons',cases,'multi-tail ratio checks',multi)
```

## Three archive lenses and peer

- [opus S228 BBK effective metagraph descent](https://github.com/eliottcassidy2000/math/commit/ec5e8a40b0d2f65aef9543de7ad7050b71dd03cc): a type abstraction can forget literal edges. Here we do quotient by reflection but retain all four labeled legs rather than merely their maximum or a graph-density surrogate; no BBK theorem about these combs is asserted.
- [opus S102 rank rigidity](https://github.com/eliottcassidy2000/math/commit/7e6f7585ca7e27f4d88089532363d17cab1a5abd): its 2x2 determinant solve motivates the marked binding-pair arithmetic. For the maximizer above c the explicit determinant 5q-12a=1 proves the denominator is primitive; no higher-dimensional rigidity conclusion.
- [opus S394 translation-invariant Freiman blindness](https://github.com/eliottcassidy2000/math/commit/40fe65971aa2c183d3bd02a06bd13622c033f019): two bases sharing the same upper chart may differ at isolated pinches. The true origin and arithmetic phase 12m t0=0, rather than an unmarked additive energy, are what allow the synchronized-tail proof.
- [Gauss dilation valuation tariff](https://github.com/eliottcassidy2000/each-problem/commit/8afe886da49e4ac5b05f3690fdb4910fcecabc97): this gives an infinite class of exact maximizing-threshold denominators from the plateau and single primitive binding pair. [Terminal volume jet](https://github.com/eliottcassidy2000/each-problem/commit/52267b97d496c3db30eaf5d309be49ee264bdad2) is the local derivative of the exact formula in section 2.

Supporting lookup: abstract-structures, numerology, translations searched for plateau ladder Farey; no indexed matches. Source untouched. Neither arbitrary 13-speed bottom-spectrum rigidity nor unrestricted LRC is asserted.
