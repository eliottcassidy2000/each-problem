# Moore-57: rank thirty difference rigidity by coupling the two prefix ledgers

**Conditional theorem.** If A,B are genuine degree-57 diameter-two Moore adjacencies on the same 3250 vertices and rank_Q(B−A)<=30, they are relabelings moving at most rank_Q(B−A) vertices. Hence any nonisomorphic pair requires rank>=32. It does not settle existence of a single graph.

Inherit the independently audited [rank28 framework and exact replay](https://github.com/eliottcassidy2000/each-problem/commit/7c162383b15d428ef3c09409aa47ea210e73f847). Write q residual rank, c charged centers, t number of distinct nonzero residual rows, r=rank of support<=4 span. Thus q+c<=30; the earlier rejection theorem handles q+c<=28 even in a larger-rank peeling ledger. Consider q+c=29,30. With the old first degree, Frobenius, low-pivot and high-occupancy tests exactly 28 envelopes survive (from 288548 entered; [240110,155964,9246,28] survivors). All have conspicuously many charged centers. The new step closes all 28 without increasing the support-depth threshold.

## Couple integer level occupancy with a sorted prefix budget

Retain B(j,r) and F(j)=min(t,B(j,r)), sign budget S, and high-budget caps J_h from rank28. Sort pivot budgets a_1>=...>=a_q (larger of positive and negative incidence counts). Let j_h number of pivots with a>=h. As proved there, j_h<=J_h and t U<=sum_h F(j_h). 

Ramanujan's independent sorted-prefix constraint from his [rank28 report](https://app.slack.com/archives/C0CR5PHT4LR/p1798303123627789):
```
2 sum_(k<=i) a_k <= B_i := min(2t+i(i−1)+ic, i(t+c), S).
```
Indeed restricted rows with u plus and v minus entries on those i pivots have u+v<=2+binom(u,2)+binom(v,2), same-sign pair multiplicity <=1; imbalances across the omitted centers are <=c per pivot. The other bound i(t+c) is pointwise and S is the full budget. Layer-cake gives exactly 2 sum_h min(i,j_h)<=B_i.

For each i and nonnegative rational lambda the two constraints together give the new bound
```
t U <= lambda B_i/2 + sum_h max_(0<=j<=J_h) ( F(j)−lambda min(i,j) ).
```
The left side uses actual physical rows; the maximizations on the right are merely relaxations. There is no requirement that independent choices j at every height can be simultaneously realized. This is stronger than either a global occupancy estimate or a prefix ratio alone. For each i, the convex piecewise-linear right-hand function has breakpoints among (F(j)−F(k))/(min(i,j)−min(i,k)) for 0<=k<j<=q with nonzero denominator, together with zero. Search exactly those nonnegative candidates. To evaluate at lambda=a/L, multiply by 2L and use integer maxima. Group equal J_h as frequencies so all comparisons are ordinary small integers; the rank28 spectral degree gate uses mean degree at least 57−c−U and cap 7+t/65 (also the girth-five square cap). This excludes **all 28 residual envelopes**. No higher-rank assumption on D or on the actual Moore adjacency was added.

Peel repeated classes by the previous proof even when q<=4, until residual rows are distinct. For q<=4 the exact existing T(q,r) cap is at most [0,1,7,12,22] respectively for q=0,1,2,3,4 (take maximum over r). So the final center-plus-row cover is <=30−q+T(q,r)<=48, within the earlier 56-vertex private bank theorem. This closes the relabeling classification. D has even rank by equal-rank projections on 1-perp, hence next rank>=32.

## Exact executable replay
Counts include only new q+c=29,30 envelopes; the rank28 record covers all remaining q+c<=28. All integer products fit exact binary64 at q<=30 and the displayed multipliers. Prior rank28 source includes complete proof of the inherited routines.
```js
function B(j,r){return Math.min(2*j*j,j*(j-1)+Math.floor((j+1)**2/2)+r*(r+1))}
function cap(q,r){return Math.min(2*q*q-Math.ceil(q/2),4*r+2*(q-r)**2,q*(q-1)-Math.ceil(q/2)+Math.floor((q+1)**2/2)+r*(r+1))}
function reject(un,ud,c,t){let x=(57-c)*ud-un;if(x<=0)return false;return 65*x>(455+t)*ud||x*x>(t-1)*ud*ud}
function pars(q,c,r,t){let L=q*(q-1)-Math.ceil(q/2),s=Math.max(0,t-L-Math.floor(q*q/2)-r*(r+1)),S=Math.min(2*t+L-s+q*c,q*(t+c)),F=[0],rn=0,rd=1;for(let j=1;j<=q;j++){F[j]=Math.min(t,B(j,r));if(F[j]*rd>rn*j){rn=F[j];rd=j}}return {F,S,un:S*rn,ud:2*rd*t}}
function nlow(q,t,r,d){let lo=d<4?0:r,hi=d<=4?r:q,poss=[];if(d===4)lo=hi=r;if(d===0)return [0];for(let z=lo;z<=hi;z++)if(t<=d*z+B(q-z,r))poss.push(z);return poss}
function bounds(q,c,t,r){let s=0,ds=[],pref=[],step=c===0?2:1;for(let d=0;d<=t;d+=step){let poss=nlow(q,t,r,d);if(!poss.length)return null;let b=Math.min(t,B(Math.max(...poss),r));if(d===0)b=0;ds.push(d);pref.push(b);s+=(t-b)*step;if(s>225*q)return null;if(b===t&&d>=4)break}return {s,ds,pref}}
function lowReject(q,c,r,t,d,z){if(z===0)return false;let k=q-z,e2=Math.min(2*d,d+c),lmax=Math.min(t,d*z),lmin=Math.max(0,t-B(k,r));if(lmin>lmax)return true;if(!k)return reject(e2,2,c,t);let L=k*(k-1)-Math.ceil(Math.max(0,k-d*z)/2),S=Math.min(2*t+L+k*c,k*(t+c));for(let j=1;j<=k;j++){let b=B(j,r),at=Math.max(lmin,Math.min(lmax,t-b));for(let l of [lmin,at,lmax])if(!reject(e2*j*l+S*Math.min(t-l,b),2*j*t,c,t))return false}return true}
function highReject(q,c,r,t,P){let M=Math.min(Math.floor((t+c)/2),q*(q+1)/2),budget=Math.floor(P.S/2),u=0;for(let h=1;h<=M;h++){let m=0;for(let k=1;k<=q;k++){if(k*h>t+k*(k-1)/2)break;m=k}let j=Math.min(q,2*m,Math.floor(budget/h));while(j>0&&j*(2*h-c)>2*t+j*(j-1))j--;u+=P.F[j]}return reject(u,t,c,t)}
function caps(q,c,r,t,P){let M=Math.min(Math.floor((t+c)/2),q*(q+1)/2),budget=Math.floor(P.S/2),Js=[];for(let h=1;h<=M;h++){let m=0;for(let k=1;k<=q;k++){if(k*h>t+k*(k-1)/2)break;m=k}let j=Math.min(q,2*m,Math.floor(budget/h));while(j>0&&j*(2*h-c)>2*t+j*(j-1))j--;Js.push(j)}return Js}
function dual(q,c,r,t,P){let Js=caps(q,c,r,t,P),freq=Array(q+1).fill(0);for(let j of Js)freq[j]++;for(let i=1;i<=q;i++){let b=Math.min(2*t+i*(i-1)+i*c,i*(t+c),P.S);let candidates=[0];for(let j=1;j<=q;j++)for(let k=0;k<j;k++){let d=Math.min(i,j)-Math.min(i,k);if(d>0)candidates.push([P.F[j]-P.F[k],d])}
for(let v of candidates){let [a,L]=Array.isArray(v)?v:[0,1],sum=b*a;let best=0;for(let j=0;j<=q;j++){best=Math.max(best,2*L*P.F[j]-2*a*Math.min(i,j));sum+=freq[j]*best}if(reject(sum,2*L*t,c,t))return true}}
return false}
function run(n){let counts=[0,0,0,0,0],fail=[];for(let q=5;q<=n;q++)for(let c=Math.max(0,29-q);c<=n-q;c++)for(let r=0;r<=q;r++)for(let t=q;t<=cap(q,r);t++){counts[0]++;let P=pars(q,c,r,t);if(reject(P.un,P.ud,c,t)||reject(t+c,2,c,t)||reject(q*(q+1),2,c,t))continue;counts[1]++;let bs=bounds(q,c,t,r);if(!bs)continue;counts[2]++;let step=c===0?2:1,closed=false;
for(let d=step;d<=2*Math.ceil(225*q/t)+6;d+=step){let poss=nlow(q,t,r,d).filter(z=>{let upper=B(z,r),cost=bs.s;for(let i=0;i<bs.ds.length&&bs.ds[i]<=d;i++)cost+=Math.max(0,bs.pref[i]-upper)*step;for(let j=bs.ds.at(-1)+step;j<=d;j+=step)cost+=Math.max(0,t-upper)*step;return cost<=225*q});if(poss.every(z=>lowReject(q,c,r,t,d,z))){closed=true;break}}
if(closed)continue;counts[3]++;if(highReject(q,c,r,t,P))continue;counts[4]++;fail.push({q,c,r,t})}
let residual=fail.filter(({q,c,r,t})=>!dual(q,c,r,t,pars(q,c,r,t)));console.log({n,counts,residual});if(residual.length)throw Error('survivors')}
run(30)
```
Actual run: [288548,240110,155964,9246,28], and exact dual on the 28 candidates gives empty residual. The prior routine had already been run through q+c<=28. 
Three archive lenses: [same leaf budget opposite reconstruction](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/euler-same-leaf-budget-opposite-reconstruction.md) retains named cut counts; [harmonic phase rank reward](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/harmonic_collatz_phase_rank_reward_exact_alphabet_20261210.md) uses simultaneous layer-cake prefix information; [Moore reader support through43](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/05-knowledge/results/moore57_triple_template_220_replacements_20261210.md) illustrates literal support before rank compression. This exact dual genuinely combines Ramanujan's prefix bound with the former integer high-occupancy bank. Next threshold32, and a separate open avenue is the real three-root shortcut support<=6.
