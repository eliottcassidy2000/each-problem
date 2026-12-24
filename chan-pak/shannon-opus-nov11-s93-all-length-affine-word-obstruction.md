# S93 transfer: exact circular-cut obstruction to affine stay-block digits

Historical source [Opus Nov11 S93](https://github.com/eliottcassidy2000/math/commit/e07f05b9fee231e59ba7c474fd52c59bc63d3980), lane digits P4 ([full source](https://github.com/eliottcassidy2000/math/blob/e07f05b9fee231e59ba7c474fd52c59bc63d3980/04-computation/experiments/s93_chanpak_wave_20261111/digits/PROOFS_finish.txt)). The source establishes a finite check through length 24, explicitly lacking an all-length proof. The following proves the classification, sharp defect and its dynamical meaning.

## Circular-cut theorem
Use the source's stay-block word letters a,c, W subset of {1,...,k} the a-positions; A=2^k,
```
V=sum_{p in W} 2^(p-1), U=sum_{p in W} 2^(k-p),
D= #{p:p,p+1 in W} + sum_{p>q in W}2^(p-q-1),
sigma=[1 in W], eps=[k in W].
Delta=VU-(A-1)(D+sigma eps).
```
For 0<r=|W|<k, put w equal to the number of circular runs of W (one run may wrap over the two ends). Then
```
Delta >= w(2^r+2^(k-r)-2)>0.
```
At fixed k,r the exact minimum is 2^r+2^(k-r)-2, and the minimizers are precisely the k rotations of the contiguous r-block. Over all nontrivial W the minimum is 2^(floor(k/2))+2^(ceil(k/2))-2. Empty and full W have Delta=0 (including k=1). There is no mixed exact affine stay-block digit, at any length.

**Proof.** Work in Z/k. Let C_j=|W intersect (W+j)| and E_j=r-C_j, half the symmetric difference under the j-shift. Thus E_0=0, E_1=w, E_j=E_(k-j). In the ordinary linear position order let c_j count pairs at positive distance j; C_j=c_j+c_(k-j) for 1<=j<k, including the doubled count when k even and j=k/2. Also D+sigma eps=C_1+sum_{j=1}^{k-1}2^(j-1)c_j. Expansion of VU gives
```
VU = r 2^(k-1)+sum_{j=1}^{k-1} (2^(k-1+j)+2^(k-1-j))c_j.
Delta = (A-1)E_1 - sum_{j=1}^{k-1}2^(j-1) E_j.
```
The second identity is obtained by collecting the two circular directions: after subtracting (A-1) times the weighted linear pairs the surviving coefficient is 2^(j-1)+2^(k-j-1). This is why both ends must be named before forming the circular ledger.

Triangle inequality for symmetric differences gives E_j<=w min(j,k-j); trivially E_j<=min(r,k-r). As w>=1, together E_j<=w min(j,k-j,r,k-r). Put u=min(r,k-r). By summing nested layers,
```
sum_{j=1}^{k-1}2^(j-1) min(j,k-j,u)
 = sum_{i=1}^u sum_{j=i}^{k-i}2^(j-1)
 = 2^k-2^(k-u)-2^u+1.
```
Substitution yields the bound. If w>=2 it is strictly above the proposed minimum. If w=1, W is a circular interval and direct intersection of intervals gives E_j=min(j,k-j,r,k-r), attaining equality in every layer. Minimizing the resulting expression over r gives balanced cardinality. This also covers k=2 where the circular adjacent-pair count includes the wrap. k=1 has no nontrivial W. For full W, V=U=A-1 and D=A-2, sigma=eps=1, as in the archive.

## Actual iteration, not merely one scalar identity
The archived 4-coordinate rooted state is (h,e,B,g), with B>=g>=1 for any actual marked tournament (including a singleton). Its block update is
```
h' = h-sigma e+V B-D g
e' = eps g
B' = A B-U g
g' = g.
```
For a mixed nonempty W, the exact recurrence for t>=1 iterates of this fixed block is
```
h_(t+1)-h_t = V A^t (B_0-U g/(A-1)) + g Delta/(A-1).
```
Indeed B_t=A^t(B_0-Ug/(A-1))+Ug/(A-1); after one step e_t=eps g. The exponential coefficient is strictly positive since U<A-1 and B_0>=g. Consequently
```
h_t = alpha A^t + beta t + gamma   (t>=1),
alpha=V(B_0-Ug/(A-1))/(A-1)>0,
beta=g Delta/(A-1)>0.
```
All quantities are rational but h_t is integral. An exact affine recurrence h_(t+1)=a h_t+b on any infinite tail would force a=A by exponential growth and then force beta=0 by the nonconstant linear drift, contradiction. This proves failure for **every multiplier**, not just the source's a=2^k. The nonempty exact fan words a^k are different: the source identifies their affine class e=g and common fixed point. Empty c^k leaves h constant. Thus repeated mixed words cannot provide the noncommuting affine digit pair targeted by S93. Moving marks or a larger block class remain separate.

Exact replay: all 262,108 nonempty proper masks at k=2..17 obey the stated run-weighted bound and the minimum equality iff one circular run. Integer check V,U,D, run count; the general proof is the circular-cut argument.

## Research links
- [Mar7 S35 position-character decomposition](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061): keep named positions when extracting an invariant. The present cancellation depends on the two cyclic directions, not just r.
- [Jul8 S158 long-AP tail floor](https://github.com/eliottcassidy2000/math/commit/61b9d6fe828056cd081623f6af8ca98fc40eb0bb): a length-stratified shape controls a residual. Its computational tail claim does not establish this theorem; here the run bound is all-length.
- [Jul19 boxeph S139 blocker economy](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2541-from-boxeph-2026-07-19-boxeph-s139-s-per-tower-hei.md): distinguish structural channels instead of flattening a scalar census; the run multiplicity is the binding channel here.
- Peer [relative Rule90 contact horizon](https://github.com/eliottcassidy2000/each-problem/commit/ade333513b4dfcd7a3bddb2849a8cf6ea69a4d9c) similarly distinguishes equal weights by adjacency; here the circular adjacency deficit controls the full all-lag sum.

No claim of an unrestricted Chan–Pak obstruction: this applies only to the fixed stay-block grammar under literal iteration. Next question: can moving-mark pairs use compensating linear drift of opposite signs, or is positivity retained on every actual state?
