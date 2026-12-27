# Transfer 646 — exact missing-penultimate Farey roof, and the entire compact covering ladder

Source [Klein S329](https://github.com/eliottcassidy2000/math/commit/eefb4487ddc74aa95493c76dfc92852f930dba94) proves the spread ladder and identifies the binding 13-speed example {1,...,11,13,84} with M=7/89. We isolate the precise Farey slope responsible for 89 and generalize it to arbitrary q. The covering condition, not a random search, determines the entire compact subfamily.

Let q>=3, C_q={1,...,q-1,q+1}, s=s(q)=min{b:2<=b<q, gcd(b,q)=1}, and p the reciprocal of s modulo q in [1,q-1]. In particular p>=2. Write F_V(t)=min_{v in V}||vt|| and M(V)=max F_V. Let K be a positive integer >=q not already in C_q.

## 1. Exact roof

If q does not divide K, M(C_q union {K})=1/q, attained at 1/q. If q divides K and 2K>=qs, then

    M(C_q union {K})=K/[q(K+s)],
    t*=p/q-1/[q(K+s)].

The threshold 2K>=qs is sufficient for the formula, not claimed necessary. The second roof is 1/(q+2) rather than 1/(q+1).

Proof. For consecutive reduced fractions a/b<c/d of the Farey sequence of order q-1, bd is positive, bc-ad=1, and b+d>=q. On their intervening cell the AP clearance is precisely min(bt-a,c-dt). Indeed any integer pair (h,v), 1<=v<q, is either on or outside the two bounding fractions. Express it in the unimodular basis (a,b),(c,d); on the left the coefficients satisfy u>=1,v'<=0, giving vt-h>=bt-a, and on the right the reflected inequality holds. The endpoint runners attain both bounds. The mediant is the roof peak, of value 1/(b+d). The extra q+1 never increases this AP clearance. At 1/q it has phase 1/q, so the nonmultiple assertion follows.

If b+d>=q+2 the AP roof is at most 1/(q+2). If b+d=q+1, the speed q+1 is integral at the mediant t0; on either branch ||(q+1)t||<=(q+1)|t-t0| and AP clearance <=1/(q+1)-|t-t0|. Their maximum possible minimum is 1/(q+2). Thus both classes are below or at U=K/[q(K+s)] when 2K>=qs.

It remains to bound the roofs b+d=q. At t0=(a+c)/q, K is integral, and its distance is <=K|t-t0|. On any branch with declining slope b or d at least s, clearance is <=min(K|t-t0|,1/q-s|t-t0|)<=U. Every denominator in such a mediant is coprime to q; the only smaller slope is 1. By reflection this branch is the left of 1/q with t in [0,1/q]. On [0,1/(q+1)], the joint speed-1 and q+1 clearance is <=min(t,1-(q+1)t)<=1/(q+2). On [1/(q+1),1/q], q+1 has distance (q+1)t-1=1/q-(q+1)|t-1/q|, so the minimum with K is <=K/[q(K+q+1)]<=U. This exhausts the core.

For attainment, the left Farey neighbor of p/q has denominator s, because ps=1 mod q. The right neighbor has denominator q-s. Our t* lies on the left branch, since its distance from p/q is smaller than 1/(qs). AP clearance there equals U; K has distance K/[q(K+s)]=U since Kp/q is integral. The (q+1)-phase is p/q-(q+1)/[q(K+s)], lying in [U,1-U]: the lower inequality is (p-1)(K+s)>=q+1-s, which holds since K>=q and p>=2; the upper follows p<=q-1 and U<=1/q. Thus every speed clears U.

If 2K>qs, equality in the upper-bound argument is possible only at t* or its reflection. Indeed the smaller-roof bounds are strictly lower; slope s is unique as the smallest allowed slope after the endpoint branch is excluded. Hence for any further collection E of exterior speeds, if K is included and q|K and 2K>qs, the same U remains exact iff each e in E passes the single literal residue test at t*. At equality 2K=qs that test is still sufficient, but other maximizing roofs may exist. If no exterior speed is a q-multiple, all preserve the original maximum at 1/q. This gives a marked multi-owner certificate, not a claim for arbitrary shifted phases.

## 2. Covering determines exactly the permitted heights

This board has q+1 distinct speeds (n=q+2 counting stationary runner). It is primitive by speed 1. For coverage of every divisor 2,...,q+2, only q and q+2 are missing from C_q's divisibility support. Thus necessarily and sufficiently K is a positive multiple of L=lcm(q,q+2), always >q+1. Every such K satisfies 2K>=qs since L=q(q+2)/gcd(q,2) and s<=q-1. So the preceding exact formula holds at every covering height, strictly increasing in K.

Compactness in the archive means K/(q+1)<q+1. Therefore K<(q+1)^2. If q is odd, L=q(q+2)=(q+1)^2-1 and there is exactly one compact rung. If q is even, L=q(q+2)/2, and there are exactly two: L and 2L. The minimum is always the first rung and equals L/[q(L+s)]. This is an *all-height* proof for this specific body, not the full compact wedge.

At q=12, s=5,p=5,L=84; the two compact rungs have M=7/89 (t=37/89) and M=14/173 (t=72/173). The source's binding case is the unique minimum on this whole body ladder. At q=6, s=5,L=24, M=4/29<1/7; at q=4, s=3,L=12, M=1/5 exactly. For odd q>=3, L>qs, and for even q>=8, s<=q/2-1<q/2+1=L/q: the latter follows since phi(q)>2, so a nontrivial unit and its negative give one between 2 and q/2. Hence all those covering rungs are strictly above 1/(q+1); the two small q cases are the precise exceptions to strictness.

The source's arithmetic spread ladder remains valid, but the compact wedge claim cannot follow from the spread witness alone. This formula explains a binding point without requiring an accounting-based safe-mass bound, with exactly the active Farey/puncture register.

## 3. Replay and three archival connections

Run roof.py for independent exact zero-cell optimization: 2,361 single-extra controls (q=3..24, K<=9q) and 34 compact covering controls (q=3..25), all passed. The proof above is uniform; the census is only a check.

- [S61 A2/Voronoi and torus/Fano selection](https://github.com/eliottcassidy2000/math/blob/main/00-navigation/S61.md): a local geometry selects an exceptional orbit without being determined by scalar palette data. Here the modular inverse p of s selects the actual Farey branch, not just its denominator.
- [S159 positive marked path-cover operator](https://github.com/eliottcassidy2000/math/blob/main/00-navigation/S159.md): preserving the marked-arc tropical data matters when substituting a gadget. The added q+1 runner similarly removes the entire next peak layer; a scalar core maximum cannot describe that change.
- [KPS S21 separated Paley/Gauss and Eisenstein fields](https://github.com/eliottcassidy2000/math/commit/f8ddaec60a4cd7bfc390541f79ae1f334f6a2bde): the asserted LRC field obstruction is heuristic, not proved by field mismatch; our exact rational roof is controlled by the least nontrivial unit modulo q, distinct from either field. Could these marked rational slopes survive a genuine cyclotomic reformulation?
- [Gauss four endpoint phase certificate](https://github.com/eliottcassidy2000/each-problem/commit/83899181d8a568af901a470a7a31abfee967f5b7): the continuous phase kill test can use two literal intervals; here the unshifted roof with the two best reflected marks gives an exact maximum. Next: removing a different interior speed can create merged Farey cells, so identify which new roof replaces s(q) before attempting a two-missing-body theorem.

Index 4210; source klein:2026-07-18:S329; transfer 646/5047. No general LRC or compact-covering conjecture asserted.
