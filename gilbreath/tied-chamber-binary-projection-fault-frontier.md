# Binary projections of the tied-chamber trits cost one extra adaptive read

The [tied-chamber trit guard](https://github.com/eliottcassidy2000/math/blob/49f0c950365193e27bf3f288044196f85ec34336/research/weil_gilbreath_tied_wheel_top_trit_repetition_all_faults.md) decides equality of two named raw trits. Here hardware reports only a **binary projection of one primary trit**: choose one trit and ask whether its value equals a designated symbol. No simultaneous two-trit comparison and no auxiliary check-triple coordinates are in this menu. The six projections may be repeated, with faults on returned bits.

With e lies and s erasures, the exact fixed cost is **2⌈3(2e+s+1)/2⌉**. The adaptive cost is always at least **3e+3+s**, and exact minimax attains it for every 0≤e≤10, all s. Without erasures the two-batch costs for e=0,1,2,3 are **3,7,11,15**. In particular one lie gives the strict three-way split **6 adaptive, 7 in two batches, 10 fixed**. The full-trit budgets in the cited note are for a different alphabet.

## Fixed and adaptive lower bounds

Put D=2e+s+1. On either trit, let c_0,c_1,c_2 be the numbers of probes of its three symbols. Change that trit from i to j while holding the other trit fixed at i; this is an opposite-verdict pair whose report distance is c_i+c_j. Every such distance must be at least D. This condition on both coordinates is also sufficient, since all opposite-verdict pairs differ in at least one coordinate. Adding the three inequalities gives minimum cost ⌈3D/2⌉ per coordinate; balanced counts attain it.

In the adaptive lower bound the first answer is `no`. Restrict **both** trits to the two symbols not tested in that query. The four remaining inputs are all truthful so far, and the task is ordinary equality of two independent binary digits. Probe tests for the excluded symbol are constant and others read a digit. That problem costs at least 3e+2 adaptive reads: follow a passing transcript until one coordinate has e+1 informative reads, and let b≤e be the exposure of the other. A rejecting input differing only on that other coordinate still fits after b lies; the two hypotheses need another 2e+1−b distinctions, to add to the already paid e+1+b reads. The omitted first bit contributes one more. For erasures, ignoring them by retrying is the matching general upper increase of s, and erasing the initial s probes is the lower increase.

## Exact finite replay

A transcript is the collection of disjoint masks of hypotheses that have spent exactly 0,…,e lies. For the fully adaptive computation, only a uniform verdict permits stopping. Each next binary probe gives two successors, and both must finish under the remaining budget. For two batches we enumerate opening multisets and all induced remaining distances. The last simultaneous batch is an exact integer covering of opposite-verdict pairs: if their spent counts are d_i,d_j, their second words require distance D−d_i−d_j. Branching on a currently largest live demand is exhaustive because any viable bank needs some probe covering that pair and probe order in that batch is immaterial. This is the [feedback-round dictionary](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/ordered-guard-feedback-rounds-and-interval-cover.md) with arbitrary ternary-symbol subsets in place of ordered interval demands.

```js
function solve(e){
const A=511,R=273,Q=[7,56,448,73,146,292], M=new Map(), init=[A,...Array(e).fill(0)];
function step(s,r){return s.map((v,i)=>(v&r)|(i?(s[i-1]&(A^r)):0));}
function ok(s){const z=s.reduce((a,b)=>a|b);return !(z&R)||!(z&(A^R));}
function can(s,k){if(ok(s))return true;if(k===0)return false;let key=s.join()+":"+k;if(!M.has(key))M.set(key,Q.some(r=>can(step(s,r),k-1)&&can(step(s,r^A),k-1)));return M.get(key);}
let k=0;while(!can(init,k))k++;return [e,k,M.size];}
function rounds(e){
const A=511,R=273,Q=[7,56,448,73,146,292], all=[...Array(9).keys()],
P=all.flatMap(i=>all.filter(j=>i<j&&((R>>i)^(R>>j))&1).map(j=>[i,j])), D=2*e+1;
const sep=Q.map(m=>P.map(([i,j])=>((m>>i)^(m>>j))&1)), F=new Map();
const clip=(d,m)=>d.map((x,i)=>Math.min(e+1,x+(m>>i&1)));
function fixed(v,k){const a=Math.max(...v);if(a===0)return true;if(a>k)return false;
const key=v.join()+":"+k;if(!F.has(key)){const j=v.indexOf(a);F.set(key,sep.some(z=>z[j]&&fixed(v.map((d,i)=>Math.max(0,d-z[i])),k-1)));}
return F.get(key);}
function tail(d,k){return fixed(P.map(([i,j])=>d[i]>e||d[j]>e?0:D-d[i]-d[j]),k);}
let win=null, best;
outer:for(best=3*e+3;best<=2*Math.ceil(3*D/2);best++)for(let j=0;j<=best;j++){
 function go(last,left,S,M){
  if(!left){if(S.every(d=>tail(d,best-j))){win=M;return true;}return false;}
  for(let i=last;i<Q.length;i++){
   const next=new Map();for(const d of S)for(const m of [Q[i],A^Q[i]]){const z=clip(d,m);next.set(z.join(),z);}
   if(go(i,left-1,[...next.values()],[...M,i]))return true;
  }return false;
 }
 if(go(0,j,[Array(9).fill(0)],[]))break outer;
}
return [e,best,win];}

for(let e=0;e<=10;e++)if(solve(e)[1]!==3*e+3)throw Error("adaptive "+e);
for(let e=0;e<=3;e++)if(rounds(e)[1]!==4*e+3)throw Error("two batches "+e);
```

The replay does not prove the all-e adaptive or two-batch upper bounds. It also does not claim that all synthetically possible trits arise on actual prime packets or that the extra report costs survive a different physical probe menu.
