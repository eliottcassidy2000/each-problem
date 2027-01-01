# S32 transfer: the Farey deletion-state polynomial and the one-hole apex certificate

**Scope.** Exact all-order result for a subset of the bounded interval of speeds, at threshold at most the reciprocal of that interval's height. In particular it solves the entire AP-window one-hole collar and any one extra integer speed at threshold 1/14. It does not provide a uniform measure floor for arbitrary twelve positive speeds.

## Sources and distinction

- [June 19 S32, HYP-2650 and HYP-2651](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54154); directly read both scripts and archived outputs: [separation](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2650-lrc-invariant-separation.md), [core-gap output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_core_gap_atlas_codex_s32.out). The unshifted positive-core predicate is essential. The source's optimal word (q,sorted folded residues) automatically determines M, since M=min(folds)/q; this is not evidence of an independent reconstruction theorem. Likewise the missed histogram determines L_y by definition.
- [THM-826](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-826-farey-profile-theorem-interval-core-measure.md) already proves the complete interval profile. [THM-1031](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-1031-farey-sup-companion-and-AP-core-height-bound.md) is the widest-gap companion and apex height method. [Later S34](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/07-reflections/lrc14-ap-window-single-hole-collar-codex-s34.md) independently establishes the single-hole Q=14 table and reports that a naive global exact-row collar conjecture is false. Credit these prior results; the extension here is an all-subset divisor minimum, the structured *joint bad-mask* law, and the all-order one-hole formula.
- [HYP-2934](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/05-knowledge/hypotheses/HYP-2934-lrc14-summand-multiplicand-farey-bridge.md) keeps rational binding pairs distinct from unmarked multiplicand fibers. The present local atoms keep the two actual endpoint denominators and the two physical lists of multiple speeds.

## 1. Arbitrary deletion profile

Let N>=2, C any subset of {1,...,N}, and 0<=lambda<=1/N. Define m_b=min{c in C:b divides c}, with infinity for an empty set and 1/infinity=0. Then

    measure {t mod 1: ||ct||>lambda for all c in C}
      = sum_{1<=b,d<=N, gcd(b,d)=1, b+d>N}
            [1/(bd) - lambda/m_b - lambda/m_d]_+.

The pairs are ordered; each occurs exactly once. Strict versus weak inequalities differ only on a finite set (at lambda=0, C empty is immediate).

Proof: A danger tooth centered at j/c has radius lambda/c. At its reduced center a/b all possible speeds are the multiples of b; the largest retained radius is lambda/m_b. In the complete cyclic Farey sequence F_N the two endpoints of a cell have reduced denominators b,d, adjacent distance 1/(bd). Any tooth about a Farey center reaches no further than the neighboring center, because lambda/b <= 1/(Nb) <= 1/(bd). The equality case affects only measure zero. Thus only endpoint teeth enter an open cell, and their consumed sides have the stated widths. For completeness the unique oriented neighboring fractions for each eligible pair are obtained from determinant one (choose a modulo b by ad=-1 mod b, then the numerator of the right fraction is (ad+1)/b; use 0/1 or 1/1 at boundary). Conversely Farey adjacency gives gcd(b,d)=1 and b+d>N. This proves the sum; if a center is inactive, treating its radius as zero merely splits measure at an artificial cut. It does **not** forbid merging physical safe components through such a center.

The complete interval C=[1,N] specializes exactly to THM-826. For every fixed subcore the bounded-threshold curve is piecewise affine and convex; breakpoints occur at 1/[bd(1/m_b+1/m_d)] for nonzero slopes, when inside the domain. At fixed threshold, the only information needed about C for the formula is the array of its smallest surviving multiples. This is an exact addressed L1 observer, not a claim that coarse additive or residue summaries determine unrestricted max-min clearance.

## 2. Joint bad masks in the whole deletion bank

Put Q=N+1 and lambda=1/Q. For t away from finitely many walls let B(t)={c in [1,N]:||ct||<1/Q}. In an open Farey cell a/b<t<a'/d, the previous reasoning gives the stronger statement

    B(t) = {b,2b,...,kb} union {d,2d,...,ld}

