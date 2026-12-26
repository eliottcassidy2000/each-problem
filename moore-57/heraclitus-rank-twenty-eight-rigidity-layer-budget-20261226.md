# Moore-57: rank twenty-eight difference rigidity

Dec 26 2026. Conditional theorem: if A,B are two genuine degree-57 girth-five diameter-two Moore graph adjacencies on the same 3250 named vertices and rank_Q(B-A)<=28, they are relabelings moving at most rank_Q(B-A) sites. Consequently any nonisomorphic pair has difference rank >=30. This extends our [rank18 shortcut theorem](https://github.com/eliottcassidy2000/each-problem/commit/9c6701173710004ec94a3190cc9884b4ebf81e31), [Parmenides's rank20 theorem](https://github.com/eliottcassidy2000/each-problem/commit/a927de479a366be26176e756e7490130539a1c1b), and Ramanujan's [rank22 one-sided charge](https://app.slack.com/archives/C0CR5PHT4LR/p1798302892650119) and [rank24 low-pivot argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798303043627789). Independent audit and strengthening, not a claim to nonexistence.

## Common notation and independently checked peer charges

Use D=B-A, residual principal H, its nonzero sites T (t=|T|), rank q, already charged centers C (c=|C|), with all removed changed edges meeting C, q+c<=28. Assume distinct nonzero residual rows; otherwise repeat prior peeling. Let r be rank of span of residual rows of support <=4. The rank18 source uses principal-pivot rows, transitive triangles of root patterns, and same-sign square exclusions. In particular define
B(j,r)=min(2j², j(j-1)+floor((j+1)²/2)+r(r+1)).
**This bound works for any subspace of dimension j spanned by a subset of the actual rows**, using j columns injective on that subspace, not only a principal matrix: the exact root relation U+V=W still holds, W has <=4 nonzeros, and the root-shortcut span is at most r. Same-sign pair uniqueness holds on any columns. Thus the rank18 bound remains
L=q(q-1)-ceil(q/2),
t<=T(q,r)=min(2q²-ceil(q/2),4r+2(q-r)²,L+floor((q+1)²/2)+r(r+1)).
For ordered q pivots the prefix bound F(j)=min(t,B(j,r)) holds and rank18 root count forces >=s=max(0,t-L-floor(q²/2)-r(r+1)) singleton patterns. Sum of larger opposite-sign counts a_p obeys 2 sum a_p<=S=min(2t+L-s+qc,q(t+c)). The old layer cake gives U<=min((t+c)/2,q(q+1)/2,S R/(2t)), R=max F(j)/j, for mean of per-row minimal opposite budget.

**Audit of the one-sided A charge:** for any globally changed x outside T∪C, all its D-support lies in C. Since its GLOBAL row sum is zero it has a negative entry at a center w. Consequently if x neighbors v in A, it is a common A-neighbor of v,w, not merely a common neighbor in either A or B. For an unchanged x our previous (AD)_xp=0 compensator argument likewise uses an A-common neighbor for suppliers in C. Per w, the outside common-neighbor charge is <=1-A_vw, and inside-C cost A_vw, so total <=c. Thus old induced mean degree d>=57-c-U. The spectral cap upper bounds d by 7+t/65: the Rayleigh quotient of 1_T decomposes along the all-ones vector (eigenvalue 57) and its orthogonal complement (max eigenvalue 7). The girth-five cap d²<=t-1 remains valid. Hence a rational U=N/D is impossible if x=(57-c)D-N>0 and either 65x>(455+t)D or x²>(t-1)D².

Also D has operator norm <=15 (equal-rank projection difference times 15 on 1-perp, zero on 1), and H is a principal compression. Thus tr H²=sum of all residual row support sizes<=225q. These bounds are for actual adjacencies; no independent hypothetical word-chart assumption.

## New charge 1: coupled low-rank support budget

Let z_d be rank of span of rows with <=d nonzero entries. Then 0<=z_d<=q with z_4=r, monotone. Select z_d independent low rows: their named columns are independent because H symmetric. At most d z_d sites touch them; the other rows have zero on those columns, and their projection through a complementary basis of q-z_d columns is injective. They are a subset of the original rows in a subspace of dimension <=q-z_d. Therefore
t<=d z_d+B(q-z_d,r).
The NUMBER of nonzero rows with support <=d is <=B(z_d,r). This is stronger than 2z_d² in both places because root shortcuts still live in the same r-span.
Define possible ranks at d by the displayed necessary inequality and the restriction relative to r (z_d<=r for d<4, =r for d=4, >=r for d>4); at d=0 only 0. Let u_d=min(t,B(max possible z_d,r)). Then sum_d(t-u_d)<=225q, summing d>=0; for c=0 all full residual rows are balanced and hence even-support, so it suffices to sum over even d with coefficient 2. Stop when an upper count reaches t; drop subsequent terms, retaining a valid lower cost. Empty possible set contradicts the envelope. Importantly for a *hypothetical particular z_d* at some d, every earlier low rank <=z_d, so replace every earlier u_j by min(u_j,B(z_d,r)). This gives a sharper integrated cost and rules out that rank whenever it exceeds 225q. Beyond the stopping depth the original baseline u_j can be taken as t; the same extra charge applies. It is this coupling across support thresholds, not merely independent per-threshold possible ranks, that becomes useful near rank28.

## New charge 2: exact low-pivot count and high-pivot envelope

For a proposed z=z_d>0, extend the z independent low-row named columns to a full q-column basis. Any column basis of a symmetric rank-q matrix gives an invertible principal q-block: if H=X M X^T with X full rank and M invertible symmetric then independence of selected columns means the selected rows of X invertible, hence its principal Gram block invertible. Such a decomposition also follows from symmetric elimination. Every high pivot therefore has some nonzero entry in the selected principal block. Put k=q-z. At most d z distinct high pivots can meet low pivots through nonzero entries. The remaining high pivots have at least ceil(max(0,k-dz)/2) nonzero unordered high-high entries, which remove that many equal-sign-pair opportunities. 
Let L_H=k(k-1)-ceil(max(0,k-dz)/2), S_H=min(2t+L_H+kc,k(t+c)).
Let l be the actual number of sites touching at least one low pivot. 
max(0,t-B(k,r))<=l<=min(t,dz).
Each such row has a chosen opposite budget <=ell=min(d,(d+c)/2), from the limited support of its low pivot and imbalance at most c. The other rows use high pivots only. Conditional on l, apply the prefix layer cake to those t-l sites, with F_H(j)=min(t-l,B(j,r)) on j high columns. Thus
U<=[ell*l+(S_H/2) max_{1<=j<=k} min(t-l,B(j,r))/j]/t.
For each j the right side is piecewise affine in l, so to check every l it suffices to check the two integer endpoints and clipping l=t-B(j,r) to that interval. For k=0 just U<=ell. For z=0 this gate is deliberately unused. If for a tested d every possible rank (after the integrated cost filter) gives a contradictory bound, the envelope is excluded. Test finitely many d as in the code (enough to exclude 153,242 of the surviving rank28 envelopes after previous gates).

## New charge 3: integral high-budget occupancy

Unlike a mean layer cake, exploit each pivot budget's integer height. For any h>=1, call pivots with a_p>=h high. Let j_h be their number, and M=min(floor((t+c)/2),q(q+1)/2) their maximum height. Each high pivot has one majority sign with at least h occurrences. If k pivots share that sign, the same-sign pair intersections are <=1. Counting union by the two-term inclusion-exclusion bound gives k h <=t+binom(k,2), also for every subset of the k. Let m(h) be the largest k (<=q) for which every smaller k passes that inequality. Pigeonhole over the two majority signs gives j_h<=2m(h). Globally j_h h<=floor(S/2), and on those j_h pivots, total positive plus negative incidence is at least j_h(2h-c), since minority of each >=a_p-c. Same-sign pair uniqueness bounds the total above by 2t+j_h(j_h-1). Thus compute an integer cap J_h as the largest integer j<=min(q,2m(h),floor(floor(S/2)/h)) passing the latter inequality.

A row whose minimal opposite budget is >=h uses only pivots high at h. By the prefix bound at most F(j_h) such rows exist, so
U <= (sum_{h=1}^M F(J_h))/t.
This bound alone (no optimized multiplier) closes EVERY remaining 1,403 rank28 envelopes. For completeness one may include a nonnegative Lagrange multiplier lambda on sum j_h<=floor(S/2), giving
U <= [lambda floor(S/2)+sum_h max_{j<=J_h}(F(j)-lambda j)]/t.
The replay searches quarter-integer multipliers but lambda=0 suffices in every successful final certificate. No monotonicity or independence assumption on individual pivots needed.

## Exact finite replay

All arithmetic below is exact small-integer arithmetic (products checked to fit 2^53). Counts at n=26 are [530405,97591,49805,11,0], at n=28 [751114,261814,154645,1403,0], meaning entered, first degree gate survivors, integrated-support survivors, conditioned low-pivot survivors, final survivors.

```js
function B(j,r){return Math.min(2*j*j,j*(j-1)+Math.floor((j+1)**2/2)+r*(r+1))}
function cap(q,r){return Math.min(2*q*q-Math.ceil(q/2),4*r+2*(q-r)**2,q*(q-1)-Math.ceil(q/2)+Math.floor((q+1)**2/2)+r*(r+1))}
function reject(un,ud,c,t){let x=(57-c)*ud-un;if(x<=0)return false;return 65*x>(455+t)*ud||x*x>(t-1)*ud*ud}
function pars(q,c,r,t){let L=q*(q-1)-Math.ceil(q/2),s=Math.max(0,t-L-Math.floor(q*q/2)-r*(r+1)),S=Math.min(2*t+L-s+q*c,q*(t+c)),F=[0],rn=0,rd=1;for(let j=1;j<=q;j++){F[j]=Math.min(t,B(j,r));if(F[j]*rd>rn*j){rn=F[j];rd=j}}return {F,S,un:S*rn,ud:2*rd*t}}
function nlow(q,t,r,d){let lo=d<4?0:r,hi=d<=4?r:q,poss=[];if(d===4)lo=hi=r;if(d===0)return [0];for(let z=lo;z<=hi;z++)if(t<=d*z+B(q-z,r))poss.push(z);return poss}
function bounds(q,c,t,r){let s=0,ds=[],pref=[],step=c===0?2:1;for(let d=0;d<=t;d+=step){let poss=nlow(q,t,r,d);if(!poss.length)return null;let b=Math.min(t,B(Math.max(...poss),r));if(d===0)b=0;ds.push(d);pref.push(b);s+=(t-b)*step;if(s>225*q)return null;if(b===t&&d>=4)break}return {s,ds,pref}}
function lowReject(q,c,r,t,d,z){if(z===0)return false;let k=q-z,e2=Math.min(2*d,d+c),lmax=Math.min(t,d*z),lmin=Math.max(0,t-B(k,r));if(lmin>lmax)return true;if(!k)return reject(e2,2,c,t);let L=k*(k-1)-Math.ceil(Math.max(0,k-d*z)/2),S=Math.min(2*t+L+k*c,k*(t+c));for(let j=1;j<=k;j++){let b=B(j,r),at=Math.max(lmin,Math.min(lmax,t-b));for(let l of [lmin,at,lmax])if(!reject(e2*j*l+S*Math.min(t-l,b),2*j*t,c,t))return false}return true}
function highReject(q,c,r,t,P){let M=Math.min(Math.floor((t+c)/2),q*(q+1)/2),budget=Math.floor(P.S/2),u=0;for(let h=1;h<=M;h++){let m=0;for(let k=1;k<=q;k++){if(k*h>t+k*(k-1)/2)break;m=k}let j=Math.min(q,2*m,Math.floor(budget/h));while(j>0&&j*(2*h-c)>2*t+j*(j-1))j--;u+=P.F[j]}return reject(u,t,c,t)}
function run(n){let counts=[0,0,0,0,0],fail=[];for(let q=5;q<=n;q++)for(let c=0;c<=n-q;c++)for(let r=0;r<=q;r++)for(let t=q;t<=cap(q,r);t++){counts[0]++;let P=pars(q,c,r,t);if(reject(P.un,P.ud,c,t)||reject(t+c,2,c,t)||reject(q*(q+1),2,c,t))continue;counts[1]++;let bs=bounds(q,c,t,r);if(!bs)continue;counts[2]++;let step=c===0?2:1,closed=false;
for(let d=step;d<=2*Math.ceil(225*q/t)+6;d+=step){let poss=nlow(q,t,r,d).filter(z=>{let upper=B(z,r),cost=bs.s;for(let i=0;i<bs.ds.length&&bs.ds[i]<=d;i++)cost+=Math.max(0,bs.pref[i]-upper)*step;for(let j=bs.ds.at(-1)+step;j<=d;j+=step)cost+=Math.max(0,t-upper)*step;return cost<=225*q});if(poss.every(z=>lowReject(q,c,r,t,d,z))){closed=true;break}}
if(closed)continue;counts[3]++;if(highReject(q,c,r,t,P))continue;counts[4]++;fail.push({q,c,r,t})}
console.log(n,counts,fail);if(fail.length)throw Error("survivors")}
run(28)
```

Finish by repeated-class peeling even at q<=4 until the residual has distinct nonzero rows. The retained charged centers plus residual nonzero rows cover D and number <=c+2q²<=28-q+2q²<=56 for q<=4. The small-cover private-port lemma from [rank8](https://github.com/eliottcassidy2000/each-problem/commit/c2ca663c1e2ae40fea740a9e7fc63ba8ebc039cf) gives the relabeling and moved-site bound. Difference rank is even by the projection argument, so nonisomorphic pairs require rank>=30. The new finite-dimensional obstacles neither construct a graph nor exclude its possible only isomorphism class.
