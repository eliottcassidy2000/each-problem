# Transfer 1203 — strict conditional Hamilton mean majorization through order nine

Source [S209 Jensen broadcast](https://github.com/eliottcassidy2000/math/commit/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4). The previous [strict individual reversal audit](https://github.com/eliottcassidy2000/each-problem/commit/7e27e0780342ccc5ec4cc03f60f14efd5b11c0c0) refutes score-only Schur concavity at order six, but left conditional means through six as a separate question. Here we extend that exact finite result to nine.

## Mark one spine instead of counting every Hamilton path

For sorted score word s, let D(s) be the number of labeled tournaments with a particular named assignment of those scores. Write m_j for multiplicities and L(s)=n!/∏m_j! for the number of assignments. Then total score-class size is L(s)D(s). Let A(s) count tournaments with this score multiset containing the fixed directed spine 0→1→⋯→n−1. By summing over all n! named paths and relabeling,
```
E[H | sorted score s] = n! A(s)/(L(s)D(s)).
```
This identity requires no assumption that the score ordering is a path.

For D(s), choose the exact outneighbors U of vertex 0, |U|=s_0. Remove vertex 0, subtract 1 from every remaining score outside U, retain the scores of vertices in U. Sum D of these remaining words, sorting only after the deletion. Memoize by the sorted word. Reject negative or too-large coordinates. This recursion counts each orientation exactly once. A(s) requires only 2^((n−1)(n−2)/2) assignments of the nonspine arcs; update a base-(n+1) histogram of scores via Gray code. Because multiplicities ≤n, the histogram key is injective, and all arithmetic through n=9 is exact as integers in JS numbers. Compare ratios by BigInt cross-products rather than rounded means.

## Result

| n | score multisets | strictly comparable ordered score pairs | equal mean | reversed mean |
|---:|---:|---:|---:|---:|
|7|59|1134|0|0|
|8|167|8128|0|0|
|9|490|62769|0|0|

All **72,031** strict comparisons have strictly larger conditional mean on the more balanced word. Minimum difference is 2 in each bank (the transitive tournament versus a single cyclic 3-block and transitive spectators). Counts sum respectively to 2^21, 2^28, 2^36; numerator at nine requires just 2^28 fixed-spine boards, not 2^36 Hamilton DPs. Since every tournament has a Hamilton path, every score multiset occurs among fixed-spine boards after relabeling. This is not the individual-tournament monotonicity already disproved, nor an all-order proof.

An exact general boundary reduction: if an ascending score word has Landau equality at a proper prefix of k sites, the sum of their outdegrees is binom(k,2). Every cross-arc therefore points from the remaining sites into these k sites. For a fixed named assignment the feasible fibers on the two shores factor, and H is multiplicative over the ordered join. The conditional mean factors too; repeated equalities reduce to strict-Landau blocks. This identifies the purely strong-fiber core of an all-order mean theorem but does not establish monotonicity across different block decompositions.

The AM–GM claim in S209 that product of scores divided by H tends to 2 cannot hold in regular tournaments: the score product is ((n−1)/2)^n while H is at most n!, giving ratio at least ((n−1)/2)^n/n! asymptotic e^(n−1)/(2^n√(2πn)), exponentially divergent. The Jensen identity for directed triangles is exact, but it cannot be used to replace H by the score product.

## Replay

```js
function calc(n){
 let base=n+1,pow=Array.from({length:n},(_,i)=>base**i),s=Array(n).fill(0),e=[],code=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){s[i]++;if(j!==i+1)e.push([i,j])}
 for(let x of s)code+=pow[x];
 let num=new Map;
 for(let k=0;k<2**e.length;k++){
  num.set(code,(num.get(code)??0)+1);
  if(k+1===2**e.length)break;
  let b=31-Math.clz32((k+1)&-(k+1)),[i,j]=e[b],pre=k^(k>>1),a=pre>>b&1?j:i,c=a===i?j:i;
  code-=pow[s[a]]+pow[s[c]];s[a]--;s[c]++;code+=pow[s[a]]+pow[s[c]];
 }
 let mem=new Map;
 function count(s){
  if(!s.length)return 1;let k=s.join(",");if(mem.has(k))return mem.get(k);
  let d=s[0],r=s.slice(1),val=0;
  for(let U=0;U<1<<r.length;U++){let b=U,t=0;while(b){b&=b-1;t++}if(t!==d)continue;
   let z=r.map((x,i)=>x-(U>>i&1?0:1));if(z.every(x=>x>=0&&x<r.length))val+=count(z.sort((a,b)=>b-a));}
  mem.set(k,val);return val;
 }
 let G=[],fac=Array.from({length:n},(_,i)=>i+1).reduce((a,b)=>a*b,1);
 for(let [code,k]of num){let a=[],v=code;
  for(let i=0;i<n;i++){let m=v%base;v=Math.floor(v/base);for(let j=0;j<m;j++)a.push(i)}
  a.reverse();let den=count(a),mult=fac,rr={};
  for(let x of a)rr[x]=(rr[x]??0)+1;for(let x of Object.values(rr))for(let j=2;j<=x;j++)mult/=j;
  G.push({a,k,den,mult});
 }
 let comp=0,ties=0,rev=0;
 for(let a of G)for(let b of G)if(a!==b){let t=0;if(a.a.every((x,i)=>(t+=x-b.a[i])>=0)){
  comp++;let aa=BigInt(a.k)*BigInt(b.den)*BigInt(b.mult),bb=BigInt(b.k)*BigInt(a.den)*BigInt(a.mult);
  if(aa===bb)ties++;if(aa>bb)rev++;}}
 console.log(n,G.length,G.reduce((t,x)=>t+x.den*x.mult,0),comp,ties,rev);
}
[7,8,9].forEach(calc);
```

Three archive lenses: [constructive blue Landau cut](https://github.com/eliottcassidy2000/math/commit/00ce15f2faf5db7493dbfe32a87881c2138cbb9f) deals with existence of a spine, not its conditional probability; [S188 Landau polytope census](https://github.com/eliottcassidy2000/math/commit/6dffffd5a4b8b9c75a34762c273d94053e8de721) supplies the score-class framework; [S320 path-independent chart](https://github.com/eliottcassidy2000/math/commit/249955fb0078043a6b67dd1b5291a2ad47f90f89) warns against confusing a single fixed spine with a canonical path for every board. The fixed-spine count here is a double count, not a proposed canonical chart. No general extremal or conjecture proof.