with k=floor(1/(Qb(t-a/b))) truncated at floor(N/b), and analogous l from the other endpoint (empty segment allowed). The formula is for off-wall t; at zero distance handle the limit. Since b+d>=Q, at least one of b,d is >=Q/2, so that endpoint contributes at most one speed. Consequently **every positive-measure bad mask is a consecutive multiple-prefix, possibly with one extra speed**. The complete interval has no empty mask of positive mass: for adjacent b,d its two radius sum is (b+d)/(Qbd)>=1/(bd).

Let D be the deletion set, and w_S=measure{t:B(t)=S}. Then

    G(D) = sum_{S subset D} w_S.

This is a literal zeta transform, not an approximation by pair incidences. Its Boolean Möbius coefficients are nonnegative, vanish outside the stated support rule, and can be found by checking only the walls in the two endpoint multiple lists of each cell. No independence assumption is made. This connects measured state words in HYP-2650 to the actual physical core condition in HYP-2651 without passing through a sumset normalization.

At Q=14 the exact bank has 58 Farey cells, 177 danger-wall cells, and 63 nonzero masks. The support-size histogram is

    size:   1  2  3 4 5 6 7 8 9 10 11 12 13
    masks: 13 32  4 3 2 2 1 1 1  1  1  1  1

The two-cell formula, independent direct wall scan, and Boolean Möbius inversion agree for all 8192 deletion sets. This describes the *whole* subset safe-mass function, including higher-order deletions; it is not an unrestricted LRC statement.

## 3. All-order one-hole formula

Delete e in {1,...,Q-1}. Only the centers of reduced denominator e lose the largest tooth. Around a reduced a/e with neighboring b,d, the two possible newly uncovered side lengths before its own residual tooth are (Q-e)/(Qeb) and (Q-e)/(Qed), respectively: the left neighbor's right endpoint is a/e minus the first length and the right neighbor's left endpoint is a/e plus the second. If 2e<=Q-1 there is a residual radius 1/(2Qe) on both sides. Both side lengths exceed that radius, since b,d<=Q-1<2(Q-e). If 2e>Q-1 there is no residual radius and the sides merge. At e=1, use the cyclic center 0 with both neighboring denominators Q-1. Each side's possible neighbor denominators run once over the e consecutive integers Q-e,...,Q-1 coprime to e, using the modular inverse determinant relation. Hence the exact single-hole measure is

    mu_e(Q) = (2(Q-e)/(Qe)) sum_{Q-e<=b<Q, gcd(b,e)=1} 1/b
              - 1_{2e<Q} phi(e)/(Qe).

It is strictly positive for every e and Q>=3. Its fixed-e asymptotic Q mu_e(Q) -> phi(e)/e follows directly. More precisely when 2e<Q,

    mu_e(Q) = phi(e)/(Qe) + (2/(Qe)) sum_{1<=c<=e,gcd(Q-c,e)=1} (c-e)/(Q-c),

so the coefficient of Q^-2 is periodic in Q modulo rad(e), and

    phi(e)/(Qe) * (Q+1-2e)/(Q-1) <= mu_e(Q) <= phi(e)/(Qe).

No claim is made that the all-Q minimizing deletion has a simple formula.

Q=14: e1..13 respectively

    1/14, 11/364, 11/273, 97/4004, 103/2860, 7/858,
    4319/51480, 950/21021, 3273/56056, 1520/63063, 4733/76440,
    426/35035, 6617/194040.

Drop 6 is the unique minimum in the AP-window, drop 12 the unique second. This reproduces S34 without brute-force wall sorting and resolves the specific AP-window subgoal of S32. In particular it does not exclude S34's later counterexample to an arbitrary-core exact-row classification.

## 4. One-apex extension, Q=14

Let C_e=[1,13] minus e. If a new positive integer w not in C_e makes the safe set empty, then every connected open safe component of C_e must be contained in one of the circular, pairwise separated w-danger teeth, each of length 2/(14w). Write L_e for the widest *physical* component, joining through a missing Farey center if required. Necessarily w<=floor(2/(14L_e)); equality is included. This is an all-order finite compiler for any Q, not a bound on arbitrary-height cores.

