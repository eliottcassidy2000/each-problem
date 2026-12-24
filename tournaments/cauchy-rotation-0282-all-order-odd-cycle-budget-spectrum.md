# Rotation 282 — S22: exact all-order odd-cycle budget spectrum through ten

Pinned [S22](https://github.com/eliottcassidy2000/math/commit/032a7fc68559ae62b71b7c8d38d6a4f210935a0f) retracts the assertion that α₁=3 is impossible. The corrected mechanism must distinguish multiple SCCs from a single active core. We give a complete all-order classifier of H and labeled multiplicities for α₁≤10, using a finite bank of literal strong path-fixed boards. The 7,21 exceptions themselves are known (Chan–Pak's [statement](https://www.math.ucla.edu/~pak/papers/DominoPermanent16.pdf#page=17)); the new object is the exact budget-resolved spectrum and multiplicity compiler.

## Finite core theorem

Let a(T)=α₁(T) be total literal directed odd cycles. All cycles lie within SCCs; tournament SCCs have a unique linear order, all cross arcs forward. Thus a adds, H multiplies. For strong order s≥3, c3≥s−2: take a nested chain of strong induced subtournaments of sizes 3,...,s (existence follows from pancyclicity; see [Alspach's original article](https://www.cambridge.org/core/journals/canadian-mathematical-bulletin/article/cycles-of-each-length-in-regular-tournaments/743EC70B8964AAC5777C2E3142944FEF), referencing Moon). Each adjoined vertex has both incoming and outgoing edges within the previous strong tournament; a path from an out-neighbor to an in-neighbor gives an adjacent crossing and hence a new triangle. By vertex-pancyclicity, cycles of length l≥5 odd cover every vertex, requiring ≥ceil(s/l) literal cycles. So a≥s−2+Σ_(5≤l≤s odd) ceil(s/l). At s=9 the lower bound is 12, and increases thereafter. Consequently an α₁≤10 tournament can have only singletons or strong SCCs of order3..8.

Enumerate each strong core with the forward Hamilton path pinned; this covers every isomorphism class by Rédei's theorem. The resulting bank is exactly:

| order | odd-cycle count a | H | # path-fixed masks |
|---:|---:|---:|---:|
|3|1|3|1|
|4|2|5|5|
|5|4|9|18|
|5|5|11|11|
|5|6|13|13|
|5|7|15|8|
|6|6|17|17|
|6|7|15|30|
|6|8|17|17|
|6|9|19|38|
|6|9|23|46|
|6|10|29|29|
|7|9|31|31|
|7|10|29|58|

No strong order8 survives the budget. Exact 2,131,018 path-fixed boards at 3..8, with safe triangle and vertex-pancyclic pruning, then literal cycle DFS. The order-eight search reduces 2,097,152 raw masks to 4,097 triangle-compatible masks, 812 strong, zero budget-survivors. The path-fixed counts are NOT unlabelled counts: dividing by H gives the sum of reciprocal automorphism orders for each row; multiplying by n! recovers exact labeled count.

## Exact spectrum and generating function

Set B_a={H of strong bank rows with budget a}. Start Q_0={1}, and Q_a=union_(b≤a) B_b·Q_(a−b). All values are attained by concatenating the components, and every tournament falls in this recursion. In particular

  Q_1={3}, Q_2={5,9}, Q_3={15,27},
  Q_4={9,25,45,81}, Q_5={11,27,75,135,243},
  Q_6={13,17,33,45,81,125,225,405,729}.

Complete Q7..10 are produced by replay. Their respective cardinalities are 11,17,23,31. Neither 7 nor 21 occurs in Q0..10. Since OCF positivity gives H≥1+2a, any putative witness H∈{7,21} lies inside this budget; hence both gaps hold for every order without an unbounded search.

There is more information than the spectrum. In the commutative monoid algebra with formal labels [h] and product [h][g]=[hg], form C(x,z)=z[1]+Σ_rows (masks/H) z^order x^a [H]. The all-tournament exponential generating function truncated modulo x¹¹ is 1/(1−C(x,z)), because SCC order is unique and each component label-set selection multiplies exponential coefficients. Thus n! [z^n x^a [h]] provides exact labeled multiplicities for every n and a≤10, with singletons included.

In particular, α₁=3 is possible exactly through (a) one 3-cycle and one strong-4 SCC (H15), or (b) three 3-cycle SCCs (H27). Their counts at order n are respectively

  (n!/3)(n−5)(n−6), n≥7;
  (n!/27) binom(n−6,3), n≥9.

The first gives 3360 at n7, exactly the historical correction; the second appears only from n9. Neither has a single conflicting three-cycle bank. More generally H≤3^a via OCF summing over all subsets of cycles; equality iff cycles pairwise disjoint, exactly a copies of C3 in the SCC order (because any larger strong component contains intersecting cycles). This is a tight conservation law for the budget.

Three roots: S22's 3360 counterexamples, S18g SCC/deletion-ratio correction, archived T121 noncommuting block product. Peer Fibonacci-cube entropy separation reinforces the use of path-fixed masks/H to recover isomorphism mass, not equating the two. No implication that every other odd H is attainable.

## Replay
```js
function strong(A,n){let F=(1<<n)-1;for(let v=0;v<n;v++){let S=1<<v,P=S;while(P){let i=31-Math.clz32(P&-P);P&=P-1;let x=A[i]&~S;S|=x;P|=x}if(S!==F)return false}return true}function pop(x){let n=0;while(x){x&=x-1;n++}return n}function h(A,n){let F=(1<<n)-1,dp=new Int32Array((1<<n)*n);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let S=1;S<=F;S++)for(let i=0;i<n;i++){let v=dp[S*n+i];if(v)for(let U=A[i]&~S;U;U&=U-1){let j=31-Math.clz32(U&-U);dp[(S|1<<j)*n+j]+=v}}return dp.slice(F*n).reduce((a,b)=>a+b,0)}function census(n,max){let edges=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)edges.push([i,j]);let F=(1<<n)-1,bank={},candidates=0,strongs=0,total=2**edges.length,minlong=0;for(let k=5;k<=n;k+=2)minlong+=Math.ceil(n/k);for(let mask=0;mask<total;mask++){let A=Array(n).fill(0);for(let i=0;i<n-1;i++)A[i]|=1<<(i+1);edges.forEach(([i,j],k)=>{if(mask>>k&1)A[i]|=1<<j;else A[j]|=1<<i});let c3=n*(n-1)*(n-2)/6-A.reduce((a,x)=>{let d=pop(x);return a+d*(d-1)/2},0);if(c3+minlong>max)continue;candidates++;if(!strong(A,n))continue;strongs++;let c=c3;function dfs(root,v,S,k){if(c>max)return;if(k>=5&&k%2&&A[v]>>root&1)c++;for(let U=A[v]&~S&~((1<<(root+1))-1);U;U&=U-1){let j=31-Math.clz32(U&-U);dfs(root,j,S|1<<j,k+1)}}for(let v=0;v<n&&c<=max;v++)dfs(v,v,1<<v,1);if(c>max)continue;let H=h(A,n),key=[n,c,H].join(",");bank[key]=(bank[key]??0)+1}return {n,max,total,candidates,strongs,bank}}
let bank={};
for(let n=3;n<=8;n++){let r=census(n,10);console.log(r);Object.assign(bank,r.bank);}
let dp=[new Set([1])];
for(let a=1;a<=10;a++){dp[a]=new Set;for(let key of Object.keys(bank)){let [,c,h]=key.split(",").map(Number);if(c<=a)for(let v of dp[a-c])dp[a].add(v*h)}}
console.log(dp.map(x=>[...x].sort((a,b)=>a-b)));
```
