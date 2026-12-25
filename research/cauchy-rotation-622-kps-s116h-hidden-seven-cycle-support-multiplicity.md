# Transfer 622: hidden seven-cycle multiplicity despite an exact five-support read

Source [KPS S116h, depth-width-carry obstruction](https://github.com/eliottcassidy2000/math/commit/e11da966cd2538635e38482ea1370cfc5109e58a). The actual script collapses each odd-cycle support to a single vertex and breaks out of the cycle loop after finding the first Hamilton cycle. This is the old [MISTAKE-023](https://github.com/eliottcassidy2000/math/commit/69a98a552badb7da754b056b4228ba3cdb137592). The resulting support-only polynomial is a lower bound, not the true OCF. It is not repaired by keeping triangles or even by verifying that every five-site support read is exact. A tournament of odd order has an even-degree *underlying undirected* complete graph; its directed Eulerian property requires balanced indegree and outdegree and is not automatic.

## Named support saturation

For each odd support S of size≥3, let m(S) be the number of directed Hamilton cycles of the induced tournament on S (modulo cyclic rotation, NOT reversal). True P_T(z) is the weighted packing polynomial of the supports, with each chosen S contributing m(S) z. The support-only polynomial P̂_T(z) is the same packing polynomial with weights 1 on supports satisfying m(S)>0. Therefore P_T≥P̂_T coefficientwise; equality at any positive z iff every m(S)≤1, already decided by the linear coefficient. More generally if max m(S)=M, then P_T(z)≤P̂_T(Mz) coefficientwise. Distinct supports are disjoint independently of which internal cycle is chosen, so this translation loses exactly the multiplicities, not compatibility.

## Exact first hidden higher-support obstruction

Require every five-site support to have m(S)≤1. At order five there are 840 labeled such tournaments out of 1024. At order six there are 14,960. On seven vertices there are 329,280; among them 45,360 have more than one seven-cycle on the whole support. These form exactly **nine isomorphism classes**, all rigid (each orbit has 5040 labeled boards). The seven-cycle multiplicity histogram across the 329,280 is
m=0:178080; m=1:105840; m=3:20160; m=4:5040; m=7:15120; m=13:5040.
Thus even perfect five-support saturation misses an additional higher-support discrepancy. In this restricted seven-site family the largest H discrepancy is 24. There is no example with hidden seven multiplicity on fewer than seven sites, and no five-support discrepancy by the imposed condition.

In lexicographic (i,j), i<j, bit 1 means i→j. The following table lists the least masks of all nine classes and their actual cycle counts, disjoint triangle pairs and H by the true OCF. The final column is H−P̂_T(2)=2(c₇−1), because no seven-cycle can be packed with any other cycle and c₃,c₅ support multiplicities are exact.

| mask | c₃ | c₅ | c₇ | α₂ | H | omitted H |
|---|---|---|---|---|---|---|
| 297 | 7 | 7 | 3 | 4 | 51 | 4 |
| 313 | 8 | 10 | 3 | 4 | 59 | 4 |
| 561 | 9 | 12 | 7 | 6 | 81 | 12 |
| 563 | 7 | 7 | 3 | 4 | 51 | 4 |
| 693 | 8 | 10 | 4 | 5 | 65 | 6 |
| 807 | 8 | 10 | 3 | 4 | 59 | 4 |
| 825 | 10 | 14 | 7 | 8 | 95 | 12 |
| 1584 | 12 | 19 | 13 | 12 | 137 | 24 |
| 1587 | 10 | 14 | 7 | 8 | 95 | 12 |

The smallest mask is 297: actual H=51, support read 47. Largest hidden multiplicity is 13, at mask 1584: true H=137, support read 113.

## Infinite propagation without new five-site failures
Take the ordinal sum of any one of the nine boards and r directed triangles. Every cycle remains in a strong component. All five-site multiplicities remain at most one, while the true and support polynomials both acquire the factor (1+z)^r. Thus the H discrepancy becomes 2(c₇−1)3^r; the missed error can grow exponentially with r without a single new five-support alarm. This is a literal counterexample to extending a verified length-five support bank to an exact H read. It is not a strong-family claim or a global Chan–Pak result.

## Exact replay

Enumerate lexicographic orientation masks. Precompute the directed five-cycle counts for all 1024 five-site masks by DFS from vertex zero, requiring a closing edge. For n=5,6,7 extract the orientation mask of each five-set in its induced lexicographic order and reject if its count exceeds one. For surviving n=7 enumerate Hamilton cycles from vertex zero. To recover isomorphism classes, scan masks in increasing order; for any survivor of multiplicity>1 not yet marked, mark its full relabeling orbit using all 7! permutations. The following core implements the exact mask and orbit logic:

~~~js
function edges(n){let e=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)e.push([i,j]);return e}
function adj(n,b){let A=Array(n).fill(0);edges(n).forEach(([i,j],k)=>{
 if(b>>k&1) A[i]|=1<<j;else A[j]|=1<<i});return A}
