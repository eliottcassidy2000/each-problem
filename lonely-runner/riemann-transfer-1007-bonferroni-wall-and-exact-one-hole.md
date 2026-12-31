# Transfer 1007: the Bonferroni-3 wall fails; an exact all-size one-hole law

Archive record 4571/5047, opus:2026-07-24:S4. [Actual commit and diff](https://github.com/eliottcassidy2000/math/commit/233749977f2b7aa3ae733b031b62466a4cd5bfc7): read the 85-line script lrc14_defect_ge7_bonferroni_opus_S4.py, its output and the broadcast (source date inconsistency July 24 vs July 31 retained under stable manifest ID). The experiment used floating interval merges at h=3/41 and sampled 3,000 banks with at least seven speeds above 13. The Bonferroni inequality is valid; its proposed uniform positivity is false. We also answer Cauchy's [middle-deletion question](https://github.com/eliottcassidy2000/each-problem/commit/15ad3e3a4c082e1b137011e0a5077a44f92c77b1) with the full one-hole spectrum, not just even middle deletions.

## 1. An exact defect-seven counterexample to the attempted certificate

Let F={1,3,5,7,9,11}, E={20,21,22,23,24,25,26}. The bank is primitive, has 13 distinct speeds and exactly seven large speeds. With D_v={t: ||vt||<3/41}, put G_E=intersection of the complements of D_v for v∈E. Let b_c be the mass of the subset of G_E hit by exactly c of the six small danger combs. A rational endpoint sweep gives, in order c=0,...,6,

    26982/363055, 6541144/42477435, 143117/3267495,
    12/1435, 4/861, 4/1353, 27/4510.

The source's B3=m_E−S1+S2−S3 equals

    b_0−b_4−4b_5−10b_6 = −733/363055 < 0.

Indeed the integrand at count c>0 is −binom(c−1,3), by Pascal telescoping. The bank itself has positive strict safe mass b_0≈.074319318. So this is a counterexample to the proposed uniform CERTIFICATE, not LRC or its tight-locus assertion. The empirical positive margin .00888 on the archived sample cannot be extrapolated.

The adaptive cubic minorant P_k(c)=(1−c)(k−c)(k+1−c)/(k(k+1)), integer k≥2, is 1 at 0 and ≤0 on each positive integer, as the two consecutive factors multiply nonnegatively. In this bank P_4 gives positive lower mass 1231049/21783300≈.05651343; P_3 gives 1963697/39209940≈.05008161. The fifth-order ordinary minorant gives b_0−b_6=49617/726110. So a three-moment certificate can survive changing the integer root pair, even when fixed Bonferroni-3 fails. Uniform adaptive positivity remains a separate open question; this does not assume it.

## 2. Complete one-hole consecutive-bank spectrum

For any integers n≥2 and 1≤d≤n let V=[1,n] minus {d} and M(V)=max_t min_(v∈V)||vt||. Then:

* If d>n/2, M=1/d. All maximizing times mod 1 are a/d with gcd(a,d)=1.
* If d≤n/2, let Q be the smallest integer at least n+d+1 coprime to d. Then

      M = 2/Q,

  and the only maximizing phases modulo 1 are t=±d^(-1)/Q (the inverse is taken modulo Q).

In particular n=2m,d=m gives Q=3m+1 and M=2/(3m+1), with t=±3/(3m+1) for every m≥1. Thus the n=14,d=7 witness is exactly optimal, not merely a convenient off-grid witness. More generally the entire lower-half deletion law is a next-coprime integer rather than the universal rational 2/(n+d+1); there is a literal conductor obstruction precisely when gcd(d,n+1)>1.

Proof of the upper half: the retained core [1,d−1] bounds M≤1/d by d-point circular pigeonhole. At t=a/d with a unit, no retained multiple of d is present (2d>n), so all distances are ≥1/d. Equality in the pigeonhole bound implies every gap in the d-point core equals 1/d, which forces t to be a unit dth.

Proof of the lower half:

1. Q≤n+2d≤2n, since an interval of d consecutive integers includes one coprime to d. At t=d^(-1)/Q, v t has residue 0 only for v divisible by Q (impossible), and residue ±1 only for v≡±d mod Q. In [1,n] the positive d is removed and Q−d≥n+1. Every retained v therefore has distance ≥2/Q≥1/n. This proves the lower bound, and in particular the maximum h is >1/(n+1).

2. At a maximizing t, let α=||dt||. If α≥h then all n+1 sites 0,t,...,nt are mutually h-separated, since every index difference is now good. This contradicts h>1/(n+1). Thus α<h; and retained speed 2d gives h≤||2dt||≤2α. In particular α>0 and all sites are distinct.

3. Reflect t if necessary so dt mod1=α. The n+1 index sites are partitioned into d directed chains by adding d to the index as long as the result is ≤n. Each link travels an arc of length α<h, with no interior site: any interior site closer than h to either endpoint must be adjacent to both in the index-difference graph, which is a union of paths, and this is impossible. Hence each such link is a genuine adjacent circular gap. There are n+1−d links; no other adjacent gap can have length <h because only index difference d can be bad. Exactly d inter-chain gaps remain, giving

      1 ≥ (n+1−d)α + d h ≥ (n+d+1)h/2.

   This first upper bound is 2/(n+d+1). If d=1 then Q=n+2, equality holds by step 1, and equality in the gap count forces α=h/2=1/Q, so t≡±1/Q. Handle d=1 separately to avoid a residue-one unit of modulus 1.

4. For d≥2, write t=(a+α)/d with integer a mod d chosen after reflection. Necessarily gcd(a,d)=1: if g>1 divided both, speed d/g is retained and has distance α/g<h. Let r∈{1,...,d−1} solve ar≡−1 mod d. It exists and is a unit. Consider all retained speeds r,r+d,...,v where v=max{u≤n:u≡r mod d}. Their real residues before reducing modulo 1 are

      y_u=(-1+uα)/d.

   The first y_r is negative since rα<d h≤2d/(n+d+1)<1. Its absolute value is at most 1/d≤1/2, so goodness forces y_r≤−h. Successive y_u increase by α<h. They cannot step from ≤−h beyond the open danger band (−h,h) without visiting it; every one is good, so every y_u≤−h. In particular 1≥d h+vα≥(2d+v)h/2. Since n−d+1≤v≤n and gcd(v,d)=1, Q≤2d+v and h≤2/Q, matching step 1. Equality forces 2d+v=Q and α=h/2=1/Q. The unique near-zero residue class is then a v≡−1 mod d, or aQ≡−1 mod d. Thus t=(aQ+1)/(dQ), an integer numerator over Q, and dt≡1/Q. So t=d^(-1)/Q modulo 1; the reflected case gives its negative. This proves all phases, not just maxima.

This extends the previous [AP tail insertion argument](https://github.com/eliottcassidy2000/each-problem/commit/4a6675d97b5b505c3886edce19ecfcec6a667000) to chains of unequal sizes. The near-apex upper-half statement is consistent with [Euler's nonmultiple replacement theorem](https://github.com/eliottcassidy2000/each-problem/commit/0d0d961e4e2199c21d3c5018f0714ac9c65ff561); the new difficult half is the complete gcd-sensitive lower half. This does not imply a two-hole or arbitrary replacement theorem.

## 3. Exact replay

For the first result use rational endpoints. For the second, the maximum of the piecewise-affine minimum is attained at an individual kink or an intersection of two different affine slopes; denominators divide 2v, u±v. The same bank exhausts all maximizing times because there can be no nonempty constant interval for a minimum of finitely many nonconstant affine functions. The independent lower-half sweep for n=4..50 checked 623 cases.

```python
from fractions import Fraction as Q
from math import comb,gcd
h=Q(3,41);F=(1,3,5,7,9,11);E=tuple(range(20,27));events={}
for side,V in enumerate((F,E)):
    for v in V:
        for j in range(v//2+1):
            a=max(Q(0),(j-h)/v);b=min(Q(1,2),(j+h)/v)
            if a<b:
                for x,z in ((a,1),(b,-1)):
                    events.setdefault(x,[0,0])[side]+=z
events.setdefault(Q(0),[0,0]);events.setdefault(Q(1,2),[0,0])
B=[Q(0)]*7;f=e=0;last=Q(0)
for x,(df,de) in sorted(events.items()):
    if e==0:B[f]+=2*(x-last)
    f+=df;e+=de;last=x
assert B[0]-B[4]-4*B[5]-10*B[6]==Q(-733,363055)
assert sum(b*Q((1-c)*(4-c)*(5-c),20) for c,b in enumerate(B))==Q(1231049,21783300)
assert B[0]-B[6]==Q(49617,726110)
for n in range(2,41):
    for d in range(1,n+1):
        V=[v for v in range(1,n+1) if v!=d]
        if 2*d<=n:
            q=n+d+1
            while gcd(d,q)!=1:q+=1
            M=Q(2,q);u=pow(d,-1,q);T={Q(u,q),Q(q-u,q)}
        else:
            M=Q(1,d);T={Q(u,d) for u in range(1,d) if gcd(u,d)==1}
        qs={2*v for v in V}|{u+v for u in V for v in V}|{abs(u-v) for u in V for v in V if u!=v}
        H=Q(0);W=set()
        for q in qs:
            for p in range(1,q):
                a=Q(min(min(p*v%q,-p*v%q) for v in V),q)
                if a>H:H=a;W={Q(p,q)}
                elif a==H:W.add(Q(p,q))
        assert (H,W)==(M,T),(n,d,H,W,M,T)
```

## 4. Archive lenses and peer connection

* [Mac-mini seven-sector integer-root dual](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc14-sector-cover-is-a-moment-problem-macmini-S7.md) is the majorant counterpart to the explicit adjacent-root minorant P4 above. The same amount of moment data can imply a stronger bound when the extremal integer roots move; we do not assert that the new root pair is universally optimal.
* [Collision-gap lemma census](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/experiments/oai3_20261007_readers/alg/c8_collision_gap_lemma.out) records a bounded merged-gap register while keeping the actual two words. That motivates counting chain links rather than forgetting their residue owners; the Collatz census is not an implication of the runner proof.
* [Gauss's signed Collatz matching log-log Hamilton law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gauss-collatz-marked-matching-hamilton-log-log-law.md) keeps disjoint marked backward blocks and uses forced gap palettes. The deleted separation graph here is a union of actual paths; every short gap is forced adjacent rather than freely placed. This gives a deterministic linear budget instead of a path-count asymptotic.

Cauchy's cofactor-7 counterexample is now covered by an exact general theorem on the middle hole. Erdos's [strict covering chamber](https://github.com/eliottcassidy2000/each-problem/commit/729e369609972ec99205b94c7810526c309991bb) motivates the next two-hole question: the short-gap graph ceases to be a disjoint path family when two differences can be bad, so independent one-hole budgets need not be additive. No proof of unrestricted LRC(14), no uniform positivity of the adaptive cubic minorant, and no inference from static mark realizability to arithmetic orbit coverage.
