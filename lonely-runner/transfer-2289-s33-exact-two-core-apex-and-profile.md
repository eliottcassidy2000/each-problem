# S33 transfer: exact two-core apex laws, not just binding-denominator extrapolation

**Scope:** All integer apex speeds on two specified near-interval cores, all orders q>=3; safe-measure profile on the high-clearance part when the apex is a multiple of q. Not the unrestricted Lonely Runner Conjecture.

## Source and priority

[June 19 S33 HYP-2652](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2652-lrc-speedset-invariant-stack.md) and [its actual scout script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_invariant_atlas_codex_20260619.py), [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc_invariant_atlas_codex_20260619.out) were read. The two numerical tail laws are made exact below. [THM-524](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-524-lrc-binding-pair-reduction-and-the-regions-reframe.md) already establishes the crossing reduction and observes the 7m/(84m+5) subfamily. [THM-826](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-826-farey-profile-theorem-interval-core-measure.md) provides the interval Farey profile. [S32 transfer](https://github.com/eliottcassidy2000/each-problem/commit/5de6218acd7c200f5707789b2aa189c59f54e160) provides the two-endpoint locality even for deletion cores.

Important priority: Goddyn and Wong, *Tight instances of the lonely runner*, INTEGERS 6 (2006), A38, [Theorem 2.3 and Section 4](https://www.sfu.ca/~goddyn/Papers/063tight_lonely_runner.pdf#page=4), already classify single-runner acceleration tightness by absence of an integer coprime to the replaced speed in a specified interval. Our plateau below is their n=q+2, replaced speed q, factor a specialization, **not a new tightness classification**. The proof here computes exact values outside that plateau, arbitrary integer apex speed, and a whole high-threshold measure profile. No claim that these formulas are historically novel beyond the actual checked sources.

## 1. Full two-core laws

Let ||x|| be distance to the nearest integer, M(S)=max_t min_{v in S}||vt||. Define

    A_q = {1,...,q-1}
    C_q = A_q union {q+1}
    r(q) = min{r>=2:gcd(r,q)=1}.

For q>=3 and every positive integer w:

    M(A_q union {w}) =
        1/q                        if q does not divide w,
        w/[q(w+1)]                 if q divides w.

    M(C_q union {w}) =
        1/q                        if q does not divide w,
        max(1/(q+2), a/(qa+r(q)))   if w=qa.

Duplicated speeds do not change M. In the second formula, r(q) is the smallest prime not dividing q, since a smallest composite coprime number would have a smaller coprime prime divisor; r(q)<=q-1.

### Farey tent lemma

On an open Farey cell of order q-1 with left endpoint p_1/b, right endpoint p_2/d, the AP envelope is the tent

    F_A(t)=min(b(t-p_1/b),d(p_2/d-t)).

Its peak is t0=(p_1+p_2)/(b+d)=p/s of height 1/s, where s=b+d>=q. Proof: for a clearance test lambda<=1/q, all AP teeth about a reduced Farey center with denominator i have largest radius lambda/i, and no tooth from a nonadjacent center intrudes past a neighboring center, because that neighboring gap has length >=1/[i(q-1)]. Thus clearance in a cell is exactly the stated two-endpoint rule at every test level <=1/q. The tent heights <=1/q imply that this range suffices. This is also a direct consequence of THM-826 locality, but here the cell slope is retained explicitly.

At a top cell s=q, b,d are the two positive residues with pb=1 and pd=-1 modulo q (b+d=q). The left and right slopes toward the base are b and d respectively. All units p occur exactly once.

### First core

If q does not divide w, at t=1/q every speed has distance at least 1/q. Since the AP envelope never exceeds 1/q, equality follows, and the same nonmultiple argument applies to C_q.

Otherwise w=qa, the apex is zero at every top peak. At distance delta on a top cell side of slope b,

    F_A<=1/q-b delta <=1/q-delta,
    ||wt||<=w delta.

Their minimum is at most w/[q(w+1)]. Cells of s>=q+1 have height at most 1/(q+1), no greater than that answer since w>=q. At t0=1/q move left by delta=1/[q(w+1)] toward the denominator-one side. The AP tent and apex then both equal the answer; the apex is before its first half turn since w delta<1/q<=1/3. This proves equality.

### Second core

Set L=1/(q+2), H=1/q. Every s>=q+2 cell lies below L, while in any cell of s=q+1, the added speed q+1 vanishes at its peak. The two-line bound just used with w'=q+1 and side slope at least 1 bounds the C_q envelope there by 1/(q+2). Hence only top s=q cells contribute above L.

For p not congruent to +/-1 modulo q, b,d are both >=r(q); the extra q+1 speed has phase p/q with distance at least 2/q. It cannot reduce the envelope in the high portion: F_A>=L confines delta<= (H-L)/2 =1/[q(q+2)], so that the change of its phase is at most (q+1)/[q(q+2)]<1/q. Thus the two high slopes b,d are unchanged.

At p=1, the left top slope 1 is replaced by q+1 on the high part. Indeed F_A>=L implies left delta<=H-L=2/[q(q+2)]. The q+1 speed phase, before the zero crossing, is H-(q+1)delta; after crossing its absolute value can be no more than (q+1)(H-L)-H=L, so cannot give strict high clearance. The right slope q-1 is unchanged on the high part: right delta<=(H-L)/(q-1), and the phase of q+1 lies between H and 2H, where its distance to an integer is at least H for q>=3. At p=q-1 the statements reflect. So **every high side has slope at least r(q)**, and the set of slopes is explicit.

If w=qa it vanishes at all top peaks. On the high side the minimum of H-r delta and w delta is at most w/[q(w+r)] = a/(qa+r). Along with the other-cell bound L this proves the upper formula.

For attainment when 2a>=r, take a side of minimal slope r, move delta=1/[q(w+r)] toward its Farey endpoint. If r<q-1 choose p with pr=1 modulo q, which is not +/-1. On the left side, the added q+1 speed has clearance >=2/q initially, and its phase changes by at most 1/q because w+r>=q+1. The AP and apex agree at the desired value. If r=q-1 take p=1 and move right: the added speed phase is between 1/q and 2/q by (q+1)delta<=1/q, so it still has clearance >=H. This again attains the desired value.

For 2a<=r, use t=1/(q+2). Every core speed is a nonzero residue modulo q+2. The apex w=qa has residue -2a, nonzero because 2a<=r<=q-1. This attains L. The equality case is included. This completes the proof.

## 2. Exact plateau and first excess

The proper accelerations which remain tight on C_q are exactly

    2 <= a <= floor(r(q)/2)

(and a=1 restores the full AP). This recovers the specialized Goddyn–Wong theorem, whose general gcd interval becomes 2,...,2a-1. The primorial controls the plateau length: to have at least m plateau entries including a=1, q must be divisible by every prime less than 2m, and this is sufficient. Thus q=6,30,210 have plateau lengths 2,3,5 respectively; these lengths are arithmetic consequences of least-coprime slopes, not an unexplained 2->3->5 numerical analogy. For m>=2 the minimal q is exactly the product of primes <2m.

Put a0=floor(r/2)+1. The first strict value is a0/(q a0+r). Its loss relative to L is in the opposite direction (positive clearance surplus),

    a0/(q a0+r) - 1/(q+2)
      = (2a0-r)/[(q a0+r)(q+2)].

The numerator before reducing the fraction is 1 for odd r, 2 for r=2. Later multiples strictly increase toward H, and nonmultiples attain H.

S33 source family A q=13 has M=a/(13a+1) for every a>=1. Family B q=12 has r=5 and M=1/14 at a=1,2, M=a/(12a+5) for all a>=3. It recovers 3/41,4/53,1/13; the archived 7m/(84m+5) is its a=7m subfamily.

## 3. Exact high-threshold safe measure (multiple apex)

For w=qa, write

    G(S;lambda)=measure{t: ||vt||>lambda for every v in S}.
    P(z,lambda)=floor(z)(1-2lambda)
                 + max(0,min(frac(z),1-lambda)-lambda),  z>=0.

The latter is exactly the safe length of the unit-period comb on [0,z]. Denote U_q={1<=b<q:gcd(b,q)=1}, and U'_q=(U_q minus {1}) union {q+1}. The full high profile is

    G(A_q union {w};lambda)
       = (2/w) sum_{b in U_q} P(w(H-lambda)/b,lambda),
                 1/(q+1)<=lambda<=H;

    G(C_q union {w};lambda)
       = (2/w) sum_{b in U'_q} P(w(H-lambda)/b,lambda),
                 1/(q+2)<=lambda<=H.

Proof: the previous top-cell analysis shows precisely which two one-sided intervals can contribute. Outside these top cells the envelope is <= lower threshold, so there is no omitted positive measure even at equality. On a side of slope b the core's high interval has length (H-lambda)/b, with the apex exactly zero at its central peak. Rescale the side length by w and take the comb P, then divide by w. In the AP, each unit b appears once on each side as p varies. For C_q exactly the two slope-one instances become q+1. All remaining slopes are unchanged as proved above. Disjoint sides justify the sum.

For fixed rational lambda in this range, the leading value as a grows is the core high measure times 1-2lambda; the error is exactly a bounded rational periodic function of a divided by a. Indeed P(z,lambda)-(1-2lambda)z depends only on frac(z), and the z are rational linear functions of a. At lambda=1/14 a valid (not asserted minimal) period is 35035 for q12, and 388080 for q13.

For lambda=1/14:
    
    q12 a=1..6: 0,0,1/1260,13/5880,1/294,283/64680
    q13 a=1..6: 0,1/182,5/546,1/84,11/780,29/1820.

These match the archived safe masses. Independent direct wall scans at a=1..100 for both q give 200 exact comparisons and no discrepancy. The full formula includes the boundary between missing and surviving components as the literal shape of P, rather than fitting the two maximum formulas.

## 4. Audit of the atlas's compressed tournament

The source's owner tournament orders each pair A,B by the total key (aggregate weight of A,A), with lexicographic label breaking ties. It is necessarily transitive. Its reported score histogram, directed triangles, SCC sizes, and Hamilton-path count (when computed) are all functions of the vertex count only: degrees 0,...,n-1; zero triangles; n singleton SCCs; one Hamilton path when n>=1. The sentinel -1 at n>12 is merely the code's refusal to compute. The apparent correlation with path count and cycle statistics is not independent evidence about geometry. (The source actually reports vertices and Hamilton-path sentinel correlations, not a nonzero triangle signal.) Keep owner weights or actual boundary addresses instead. Also the 640 are bank *labels*, not necessarily distinct speed sets: GW_24/tail12_24 and loose_36/tail12_36 are literal duplicate rows. The support6plus feature remains only the source's equal-subset proxy, not the disputed full Fourier-kernel floor.

## 5. Exact replay

For the scalar maximum, a positive local maximum either occurs at an individual peak or an intersection of opposing active affine slopes. Thus times with denominator in {v_i+v_j:i<=j} suffice; the set includes 2v_i. Reflection restricts to [0,1/2]. The following integer comparison independently checked 952 instances q=3..30, 12 multiples and five nonmultiple values for both cores.

```python
from math import gcd,lcm
def least(q):
    r=2
    while gcd(q,r)>1:r+=1
    return r
def exact(V):
    n,d=0,1
    for Q in {v+w for i,v in enumerate(V) for w in V[i:]}:
        for p in range(1,Q//2+1):
            x=min(min(v*p%Q,-v*p%Q) for v in V)
            if x*d>n*Q:n,d=x,Q
    return n,d
for q in range(3,31):
    for which in (0,1):
        C=list(range(1,q)) + ([q+1] if which else [])
        for a in range(1,13):
            n,d=exact(C+[q*a])
            p,r=a,q*a+(least(q) if which else 1)
            if which and p*(q+2)<r:p,r=1,q+2
            assert n*r==p*d
        for w in (q+1,q+2,2*q-1,2*q+1,3*q+2):
            n,d=exact(C+[w]);assert n*q==d
# Exact independent wall scan of high profile at 1/14
for q in (12,13):
    for a in range(1,101):
        w=q*a
        S=list(range(1,q))+([q+1] if q==12 else [])+[w]
        D=lcm(*(14*v for v in S))
        W=sorted({0,D}|{((14*k+s)%(14*v))*(D//(14*v))
                         for v in S for k in range(v) for s in (-1,1)})
        actual=sum(r-l for l,r in zip(W,W[1:]) if
          all(14*min(v*(l+r)%(2*D),-v*(l+r)%(2*D))>2*D for v in S))
        B=[b for b in range(1,q) if gcd(b,q)==1]
        if q==12:B.remove(1);B.append(q+1)
        from fractions import Fraction
        pred=0
        for b in B:
            k,R=divmod(a*(14-q),14*b)
            pred+=Fraction(2*(k*12*b+max(0,min(R,13*b)-b))*D,14*b*w)
        assert pred==actual
```

Independent audit reproduces both laws by a separate 736-case exact bank. All claims concern the specified near-interval cores only.

## Follow-up

The explicit slope replacement 1 -> q+1 is the small marked geometry that was missing from S33's total-order owner graph. For multiple added speeds w_i=q a_i, every high top-side argument reduces to a shared comb on delta; the next question is whether the least-coprime slope still selects the winning side and whether the exact floor can be expressed from a finite active clock crossing language. This is a concrete route to extend beyond one added speed with shared physical phase intact.
