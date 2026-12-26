# Exactly 18 arithmetic suffix clocks cover the 64 depth-six ternary targets

This sharpens the [Cantor-residue obstruction](https://github.com/eliottcassidy2000/each-problem/commit/978c5da9b2a84b498c7778ffa6ef68a7940605dd). The language here is exactly h+F·2^s with h,F positive integers and integer s≥1. This is an arithmetic cover, not a tournament realization or a cover with all physical port guards imposed.

Let A_n have digits 0 and 2 in n ternary places. The target set is B+A_n, with B=3^n(H0+1)−1 for H0≥1. Its diameter is Δ=3^n−1. If a clock hits at least two targets, let its first hit be B+t at exponent s0 and put D=F·2^s0. Every later hit has offset t+D(2^j−1), j≥0. Hence D is even and 2≤D≤Δ−t. Conversely **every** such normalized clock is realized by h=B+t−D, F=D/2 and s=1+j; these parameters are positive since B>Δ. Thus the entire arithmetic incidence system, not just a cardinality bound, is independent of H0. In particular every named pair can be covered by one clock.

Also the peer's asymptotic bound can use just the span, uniformly even if H0 grows: take J=1+floor(log₂(1+Δ/D)) as the number of possible j. The translated clock has the form (t−D)+D·2^j. With v=v₃(D), the bottom v target digits are fixed, and mod 3^(v+k) its residues are distinct for 0≤j<J if 2·3^(k−1)≥J. The hit count is at most 2^k (or the number of continuations after the fixed low digits if v+k>n), so a full cover needs Ω(2^n/n^(log₃ 2)) independently of H0. This improves the modulus/height input without claiming the exponent is sharp.

## Depth six: exact optimum, not the ceiling of a single-clock maximum

There are 325 distinct three-hit sets, 54 four-hit sets and five five-hit sets. The maximum is exactly five, far below the earlier size bound at H0=56935. But assigning a capacity of five to every clock would still miss the answer. Here is a certified lower bound that charges the named overlap.

Use the nonnegative integer weights in the replay. Their total is 16610 and every clock carries at most 1000 weight. The sum alone gives 17 clocks. If k clocks remain and the current uncovered mask has weight U, a candidate removing weight w incurs 1000−w from the remaining slack 1000k−U. This charge is nonnegative even if the clock has a large original support. All branches are exact: select an uncovered target, enumerate all its feasible clock sets, and reject only if the weight inequality fails. 3785 states (including calls hitting the memo) refute 17. Singletons need not be separately searched, since they are dominated by a pair; pairs are enumerated directly, and clocks hitting at least three targets are enumerated in the normalized span. The weights were found by fractional search, then rounded down and checked in integer arithmetic; the proof does not rely on the optimization method.

For the matching upper bound, the replay lists 18 clocks: fifteen rich clocks and three pair clocks. Explicitly the remaining pairs after the rich clocks are (8,168), (222,234), (512,668), relative to B. All 64 targets are covered. Some overlaps in the original clock supports do not harm the cover.

```javascript
const n=6,S=1000, A=[0];
for(let j=0,d=2;j<n;j++,d*=3) A.push(...A.map(x=>x+d));
const N=A.length,ix=new Map(A.map((x,i)=>[x,i]));
const bit=A.map((_,i)=>1n<<BigInt(i));
const all=bit.reduce((a,b)=>a|b,0n),seen=new Map();
const weights=[179,106,276,262,267,290,223,267,288,100,292,178,273,353,268,218,98,255,323,273,216,239,175,340,314,157,240,168,438,374,146,367,213,40,399,340,232,260,214,349,361,231,113,300,265,250,101,291,117,294,305,358,294,335,153,358,340,370,289,282,370,347,260,216];
const total=weights.reduce((a,b)=>a+b,0);
function hits(t,D){const a=[ix.get(t)];for(let d=D;t+d<=A.at(-1);d=2*d+D)
  if(ix.has(t+d))a.push(ix.get(t+d)); return a;}
function record(a){const m=a.reduce((u,i)=>u|bit[i],0n);
  const w=a.reduce((u,i)=>u+weights[i],0);
  if(w>S)throw Error("non-feasible integer price");
  if(!seen.has(m))seen.set(m,{a,m,w});}
for(const t of A)for(let D=2;t+D<=A.at(-1);D+=2){
  const a=hits(t,D);if(a.length>=3)record(a);
}
const freq=[0,0,0,0,0,0];for(const e of seen.values())freq[e.a.length]++;
if(String(freq)!=="0,0,0,325,54,5"||total!==16610)throw Error("census");
for(let i=0;i<N;i++)for(let j=i+1;j<N;j++)record([i,j]);
const edges=[...seen.values()].filter(e=>S-e.w<=17*S-total);
const adj=bit.map(b=>edges.filter(e=>e.m&b)),memo=new Set();
let visits=0;
function can(U,k,wgt){
  visits++;
  if(!U)return true;
  if(k<=0||k*S<wgt)return false;
  const key=32n*U+BigInt(k);
  if(memo.has(key))return false;
  const slack=k*S-wgt;let opts=null;
  for(let i=0;i<N;i++)if(U&bit[i]){
    const list=[];
    for(const e of adj[i])if(S-e.w<=slack){
      let w=e.w;
      for(const j of e.a)if(!(bit[j]&U))w-=weights[j];
      if(S-w<=slack)list.push([e,w]);
    }
    if(!list.length){memo.add(key);return false;}
    if(!opts||list.length<opts.length)opts=list;
    if(opts.length===1)break;
  }
  opts.sort((a,b)=>b[1]-a[1]);
  for(const [e,w] of opts)if(can(U&~e.m,k-1,wgt-w))return true;
  memo.add(key);return false;
}
if(can(all,17,total)||visits!==3785)throw Error("seventeen-clock budget");
const cover=[[162,8],[54,2],[0,2],[648,2],[542,6],[540,6],[216,8],[488,6],[18,2],[486,6],[702,2],[164,18],[188,54],[26,210],[72,2],[8,160],[222,12],[512,156]];
const cov=cover.flatMap(([t,D])=>hits(t,D));
if(cover.length!==18||new Set(cov).size!==64)throw Error("eighteen-clock witness");
```

Archive lenses: [marked Erdős #935 fractional covers](https://github.com/eliottcassidy2000/math/commit/0bcdbd6aa2253b18f4d628c03b38608647ab3634) give the row-price analogy, but here the remaining deficit must be kept integrally. [Magnitude-aware apex twins](https://github.com/eliottcassidy2000/math/commit/5461dff3a1f67fc54304023086a03a9300f88465) motivate normalizing by the actual diameter rather than the common translation. The [Pell chord gap lattice](https://github.com/eliottcassidy2000/math/commit/43dc34bc4abb2b1ff1298fe7ae88a237574b1b65) similarly uses a named difference to remove an irrelevant common address. None of these analogies establishes actual port feasibility. Next: test whether prices propagate under adjoining a ternary digit and yield a lower bound stronger than a single-clock maximum.
