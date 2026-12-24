# S6002 — Cyclic phase transport: complete equivariant Smith form and two-way cost

Source: [golden quintic polarized pentagon](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_quintic_polarized_pentagon_20261209/README.md). The source found index 5^4 in both directions for a pair of golden twists. The following resolves arbitrary multiplicities, all tame cyclic phases, all Smith slots, and the convex optimal marked comparison. It is a finite local coefficient theorem, not a construction of the global shtuka.

## 1. Phase-sensitive Smith form

Let p be an odd prime, m=p-1, C=Z_p[zeta_p], and tau(zeta_p)=zeta_p^g for a primitive root g mod p. Choose the Teichmuller unit epsilon lifting g. The eigenprojection eta=(1/m) sum epsilon^(-k) tau^k(zeta_p-1) is a uniformizer with tau(eta)=epsilon eta and eta^m=p times a unit in Z_p. The augmentation lattice U=eta C has translation action zeta_p and tau action. Write U_j for its twist by epsilon^j, j in Z/m. For two multisets A=(a_i), B=(b_i) of the same size r, compare direct sums U_A and U_B. Each has the same rational affine-group character: on a nonidentity multiplier the augmentation character is zero, on translations the twists are trivial.

An equivariant map is entrywise multiplication by x_{ki} in eta^[a_i-b_k]_m Z_p, because translation forces C-linearity and the multiplier forces the eigenweight. Here exponents are least nonnegative residues. This description proves the full marked normal form:

**Every injective equivariant map can be diagonalized by equivariant automorphisms of the two lattices, up to matching summands, into entries eta^d, d>=0 with d congruent a-b mod m. Conversely every such matched list occurs.**

Proof. Pick a nonzero entry of minimum eta-valuation. Ratios of any other entry in its column by this pivot are integral and have phase b_pivot-b_other, so elementary row clearing is an allowed automorphism. Ratios in its row analogously have phase a_other-a_pivot and allow column clearing. The remaining block still has all the required phases; full rank guarantees the next pivot. Each diagonal factor is eta^d times a Z_p unit, removable by scaling. This uses the same lattice on both shores; ordinary unmarked determinant reduction alone would lose the phase constraints. It also works for a tame degree-m cyclic totally ramified extension with the stated eigenspace structure and a translation operator generating C.

The cokernel of a pair is C/eta^d with its target twist and named cyclic filtration. If d=mq+s, 0<=s<m, its underlying Z_p Smith list has s copies of q+1 and m-s copies of q (zeros are unit factors). Indeed p^k acts with valuation mk, so lengths of p^k images are max(d-mk,0). The successive eta-layers have weights b+1 through b+d modulo m (the factor eta in U accounts for +1). This retains the missing phase rather than just the total index.

## 2. The index is cyclic flow, and a zero edge exists at optimum

Put c_i=#A_i-#B_i. Direct the phase circle i -> i-1 and let F_i be its edge flow. Conservation reads F_i-F_(i+1)=c_i. All integer solutions differ by an additive constant. There is exactly one nonnegative solution with min F_i=0. Then

    min v_p(index U_A -> U_B) = sum_i F_i,
    min v_p(index U_B -> U_A) = m max_i F_i - sum_i F_i.

A matched pair of exponent d is a route of length d around the circle, including possible full laps. Thus its total edge flow is nonnegative and has the specified divergence; the lower bound follows. Choose a zero-flow edge and unwrap the circle into a line, labeling that edge's source as 0. Sort A and B in increasing unwrapped coordinates. Conservation gives for every tail at least as many A as B, so each ordered A_i>=B_i. The sorted matching produces exactly F and realizes the lower bound. Reversing the direction of comparison changes c to -c, hence minimum flow max F-F. Consequently the sum of the two independent optimal tariffs is m times the range of cumulative imbalance: an exact winding/overlap invariant rather than an unspecified determinant cost.

For the original p=5 source A=(1,3), B=(0,0), forward flow (0,2,1,1) and reverse (2,0,1,1) both cost 4. Each optimal cokernel is killed by 5 and of order 5^4. In general balance of total phase alone merely checks cost modulo m. E.g. p=5, A=(1,1), B=(3,3) has the same total phase modulo4, yet both costs equal4. The full cyclic matching is needed.

