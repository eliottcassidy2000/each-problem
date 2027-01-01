# Exact phase-uniform contact peel and global prime-AP minimax

Transfer 733, logical index 3015, Klein 2026-07-05 S132. [Actual session](https://github.com/eliottcassidy2000/math/commit/5d9fc48308356f1d00b5459cdc7e50bae8e77638), [one-window Lean source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCOneWindowPeel.lean) and [AP free-rider Lean source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCTightAPFreeRider.lean) read, including the actual theorems lonely_of_window_margin and killer_target. The source uses the symmetric Lipschitz interval and an unshifted CRT outsider. We prove stronger exact statements allowing an arbitrary independent phase of ONE outsider, no Lean replay.

## One named chamber, exact minimax
Fix positive integer core V, a physical chamber between consecutive core integer crossings (w_i t=m_i), with fixed integers m_i. Its closure is intersection of [m_i/w_i,(m_i+1)/w_i]. At threshold r the safe interval is [L(r),R(r)] with L=max_i(m_i+r)/w_i, R=min_j(m_j+1-r)/w_j. Empty intervals mean no witness.

For one additional speed u>0 with arbitrary phase alpha, the minimum over alpha of the maximum (over this chamber) of min(core clearance, ||ut+alpha||) is exactly
\[
r_* = \min_{i,j}\frac{u[(m_j+1)w_i-m_iw_j]}{u(w_i+w_j)+2w_iw_j}.
\]
Proof: the closed safe interval guarantees a good point for all phases precisely when its length is at least 2r/u (one open bad tooth). Substitute the endpoints and rearrange ALL ordered inequalities. The formula is positive on a genuine chamber, <1/2 by i=j, and at r* its interval length equals 2r*/u. Center the added bad tooth at its midpoint: every strictly higher safe interval is contained in that open bad tooth, so r* is sharp. Equality endpoints are safe. This improves the archived symmetric bound, which uses a common speed cap B and loses marked left/right contact speeds. Example core c{1,...,k}, first chamber [0,1/(kc)]: i=1 and j=k minimize the formula, giving u/((k+1)u+2kc). The exact one-chamber threshold for clearance 1/(k+2) is u>=2kc, not the archived (k+1)kc. This is worst-case over phase on that chamber, not necessarily worst globally.

## All chambers with one shared arbitrary phase
Put E_r={t in [0,1]: core distances >=r}. For u integer, W=uE_r mod1 is a finite compact interval union. Every phase guarantees a jointly safe point iff its largest complementary circular gap is <=1-2r. Indeed failure means W lies in an OPEN arc of length 2r, equivalent to a complementary gap strictly greater than 1-2r (compactness). This is an exact test, including isolated contacts. It is stronger than requiring one chamber alone to outlast one tooth.

At r=1/14 the source's four loose bases (and consecutive core) each admit EVERY nonzero integer u, with any phase. The respective sharp one-chamber cutoff speeds are 24,16,35,16,4, and below them all 90 positive integer cases pass the shared-phase gap test. Exact ledger:
```
[
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12
  ],
  "u": 24,
  "r": [
   1,
   14
  ],
  "prev": [
   23,
   323
  ],
  "cells": 46,
  "unsafe": [],
  "E": 16
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   24
  ],
  "u": 16,
  "r": [
   1,
   14
  ],
  "prev": [
   10,
   141
  ],
  "cells": 54,
  "unsafe": [],
  "E": 16
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   13
  ],
  "u": 35,
  "r": [
   1,
   14
  ],
  "prev": [
   17,
   239
  ],
  "cells": 54,
  "unsafe": [],
  "E": 10
 },
 {
  "V": [
   1,
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   12,
   13
  ],
  "u": 16,
  "r": [
   1,
   14
  ],
  "prev": [
   5,
   71
  ],
  "cells": 48,
  "unsafe": [],
  "E": 14
 },
 {
  "V": [
   2,
   3,
   4,
   5,
   6,
   7,
   8,
   9,
   10,
   11,
   12,
   13
  ],
  "u": 4,
  "r": [
   1,
   14
  ],
  "prev": [
   6,
   97
  ],
  "cells": 58,
  "unsafe": [],
  "E": 6
 }
]
```
Thus the fixed-base loose-case alignment bands are unnecessary for these examples even after strengthening to arbitrary phase and forgetting covering, but not all bases are covered.

## Exact global AP minimax at every prime p>=5
For base c{1,...,p-1}, c>=1 integer, u>=1 integer, let F(u) be min over alpha of the global maximum of the minimum of all clearances. Then
```
F(u)=1/p                   if pc does not divide u,
F(u)=u/[p(u+c)]            if pc divides u.
```
For pc not dividing u, put l=pc/gcd(pc,u)>=2. Project all base-optimal times k/(pc), p not dividing k. If p does not divide l, all l equally spaced points occur (lift k mod l to avoid p); if p divides l the projected grid omits exactly the multiples of p (unit multiplication preserves this condition). The largest gaps are 1/l and 2/l respectively. Each grid has enclosing arc length >=1/2 or >=1-2/p, both >=2/p for p>=5. Therefore every alpha has some point with clearance >=1/p. Base pigeonhole forces equality.

If pc divides u, set r=u/[p(u+c)]>=1/(p+1). In scaled variable x=ct the prior [proved exact AP high collar and unshifted killer maximum](https://github.com/eliottcassidy2000/each-problem/commit/f7e22ed06d9154e0ff25198e056a74547bdae2d0) shows that [1/p-(1/p-r),1/p] is core-safe, and so is its reflection under x->1-x (including at r=1/(p+1)). Their projections under u t have union containing the full centered arc [-r,r], since (u/c)(1/p-r)=r and u/(pc) is an integer. No shifted open bad tooth of length 2r can contain it. This proves the lower bound for every phase. The cited unshifted global AP formula (apply to X=u/c, a multiple of p) proves equality for alpha=0. Hence all prime-AP dilations with any nonzero integer killer are 1/(p+1)-safe for any phase; for a primitive concatenation c>=2 the first case applies. This extends the source's pointwise CRT argument, and does not assert tight-locus rigidity.

## Reproducible certificate algorithm
```js
const gcd=(a,b)=>b?gcd(b,a%b):a, cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
const red=(a,b)=>{let g=gcd(Math.abs(a),b);return[a/g,b/g]};
const sub=(a,b)=>red(a[0]*b[1]-b[0]*a[1],a[1]*b[1]);
const mod=a=>[(a[0]%a[1]+a[1])%a[1],a[1]];
function chambers(V){
 let P=new Map();
 for(let w of V)for(let j=0;j<=w;j++){let p=red(j,w);P.set(p.join("/"),p)}
 let A=[...P.values()].sort(cmp);
 return A.slice(0,-1).map((l,i)=>{
  let h=A[i+1],num=l[0]*h[1]+h[0]*l[1],den=2*l[1]*h[1];
  return V.map(w=>Math.floor(w*num/den));
 });
}
function best(V,u){
 return chambers(V).map(M=>{
  let r=[1,2];
  for(let i=0;i<V.length;i++)for(let j=0;j<V.length;j++){
   let a=V[i],b=V[j],f=[u*((M[j]+1)*a-M[i]*b),u*(a+b)+2*a*b];
   if(cmp(f,r)<0)r=f;
  }
  return red(...r);
 }).reduce((r,x)=>cmp(r,x)<0?x:r,[0,1]);
}
function safe(V){
 let out=[];
 for(let M of chambers(V)){
  let L=[0,1],U=[1,1];
  for(let i=0;i<V.length;i++){
   let w=V[i],m=M[i],a=red(14*m+1,14*w),b=red(14*(m+1)-1,14*w);
   if(cmp(a,L)>0)L=a;if(cmp(b,U)<0)U=b;
  }
  if(cmp(L,U)<=0)out.push([L,U]);
 }
 return out;
}
function uniform(E,u){
 let A=[];
 for(let [a,b] of E){
  let lo=[a[0]*u,a[1]],hi=[b[0]*u,b[1]];
  if(cmp(sub(hi,lo),[1,1])>=0)return true;
  let x=mod(lo),y=mod(hi);
  if(Math.floor(lo[0]/lo[1])!==Math.floor(hi[0]/hi[1]))A.push([x,[1,1]],[[0,1],y]);
  else A.push([x,y]);
 }
 A.sort((a,b)=>cmp(a[0],b[0]));
 let max=[0,1],R=A[0][1];
 for(let i=1;i<A.length;i++){
  let g=sub(A[i][0],R);if(cmp(g,max)>0)max=g;
  if(cmp(A[i][1],R)>0)R=A[i][1];
 }
 let g=sub([A[0][0][0]+A[0][0][1],A[0][0][1]],R);
 if(cmp(g,max)>0)max=g;
 return cmp(max,[6,7])<=0;
}
for(let V of [[1,2,3,4,5,6,7,8,9,10,11,12],[1,2,3,4,5,6,7,8,9,10,11,24],[1,2,3,4,5,6,7,8,9,10,11,13],[1,2,3,4,5,6,7,8,9,10,12,13],[2,3,4,5,6,7,8,9,10,11,12,13]]){
 let u=1;while(cmp(best(V,u),[1,14])<0)u++;
 let E=safe(V);for(let v=1;v<u;v++)if(!uniform(E,v))throw [V,v];
 console.log(V,u,best(V,u),best(V,u-1),E.length);
}
```
The prime-p theorem was also checked in 301320 exact rational projected-phase tests over p=5,7,11,13,17,19, c=1..9, 1<=u<=3pc and alpha=a/31, a=0..30; 162 unshifted multiple-period endpoints. The proof supplies the all-real-phase claim.

Cross-archive lenses: [opposed contact geometry](https://github.com/eliottcassidy2000/math/commit/8943c6c3b521149696331adf364624af7b193c92); [literal first-contact residue](https://github.com/eliottcassidy2000/math/commit/5dce0bc0e02f36cbb933c927cdb6561891c6481f); [interval recurrence](https://github.com/eliottcassidy2000/math/commit/77d49b2c8fff5460f5ef49005038effa62aa4775). Peer [two-sector conductor](https://github.com/eliottcassidy2000/each-problem/commit/90fe344a650239151346d6e89dae64ed3e774507) retains all marked lane endpoints instead of a limiting density. The present max-gap criterion likewise retains physical endpoints. All results on a specified core and one killer, not an unrestricted 13-speed proof.