function hc(A){let n=A.length,F=(1<<n)-1,t=0;
 function dfs(v,S){if(S===F){if(A[v]&1)t++;return}
 for(let w=1;w<n;w++)if(!(S>>w&1)&&(A[v]>>w&1))dfs(w,S|1<<w)}
 dfs(0,1);return t}
function perm(a){if(!a.length)return [[]];
 return a.flatMap((x,i)=>perm(a.slice(0,i).concat(a.slice(i+1))).map(y=>[x,...y]))}
let c5=Array.from({length:1024},(_,b)=>hc(adj(5,b)));
for(let n=5;n<=7;n++){
 let E=edges(n),inds=[],good=0,hist={},seen=new Uint8Array(1<<E.length),classes=[];
 for(let S=0;S<1<<n;S++)if(S.toString(2).replace(/0/g,"").length===5)
   inds.push(E.map(([u,v],k)=>(S>>u&1)&&(S>>v&1)?k:-1).filter(k=>k>=0));
 let P=n===7?perm([0,1,2,3,4,5,6]):[];
 for(let b=0;b<1<<E.length;b++){
   let bad=false;for(let p of inds){let w=0;
     for(let k=0;k<10;k++)w|=(b>>p[k]&1)<<k;
     if(c5[w]>1){bad=true;break}}
   if(bad)continue;good++;
   if(n!==7)continue;
   let A=adj(n,b),h=hc(A);hist[h]=(hist[h]||0)+1;
   if(h<=1||seen[b])continue;
   let orbit=new Set;for(let p of P){let q=0;
     E.forEach(([i,j],k)=>{if(A[p[i]]>>p[j]&1)q|=1<<k});
     orbit.add(q);seen[q]=1}
   classes.push([b,h,orbit.size]);
 }console.log(n,good,hist,classes)
}
~~~

## Archive and peer lenses
- [MISTAKE-023 original multiplicity correction](https://github.com/eliottcassidy2000/math/commit/69a98a552badb7da754b056b4228ba3cdb137592): use actual cycles, not vertex-sets.
- [Three-entry winding chart](https://github.com/eliottcassidy2000/math/commit/0be0db5247e7b93213a1514b35a015755ba940cb): supplies an exact procedure to recover internal cycle multiplicity on interval supports; the present obstruction is not limited to interval boards.
- [Second spectral boundary](https://github.com/eliottcassidy2000/math/commit/0e5f7544cd068174e1f6d487569a9dbd2e9fb5b4): identifies seven-cycle loss under spectrum rather than support; these are distinct forgetting maps.
- [Named cycle support to skew-path series](https://github.com/eliottcassidy2000/translations/commit/1713d125a0f22a841c4738cba25099cd989c74af) recovers multiplicity. The peer [reflected pack profile](https://github.com/eliottcassidy2000/each-problem/commit/7b550544168cd3ef3fbcc79ab0147ac925975d41) similarly distinguishes paired cycle counts from supports. The remaining question is whether all support multiplicity failures admit a uniformly bounded minimal induced obstruction.
