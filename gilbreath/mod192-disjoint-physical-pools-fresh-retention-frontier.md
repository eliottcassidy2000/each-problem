# Disjoint physical XOR pools on the mod-192 guard

The [raw chart](https://github.com/eliottcassidy2000/math/blob/ca1a4265a31628080a648e65857e6e64c394c73f/research/gilbreath_288_mod192_one_checksum_exact_hot_support.md) has placement index j from −264 through 280, with exactly the two failed placements at −135 and 104. A normalized read of physical label x is the bit j≤x. The noise is now on **physical labels**, and a report is the XOR of up to two such bits. No physical label can be used twice, even on different reports along one path. One report, not one label, is our cost unit; every two-input report uses two physical labels. Each corrupt label can change at most one report and an erased label makes only its own report a marked erasure.

This combines [Shannon's paired interval menu](https://github.com/eliottcassidy2000/math/blob/d91ee0797ebd52e6b79f388c1a478bf93c600b9a/research/gilbreath-mod192-paired-label-checksum-fault-budgets.md) and [the fresh physical retention promise](https://github.com/eliottcassidy2000/math/blob/ad53cabde311c644af23e1f3b33ff5cea3611c88/research/gilbreath_288_mod192_multiple_lies_and_fresh_retention.md). No trusted aggregate is assumed.

## Exact fixed frontier, any number of faults

Let e be the number of lies, z the number of erasures, D=2e+z+1, and use x_+=max(x,0). Keep both rejecting placements in the promise. Define L=(130−D)_+, C=(240−2D)_+, and R=(177−D)_+. These are the largest possible passing blocks. Unconditionally, the maximum retained passing count for a fixed pool budget b is:
- 0 for b<D;
- L+R for D≤b<2D;
- L+C+R for b≥2D.

The raw words for placements j,k differ at exactly |j−k| label positions. If that distance is <D, their radius-e, z-erasure transcript sets overlap even after observing the entire tape: erase up to z differing positions and split the remaining differing positions between the two lie budgets. Thus a passing position must be at least D from each rejecting placement. This gives L,C,R; the local argument works for adaptive schemes too.

For the fixed lower bound choose one representative from every alternating verdict block of the promised set. If there are k status changes, each adjacent opposite pair needs at least D separating reports. For odd k the extreme pair also has opposite verdicts, so these designated pairs form a cycle. On the representative list, every two-label XOR is one interval (up to complement), so changes at most twice along the path, or twice around the cycle. This gives ceil(k/2)D. Because the pools are disjoint, every adversarial bad or erased report in the argument can be realized by changing or erasing one of its physical inputs.

For achievability, retaining the outside blocks uses at most two changes. Pair those boundary cuts, using D separate physical copies on each boundary. For maximal retention, match the four boundary cuts if all three passing blocks survive. Each normalized cut has at least D allowed label addresses in the intervening gap, and those address intervals are disjoint. If only one cut is needed, read a single label. Every opposite-verdict pair crosses an odd number of boundaries and hence at least one matched pair gives different reports on it. Take each majority after erasures. The only other possibility below 2D is retaining just the central block; L+R≥C for all D. In particular, once D≥120, D reports are both necessary and sufficient for maximal retention whenever there is a nonempty good block (D≤176), even adaptively. If there are no promised good inputs, always reject.

## Exact adaptive certificates while all five bands survive

For e=0,…,10 and D≤119 the exact maximum-retention adaptive costs, including z erasures, are z plus
`2,4,7,9,12,14,17,19,22,24,27`.
The sequence agrees with floor(5e/2)+2 on this range only; no all-e claim is made. The lower replay permits every interval pool on five representatives, including single cuts, and unrestricted reuse. The upper replay uses **only** the six pairs of distinct cuts and limits each of the four physical boundary banks to 2e+1 uses. Since their addresses are disjoint, every successful query can be sent using two never-used physical sites. For marked erasures retry using the z extra copies; front-loading z erasures gives the matching lower bound. This is a comparison under **physical** label errors, not an assumption that pooled answers happen to fail independently.

## Other archive routes

- [Ordered lie-cost runs](https://github.com/eliottcassidy2000/abstract-structures/blob/93050f0fa544a538c962b748b101c1be92ef7760/matrix-tournament/noisy-insertion-ordered-cost-runs.md) preserve rank order rather than a cost histogram; here the same order specifies which ports a physical interval can spend.
- [Tournament Pfaffian square](https://github.com/eliottcassidy2000/math/blob/92901c5f2c595fb3a4ee179df9895bb6a3ad3a7d/04-computation/perfect_square_det.py) factors an observable through named skew entries; here a one-bit interval report likewise does not say which two physical entries were paid for.
- [Apéry-style denominator balance](https://github.com/eliottcassidy2000/math/blob/e0143993ba76e20b6d76a562696b6cd17af971ca/05-knowledge/reference/apery-style-irrationality-framework.md) separates amplification from the discrete budget: here a 2-input report compresses readout but costs two separate fresh addresses.
- [Alexander-inspired chord budgets](https://github.com/eliottcassidy2000/math/blob/5055937d4b8be779b2e6e3b1b0d07e213e20ceef/research/alexander_horned_sphere_and_tournament_move_fibres_20261213.md) change the space of compatible moves without changing the visible labels; the lower and upper replays deliberately vary the allowable address reuse while keeping the interval menu visible to the decoder.

No physical feasibility or probability claim is made about alternative lifted labels, and none of this proves Gilbreath's conjecture.

## Standalone Node.js replay
```js

function dp(e, fresh, single){
 const d=2*e+1,n=5, initial=Array(n).fill(0), M=new Map();
 const queries=[];for(let a=-1;a<4;a++)for(let b=a+1;b<4;b++)if(a>=0||single)queries.push([[a,b].filter(x=>x>=0),Array.from({length:n},(_,i)=>i>a&&i<=b)]);
 function can(A,B,k){
 const l=[];for(let i=0;i<n;i++)if(A[i]<=e)l.push(i);
 if(!l.some(i=>i%2)||!l.some(i=>!(i%2)))return true;if(!k)return false;
 const key=A.join(",")+":"+B.join(",")+":"+k;
 if(M.has(key))return M.get(key);
 for(let i=0;i+1<l.length;i++)if(((l[i]^l[i+1])&1)&&2*e-A[l[i]]-A[l[i+1]]>=k)return false;
 for(const [ports,mask] of queries){
  if(fresh&&ports.some(x=>B[x]>=d))continue;
  if(l.every(i=>mask[i]===mask[l[0]]))continue;
  const b=fresh?B.map((x,i)=>x+(ports.includes(i))):B;
  if(can(A.map((x,i)=>Math.min(e+1,x+(mask[i]))),b,k-1)&&can(A.map((x,i)=>Math.min(e+1,x+(!mask[i]))),b,k-1)){
   M.set(key,true);return true;
  }
 }
 M.set(key,false);return false;
 }
 let k=2*e+1;
 while(!can(initial,Array(4).fill(0),k))k++;
 return k;
}
const want=[2,4,7,9,12,14,17,19,22,24,27];
for(let e=0;e<want.length;e++){
 const lo=dp(e,false,true),hi=dp(e,true,false);
 if(lo!==want[e]||hi!==lo)throw Error("budget at "+e);
 console.log(e,lo,hi);
}
```