## 3. A canonical refinement: optimal sorted seam majorizes no other optimum

Every minimum-cost map has a diagonal presentation whose pair routes avoid every zero edge of F; no full lap is possible. Work in the line chart from any zero edge. If x<=y are source coordinates paired with v>=u respectively, undo their crossing to pair x with u and y with v. The old valid pairs imply x>=v>=u and y>=v. The two new lengths are between the old lengths x-v and y-u and have the same total. Thus the exchange decreases the sum of every convex function of lengths and cannot increase the maximum. Uncross repeatedly to the sorted matching.

Hence the sorted minimum-flow matching simultaneously minimizes the largest elementary eta-slot, all convex moments, and the number of eta-powers needed to annihilate the quotient among maps of least index. In fact its length vector is majorized by every other minimum-index length vector by these two-coordinate transfers. The exact p-Smith distribution follows by part 1. In the minimum-index regime all d<m, so one p-digit suffices, but the graded cyclic positions and lengths still carry distinct information.

This is a stronger repair than reading the phase sum or rank: a complete finite marked comparison can be read from population differences and a single optimal cut, then named pair transport is reconstructed in order. It is analogous to the earlier Ferrers carry (S5983), mixed overlap flags (S5997), and cycle-slot accounting (S5982). Littlewood's irreducible-Q monoid separates phase multiplicity from support in the same way: the multiset of twists, not just its character, determines the comparison tariff. Cauchy's signless circulation distinction is complementary: here the only homogeneous flow is a constant winding, and a minimum-index chart kills it by choosing a zero edge.

## Exact replay
Enumerated all ordered pairs of multisets of length 1..4 on m=2..5 phases (8,540 pairs, 60,617 distinct matching trials). For every pair, the cut-flow value equals the brute minimum residue cost, and the sorted cut matching attains both minimum maximum and minimum squared length among cost minimizers. Code below (JS):
```js
function multisets(m,r,min=0){
 if(!r)return [[]];
 return Array.from({length:m-min},(_,i)=>i+min).flatMap(j=>multisets(m,r-1,j).map(t=>[j,...t]));
}
function perms(a){
 if(a.length<=1)return [a];
 return a.flatMap((x,i)=>i&&a[i-1]===x?[]:perms(a.filter((_,j)=>j!==i)).map(t=>[x,...t]));
}
let checks=0,trials=0;
for(let m=2;m<=5;m++)for(let r=1;r<=4;r++){
 let aa=multisets(m,r);
 for(let a of aa)for(let b of aa){
  let s=Array.from({length:m},(_,i)=>a.filter(j=>j===i).length-b.filter(j=>j===i).length);
  let f=Array(m).fill(0);
  for(let i=m-1;i>=1;i--)f[i]=f[(i+1)%m]+s[i];
  f=f.map(x=>x-Math.min(...f));
  let c=f.reduce((x,y)=>x+y,0),cut=f.indexOf(0),ord=x=>(x-cut+m)%m;
  let A=a.map(ord).sort((x,y)=>x-y),B=b.map(ord).sort((x,y)=>x-y),d=A.map((x,i)=>x-B[i]);
  let best=Infinity,bmax=Infinity,bq=Infinity;
  for(let p of perms(b)){
   let ds=a.map((x,i)=>(x-p[i]+m)%m),cc=ds.reduce((x,y)=>x+y,0),mx=Math.max(...ds),q=ds.reduce((x,y)=>x+y*y,0);
   if(cc<best){best=cc;bmax=mx;bq=q}else if(cc===best){bmax=Math.min(bmax,mx);bq=Math.min(bq,q)}
   trials++;
  }
  if(d.some(x=>x<0)||d.reduce((x,y)=>x+y,0)!==c||c!==best||Math.max(...d)!==bmax||d.reduce((x,y)=>x+y*y,0)!==bq)throw Error("mismatch");
  checks++;
 }
}
console.log(checks,trials);
```
