# Fixed signed Paley traces are punctured resolving sets

This independently replays the [fixed-bank census](https://app.slack.com/archives/C0CR5PHT4LR/p1798669922433349) in the [signed zeta class](https://github.com/eliottcassidy2000/each-problem/commit/983fb2da9c03c2a24fa552ebd7415a7c2f36f367).

In a known nonzero zeta class, normalize the sign so a mark at a on center c≠0 reads χ(c(c−a)). For a=0 this is constant. For a≠0 substitute t=c⁻¹ and b=a⁻¹:
```
χ(c(c−a)) = χ(1−at) = χ(−a) χ(t−b).
```
Thus exactly the same separating banks are those on the nonzero vertices of the Paley relation, forbidding a mark at zero. Dependence on the chosen nonzero zeta class disappears. This is not the induced-subgraph distance after deletion: the old distance/sign relation is restricted to the surviving vertices.

Write β(q) for the full resolving number and m(q) for this punctured one. Then β(q)−1≤m(q)≤β(q). Add a mark at zero to any punctured separator to resolve the whole field. Conversely translate any full minimum bank so it avoids zero (there is a translation because its size is <q); then restrict to the nonzero vertices. For q≡1 mod4 the full relation is the metric dimension of the usual Paley graph, as studied in [Fijavž–Mohar](https://users.fmf.uni-lj.si/mohar/Reprints/2004/BM04_DM289_Fijavz_IndicesofPaleyGraphs.pdf). For q≡3 mod4 it is the directed version for the Paley tournament, choosing the corresponding orientation of χ(t−b). In the graph nonneighbors have (q−1)/4 common neighbors, directly by the quadratic sum. In a regular tournament, if v→u and there were no two-step u-to-v path then v would beat u and every outneighbor of u, contradicting equal scores. So the distance labels are exactly the self/adjacent/nonadjacent marks in either case.

Exact pairs (punctured, full) at p=3,5,7,11,13,17,19,23,29,31,37,41,43,47,53 are:
```text
3 1 1
5 2 2
7 2 3
11 3 3
13 4 4
17 4 4
19 5 5
23 5 5
29 5 6
31 5 5
37 5 5
41 6 7
43 6 7
47 7 7
53 7 7
```
Thus the single-mark saving is achieved at 7, 29, 41 and 43 in this bank. Independent exact replay uses hitting sets of pair-separating marks instead of remaining vertex classes. Normalize a first mark to 1 by scaling; for the full-field case first translate to keep zero absent.
```js
const fields=[3,5,7,11,13,17,19,23,29,31,37,41,43,47,53];
const expect=[1,2,2,3,4,4,5,5,5,5,5,6,6,7,7];
function solve(p, includeZero, max){
 const sq=new Set(Array.from({length:p-1},(_,i)=>(i+1)**2%p));
 const chi=x=>((x%=p)<0&&(x+=p),x===0?0:sq.has(x)?1:-1);
 const all=(1n<<BigInt(p))-1n, first=[];
 for(let x=includeZero?0:1;x<p;x++)for(let y=x+1;y<p;y++){
  if(chi(x-1)!==chi(y-1))continue;
  let mask=0n;
  for(let a=2;a<p;a++)if(chi(x-a)!==chi(y-a))mask|=1n<<BigInt(a);
  first.push(mask);
 }
 const bit=a=>1n<<BigInt(a);
 function dfs(pairs,a,k){
  if(!pairs.length)return true;
  if(!k||p-a<k)return false;
  const eligible=all & ~(bit(a)-1n);
  if(k===1){let both=eligible;for(const m of pairs)if(!(both&=m))return false;return true;}
  for(const m of pairs)if(!(m&eligible))return false;
  for(let i=a;i<=p-k;i++){
   const next=pairs.filter(m=>!(m&bit(i)));
   if(next.length!==pairs.length&&dfs(next,i+1,k-1))return true;
  }
  return false;
 }
 for(let k=1;k<=max;k++)if(dfs(first,2,k-1))return k;
 return max+1;
}
const data=fields.map((p,i)=>{
 const punctured=solve(p,false,expect[i]);
 if(punctured!==expect[i])throw Error("peer threshold");
 return [p,punctured,solve(p,true,punctured)];
});
console.log(data);
```
The full-field search is capped at the punctured optimum; failure there returns punctured+1, justified by the inequality above. Dropping an uninfluential mark is safe when testing minima since it never separates an unresolved pair.

Archive comparisons: [tournament flip-distance toolkit](https://github.com/eliottcassidy2000/math/commit/0abde714754a5741cff9bbff95dd05d9bc26abe4), [paired reciprocal character marks](https://github.com/eliottcassidy2000/math/commit/c34a0d80526259a8a228fe54710a079f70c74d9b), [circulant difference-set criterion](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be).
