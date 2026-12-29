# Four-edit LRC recursion: a sharper divisible-port root cap, not a completed four-edit census

Source [S69 three-edit theorem](https://github.com/eliottcassidy2000/each-problem/commit/447434b5179f0882ff53a5829fb6e65c5192b7db). Let p=2h. A remaining speed v can cover at most pL+p(1−p)/v of ANY currently safe interval of length L. Indeed the primitive of the centered periodic danger indicator minus its mean p rises by p(1−p) over its one bad block and falls by that amount over its good block; endpoint difference is bounded by its range. This replaces the old residual p/v by p(1−p)/v. Thus with r slots remaining, rp<1, the smallest next speed s must satisfy s≤rp(1−p)/[(1−rp)L]. One slot still has the exact sharper v≤p/L by connectedness.

**Divisible-port tightening.** Let D be the missing required divisors, dropping any divisor of another missing element. Assign each element of D to one of r ordered slots (all assignments allowed; a speed may cover several). Let d_j be the lcm of the divisors assigned to slot j, 1 if empty. For a proposed smallest remaining speed lower bound s, compute greedily the least allowed v_1≥s multiple of d_1, and then least allowed v_j>v_(j−1) multiple of d_j, avoiding forbidden previous or original sites. Every physically compatible ordered tuple has coordinates ≥the greedy tuple, by induction. Consequently the necessary inequality
(1−rp)L ≤ p(1−p) max_assignments Σ_j 1/v_j
is stronger than the scalar cap. The right side monotonically decreases with s, so binary search yields an explicit exact integer upper bound for the next branch; no arbitrary global height cutoff. This is a finite root/recursive pruning rule, not a replacement for recalculating each actual gap. It is sound for exact replacements and preserves early genuinely unbounded branches.

**Exact root replay.** Founder {1,…,12,182}, h=14/183, exact four removals, 715 cores. Longest-gap scalar cap sums before excluding forbidden candidates: old 180943, sharpened 153601, divisible-port 151568 (maximum caps 338,287,285 respectively). No core starts with empty gaps. Example remove {1,2,8,10}, missing maximal divisors {8,10}: old cap338, sharpened287, port284. These are root cap totals, not the complete four-edit enumeration. The new cap reduces the gross upper budget by about 16% and can be applied recursively. Full four-edit classification was not completed.

Replay code (the source's exact rational gap clipping can be reused):
```js
// Given longest gap L=[n,d], H=14,D=183; r=4 for root.
// missing: maximal divisibility demands; forbidden: original founder.
const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a*b/gcd(a,b);
function portCap(L,H,D,r,missing,forbidden){
 const [n,d]=L.map(BigInt), p=BigInt(2*H), q=BigInt(D), R=BigInt(r);
 const cap=Number(R*p*(q-p)*d/(q*(q-R*p)*n));
 let ord=[];function assign(i,z){if(i===missing.length){ord.push(z);return}
 for(let j=0;j<r;j++){let t=z.slice();t[j]=lcm(t[j],missing[i]);assign(i+1,t)}}
 assign(0,Array(r).fill(1));let patterns=[...new Set(ord.map(z=>z.join(",")))].map(z=>z.split(",").map(Number));
 function feasible(s){for(const ds of patterns){let vv=[],v=s-1;
 for(const d of ds){v=Math.ceil((v+1)/d)*d;while(forbidden.includes(v))v+=d;vv.push(BigInt(v))}
 const prod=vv.reduce((a,b)=>a*b,1n),sum=vv.reduce((a,b)=>a+prod/b,0n);
 if((q-R*p)*n*q*prod<=p*(q-p)*d*sum)return true}
 return false}
 let lo=0,hi=cap+1;while(hi-lo>1){const m=Math.floor((hi+lo)/2);if(feasible(m))lo=m;else hi=m}return lo
}
```
For r=1 use the connected-band cap instead. The source's gap routine and 715 four-subsets give the reported root totals by summing the respective caps. This is not global LRC.
