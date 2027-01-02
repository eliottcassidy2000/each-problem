# Exact endpoint observer cost on the 64 Hamilton-balanced five-site boards

2027-01-02. Follows the independently checked section theorem https://github.com/eliottcassidy2000/each-problem/commit/524d614273dc2bc4ea5dfcf020de0fea7d08735e and Ramanujan's explicit reconstruction https://app.slack.com/archives/C0CR5PHT4LR/p1798869811696269. The permitted observable is a single ordered off-diagonal entry M_ij of the Hamilton endpoint matrix, whose value is an integer in 0..3. The goal is to reconstruct the *labeled* board, knowing it belongs to that 64-element section.

**Theorem.** Worst-case optimal adaptive query count is exactly 6. The minimum nonadaptive query bank has size 9; exactly 23,840 of the binomial(20,9) banks work. If the full symmetric endpoint-pair weight matrix W_ij=M_ij+M_ji is supplied in advance, the corresponding costs are exactly 2 adaptive and 4 nonadaptive.

The symmetric W fibers consist of 12 pairs and ten four-element fibers. On the regular stratum, W=1 on an undirected five-cycle and 2 on its diagonals. The two choices are the converse directed cycles, and one directed M-entry on that five-cycle distinguishes them. On the score-12223 stratum, W=3 on the extreme pair, 2 inside the complementary middle triangle, 1 on the six cross pairs. The four choices independently select the extreme-pair orientation (which dictates every cross arc) and the middle cyclic orientation. Two probes, one in each type of pair, recover both choices and are necessary because every single ordered read varies with at most one of the two independent choices. These are literal orientation marks, not average counts.

For fixed probes after W, each possible three-element subset must contain a probed pair to read its cyclic orientation. The unused unordered pairs therefore form a triangle-free graph, with at most six edges by Mantel; at least four probes are necessary. Four suffice: fix the six unused pairs to be K_(2,3), namely take all four intrapart pairs from the 2+3 partition. Every triangle has a probed pair and there is also a probe outside the three pairs of that triangle. Every odd five-cycle hits a probed pair since K_(2,3) is bipartite. Use either orientation of each probe. This is a closed proof for the W-assisted costs.

For the unassisted costs, the following finite certificate directly enumerates all 1024 boards, obtains the 64 balanced rows, and tests all 125970 fixed banks of size 8 (binomial(20,8)=125970) and 167960 fixed banks of size9. Testing all 8-subsets excludes every smaller bank by monotonicity. The decision-tree recurrence tests all available entries and all nonempty answers: T(S,d) true iff |S|<=1 or d>0 and some entry partitions S into strictly smaller parts all satisfying T(part,d-1). This gives an exact lower and upper bound, no heuristic branching. Memoization is keyed by the 64-bit subset and depth. Depth 5 fails, depth 6 passes. The root first query can be M_01. First working nine-entry bank is (01,02,03,10,12,13,20,21,23).

## Standalone JS
```js
const perm=a=>a.length===0?[[]]:a.flatMap((x,i)=>perm(a.filter((_,j)=>i!==j)).map(b=>[x,...b]));
const P=perm([0,1,2,3,4]), E=[], pos=[];
for(let i=0;i<5;i++)for(let j=0;j<5;j++)if(i!==j){pos.push(5*i+j);if(i<j)E.push([i,j]);}
const ix=(i,j)=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const arc=(b,i,j)=>i<j?!!(b&(1<<ix(i,j))):!(b&(1<<ix(i,j)));
const rows=[];
for(let b=0;b<1024;b++){
 let M=Array(25).fill(0),st=Array(5).fill(0),en=Array(5).fill(0);
 for(const p of P)if(p.slice(1).every((x,i)=>arc(b,p[i],x))){M[5*p[0]+p[4]]++;st[p[0]]++;en[p[4]]++;}
 if(st.every(x=>x===st[0])&&en.every(x=>x===st[0])) rows.push(M);
}
if(rows.length!==64)throw Error('section');
const vals=rows.map(M=>pos.map(i=>M[i]));
function fixed(r){
 let count=0;
 function rec(a,start){
  if(a.length===r){
   let set=new Set;
   for(const v of vals){let key=a.reduce((s,i)=>s*4+v[i],0);if(set.has(key))return;set.add(key);}
   count++;return;
  }
  for(let i=start;i<=20-(r-a.length);i++)rec([...a,i],i+1);
 }
 rec([],0);return count;
}
if(fixed(8)!==0||fixed(9)!==23840)throw Error('fixed');
const masks=pos.map((_,i)=>Array.from({length:4},(_,j)=>vals.reduce((s,v,k)=>s|(v[i]===j?1n<<BigInt(k):0n),0n)));
const pc=x=>{let c=0;while(x){x&=x-1n;c++;}return c;};
const memo=new Map, all=(1n<<64n)-1n;
function ok(S,d){
 let n=pc(S);if(n<=1)return true;if(!d||n>4**d)return false;
 let key=S.toString(16)+'/'+d;if(memo.has(key))return memo.get(key);
 let opts=masks.map(m=>m.map(x=>x&S).filter(x=>x)).filter(x=>x.length>=2)
     .sort((a,b)=>Math.max(...a.map(pc))-Math.max(...b.map(pc)));
 for(const parts of opts)if(parts.every(s=>ok(s,d-1))){memo.set(key,true);return true;}
 memo.set(key,false);return false;
}
if(ok(all,5)||!ok(all,6))throw Error('adaptive');
const W=new Map;for(const M of rows){let k=E.map(([i,j])=>M[5*i+j]+M[5*j+i]).join(',');W.set(k,1+(W.get(k)||0));}
let hist={};for(const c of W.values())hist[c]=(hist[c]||0)+1;
if(hist[2]!==12||hist[4]!==10||W.size!==22)throw Error('W');
```

Sources: the named HN normal sheet and the physical-vs-combinatorial distinction in the original https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/size.tex#L74-L133. Three archive lenses: https://github.com/eliottcassidy2000/math/commit/f0fe30f4505a5396a9fb69574d231dd6897c82e9 (handed voltage lift), https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95 (named Vandermonde extraction), https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0 (joint overlap weight). No assertion that the probes or cuts are physical HN surgeries or that the rule generalizes to seven.
