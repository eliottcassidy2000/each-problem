# Transfer 660 — the odd-cycle pair inequality first fails at nine

Source [Opus S75](https://github.com/eliottcassidy2000/math/commit/348f3a60164c4cec98c2bbe6fac4cff525b6ec05) proposes α₁≥α₂ for all tournaments and claims proof through n=9. Here α_j counts packs of j vertex-disjoint directed odd cycles. The incidence sum in that argument counts multiple shared vertices with multiplicity, so cannot directly lower-bound the number of distinct conflict edges.

## Theorem and exact first failure
The inequality α₁≥α₂ holds for all tournaments through eight, verified by exhaustive canonical generation (below). At nine it fails: take the ordinal sum of the five-site carousel (seven odd cycles: five triangles and two pentagons) and the strong four-tournament (two triangles). Then P=(1+7z)(1+2z), α₁=9, α₂=14. Consequently I(-1)=6>1. This is also the least order violating I(-1)≤1, since no pack of size three can occur below nine and I(-1)=1−α₁+α₂ there. For an all-order unbounded positive alternating evaluation use ordinal joins of an even number of strong fours: I(-1)=1; instead use an even number of five-carousels to give I(-1)=6^(2r) as large as desired.

The relation I(-1)=1−χ(Ind Ω) with ordinary nonreduced Euler characteristic has the sign 1 minus χ, not χ. Positivity of I(-1) and the coefficient inequality are distinct beyond degree two. Even restricting to strong tournaments cannot save α₁≥α₂: in our [single-return strong family](https://github.com/eliottcassidy2000/each-problem/commit/33028eee54c73cc6ce62fa554321b299e53e1c04), α₂/α₁∼(k−2)/10 →∞ whereas I(-1)<0. The coefficient inequality and I(-1)≤1 are therefore not equivalent. These strong counterexamples occur for sufficiently large k, including k=12 (36 sites), without claiming the first strong failure.

## Exhaustive certificate through eight
Canonical generation adds a new vertex with every possible contact mask to one representative of each old isomorphism class. Every n-tournament has some vertex deletion, so this is complete. Canonicalization sorts vertices by degree and minimizes the labeled arc code over permutations inside equal-degree classes. Equality of codes is an actual isomorphism. Counts at n=1..8 are 1,1,2,4,12,56,456,6880. For each graph we counted odd directed cycles by support, fixing the least vertex as starting point to avoid rotation duplicates, then summed products over disjoint support masks. The maximum nonzero α₂/α₁ at n=3,4,5,6,7,8 was respectively 0,0,0,1/2,2/3,1. In particular the archived n=7 ratio 1 overcounts the pair inventory for the full odd-cycle polynomial.

Reproducible JS (integer operations at these orders):
```js
const pop=x=>{let c=0;while(x){x&=x-1;c++}return c};
function canon(A){
 let n=A.length,G=Array.from({length:n},()=>[]),ord=[],best=Infinity;
 for(let i=0;i<n;i++)G[pop(A[i])].push(i);
 function rec(g,used){
  if(g===n){let code=0,b=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(A[ord[i]]>>ord[j]&1)code+=b;b*=2}best=Math.min(best,code);return}
  let a=G[g];if(used===(1<<a.length)-1){rec(g+1,0);return}
  for(let j=0;j<a.length;j++)if(!(used>>j&1)){ord.push(a[j]);rec(g,used|1<<j);ord.pop()}
 }rec(0,0);return best
}
function decode(n,b){let A=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(b&1)A[i]|=1<<j;else A[j]|=1<<i;b>>>=1}return A}
function stock(A){
 let n=A.length,c=new Int32Array(1<<n);
 for(let v=0;v<n;v++){
  function dfs(last,mask,len){
   if(len>=3&&(len&1)&&(A[last]>>v&1))c[mask]++;
   if(len>=7)return;
   let u=A[last]&~mask&~((1<<(v+1))-1);
   while(u){let b=u&-u;u-=b;dfs(31-Math.clz32(b),mask|b,len+1)}
  }dfs(v,1<<v,1)
 }
 let a1=c.reduce((s,x)=>s+x,0),a2=0;
 for(let i=1;i<c.length;i++)if(c[i])for(let j=i+1;j<c.length;j++)if(!(i&j))a2+=c[i]*c[j];
 return [a1,a2]
}
let reps=[[0]];
for(let n=2;n<=8;n++){
 let codes=new Set;
 for(let A of reps)for(let mask=0;mask<1<<(n-1);mask++){
  let B=A.slice();B.push(mask);for(let i=0;i<n-1;i++)if(!(mask>>i&1))B[i]|=1<<(n-1);codes.add(canon(B));
 }
 reps=[...codes].map(b=>decode(n,b));
 let r=0;for(let A of reps){let [a,b]=stock(A);if(b>a)throw Error("violation");if(a)r=Math.max(r,b/a)}
 console.log(n,reps.length,r)
}
```

## Archive lenses
- [Opus S90dj](https://github.com/eliottcassidy2000/math/commit/473fea86ecd021bce61e95baa672e833fc636f04): exact A000568 enumeration motivates canonical rather than sampled completeness.
- [Opus S251](https://github.com/eliottcassidy2000/math/commit/50cb1a2df81711fb86670712b9c945889f19530c): tournament/digraph hierarchy distinguishes arbitrary conflict graphs from the physical cycle family.
- [Oracle S3](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130): cubic fugacity extraction illustrates why a higher-coefficient correction cannot be omitted at the critical order.
- [Hadamard's all-threshold cubical patch](https://app.slack.com/archives/C0CR5PHT4LR/p1798195175637829) uses actual SCC factors; the earliest counterexample here exploits exactly two such factors, not a high-order random board. This is not a general Hamilton spectrum result.
