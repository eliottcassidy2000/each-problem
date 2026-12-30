# Transfer 512: punctured-root Christoffel observer, exact defect formula
Source 2794 opus:2026-07-01:S13, [a45e199](https://github.com/eliottcassidy2000/math/commit/a45e199f6169affa6568564ccd39f8440ef26cfd). The one-hole harmonic OPUC magnitude and the negative Christoffel experiment are inherited. This extends them to arbitrary named punctures, proves the sign and norm, and quantifies the exact failure of the kernel as a nearest-gap observer. No unrestricted LRC theorem.

## One hole: sign, norm and every kernel rung
Let μ be uniform on n-th roots of unity except 1. Use standard monic convention Φ_{k+1}=zΦ_k−conj(α_k)Φ_k*, so α_k=−conj(Φ_{k+1}(0)). The inner products of distinct monomials below degree n all equal −1/(n−1), the diagonal is 1. Solving the linear equations gives
```
Φ_k(z)=z^k+(1/(n−k))Σ_{j=0}^{k−1}z^j, 0≤k≤n−1
α_j=−1/(n−1−j), 0≤j≤n−2
||Φ_k||²=n(n−k−1)/[(n−1)(n−k)].
```
At k=n−1 the norm is zero; the polynomial vanishes at every retained root. The source's positive reflection coefficient is the negative of the standard α in its own convention, not the standard signed α. Magnitudes agree. The centroid m_1=−1/(n−1) equals α_0 here. For 0≤d≤n−2 the exact kernel is
```
K_d(1,1)=(n−1)(d+1)/(n−d−1).
```
Indeed Φ_k(1)=n/(n−k) and the sum of squares of normalized evaluations telescopes by 1/[(n−k)(n−k−1)]. The full nondegenerate value is (n−1)².

## Arbitrary holes: exact position-space decoder
Let H contain 1 and h−1 other n-th roots; X is the remaining set of N=n−h≥1 roots, normalized uniform measure. Set Q(z)=∏_{w∈H\{1}}(z−w)=Σ_{j=0}^{h−1} q_j z^j. Then
```
K_{N−1}(1,1)=N [ n Σ_j|q_j|² / |Q(1)|² − 1 ].
```
Proof: the interpolating polynomial P=(z^n−1)/[(z−1)Q(z)] has zero set X. Its Lagrange basis is L_u(z)=P(z)/[(z−u)P'(u)] for u∈X. In degree <N those functions satisfy ||L_u||²=1/N and are orthogonal. Thus K=NΣ|L_u(1)|². Since P(1)=n/Q(1), P'(u)=n u^(−1)/[(u−1)Q(u)], we have L_u(1)=−u Q(u)/Q(1). Summing |Q(u)|² over X equals nΣ|q_j|²−|Q(1)|² from discrete Parseval, because the other holes are roots of Q. This proves the formula and retains all marked holes.

For intermediate degree d<N, write V_{jw}=conj(w)^j (0≤j≤d,w∈H), D=d+1. The normalized Gram matrix of the monomials is G_d=(n I_D−VV*)/N. Its determinant and any missing-point evaluation reduce to an h×h positive inverse:
```
det G_d=(n/N)^D det(I_h−V*V/n).
If the observer is hole w_l, K_d(w_l,w_l)=N[n(nI_h−V*V)^(-1)_{ll}−1].
```
Use Sylvester determinant and V*(nI−VV*)^(-1)V=n(nI−V*V)^(-1)−I. Invertibility follows from distinctness of X and degree d<N. This is a named low-rank register, not just a scalar moment.

## Same gap, unboundedly different kernel
Two holes H={1,e^(2πir/n)} give
```
K_{n−3}(1,1)=(n−2)[ n/(2 sin²(πr/n))−1 ].
```
All such clouds for n≥4 have nearest circular distance 1/n from the observer (at least one of its two immediate neighbors remains). For even n the r=1 and r=n/2 cases therefore have identical nearest gap but kernel ratio Θ(n²). More generally, fix h≥2 and let n run through multiples of h with n≥2h. The equispaced h holes give Q=1+z+...+z^(h−1), so K=(n−h)(n/h−1)=Θ(n²). For h consecutive holes 1,e^(2πi/n),...,e^(2πi(h−1)/n), Q→(z−1)^(h−1), hence Σ|q_j|²→binom(2h−2,h−1) and |Q(1)|²∼(2π/n)^(2h−2)((h−1)!)². Thus K∼n^(2h) binom(2h−2,h−1)/[(2π)^(2h−2)((h−1)!)²]. Again the observer's other immediate neighbor is present, so both nearest gaps are 1/n. Their ratio grows as n^(2h−2). This supplies an exact structural obstruction to treating Christoffel kernel size alone as a gap measure, even with the same number of missing atoms and same cardinality of the runner cloud. It does not say which cloud maximizes over time.

## Exact finite-field replay
The identities use only root-of-unity algebra (conjugation becomes exponent inversion). An independent replay at p=1009, generator 11, every r=1,...,n−1 and s=0,...,n−1 except s=r, for n in [4,6,7,8,9,12,14,16,18,21,24,28], with H={0,r} for s=0 or {0,r,s} otherwise, tested 2645 cases: no mismatch. It computes Lagrange evaluation by direct product versus coefficient Parseval:
```python
p=1009
def inv(a): return pow(a%p,p-2,p)
def mulroot(Q,u):
    R=[0]*(len(Q)+1)
    for i,c in enumerate(Q):
        R[i]=(R[i]-u*c)%p; R[i+1]=(R[i+1]+c)%p
    return R
ct=0
for n in [4,6,7,8,9,12,14,16,18,21,24,28]:
    w=pow(11,1008//n,p); z=[pow(w,j,p) for j in range(n)]
    for r in range(1,n):
        for s in range(n):
            if s==r: continue
            H={0,r} if s==0 else {0,r,s}
            X=[u for j,u in enumerate(z) if j not in H]; N=len(X)
            Q=R=[1]
            for j in H-{0}:
                Q=mulroot(Q,z[j]); R=mulroot(R,inv(z[j]))
            model=N*(n*sum(a*b for a,b in zip(Q,R))*inv(sum(Q)*sum(R))-1)%p
            total=0
            for u in X:
                a=b=1
                for v in X:
                    if u!=v:
                        a=a*(1-v)*inv(u-v)%p
                        b=b*(1-inv(v))*inv(inv(u)-inv(v))%p
                total=(total+a*b)%p
            assert N*total%p==model
            ct+=1
assert ct==2645
```
Regression check only; the theorem is by interpolation. The corrected distinction between the circle endomorphism monoid and automorphism group also matters: multiplication by an integer v with |v|>1 is not bijective on the circle, and finite empirical measures are all atomic irrespective of apparent spread. Thus neither an unmarked group law nor Szegő summability alone establishes physical clearance.

## Three archived lenses and peer
* [Aug 3 rank-two resolvent and local incidence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/gmc_single_edge_zero_mode_resolvent_update_independent_audit_20260803.py) keeps the marked matrix ports rather than only its global spectrum. Here need h missing columns.
* [July 1 time-space modular Verblunsky census](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_census_modular_verblunsky_kps.py) keeps binding modular inverses and physical collar lengths; our position-space kernel reads a different object.
* [MRB fourth-power Christoffel budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/erdos-mrb-smoothed-tv-christoffel-fourth-budget.md) distinguishes edge amplification from bulk, exactly the distinction here between clustered and spaced missing positions.

The [peer's local completion entropy](https://github.com/eliottcassidy2000/each-problem/commit/fd574f0227e14942fb98b3ea3bf4b035bd0da609) keeps a small marked register before counting the whole fiber; our h×h kernel does the same before recovering the full Gram inverse. For a tighter distance observer one must keep the *actual maximum gap/nearest atom* rather than just a kernel value.