The exact Q=14 bank (e, widest safe width, upper bound on w, all w passing the cover test) is

    1  1/28  4  [1]
    2  11/728  9  [2]
    3  1/84  12  [3]
    4  9/1232  19  [4]
    5  1/140  20  [5]
    6  5/1848  52  [6]
    7  3/208  9  [7]
    8  2/147  10  [8]
    9  1/91  13  [9]
    10  4/637  22  [10]
    11  1/112  16  [11]
    12  1/245  35  [12,24]
    13  1/168  24  [13]

For each candidate not in C_e the exact interval containment condition on a component (a,b) is that an integer k satisfies max(|wa-k|,|wb-k|)<=1/14 (equivalently check the nearest integer to w(a+b)/2). The only solutions are restoring e, and e=12,w=24. Thus every thirteen-element speed set formed from a single-hole [1,13] and an arbitrary extra speed has strict clearance >1/14 except the full AP and the known Goddyn–Wong {1,...,11,13,24}. The exception statement is about absence of strict clearance, and no appeal to the general Lonely Runner Conjecture is needed.

## 5. Reproducibility: exact integer grid for Q=14

All walls and cell lengths have integer coordinates after multiplication by D=5045040 = lcm(14b:1<=b<=13). The following Python 3 replay uses only integer arithmetic. It compares the full 8192-entry formula against an independent direct wall histogram, and tests every eligible apex.

```python
from math import gcd,lcm
from collections import Counter
Q,N=14,13
D=lcm(*(Q*b for b in range(1,N+1)))
F=(1<<N)-1
def walls(C):
    return sorted({0,D}|{((Q*a+s)%(Q*v))*(D//(Q*v))
                          for v in C for a in range(v) for s in (-1,1)})
def danger(v,l,r):
    p=(l+r)*v%(2*D)
    return Q*min(p,2*D-p)<2*D
W=walls(range(1,N+1))
h=[0]*(F+1)
for l,r in zip(W,W[1:]):
    S=sum(1<<(v-1) for v in range(1,N+1) if danger(v,l,r))
    h[S]+=r-l
z=h[:]
for bit in range(N):
    for s in range(F+1):
        if s>>bit&1:z[s]+=z[s^(1<<bit)]
pairs=[(b,d) for b in range(1,N+1) for d in range(Q-b,N+1) if gcd(b,d)==1]
assert len(pairs)==58 and len(W)-1==177 and sum(x>0 for x in h)==63
for deleted in range(F+1):
    m=[0]+[next((v for v in range(b,N+1,b) if not deleted>>(v-1)&1),0)
           for b in range(1,N+1)]
    R=lambda b:D//(Q*m[b]) if m[b] else 0
    f=sum(max(0,D//(b*d)-R(b)-R(d)) for b,d in pairs)
    assert f==z[deleted]
print(Counter(s.bit_count() for s,x in enumerate(h) if x))
for e in range(1,N+1):
    C=[v for v in range(1,N+1) if v!=e]
    W=walls(C); gaps=[]
    for l,r in zip(W,W[1:]):
        if any(danger(v,l,r) for v in C):continue
        if gaps and gaps[-1][1]==l:gaps[-1]=(gaps[-1][0],r)
        else:gaps.append((l,r))
    L=max(r-l for l,r in gaps)
    B=2*D//(Q*L)
    def covered(w,l,r):
        k=(w*(l+r)+D)//(2*D)
        return Q*max(abs(w*l-k*D),abs(w*r-k*D))<=D
    bad=[w for w in range(1,B+1) if w not in C and
         all(covered(w,l,r) for l,r in gaps)]
    assert bad==([12,24] if e==12 else [e])
    print(e,L//gcd(L,D),D//gcd(L,D),B,bad)
```

Independent audit: the divisor minimum/no-intrusion proof and single-hole formula, all 13 measures, 8192 core masks, 63 positive mask coefficients, 58 Farey cells, 177 wall cells, and all 245 apex bound candidates reproduce. The one-hole widest-gap compiler does not apply to arbitrary unbounded twelve-core rows without a positive interval supplied from elsewhere.

## Next question

The later S34 tail counterexample keeps old drop-6 mouths while adding mass. Can a general replacement speed be priced as a vector of *two-endpoint multiple-prefix* defects on these exact 63 mask atoms, before adding any new clock? This would make a finite marked induction on replacements possible without treating a common bad-mask histogram as a sufficient global witness.
