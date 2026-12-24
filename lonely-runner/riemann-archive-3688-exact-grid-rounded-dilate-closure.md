# Exact U-escape grid and all-height rounded AP13 closure

Rotation 3688, [death-star S14](https://github.com/eliottcassidy2000/math/commit/85474d694b5a868297541514553799ffa8e21325). Read the added LRCUEscape.lean and rounded-dilate probe. The source proves the per-period count 2N'/13+2 in Lean and experimentally tests 60 primitive DC round-dilates. We give an elementary sharper discrete proof and close the entire actual rounded-dilate family (nearest-integer, ties-to-even), with finite exact replay, not Lean verification.

## 1. Stay on the physical line, no rounding loss

Let v_i=L k_i+b_i, L positive integer, |b_i|<=B. Suppose a chosen s is 1/13-safe for the pure lift set {k_i:b_i=0}. On t=(m+s)/L, m=0,...,L-1, pure phases are fixed exactly. The impure coordinate has phase k_i s+b_i s/L+b_i m/L; it cycles through q_i=L/gcd(L,|b_i|) equally spaced points, each L/q_i times.

An open arc of normalized length 2/13 contains at most ceil(2q_i/13) distinct cyclic grid sites: lift the arc to a real interval, multiply by q_i, and count integers in an OPEN interval of length 2q_i/13. A wrapped arc is still one interval after choosing a different lift. Thus the exact grid-count upper bound is ceil(2q_i/13), not 2q_i/13+2. It is sharp for freely translated phase. If

    sum_{impure i} ceil(2q_i/13)/q_i < 1,

a physical m survives all impure danger arcs. This gives >=1/13 EXACT, with no extra B/(2L) loss. In particular if j<=6 and L>72B this suffices, since all q_i>=73 and 6ceil(2q/13)<q for q>=73 (73..78 explicit, q>78 immediate). At q=72 six freely translated arcs can partition the 72 sites into six consecutive twelve-blocks, so 72 is sharp for the unrestricted phase/count criterion, NOT necessarily for the actual correlated shifts k_i s+b_i s/L. This replaces the factorial auxiliary grid and L>91B threshold of S14, conditional only on the same pure witness.

## 2. Exact classification of every rounding chamber

Take V(lambda)={round_even(i lambda):1<=i<=13}; assume thirteen distinct positive speeds and exclude the pure integer dilate of AP13. Then

    M(V(lambda)) >= 1/13

without any DC restriction, for every real lambda! In particular every primitive DC rounded chart clears 1/13; a pure integer dilate cannot be primitive DC (primitive only for L=1, which lacks divisor 14).

Write lambda=L+sigma alpha, L nearest integer, sigma=±1, alpha in [0,1/2]. L>=1 for valid distinct positive charts. By symmetry of ties-to-even about an integer, residuals b_i=round_even(L i+alpha i)-L i satisfy v_i=L i+sigma b_i. For a fixed parity of L, b changes only at alpha=(2k+1)/(2i). There are exactly 39 distinct cuts including 0 and 1/2. Test each cut and each open chamber midpoint for both parities of L, retaining parity as a label. The result is 45 distinct residual words:
- all zero (excluded);
- 0000000000001, handled analytically below;
- 43 other words, all carrying a rational torus witness on a grid with denominator <=13 and margin >=1/12.

For each word choose a witness (s,u) with m_b=min_i ||i s+b_i u||>1/13. Given sign sigma and scale L, choose integer m nearest to L sigma u-s. Then t=(m+s)/L and

    ||v_i t|| >= ||i s+b_i u|| - b_i/(2L)
               >= m_b-B/(2L).

Here integer i m drops away, and the signed physical coordinate is within B/(2L) of the torus value. Consequently all L>=ceil(B/(2(m_b-1/13))) are certified. The maximum cutoff across all 43 words is 87. The lowest witness margin 1/12 occurs for 0000000000011; higher words have margins 1/11,1/10,1/9,1/8. No claim that this finite grid finds the true maximum for each word.

For single-impure word V=L{1,...,12} union {13L±1}, choose t=k/(13L) with L<=k<=12L and 13 not dividing k. Such k exists for every L>=1. Core distances >=1/13, tail distance ||±k/(13L)||>=1/13. The maximum is <=1/13 because the core is AP12; exact equality.

## 3. Finite lower-scale certificate

For each nontrivial residual and each sign, enumerate L from 1 to its cutoff minus 1, respecting the word's observed parity. Reject nonpositive or repeated speeds. 3,493 valid scale-word-sign triples remain, all primitive; 379 are DC. Direct rounded torus time certifies 2,458, and exact pair-sum/half-lander bank certifies the remaining 1,035, with zero failures. No sampling or arbitrary height restriction. The one-impure word and pure word are not included in this count.

Complete replay (Python 3 standard library only, exact Fraction; deterministic):

```python
from fractions import Fraction as F
from math import gcd, ceil
from itertools import combinations
from collections import Counter

def rnd(x):
    a=x.numerator//x.denominator
    r=x-a
    return a+int(r>F(1,2) or r==F(1,2) and a%2)

cuts=sorted({F(0),F(1,2)}|{F(2*k+1,2*i)
    for i in range(1,14) for k in range(i)
    if F(2*k+1,2*i)<=F(1,2)})
pats={}
for L in [0,1]:
    for x in cuts+[(a+b)/2 for a,b in zip(cuts,cuts[1:])]:
        b=tuple(rnd(L*i+x*i)-L*i for i in range(1,14))
        pats.setdefault(b,set()).add(L)
assert len(cuts)==39 and len(pats)==45

def witness(b):
    best=F(0);arg=None
    for q in range(2,14):
        for s in range(q):
            for u in range(q):
                m=min(min((i*s+a*u)%q,(-i*s-a*u)%q)
                      for i,a in enumerate(b,1))
                if m*best.denominator>q*best.numerator:
                    best=F(m,q);arg=(F(s,q),F(u,q))
        if best>=F(1,10):break
    return best,arg

def check(V):
    for q in sorted({a+b for a,b in combinations(V,2)}
                    |{2*v for v in V}):
        for p in range(1,q//2+1):
            if all(13*min(v*p%q,(-v*p)%q)>=q for v in V):
                return True
    return False

cnt=Counter();caps=[]
for b in pats:
    if b in [(0,)*13,(0,)*12+(1,)]:continue
    M,(s,u)=witness(b)
    assert M>=F(1,12)
    T=ceil(F(max(b),2)/(M-F(1,13)));caps.append(T)
    for L in range(1,T):
        if L%2 not in pats[b]:continue
        for sig in [-1,1]:
            V=tuple(L*i+sig*a for i,a in enumerate(b,1))
            if min(V)<=0 or len(set(V))<13:continue
            cnt['valid']+=1
            primitive=gcd(*V)==1
            dc=all(any(v%j==0 for v in V) for j in range(2,15))
            cnt['primitive']+=primitive
            cnt['DCprimitive']+=primitive and dc
            t=(rnd(L*sig*u-s)+s)/L
            if all(min(v*t%1,-v*t%1)>=F(1,13) for v in V):
                cnt['direct']+=1
            else:
                assert check(V),(L,sig,b,V)
                cnt['exact']+=1
assert len(caps)==43 and max(caps)==87
assert cnt==Counter(valid=3493,primitive=3493,
                    DCprimitive=379,direct=2458,exact=1035)
```

The computation verifies witnesses, not just absence of a counterexample in a random sample. The only unbounded step is controlled by the explicit Lipschitz inequality. Arbitrary offsets b in [-B,B]^13 outside nearest-rounding chambers with >=7 impure entries remain open.

## 4. Structural dictionary consulted

- [Intrinsic half-clock from conflicting first carry digits](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/intrinsic-half-clock-adjoint-carry.md): parity is marked at ties; using unmarked half-up and half-down would miss actual mixed rounding words at half integers.
- [Lift-pair permutation displacement](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s152-lift-pairs-to-permutation-displacements.md): actual phase labels are essential. Here each impure runner has a literal cyclic image and a named gcd fiber, so the physical-line count avoids a fictitious independent auxiliary grid.
- [Chessboard transpose thirteen channels](https://github.com/eliottcassidy2000/numerology/blob/main/13/chessboard-transpose-thirteen-channels-a89e107ed89f.md): separate fixed and paired sheets; here the alpha cut array has exactly 39 sites, with two parity sheets, but these counts are an echo rather than an identification with the chessboard rank.
- Peer Neményi KP S29–30 odd-quotient Monsky law suggests preserving parity on the original child even when the exterior quotient drops it. The 45-word rounding bank retains L parity through chamber boundaries and transfers only afterward.

Unrestricted LRC(14) remains open. This rules out nearest-rounded noninteger AP13 rays (including the large j>=7 cases from the source probe) as a source of margin below 1/13.
