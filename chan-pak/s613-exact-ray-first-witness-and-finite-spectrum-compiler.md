# S613 transfer — exact first witnesses of the 7·3^k ray, and a finite spectrum-membership compiler

Read the [actual S613 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/tournament-lattice-propagation-s613.md). Its sample-based conclusion that both H=63 and 189 first occur at order eight is half wrong. An exact ordinary-isomorphism census gives the first order for 63 as eight, but 189 already occurs at seven in the Paley class. The current [Chan–Pak problem statement](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17) is the full odd spectrum, not just these values. The exclusion of 7 and 21 was already known and is also recorded in the user's current research document.

## Exact finite census and literal witnesses

Extend each canonical tournament of order n-1 by one labeled vertex, then canonicalize by sorting degree classes and minimizing the adjacency code over permutations within each degree class. This is exact because a tournament isomorphism preserves degrees and all positions of a sorted degree class are interchangeable by exactly those permutations. Every n-vertex tournament arises by adding back some deleted vertex, so one-point extension plus deduplication is exhaustive.

|n|ordinary types|max H|types with H=63|types with H=189|
|---|---:|---:|---:|---:|
|2|1|1|0|0|
|3|2|3|0|0|
|4|4|5|0|0|
|5|12|15|0|0|
|6|56|45|0|0|
|7|456|189|0|1|

The following bitmasks, where bit j in row i means i->j (zero-based), supply literal **strong** tournaments:

|H|n|rows|
|---|---:|---|
|63|8|68,237,80,213,131,221,16,69|
|189|7|88,21,41,50,100,67,14|
|9|5|26,8,19,4,10|
|27|6|16,45,49,21,2,25|
|81|7|110,12,80,68,75,30,34|
|243|8|252,229,128,38,142,84,28,104|
|729|9|508,129,138,290,302,262,446,56,134|

All seven rows were verified as tournaments, strong by reachability, and by exact subset dynamic programming for H. The last row gives an efficient six-exponent block.

An ordered sum of tournaments (all cross arcs from earlier to later factors) has H equal to the product: a directed path cannot return to an earlier block, so every Hamilton path is a concatenation of internal Hamilton paths, and conversely. Hence **every** 7·3^k with k>=2 occurs. For k>=3, write k-3=6q+r, 0<=r<6. Start with the 7-vertex H=189 board, append q copies of the 9-vertex H=729 board and one residual 3^r block from the displayed table (r=1 uses a directed triangle; r=0 none). This realizes the whole ray on at most 7+9q+(r+3) vertices for r>0, or 7+9q when r=0. This is an explicit size bound (slope 3/2 per exponent), not a strong realization claim for the concatenated bank. No infinite-ray argument implies all odd values other than 7 and 21 occur.

## General finite membership test

The [Busch 2006 lower bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) gives H(S)>=5^((|S|-1)/3) for any strong tournament S. Every tournament has its strongly connected components linearly ordered, with H equal to their product. Singleton components have H=1 and may be dropped. Other components have odd H>=3 (Rédei and the strong bound). If a target odd positive H=N>1 is realizable, the total number of vertices over nonsingleton components is at most

    c + 3 log_5 N <= floor(log_3 N) + 3 log_5 N,

where c is the number of those components. Therefore exact spectrum membership for a given N is a finite algorithm: enumerate strong types through floor(1+3log_5 N), retain counts dividing N, and test multiplicative closure of those counts (including the empty product for N=1). The same computation can record minimal order by dynamic programming over divisors. It does not prove the universality of that spectrum. This also explains why 7 and 21 can be excluded by the exact census through six, as already known: 7 would have to be a single strong count, and 21 would have to be strong or factor through the impossible 7. Busch excludes order at least five for 7 and at least seven for 21.

## Reproducible exact census
```js
function h(A){
 let n=A.length,N=1<<n,D=new Int32Array(N*n);
 for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(m>>i&1){
  let x=D[m*n+i];if(x)for(let j=0;j<n;j++)if(!(m>>j&1)&&(A[i]>>j&1))D[(m|1<<j)*n+j]+=x
 }
 let v=0;for(let i=0;i<n;i++)v+=D[(N-1)*n+i];return v
}
function canonical(A){
 let n=A.length,groups=Array.from({length:n},()=>[]);
 for(let i=0;i<n;i++){let d=0;for(let j=0;j<n;j++)d+=A[i]>>j&1;groups[d].push(i)}
 let best=Infinity,perm=[];
 function step(g){
  if(g===n){let code=0,k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)code|=((A[perm[i]]>>perm[j])&1)<<k++;best=Math.min(best,code);return}
  let a=groups[g];function rec(k){
   if(k===a.length){step(g+1);return}
   for(let j=k;j<a.length;j++){[a[k],a[j]]=[a[j],a[k]];perm.push(a[k]);rec(k+1);perm.pop();[a[k],a[j]]=[a[j],a[k]]}
  }rec(0)
 }step(0);return best
}
function board(n,g){
 let A=Array(n).fill(0),k=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(g>>k++&1)A[i]|=1<<j;else A[j]|=1<<i}return A
}
let types=new Set([0]);
for(let n=2;n<=7;n++){
 let T=new Set();for(let g of types){let a=board(n-1,g);
  for(let s=0;s<1<<(n-1);s++){
   let A=[...a,0];for(let i=0;i<n-1;i++)if(s>>i&1)A[i]|=1<<(n-1);else A[n-1]|=1<<i;
   T.add(canonical(A));
  }
 }types=T;let Hhist=new Map();for(let t of T){let v=h(board(n,t));Hhist.set(v,(Hhist.get(v)||0)+1)}
 console.log(n,T.size,Hhist.get(63)||0,Hhist.get(189)||0,Math.max(...Hhist.keys()))
}
for(let A of [[68,237,80,213,131,221,16,69],[88,21,41,50,100,67,14],[26,8,19,4,10],[16,45,49,21,2,25],[110,12,80,68,75,30,34],[252,229,128,38,142,84,28,104],[508,129,138,290,302,262,446,56,134]])console.log(A.length,h(A))
```

The same source's mod-3 doubling conjecture has now been independently proved and [promoted](https://github.com/eliottcassidy2000/proven-conjectures/commit/08fad4cc1158a0f8e6570f0498136a335e11be1f). The numerical proximity of a unit-distance exponent and the Clausen constant is not used as an identity here. Compare [root perspective](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-cycle-observations/README.md) for the distinction between exact orbit types and unlabeled counts.
