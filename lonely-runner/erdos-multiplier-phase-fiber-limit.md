# Marked phase-fiber limit for locked multiplier clusters

Supplement to the [seven-runner locked-clock counterexample](https://github.com/eliottcassidy2000/each-problem/commit/c1e21193ac46ddeb910e13bbb77a5daf0abee432). This is an exact asymptotic for covered intervals, not an unrestricted lonely-runner theorem.

Let a_i be positive integers, d_i signed integers, A=max a_i, D=max |d_i|. For sufficiently large positive integer W put speeds a_i W+d_i and fix 0<rho<1/2. On the unit circle define h(t)=max_x min_i ||a_i x+d_i t||. Let L(r) be the longest connected interval in {h<=r}, zero for an empty set. Let L_W be the longest connected interval of physical times on which min_i ||(a_i W+d_i)t||<=rho.

**Theorem.** L(rho)<=L_W<=L(rho+D/(2W))+1/W. In particular, for all sufficiently large W (cutoff depends on the fixed cluster), L_W<=L(rho)+(2AD+1)/W.

Proof: the lower bound substitutes x=Wt into every fully covered fiber. Conversely, choose any physical covered interval J with length >1/W. For any t in J trimmed by 1/(2W) on each side, choose a maximizing phase x at t. There exists s in J with |s-t|<=1/(2W) and Ws=x mod 1. All individual distance functions change by at most D/(2W) on replacing their offset d_i s by d_i t. Hence h(t)<=rho+D/(2W); the trimmed interval lies in a single sublevel component. This gives the first estimate, including short intervals.

For the second estimate, h is continuous and piecewise affine: partition the (t,x) torus into the finite arrangement of affine tent pieces and equalities between pieces, then maximize their lower envelope in x. At any maximizing x either an active tent is at its peak 1/2 or two active linear pieces of opposite nonzero x-slopes meet. Their intersection yields affine values with slope ±(a_j d_i-a_i d_j)/(a_i+a_j), so a nonzero slope has magnitude at least 1/(2A). (A plateau can also be represented by one of these candidates.) This list bounds the slopes of h after a finite subdivision. For small enough epsilon>0, raising rho by epsilon crosses no vertex value strictly above rho. Thus components cannot merge across a higher local maximum, and each boundary can move by at most 2A epsilon; isolated points at rho expand by the same bound. If the sublevel set is empty use its positive gap, and if the entire circle is covered use L=1. Consequently L(rho+epsilon)<=L(rho)+4A epsilon for sufficiently small epsilon. Substitution proves the claim.

## Exact seven-runner example

a=(1,1,1,1,2,2,2), d=(0,46,65,111,28,46,64), rho=1/13. Fiber coverage holds exactly on [11/1443,8/1027], its reflection [1019/1027,1432/1443], and isolated points 7/26 and 19/26. Thus the physical longest interval converges to 19/113997 and its eventual excess is at most 445/W.

Replay: endpoints in the x circle have affine coordinates (k +/- rho - d_i t)/a_i, 0<=k<a_i. Include x=0 as an endpoint and enumerate all pairwise endpoint equalities modulo 1 for t in [0,1]. These give 4715 distinct rational event times including 0,1. Between events, cyclic endpoint order and hence complete coverage are constant. Test each rational mediant of consecutive events and each event itself by sorting the closed intervals and merging touching endpoints. Independent exact integer arithmetic replay:
```js
const A=[1,1,1,1,2,2,2],D=[0,46,65,111,28,46,64];
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a}
function F(a,b){if(b<0){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]}
function cmp(x,y){return x[0]*y[1]-y[0]*x[1]}
let lines=[[0,0]];
for(let i=0;i<A.length;i++)for(let k=0;k<A[i];k++)for(let sign of [-1,1])lines.push([(26*k+sign*2)/A[i],-26*D[i]/A[i]]);
let map=new Map([["0,1",[0,1]],["1,1",[1,1]]]);
for(let i=0;i<lines.length;i++)for(let j=0;j<i;j++){let a=lines[i][0]-lines[j][0],b=lines[i][1]-lines[j][1];if(!b)continue;let lo=Math.min(a,a+b),hi=Math.max(a,a+b);for(let z=Math.ceil(lo/26);z<=Math.floor(hi/26);z++){let t=F(26*z-a,b);map.set(t.join(","),t)}}
let events=[...map.values()].sort(cmp);
function cover([P,Q]){let mod=26*Q,arr=[];for(let i=0;i<A.length;i++)for(let k=0;k<A[i];k++){let l=((26*k-2)*Q-26*D[i]*P)/A[i];l=(l%mod+mod)%mod;let r=l+4*Q/A[i];if(r<=mod)arr.push([l,r]);else arr.push([l,mod],[0,r-mod]);}arr.sort((x,y)=>x[0]-y[0]);let r=0;for(let [a,b] of arr){if(a>r)return false;r=Math.max(r,b)}return r>=mod}
let comp=[],iso=[],good=[];
for(let i=0;i+1<events.length;i++){let [p,q]=events[i],[r,s]=events[i+1];good.push(cover([p+r,q+s]));if(good.at(-1)){if(comp.length&&cmp(comp.at(-1)[1],events[i])===0)comp.at(-1)[1]=events[i+1];else comp.push([events[i],events[i+1]])}}
for(let i=0;i<events.length;i++)if(!good[i-1]&&!good[i]&&cover(events[i]))iso.push(events[i]);
console.log({events:events.length,comp,iso});
```
All intermediate integers in this small replay are within the exact safe integer range. The proof applies to any fixed integer multiplier/offset cluster; it does not imply a uniform cutoff over growing offsets or multipliers.
