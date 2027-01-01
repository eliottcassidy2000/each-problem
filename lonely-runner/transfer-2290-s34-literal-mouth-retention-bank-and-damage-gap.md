# S34 transfer: an exact unbounded-clock bank for the literal drop-6 mouths

**Scope.** This proves a finite height reduction and exact first damage tariff for every positive integer speed against the FOUR SPECIFIED physical drop-6 intervals. It also counts arbitrary twelve-speed cores for which they remain actual connected components. It does not prove that low total safe measure forces such retention.

## Archive and prior result

Read [S34's actual THM-541](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-541-lrc14-ap-window-single-hole-collar.md), [signed wall certificate](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_ap_window_single_hole_certificate_codex_s34.out), and [HYP-2654](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2654-lrc14-near-collar-tail-template.md), with its actual enumeration script and output. The finite scout finds only two below-cutoff AP-tail rows, and the naive exact-row classification is false. The archive's [THM-542](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-542-lrc14-one-tail-mouth-retention.md) and subsequent [THM-544](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/01-canon/theorems/THM-544-lrc14-two-replacement-ap-tail.md) close the first two replacement lanes by other methods. Do not infer the unrestricted mouth-retention conjecture from them.

Put lambda=1/14. Let U be the union of the two open intervals

    I1=(29/182,9/56), width 1/728
    I2=(29/168,27/154), width 5/1848

and their reflected intervals 1-I1 and 1-I2. Their total length is 7/858. These are precisely the THM-541 drop-6 mouths, with wall determinant numerators [3,5,5,3]. For C a finite set of positive integer speeds define G(C)={t mod1:||vt||>lambda for all v in C}, and damage

    d(C)=measure(U minus G(C)).
    d(w)=d({w}).

We work with literal physical times; dilation is not silently identified with translation or arbitrary readdressing.

## 1. Complete zero-damage bank, all positive speeds

The image of an entire open interval of length L under t -> wt must stay in ONE connected safe tooth of length 1-2lambda=6/7 in the unwrapped phase line if it has no positive-measure damage. (If a point of a mouth hits a closed danger tooth at an interior threshold boundary, an open subinterval on one side also hits; there are no isolated internal danger contacts of a nonconstant linear phase.) The endpoints may lie on the tooth boundary, but the open interval is strictly safe.

Apply this to I2. Necessarily w*(5/1848)<=6/7, so every zero-damage w is <=316. This is a proof cutoff, not a numerical search height assumption.

All endpoint arithmetic uses D=24024, with the two half-mouths at integer coordinates

    [3828,3861], [4147,4212].

A speed w passes exactly when for each [l,r] there is an integer k satisfying

    w*l >= k*D+D/14,   w*r <= (k+1)*D-D/14.

The only k to test is floor(w*l/D), since the first inequality forces that choice. Reflection supplies the other two mouths automatically.

The complete bank B of 104 allowed speeds is:

    1, 2, 3, 4, 5, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 20, 21, 22, 24, 26, 27, 28, 30, 32, 33, 36, 39, 41, 42, 43, 45, 47, 48, 49, 53, 54, 55, 59, 60, 61, 65, 66, 67, 68, 70, 71, 72, 73, 76, 77, 78, 79, 83, 84, 85, 89, 90, 95, 96, 99, 101, 102, 105, 111, 117, 123, 124, 128, 129, 130, 134, 135, 136, 140, 141, 142, 146, 147, 152, 153, 158, 159, 164, 165, 170, 180, 186, 192, 198, 204, 209, 210, 215, 216, 221, 222, 227, 233, 239, 267, 273, 279, 296

In particular max B=296, so any finite core of arbitrary size that retains all four literal mouths has max(C)<=296. Conversely every subset of B preserves all four as open sub-reservoirs. This supplies a completely finite conditional domain, independent of the original AP-tail shape. It does not say G(C) consists only of these four mouths.

## 2. Actual components versus sub-reservoirs

Within the exact bank B, the boundary at a left mouth endpoint l is active exactly when w*l mod D=D/14 (right danger wall), and at a right endpoint r when w*r mod D=13D/14 (left danger wall). Because the entire *interior* is safe, any equality at an endpoint must have this indicated side of the tooth. The complete owner sets are

    I1 left:  {13}
    I1 right: {12,68,124,180}
    I2 left:  {12,180}
    I2 right: {11,165}.

The mirrored endpoints have the same possible speeds and opposite wall directions. If a core contained in B hits the owner set at each endpoint, these endpoints lie outside G(C) and the four open mouths are precisely four connected components of G(C). If an owner class is missed, every speed has a positive interior-safe margin at the endpoint; therefore that mouth extends and is not a component of precisely the advertised length.

The I2-left owner set is contained in the I1-right set. Consequently the full maximal-component condition reduces to exactly

    C subset B,
    13 in C,
    C intersects {12,180},
    C intersects {11,165}.

These are marked endpoint hitting conditions, not scalar safe-measure criteria. All such twelve-element cores are automatically primitive: mandatory 13 and whichever speed from {12,180} ensure gcd=1. The two hit classes are disjoint and disjoint from 13. Inclusion-exclusion counts exactly

    binom(103,11) - 2 binom(101,11) + binom(99,11)
    = 7,623,814,265,144

primitive twelve-cores for which the four advertised intervals are actual maximal safe components (possibly with many other components). Hence the old-mouth component geometry alone is very far from recovering a unique speed row.

Even the original three owner speeds do not recover a unique core: if one insists on exactly the original owner sets at these endpoints, it means retaining 11,12,13 and excluding the additional owners 68,124,180,165. Every other nine-element choice from the remaining 97 allowed speeds has identical marked mouth owners. This gives binom(97,9) cores before any *total* mass test. These statements concern owner sets, not the S34 near-collar conjecture.

## 3. Sharp first three positive damages, all integer speeds

The primitive of the unit-period bad indicator is, for z>=0 and u=frac(z),

    P(z)=floor(z)/7 + min(u,1/14) + max(0,u-13/14).

For each physical interval (l,r),

    measure{t in (l,r):||wt||<=1/14}=[P(wr)-P(wl)]/w.

The centered primitive P(z)-z/7 has oscillation exactly (1/7)(6/7)=6/49, attained by following the rising and falling portions of the bad tooth on the unit circle. Thus each interval incurs an error of at most 6/(49w) from its length/7. Summing all four physical intervals gives

    d(w) >= 1/858 - 24/(49w).

This lower bound is increasing and at w=473 is already strictly greater than 3/23254. Hence every speed that can attain one of the three smallest strictly positive damages belongs to [1,472]. Exact tooth intersections at those 472 speeds, independently checked against the primitive, give 104 zeros and 368 positive values. The first three, each uniquely attained as a speed, are

    w=290: d(w)=1/12180
    w=108: d(w)=1/8316
    w=302: d(w)=3/23254.

The minimizer 290 clips only the left edge of I2 and the reflected edge: the positive-half clipped interval is (29/168,701/4060) with width 1/24360. (Here 701/4060=(14*50+1)/(14*290).) The next speed 108 clips only the right edge of I2 and its mirror, each width 1/16632. Speed 302 likewise clips that right edge, each width 3/46508.

For any finite core d(C)=measure(union of its speed-specific damage subsets of U). In particular the smallest positive d(C) is at least 1/12180, sharply attained even for a twelve-element core by taking 290 and eleven distinct speeds from the undamaged drop-6 core. Every core with 0<d(C)<1/8316 must use 290 and otherwise only speeds from B, so its damage is exactly 1/12180 and its clipped physical pair is the same. This is a literal first-excess theorem for old-mouth damage, not a claim about the first excess in total G(C).

More generally a damage budget eta<1/858 forces a quantitative bound on *every* speed in C:

    max(C) <= floor(24/[49(1/858-eta)])

whenever d(C)<=eta. This supplies a bounded-height reduction for any small-damage branch and uses no assumptions on the number, relations, or positions of replacement speeds. The zero-damage geometric cutoff above is stronger at eta=0.

## 4. Exact cost of missing a boundary owner, conditional on full retention

One can also charge missing endpoint owners without testing the rest of the circle. At a left endpoint t=L, the nearest possible preceding right danger wall for w in B is at

    (floor(wL-1/14)+1/14)/w.

At a right endpoint R select the earliest succeeding left wall

    (ceil(wR+1/14)-1/14)/w.

Remove the entire owner class for the designated endpoint from B; take the nearest such wall among the remaining bank. The exact half-mouth extension, before any additional constraint from a different endpoint, is then bounded below by the following table:

    missing owner class       nearest speed, wall numerator   forced extension
    [13]                      239, 533                        1/21749
    [12,68,124,180]           267, 601                        1/14952
    [12,180]                  209, 505                        1/35112
    [11,165]                  222, 545                        1/34188

A numerator here is over 14 times the listed speed, preserving the marked wall. The four nearest speeds are unique. For every subset of the remaining bank, no actual danger can enter the displayed extension interval, so at least that interval is additional safe mass; the mirror adds the same length. If several endpoint classes are absent, these four named extensions are mutually disjoint (their lengths are much smaller than the intervening gap). The table is an exact local lower tariff and is sharp for a single absent class on the unrestricted complement-bank model. It does not itself charge enough to imply the global second-collar threshold.

## 5. Exact replay

The computations below use only integer coordinates and rational comparing, with a separate direct tooth intersection check. For unbounded w the proof cutoff above, rather than this finite replay alone, establishes the first damages.

```python
from fractions import Fraction as F
from math import comb
D=24024
I=[(3828,3861),(4147,4212)]
def P(x):
    k,u=divmod(x,D)
    return k*(D//7)+min(u,D//14)+max(0,u-13*D//14)
def direct(w,l,r):
    return sum(max(0,min(w*r,k*D+D//14)-max(w*l,k*D-D//14))
               for k in range(-1,w+2))
rows=[]
for w in range(1,473):
    a=sum(P(w*r)-P(w*l) for l,r in I)
    b=sum(direct(w,l,r) for l,r in I)
    assert a==b
    rows.append((F(2*a,D*w),w))
B=[w for damage,w in rows if damage==0]
assert len(B)==104 and max(B)==296
positive=sorted((d,w) for d,w in rows if d>0)
assert positive[:3]==[(F(1,12180),290),(F(1,8316),108),(F(3,23254),302)]
assert positive[3][0]>positive[2][0]
assert F(1,858)-F(24,49*473)>positive[2][0]
E=[x for interval in I for x in interval]
owners=[[w for w in B if w*e%D==(D//14 if i%2==0 else 13*D//14)]
        for i,e in enumerate(E)]
assert owners==[[13],[12,68,124,180],[12,180],[11,165]]
assert comb(103,11)-2*comb(101,11)+comb(99,11)==7623814265144
for i,e in enumerate(E):
    candidates=[]
    for w in B:
        if w in owners[i]:continue
        if i%2==0:
            k=(14*w*e-D)//(14*D)
            wall=14*k+1
        else:
            k=-(-(14*w*e+D)//(14*D))
            wall=14*k-1
        candidates.append((abs(F(e,D)-F(wall,14*w)),w,wall))
    candidates.sort()
    expected=[(F(1,21749),239,533),(F(1,14952),267,601),
              (F(1,35112),209,505),(F(1,34188),222,545)][i]
    assert candidates[0]==expected and candidates[1][0]>expected[0]
```

Independent audit confirmed all 472 damage checks, 104-speed bank, each owner class, exact count, three positive minima and certified infinite tail, and four missing-owner distances.

## Next obligation

HYP-2654 asks whether *small total safe measure* forces this literal geometry (or a carefully justified equivalent address). We have established one direction and its exact finite and first-damage structure, not the converse. The remaining task is to bound compensating new safe mass outside U when a damaging clock occurs, with the shared debt profile on each named interval. In particular damage below 1/8316 now reduces to one forced physical clock, while undamaged full component preservation is a small bank with a two-hit constraint. The wide arbitrary-core branch remains open.
