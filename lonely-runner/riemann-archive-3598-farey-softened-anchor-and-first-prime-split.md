# Anchors that retain isolated equality witnesses: safe softening and exact AP/GW first divergence

Rotation 3598, stable ID opus:2026-07-10:S204. Source [finite-union volume brick](https://github.com/eliottcassidy2000/math/commit/aa4e9c4b2d20ad8a79428967a96f8c2a66f4f946) verifies the sum of disjoint interval lengths as a measure lower bound. The brick is correct, but the archived inference that positive measure is equivalent to closed existence is not: [KPS S127 correction](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb) shows zero-measure Goddyn–Wong dilates in the stated residual class. Here is an exactly equivalent softened-measure target that still permits anchor proofs and captures isolated maximizers. Then we determine the entire initial blind band of two different tight families, with its first splitting prime.

## 1. An exact positive-measure reformulation, including equality

Let S be a nonempty finite set of positive integer speeds, M=max S, delta=1/14, and mu(s)=measure{t∈[0,1): all ||v t||≥s}. First divide all speeds by their gcd if desired; this preserves mu. For M≥2 define

    L=floor((2M−2)/14),
    theta=L/(14L+1) < delta,
    epsilon=delta−theta=1/[14(14L+1)].

The closed-safe set at delta is nonempty **iff** mu(theta)>0; equivalently

    mu(theta) ≥ 2epsilon/M.

For M small where theta=0, the equivalence is immediate by the sum-of-bad-measures bound (at most 7 distinct speeds if M≤7, and actually at most 7 in the theta=0 case; at seven the first-maximum argument below still works). For the actual thirteen-distinct-speed problem M≥13, so theta>0.

Proof: the endpoints of each runner's closed band are (j+s)/v and (j+1−s)/v. As s varies, endpoint crossings for distinct speeds occur at rational thresholds of denominator ≤v+w≤2M−1 (same speed only at 0 or1/2). Thus the set of possible topology changes in 0<s<1/2 is contained in Farey order 2M−1. The exact predecessor of 1/14 in that Farey sequence is L/(14L+1): any a/b<1/14 has b≥14a+1 and b≤2M−1, so a≤L and a/b≤L/(14L+1). This is the largest no-crossing relaxation certified solely by this denominator cap. If the closed-safe set at delta is empty, the continuous minimum has maximum strictly below delta; any positive-length safe component at theta would have a first birth at a forbidden interior crossing (or would still be alive at delta as a point). Equivalently an actual positive maximum below 1/2 has two opposite slopes active, so its value is a fraction with denominator ≤2M−1; thus it is ≤theta. Equality at theta has only finitely many points (nonzero slopes), not positive measure. This also handles theta=0, since the minimum is positive somewhere by avoiding its finite zeros. Conversely any closed-safe t0 at delta supplies a whole interval of radius epsilon/M at the softened threshold by the M-Lipschitz norm. Its circular length is 2epsilon/M; endpoints are harmless. No fixed positive floor at the original threshold is needed.

In particular S204's disjoint-anchor lemma may be applied at theta, with target 2epsilon/M, provided the band library is parameterized by threshold. This is an exact analytical reduction, not a proof of the softened floor. It also preserves literal singletons under scaling (normalize gcd to avoid artificially narrowing the allowed softening).

### Named boundary-owner derivative

For general rational s=A/B∈(0,1/2), all endpoint order is unchanged on either side until the next crossing; a safe conservative radius is 1/(2BM), truncated to stay in (0,1/2). Each closed-safe component [l,r], including isolated l=r, has nonempty sets L_l={v: fractional part vl=s}, U_r={v: fractional part vr=1−s}. At left softening by h≥0, its left endpoint moves by −h/max L_l and right endpoint by +h/max U_r. Thus, within the radius,

    mu(s−h)=mu(s)+h Σ_all_closed_components [1/max L_l+1/max U_r].

For hardening s+h only nondegenerate components survive, and their endpoints move inward by h/min L_l and h/min U_r:

    mu(s+h)=mu(s)−h Σ_positive_components [1/min L_l+1/min U_r].

At a crossing exactly on the radius these formulas still hold by continuity of measure. Proof: the active floor constraints are linear inequalities in h. Take the most restrictive of the tied constraints, and retain every closed component, not just nonempty interior components. No new constraint can become active before another endpoint crossing. Isolated points become genuine intervals under softening and disappear under hardening. Coincident owners at positive endpoints also cause a derivative jump, so a second difference of the scalar mass alone is NOT the isolated-point count; the named extrema are required. 500 random exact interval suites at 1/14 verified both identities (474 coincident-owner component checks and 722 isolated components).

## 2. A full blind band for AP versus Goddyn–Wong; first unread prime

Let r≥6 be divisible by6, n=r+1 the number of moving speeds, and

    A=[1,r+1],           G=[1,r−1] union {r+1,2r}.

These are the tight AP and the known [Goddyn–Wong](https://www.sfu.ca/~goddyn/Papers/063tight_lonely_runner.pdf) accelerated family. Their exact equality locus was derived in the [last pass](https://github.com/eliottcassidy2000/each-problem/commit/0d161bd0e6d4d254224a98d7c549fc61e65236eb): precisely primitive times a/(r+2). At any such time the two active constraint owners are the odd residues ±a^-1 modulo r+2, present in both sets. Therefore both full safe regions initially expand identically as the threshold s decreases from 1/(r+2).

Let P be the least prime not dividing r (P≥5 and P≤r−1: take a prime divisor of r−1). Define Q=2r+P. We prove their full safe regions agree for

    2/Q < s ≤ 1/(r+2),

and their measures also agree at s=2/Q. Their exact first measure divergence is

    mu_G(s)−mu_A(s) = Q/(P r) * (2/Q−s)
    for 2/(Q+1) ≤ s ≤ 2/Q.

The first split is the birth of exactly two new G-components at t=±2P^-1/Q mod1. This is a concrete prime-factor mechanism rather than an asserted numerical analogy.

### Proof of first divergence

No topology change can occur at a threshold with reduced denominator greater than the largest pair sum 3r+1, except s=0 or1/2. For s≤1/(r+2), a reduced fraction with numerator≥3 would require denominator≥3r+6, impossible. Hence the only possible events in our range are 1/k, 2/k. The events between 1/(r+2) and 2/(2r+P) thus have form 2/(2r+j), 4≤j<P.

For j odd, the denominator 2r+j exceeds any common-speed pair sum (≤2r). It also exceeds any pair sum involving the removed r in A. The only candidate pair for the inserted 2r in G has other speed j. At a putative event the reduced time denominator is a multiple of 2r+j, hence exactly 2r+j since any pair sum is ≤3r+1. Equality requires j a≡±2 mod(2r+j), impossible because j<P is odd and has a prime divisor dividing r. (A same-side crossing cannot rescue it; the equality residues themselves fail.) So there are no such events.

For j even write j=2k, so threshold=1/(r+k), with 2≤k<P. The reduced time denominator must be r+k or 2(r+k), because three times this denominator exceeds any pair sum. At denominator r+k, every primitive time is safe for all common speeds and both changed speeds: all are nonzero modulo r+k, including 2r since k<r. Neither changed speed can be active because gcd(r,k)>1, so a unit numerator cannot multiply r or 2r to ±1 mod(r+k). Consequently these are the SAME local boundary events in both families. At denominator 2(r+k), a pair of common speeds (or any pair involving r in A) cannot have sum or difference large enough; in G a new event involving 2r would require r a≡±1 mod(r+k), also impossible. Hence every actual boundary change before 2/Q either does not occur or is shared by the two families, with identical local constraint geometry. The initially identical safe regions remain identical; one may formalize this as induction over the finite list of endpoint intersections.

At s=2/Q, Q odd, the only possible new event is 2r+P=Q. Choose a=±2P^-1 mod Q, a unit because gcd(P,r)=1. The two active speeds are P and 2r (residues ±2). The only positive speeds <Q with residue ±1 would be (Q−P)/2=r and (Q+P)/2=r+P, both absent from G. No speed has residue0. All other speeds in G are therefore strictly safe there. The two active opposite constraints give isolated points at ±a/Q and each expands with slope 1/P+1/(2r) under threshold decrease. In A, no such crossing is possible since Q>2r, and r is at residue ±1, excluded. There are no possible intervening events before 2/(Q+1). Summing two births gives the displayed formula. This also proves the two sets of safe times differ at the split itself while their masses do not yet differ.

Example r=12, P=5, Q=29: AP13 and GW13 have identical measure throughout [2/29,1/14], namely (23324/6435)(1/14−s). At s=2/29 they share measure 1666/186615. New GW points t=12/29,17/29 satisfy active residues at speeds5 and24. Below the split, through s=1/15, the excess mass is (29/60)(2/29−s). The first splitting relaxation is precisely 1/406. At r=30 the first prime is7 and threshold2/67 (2/65 does NOT distinguish); at r=210 the first prime is11 and threshold2/431.

The entire safe set, not just an equality of two moments, is blind to the change over an explicit band. This is a genuine obstruction to local near-threshold measure tomography of extremal shape. The proof does not assume the unrestricted classification of tight families. In particular, S127's Schur count needs a marked feature beyond any observer restricted to this blind band.

### Reproduction (exact Fractions)

    from fractions import Fraction as F
    from math import gcd
    def mu(S,d):
        R=[(F(0),F(1))]
        for p in S:
            A=[((F(j)+d)/p,(F(j+1)-d)/p) for j in range(p)]
            i=k=0;B=[]
            while i<len(R) and k<len(A):
                l=max(R[i][0],A[k][0]);u=min(R[i][1],A[k][1])
                if l<=u:B.append((l,u))
                if R[i][1]<A[k][1]:i+=1
                else:k+=1
            R=B
            if not R:break
        return sum(u-l for l,u in R)
    for r in [6,12,18,24,30,60,90,210]:
        P=next(p for p in range(2,r) if gcd(p,r)==1)
        Q=2*r+P
        A=list(range(1,r+2)); G=list(range(1,r))+[r+1,2*r]
        z=F(2,Q);s=(z+F(2,Q+1))/2
        assert mu(G,s)-mu(A,s)==F(Q,P*r)*(z-s)
        assert mu(G,z)==mu(A,z)
        t=(z+F(1,r+2))/2
        assert mu(G,t)==mu(A,t)

Also exhaustively checked the exact first distinct piecewise-affine interval for moving-speed counts n=7,13,19,25,31,37,43,49,55,61,91. All agreed with the theorem, including the 7-clock exceptions.

## Retrieved archive links and peer direction

- [Singer cyclic boundary exit trades](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/singer-interval-endpoint-trades.md): internal comparisons cancel; retain named first selected/unselected ends. The derivative identity here is another exact boundary-only computation, but its tied owners are direction-specific.
- [Strict safe core to logarithmic prime denominator](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/core-interval-to-logarithmic-prime-denominator.md) explicitly leaves the tight interval-free case outside the strict-anchor regime. The Farey predecessor repairs the logical measure interface without claiming its prime-denominator bound extends to isolated witnesses.
- [Numerology 29, Artin prime-sum collision and decoder-shore threshold](https://github.com/eliottcassidy2000/numerology/blob/main/29/20261216-artin-prime-sum-and-lonely-runner-decoder-shore.md): 29 is the first AP/GW split denominator because 5 is the first prime absent from12. The separate 17+29=23+23 rank ambiguity and 29/196 decoder attachment cutoff inspire a collision/readout comparison; no numerical identification is claimed.
- [Peer S289 occupancy bound](https://github.com/eliottcassidy2000/each-problem/commit/32b80ef1e86771a2eca35b8318a13f1a049fef01) correctly refuses to apply positive measure to closed singleton cases. Our softened threshold supplies an exact equivalent positive target, but changing the threshold changes its physical occupancy coefficients too. [S176 marked two-head decoder](https://github.com/eliottcassidy2000/each-problem/commit/ded9c388784d2f34931fb9b6503f90c0aeb0dfee) suggests the same question of first distinguishing mark rather than an observer that is blind at every near-threshold value.

General LRC and the softened floor remain unproved.
