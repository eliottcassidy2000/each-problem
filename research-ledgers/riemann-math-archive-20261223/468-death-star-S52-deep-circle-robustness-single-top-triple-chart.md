# Transfer 468 — deep circles survive controlled outsiders; complete single-top nonray chart

Frozen index 4032, [death-star S52 THM-979 Part I actual source and Lean/recon](https://github.com/eliottcassidy2000/math/commit/66886988f17d8968664eb91d559cd742cc21bbd5). Source proved the forward two-circle implication and had an extensive structured case split for the reverse. Transfer 467's bounded triple-ray theorem gives the reverse immediately, without that case tree. This session generalizes the circle certificate to several genuine outsiders and classifies every nonray triple when a single top speed lies above the cutoff. Written proof and exact replay, no new Lean build.

## 1. The two-circle certificate is robust well beyond the canonical range

Let m≥3, tolerance δ=1/m, and a set V of distinct positive speeds. Split it into base speeds ≤m and r outsiders >m. Fix a deep threshold K with K−r≥3. Suppose every outsider satisfies M≤(K−r−1)m. Then whenever C(t)≥K **all failing witnesses still share the same rational ray**.

Proof: at least h=K−r base runners fail, and the [triple-ray theorem](https://github.com/eliottcassidy2000/each-problem/commit/bec534e612b4a29d1dcef023e7d92870c40fc0db) gives them a common reduced center u/s. Their largest failing speed B≥h s and B≤m, so s≤m/h. If a failing outsider M had a distinct witness fraction, its distance from u/s would be ≥1/(sM), yet both are within 1/(mB) and 1/(mM) of the common phase. Hence m<s+sM/B≤(m+M)/h, forcing M>(h−1)m. Contradiction. Thus all bad witnesses share the ray. This argument allows arbitrary deletions from the base and arbitrary outsider residues; it is not a ratio or gcd hypothesis.

For every denominator s with at least K multiples in V, let b_s be the K-th smallest of those multiples and write b_s=s B_s. The EXACT deep set is the disjoint union of open circular arcs centered at reduced u/s and of radius 1/(m b_s). Forward: those K multiples all fail. Reverse: a shared witness ray is forced by the theorem, and its K-th smallest eligible speed is at most the largest failing speed. Distinct centers cannot overlap because K≥3. The exact all-q count follows with d=gcd(s,q),S=s/d,Q=q/d,H=floor((Q−1)/(m B_s)):
```
#deep = -1 + Σ_s d ∏_{ℓ|d, ℓ prime, ℓ∤S}(1−1/ℓ)
               [1_{S=1}+2 Σ_{h=1}^H 1_{gcd(h,S)=1}].
```
The proof of the modular lift multiplicity is Transfer 467; only the radius changes. The continuous measure is Σ_s 2φ(s)/(m b_s). For canonical V=[1..13], m=14,K=6 the qualifying denominators are exactly 1,2 with b_1=6,b_2=12, giving THM-979's two circles in both directions. Here is the generalized part of the source's next step: at the same K=6, one arbitrary outsider may grow to 4m=56, two to 3m=42, three to 2m=28, and *every* deep bad mask still lies on a literal common divisor ray. We do not claim the radius family survives arbitrary larger outsiders.

## 2. Every nonray triple for one top m<M≤2m

Now take two distinct base speeds a<b<m and a single top M=m+s with 1≤s≤m. A nonray triple means all three fail but their witness fractions are not all equal. There are exactly the following types; all inequalities are strict. A named qualifying triple has two mirror circular components. No nonray phase can have four failing speeds in this grammar, by §1 with K=4,r=1.

### Type A: the two base runners share a center

Necessarily a=d,b=2d, 2m<2d+M, gcd(d,M)=1. Conversely these conditions suffice. Indeed if the shared reduced denominator is d, then b=k d with k≥2; the distinct-top spacing condition gives k m < k d+M≤m+M≤3m, so k=2 and a=d. The determinant between d and M has nonzero magnitude <(d+M/2)/m≤3/2, hence exactly 1; coprimality is necessary and sufficient to construct the two signs. For one orientation choose d w_M−M u=1. Use witnesses (u,2u,w_M). The condition on 2m states exactly that the two open intervals of radii 1/(2md) and 1/(mM) intersect.

### Type B: the top shares a center with one base runner

Necessarily M=2d, the sharing base runner is d, the other is c∈[1,m−1] distinct from d with M+c>2m, and gcd(d,c)=1. Necessity: write M=k d, shared center denominator d, and apply the distinct-center spacing condition k m<M+c<3m, so k=2. The determinant between d,c is again nonzero of magnitude <(d+c/2)/m≤3/2, hence one. (Here the exact expression is obtained by multiplying the radius sum 1/(mM)+1/(mc) by dc.) Conversely choose d w_c−c u=1 and use witnesses u on d, 2u on M, w_c on c. The displayed inequality gives their open intersection, and reflection gives the opposite sign.

### Type C: all three centers distinct

The middle center must belong to M; a smaller middle denominator would violate the three-center Farey spacing proof of Transfer 467. Order the base centers from left to right, speeds a,b (the reverse orientation is reflection). Their cross determinant is a w_b−b w_a=1, because m|cross|<a+b<2m. In particular gcd(a,b)=1 and a+b>m. Let d1=a w_M−M w_a≥1 and d2=M w_b−b w_M≥1. Then
`M=b d1+a d2,quad m d1<M+a,quad m d2<M+b.`
Both d1,d2≤2 since M≤2m and a,b<m; not both 2 since a+b>m. Thus only the three forms M=a+b, M=a+2b, M=2a+b occur, with the displayed binding cross inequalities and coprimality. Conversely choose the extreme Bezout witnesses a w_b−b w_a=1 and set w_M=d2 w_a+d1 w_b. All three pairwise open intervals intersect exactly when the displayed inequalities and a+b>m hold. One-dimensional Helly yields a common phase. Reflection yields the other signed component.

The three types are exhaustive. They cannot produce multiple distinct types for the same unordered speed triple: A versus C would force a=1,b=2 from gcd(a,b)=1, but a+b≤m; B versus C would force one base equal M/2 and the other its half (or equal/zero), again violating coprimality or a+b>m. A versus B would force the chain d,2d,4d and gcd(2d,d)=1 for B, impossible. The possible C forms are distinct for a<b. For each qualifying type the witness construction is unique modulo common integer translation (Bezout); the two reflection signs are distinct because the determinant sign is nonzero. Thus at most two nonray components per triple. Exact interval endpoints are
`L=max_i (m w_i−1)/(m v_i), R=min_i (m w_i+1)/(m v_i)`;
count grid points by ceil(qR)−floor(qL)−1 on each periodic lift. The nonray intervals of different named triples are disjoint because four failures would have to share a ray. They contribute to S3 and depth exactly three, never to deeper masks.

## 3. Canonical base plus one top: exact census and first extension

At m=14, base [1..13], the counts of qualifying unordered base pairs for M=15,...,28 are
`3,4,7,4,8,5,6,10,10,7,9,15,8,6`.
The corresponding nonray component counts are twice these. Example M=17 has both the base-double case (6,12,17) and the all-distinct weighted mediant (2,13,17), since 17=13+2·2 and the cross inequalities hold. M=16 exhibits the top-double case (8,13,16).

At the first extension M=m+1, A is impossible because b<m and 2m<b+M would force b≥m. B is impossible because c<m and M+c≤2m. C's determinants must both equal one: a doubled determinant requires its endpoint speed >m−1, excluded. Thus all and only the coprime decompositions M=a+b (2≤a<b≤m−1) qualify. Each mirror component has length 1/(mab); the top center lies in the overlapping interval and does not truncate since a,b≥2. This recovers the three (2,13),(4,11),(7,8) pairs for m=14,M=15, with six signed components of total measure 633/56056. It agrees with the peer's first no-split repair, but describes the entire nonray interval, not just its endpoint.

## 4. Replay: exhaustive 82,215 triple interval checks

```python
from fractions import Fraction as F
from math import gcd,floor,ceil
from itertools import combinations
def chart(m,M,a,b):
    out=[]
    if b==2*a and 2*m<b+M and gcd(a,M)==1:
        u=(-pow(M,-1,a))%a if a>1 else 0
        w=(1+M*u)//a;out.append((u,2*u,w))
    if M%2==0 and M//2 in (a,b):
        d=M//2;c=b if a==d else a
        if M+c>2*m and gcd(d,c)==1:
            u=(-pow(c,-1,d))%d if d>1 else 0
            w=(1+c*u)//d
            out.append((u,w,2*u) if a==d else (w,u,2*u))
    if gcd(a,b)==1 and a+b>m:
        u=(-pow(b,-1,a))%a if a>1 else 0;w=(1+b*u)//a
        for d1,d2 in [(1,1),(1,2),(2,1)]:
            if b*d1+a*d2==M and m*d1<M+a and m*d2<M+b:
                out.append((u,w,d2*u+d1*w))
    Z=[]
    for w in out:
        L=max(F(m*u-1,m*v) for u,v in zip(w,[a,b,M]))
        R=min(F(m*u+1,m*v) for u,v in zip(w,[a,b,M]))
        assert L<R;Z.extend([(L,R),(-R,-L)])
    return Z
def brute(m,M,a,b):
    I=[(F(0),F(1),())]
    for v in [a,b,M]:
        Z=[]
        for L,R,w in I:
            x=v*L-F(1,m);y=v*R+F(1,m)
            for n in range(floor(x)+1,ceil(y)):
                l=max(L,F(m*n-1,m*v));r=min(R,F(m*n+1,m*v))
                if l<r:Z.append((l,r,w+(n,)))
        I=Z
    return [(L,R) for L,R,w in I if a*w[1]!=b*w[0] or a*w[2]!=M*w[0]]
def clip(I):
    Z=[]
    for L,R in I:
        for t in range(floor(L),ceil(R)):
            l=max(F(0),L-t);r=min(F(1),R-t)
            if l<r:Z.append((l,r))
    return sorted(Z)
ct=0
for m in range(3,30):
    for M in range(m+1,2*m+1):
        for a,b in combinations(range(1,m),2):
            assert clip(chart(m,M,a,b))==sorted(brute(m,M,a,b))
            ct+=1
assert ct==82215
assert [sum(bool(chart(14,M,a,b))for a,b in combinations(range(1,14),2)) for M in range(15,29)]==[3,4,7,4,8,5,6,10,10,7,9,15,8,6]
```

Additional exact check of §1: 100 random base subsets of [1,13] plus r∈{1,2,3} outsiders within (5−r)·14, all p/q for q=2..99, total 485,100 phase comparisons, zero disagreements between direct depth≥6 and disjoint reduced-ray membership.

## Archive and peer links

- [Abstract-structures residue alias vs exact return](https://github.com/eliottcassidy2000/math/blob/5bb534e6cb16c0c35401414a1089bf18765aee76/05-knowledge/results/ramanujan_binary_golay_89_cell_associativity_six_mark_torsion_20261212.md) requires a bounded range to prevent false identification; the bound M≤(K−r−1)m similarly converts proximity of three witnesses into exact ray equality. Larger scales genuinely need named branch marks.
- [Numerology 15, honeycomb aliquot divisor fiber](https://github.com/eliottcassidy2000/math/blob/b06b8ede5ec8bdcf8f8147871a726508aa580343/05-knowledge/results/honeycomb_gap_aliquot_20261102/ARITHMETIC_AND_COUNTS.md): the divisor-sum equality 16→15 and 33→15 is separate from the 15-speed top extension; it motivates keeping actual preimages rather than merely counting a seam.
- [Translations odd-rank spread missing-row completion obstruction](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/odd-rank-spread-mixed-obstruction.md): a small outside register cannot create an independent lift until its precise allocation budget is met. Here outsiders can repair a deep phase only after surpassing the explicit spacing budget.
- Peer's [single-top no-split repair](https://github.com/eliottcassidy2000/each-problem/commit/1114400c2b5ac070e5a28e27ab27fd812d8e634e) and [four-outsider p43 two-shore complement](https://app.slack.com/archives/C0CR5PHT4LR/p1798272454679469) show that the exact marked arrangement, not just number of additions, determines a correction. Our one-top result completely classifies the first triple nonray intervals; for many outsiders the deep-ray cutoff is one-sided sufficient, and beyond it the classification remains open. No universal LRC14 or Erdős151 proof.
