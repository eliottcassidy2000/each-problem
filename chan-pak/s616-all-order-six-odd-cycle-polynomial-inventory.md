# S616 transfer — complete all-order six-odd-cycle inventory and the actual SCC factorization

Read the [actual S616 reflection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/h21-lastcase-equidecomp-s616.md). Its proposed alpha_1=6 implies alpha_2≠2 is now settled for all orders, with the entire conflict independence polynomial inventory. This is not a new exclusion of H=21, already known via Busch and the small census.

## Genuine conflict components

The triangle hypergraph's connected components (including isolated vertices) are exactly the strong components of a tournament. To see this, an external vertex must be uniform toward every directed triangle, since a mixed orientation to its three vertices forms a directed triangle connecting it. Uniformity propagates along overlapping triangles. The triangle components are consequently modules, and their quotient contains no triangle (a quotient triangle would connect representatives). The quotient is transitive. Each nontrivial component itself is strongly connected by the overlapping directed triangles. This proves the equivalence. Every odd directed cycle lies in one SCC and meets its connected triangle hypergraph, so the nontrivial components of the directed odd-cycle conflict graph are precisely those SCCs. Equal H is not the same as structural equidecomposability; a strong H=9 board and the ordered sum of two triangles have identical H but different SCC factor lists.

## All-order six-cycle restriction

For a strong tournament of size v>=3, c_3>=v-2: use a directed cycle of size v-1 from [Moon's pancyclicity theorem](https://doi.org/10.4153/CMB-1966-038-7), induct on its strong induced subtournament, and note at least one additional triangle through the remaining vertex (it must have mixed in/out edges to that strong set). Further there is an odd directed cycle at each odd length 5,...,v. Thus for v>=7 there are at least (v-2)+2>=7 odd directed cycles. If the entire tournament has exactly six odd cycles every nontrivial SCC has order <=6. Singleton components contribute zero odd cycles.

Exhaustive labeled enumeration through order 6, retaining each actual directed odd cycle modulo cyclic rotation (NOT deduping different cycles on the same vertex set), gives the following complete nontrivial strong possibilities with at most six odd cycles. Let the local independent-set polynomial in the conflict graph be J(x).

|number of odd cycles|local J(x)|witness order|
|---:|---|---:|
|1|1+x|3|
|2|1+2x|4|
|4|1+4x|5|
|5|1+5x|5|
|6|1+6x|5|
|6|1+6x+x²|6|

There is no strong SCC with exactly three odd cycles. In size <=6 no disjoint triple of cycles is possible. Distinct components have disjoint supports, so the complete conflict polynomial on the board is the product of these local J(x) factors. Enumerate the partitions of 6 into the allowed positive cycle counts. The resulting complete all-order table is:

|local cycle partition|alpha_2|H=J(2)|
|---|---:|---:|
|6 (two types)|0 or 1|13 or 17|
|5+1|5|33|
|4+2|8|45|
|4+1+1|9|81|
|2+2+2|12|125|
|2+2+1+1|13|225|
|2+1+1+1+1|14|405|
|1+1+1+1+1+1|15|729|

Thus alpha_2 lies in precisely {0,1,5,8,9,12,13,14,15}; all are realized by ordered sums of the listed local witnesses. In particular the archive's last (6,2,0) formal conflict profile is impossible. Its n<=8 restriction missed the further all-order disconnected cases, but the exclusion of two disjoint pairs is correct. This certifies the complete six-cycle profile bank, not the other hypothetical ways a formal polynomial might take value 21. The [Busch bound plus exact census](https://github.com/eliottcassidy2000/each-problem/commit/01f12d822b62ef7c60b25615931485e485f61271) already excludes 21 independently.

## Exact replay

```js
function board(n,g){let A=Array(n).fill(0),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
 if(g>>k++&1)A[i]|=1<<j;else A[j]|=1<<i;return A}
function strong(A){let n=A.length;for(let i=0;i<n;i++){
 let seen=1<<i,o;do{o=seen;for(let j=0;j<n;j++)if(seen>>j&1)seen|=A[j]}while(o!==seen);
 if(seen!==(1<<n)-1)return false
}return true}
function cycles(A){
 let n=A.length,cy=[];
 for(let r=0;r<n;r++){
  function dfs(last,mask,k){
   if(k>=3&&k%2&&(A[last]>>r&1))cy.push(mask);
   for(let v=r+1;v<n;v++)if(!(mask>>v&1)&&(A[last]>>v&1))dfs(v,mask|1<<v,k+1)
  }dfs(r,1<<r,1)
 }return cy
}
let types=new Map(),count=0;
for(let n=3;n<=6;n++)for(let g=0;g<1<<(n*(n-1)/2);g++){
 let A=board(n,g);if(!strong(A))continue;let c=cycles(A);if(c.length>6)continue;
 let dis=0;for(let i=0;i<c.length;i++)for(let j=i+1;j<c.length;j++)if(!(c[i]&c[j]))dis++;
 count++;let key=c.length+","+dis;if(!types.has(key))types.set(key,{c:c.length,dis,n,A})
}
let dp=[new Map([[0,[]]])];
for(let m=1;m<=6;m++){
 let r=new Map();for(let p of types.values())if(p.c<=m)for(let [x,l] of dp[m-p.c]){
  let y=x+p.dis+p.c*(m-p.c);if(!r.has(y))r.set(y,[...l,p]);
 }dp.push(r)
}
console.log(count,[...types.values()],[...dp[6]].map(([a,b])=>({a,parts:b.map(x=>[x.n,x.c,x.dis])})))
```

1226 labeled strong boards with <=6 directed odd cycles pass the inventory filter. Local representative row masks (n=3..6) are printed by the code; their ordered sums construct every displayed case. Retaining directed-cycle multiplicity is essential. No complete Chan–Pak spectrum claim follows.
