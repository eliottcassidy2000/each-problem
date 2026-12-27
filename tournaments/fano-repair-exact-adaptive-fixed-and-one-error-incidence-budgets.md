# Exact named Fano repair-read budgets: 6 adaptive, 9 fixed, 18 with a fixed one-error bank

The input is a tournament obtained by orienting each of the seven named Fano lines cyclically, independently. The requested output is the unique line to reverse to obtain a doubly regular board, or zero if already doubly regular. The read at an unordered edge is its directed-triangle incidence (1,2,3); a binary read just says whether it differs from 2. No line directions are available for free.

| Task | Ternary | Binary |
|---|---:|---:|
| Worst-case adaptive, noiseless | 6 | 6 |
| Fixed, noiseless | 9 | 9 |
| Fixed, at most one reply corrupted | 18 | 18 |

Each minimum is unchanged when promised that some repair is necessary. The one-error statement is only about a bank of distinct fixed queries, not adaptive retries.

## Exact certificates

The source classification is [the Fano six-cycle and perfect repair code](https://github.com/eliottcassidy2000/each-problem/commit/6d8d2a4b38df73a66b5b1c6f083f3983b5c9e674). Independently generate all 128 boards, count incidences and label by distance at most one to the good masks. Every board has exactly one such good mask.

For adaptation, keep the set B of still possible signings. It costs zero when all its labels are the same. Otherwise minimize, over all reads that split B, one plus the maximum child cost. The children are strictly smaller; constant reads cannot help. This recurrence proves both bounds, not just the success of a particular tree. The binary procedure below builds one depth-six tree.

For fixed reads, each pair of unequal labels supplies the mask of coordinates on which their answers differ. A bank works iff it hits all such masks, and corrects one unknown corruption iff it hits each at least three times (disjoint radius-one Hamming balls for different output labels). Inclusion-minimal masks suffice for both tests. The code enumerates every smaller bank and counts the banks at the first successful size. Each optimal size has the same collection of banks for both read types and both promises:

* Noiseless: each unordered Fano basis {a,b,c} gives nine edges. For each of {a,b},{a,c},{b,c}, read the two edges joining its members to their xor, and also the edge joining that xor to a+b+c (addition in F2^3). Example {2,3,5} gives 12,13,14,27,36,46,47,56,57. There are 28 unordered bases; by linear relabeling this one valid bank supplies 28 distinct banks, recovered uniquely from their degree-two vertices. The exhaustive first-size count is also 28.
* One error: omit exactly the three edges with one fixed nonzero xor. The remaining bank has eighteen queries. The seven banks are distinct and a linear relabeling of the validated first bank. The exhaustive first-size count is seven. In binary, the support of a defect suffices even against one wrong answer.

This is a finite named-read theorem, not an assertion about full unmarked tournament reconstruction or general noisy norm testing.

## Replay (JavaScript)

```js
function run(errors) {
let L=[],edges=[];for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++){edges.push([a,b]);if(b<(a^b))L.push([a,b,a^b]);}
let Q=[],good=[];
for(let m=0;m<128;m++){let A=Array(8).fill(0);L.forEach(([a,b,c],i)=>{let p=m>>i&1?[a,c,b]:[a,b,c];for(let j=0;j<3;j++)A[p[j]]|=1<<p[(j+1)%3]});let D=Array.from({length:8},()=>Array(8).fill(0));for(let a=1;a<=7;a++)for(let b=a+1;b<=7;b++)for(let c=b+1;c<=7;c++)if((A[a]>>b&1)===(A[b]>>c&1)&&(A[b]>>c&1)===(A[c]>>a&1))for(let [i,j]of [[a,b],[a,c],[b,c]])D[i][j]++;let v=edges.map(([i,j])=>D[i][j]);Q.push(v);if(v.every(q=>q===2))good.push(m);}
let lab=Q.map((q,m)=>{let v=good.filter(g=>g===m||[0,1,2,3,4,5,6].some(i=>(g^(1<<i))===m));if(v.length!==1)throw Error('code');return v[0]===m?0:1+Math.log2(v[0]^m);});
function solve(binary,badOnly){let row=Q.map(q=>q.map(v=>binary?+(v!==2):v-1)),valid=lab.map((_,i)=>i).filter(i=>!badOnly||lab[i]);
let P=edges.map((_,e)=>[0,1,2].map(v=>valid.filter(i=>row[i][e]===v).reduce((b,i)=>b|(1n<<BigInt(i)),0n)));
let Y=Array.from({length:8},(_,j)=>valid.filter(i=>lab[i]===j).reduce((b,i)=>b|(1n<<BigInt(i)),0n));
let S=Y.reduce((x,y)=>x|y,0n),memo=new Map(),move=new Map();function rec(B){if(Y.some(x=>(B&x)===B))return 0;if(memo.has(B))return memo.get(B);let z=99;for(let e=0;e<21;e++){let bb=P[e].map(u=>u&B);if(bb.includes(B))continue;let v=1+Math.max(...bb.map(rec));if(v<z){z=v;move.set(B,e)}}memo.set(B,z);return z}
let depth=rec(S), best=move.get(S);
function tree(B){let e=move.get(B);return e===undefined?Y.findIndex(x=>(B&x)===B):[e,...P[e].map(u=>{let b=u&B;return b?tree(b):null})]}
let gap=[];for(let i of valid)for(let j of valid)if(i<j&&lab[i]!==lab[j]){let m=0;for(let e=0;e<21;e++)if(row[i][e]!==row[j][e])m|=1<<e;gap.push(m)}gap=[...new Set(gap)].sort((a,b)=>a-b);gap=gap.filter((m,i)=>!gap.slice(0,i).some(t=>(t&m)===t));let fbest=-1,nb=0,first=0;function choose(k,s,m){if(!k){if(gap.every(x=>{let z=x&m;for(let i=0;i<2*errors;i++)z&=z-1;return z!==0})){nb++;if(!first)first=m}return}for(let i=s;i<=21-k;i++)choose(k-1,i+1,m|1<<i)}
for(let k=0;k<=21;k++){choose(k,0,0);if(nb){fbest=k;break}}
return {binary,badOnly,depth,best,tree:!errors&&!badOnly&&binary?tree(S):undefined,fbest,nb,first:edges.filter((_,i)=>first>>i&1),minGaps:gap.length,states:memo.size};}
return {L,edges,good,results:[solve(false,false),solve(false,true),solve(true,false),solve(true,true)]};
}
for (let e of [0,1]) {
  let {results}=run(e);
  for (let r of results)
    if (r.depth!==6 || r.fbest!==(e?18:9) || r.nb!==(e?7:28)) throw Error(JSON.stringify(r));
  console.log(e,results);
}
```

## Archive connections

* [Triple-axis residual codec](https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9): block-specific predictors motivate adaptive repair reads; here the worst-case saving is exactly three, proved on the complete candidate tree.
* [A000568 state projection](https://github.com/eliottcassidy2000/math/commit/8f81f8315104bafb8e820f47768ec2e341c3ee90): the feasible signing set suffices to memoize the continuation cost; history itself is not part of the state.
* [Lucas tripling versus full Pisano dynamics](https://github.com/eliottcassidy2000/math/commit/0c22e280cd34ff294301a020c5498273836a094c): a coarser register can keep one law without recovering the entire dynamics. Here erasing the defect sign preserves all three optimal costs, without asserting that ternary and binary transcripts are interchangeable.
