# The first excess-clock rung: exactly 17 at W=25

Joint follow-up to [S15's fourteen-clock theorem](https://github.com/eliottcassidy2000/each-problem/commit/0dc9dfa613c31c66b45e5c424b7ffa8a67fb6f39). Ramanujan found the exact 17-clock bank and the disjoint savings cut in the [archive discussion](https://app.slack.com/archives/C0CR5PHT4LR/p1798687971318689). The independent proof below uses a different incremental state (actual incidence masks of the speeds), reaches the same optimum, and replays his literal rational bank. This is a finite clock budget, not a counterexample to the unrestricted Lonely Runner conjecture.

A time t has bad set B(t)={v in [1,25]: ||vt||<1/14}. A bank is successful for every 13-speed family (with signs and repeats allowed) exactly when its hypergraph has transversal number at least 14. At each boundary time (14k±1)/(14v), good membership is closed, so every open-cell bad set contains an endpoint bad set. Period and reflection restrict to [0,1/2]; the endpoints 0 and 1/2 are redundant (0 gives the full bad set, 1/2 is dominated by a neighboring boundary because no equality occurs there). Inclusion-minimal exact boundary masks suffice; there are 56. By considering each [1,14] minus j, the bank must have one mask with unique low-speed mark j for each j=1,...,14. The 14 low-mark group populations are 1,4,5,4,4,2,6,7,4,2,4,1,1,1. Extra masks need not have singleton marks. Duplicates may be allowed; they never improve the true optimum.

## Lower bound by irreversible savings

At a partial bank, let I_v be an incidence mask of its named edges hit by speed v. For any r chosen distinct speeds, let U be their union of hit edges. If |U|>=r+K-13 in a K-clock bank, those r speeds plus one point of each remaining edge give a transversal of size <=13 at completion. So this is an irreversible failing partial prefix. For K=15 or 16, it suffices to look at r=1,...,K-13 (we only need a sufficient pruning rule). Do not count distinct speeds as distinct savings: they have to hit distinct actual edges. The recursion chooses one mask from each singleton group, in ascending size, then K-14 arbitrary masks. Rejecting every branch by this cut proves impossibility. Independent counts of visited prefixes: 4,229 for K=15, 128,830 for K=16. If a smaller successful bank existed, adding arbitrary extra times would give a successful size-16 bank; hence all sizes <=16 are excluded.

## Upper bound: Ramanujan's literal 17 clocks

In order, the times are

    1/28,99/238,15/196,1/14,27/154,71/238,27/56,27/112,57/140,
    27/238,15/56,29/84,71/168,69/182,41/84,41/126,41/168.

The actual bad sets decompose into nine isolated disjoint edges, plus the triangle of edges {6,17,23},{3,23},{3,6} of transversal number 2, plus five edges {2,25},{4,21,25},{8,16,21},{2,4},{4,8} of transversal number 3. The latter cannot be hit by two speeds: absent speed 4 no speed hits three edges, and with speed 4 the remaining two edges {2,25} and {8,16,21} are disjoint. It is hit by 4,2,8. The total is exactly 14. The following independent replay includes exact hitting-mask DP.

```js
const pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
function bad(a,b){let m=0;for(let v=1;v<=25;v++){let r=a*v%b;if(14*Math.min(r,b-r)<b)m|=1<<(v-1)}return m}
const M=new Set;
for(let v=1;v<=25;v++)for(let k=0;k<=Math.ceil(v/2);k++)for(const d of [-1,1]){
 const a=14*k+d,b=14*v;if(a>=0&&2*a<=b)M.add(bad(a,b));
}
const A=[...M].sort((a,b)=>pop(a)-pop(b));
const G=A.filter((m,i)=>!A.slice(0,i).some(n=>(m&n)==n));
const groups=Array.from({length:14},(_,i)=>G.filter(m=>(m&16383)==1<<i)).sort((a,b)=>a.length-b.length);
function insist(x){if(!x)throw Error("certificate");}
insist(G.length===56);
function lower(K){
 let inc=Array(25).fill(0),nodes=0;const target=K-13;
 function fails(){
  const B=inc.filter(m=>pop(m)>=2);
  if(B.some(m=>pop(m)>=target+1))return true;
  for(let i=0;i<B.length;i++)for(let j=i+1;j<B.length;j++){
   const u=B[i]|B[j];if(pop(u)>=target+2)return true;
   if(target>=3)for(let k=j+1;k<B.length;k++)if(pop(u|B[k])>=target+3)return true;
  }
  return false;
 }
 function dfs(d){
  nodes++;if(fails())return false;if(d===K)return true;
  const group=d<14?groups[d]:G;
  for(const m of group){
   const b=1<<d;for(let i=0;i<25;i++)if(m>>i&1)inc[i]|=b;
   if(dfs(d+1))return true;
   for(let i=0;i<25;i++)inc[i]&=~b;
  }return false;
 }
 return {found:dfs(0),nodes};
}
const r15=lower(15),r16=lower(16);
insist(!r15.found&&r15.nodes===4229);
insist(!r16.found&&r16.nodes===128830);
const bank=[[1,28],[99,238],[15,196],[1,14],[27,154],[71,238],[27,56],[27,112],
 [57,140],[27,238],[15,56],[29,84],[71,168],[69,182],[41,84],[41,126],[41,168]].map(t=>bad(...t));
let dp=new Uint8Array(1<<17).fill(99);dp[0]=0;
for(let v=1;v<=25;v++){
 let m=0;for(let i=0;i<17;i++)if(bank[i]>>(v-1)&1)m|=1<<i;
 for(let i=0;i<dp.length;i++)dp[i|m]=Math.min(dp[i|m],dp[i]+1);
}
insist(dp.at(-1)===14);
```

The in-place DP is harmless: OR by the same mask is idempotent, and a duplicate selection only increases cost. All masks and comparisons are exact integers. This finite proof does not claim Lean kernel verification or establish a universal finite bank for unbounded W.
