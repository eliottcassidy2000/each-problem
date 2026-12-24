# Ninth and tenth trace: an all-length chromatic overlap bank

Extends the recent [seventh-trace marked-cut formula](https://github.com/eliottcassidy2000/math/commit/33fe3db874a372e5f8ff16f111e8accd04128318) and [named seventh trace](https://github.com/eliottcassidy2000/each-problem/commit/d357c3aeab00fc006f022abbfbd14812f3e0dafd). At length nine a third-cycle correction enters, and pair overlaps alone no longer describe the log coefficients. Rather than choose a nonunique decomposition of repeated walks, use the chromatic polynomial of the actual cycle conflict graph.

Let A be tournament adjacency, c_j the number of simple directed j-cycles modulo rotation, I_ab the number of intersecting pairs (unordered distinct when a=b). Let T_333 count triples of distinct triangles with intersection graph a path with weight 1, a triangle with weight 2, all other graphs weight 0. Let T_334 count triples of two distinct triangles and one quadrangle, with the same weights. Then
```
tr(A^9) = 9[c9 + I36 + I45 + T333 + 2 I33] + 3 c3
tr(A^10)=10[c10+ I37 + I46 + I55 + T334 + I34] + 5 c5.
```
In the triangle-only conflict graph Ω_3, T333=Σ_v binom(deg(v),2)−c_triangle(Ω_3). For T334 the analogous calculation sums wedges with two triangle nodes and one quadrangle node, then subtracts the complete triples of that type. The correction includes named three-cycle data, rather than blindly weighting triple intersections of vertex sets.

## Exact all-order mechanism

For each simple directed cycle C introduce a separate formal variable y_C. Form
D(y)=Σ_(independent sets of simple cycles) (−1)^|S|∏_(C∈S)y_C.
Independence means vertex-disjoint. Under y_C=z^|C|∏_(v∈C)x_v, D becomes det(I−z X A), X=diag(x_v). This is the determinant permutation expansion. In particular −log D after substitution is Σ_j z^j tr((XA)^j)/j, without imposing x_v²=0.

Given a multiset M of k cycle copies with multiplicity m_C, let G_M be the overlap graph on these labeled copies; identical copies also conflict. For a positive integer s, its monomial coefficient in D(y)^s equals
(−1)^k χ_(G_M)(s)/∏ m_C!.
Indeed factor assignments are proper colorings with s named colors, and permuting equal cycle copies is free on proper colorings since identical copies conflict. The finite-degree coefficient in D(y)^s is polynomial in s, so differentiate at s=0 to get
[y^M](−log D) = (−1)^(k+1) χ'_(G_M)(0)/∏ m_C!.
This is an exact marked cluster formula for every length, not a new assertion about the general chromatic polynomial. If G_M is disconnected the coefficient is zero. For k≥1 and connected G_M the coefficient is nonnegative: the derivative has sign (−1)^(k−1), by deletion–contraction (or the broken-circuit expansion). Equivalently numerator is T_(G_M)(1,0) via the standard connected-graph chromatic/Tutte identity. The proof by proper colorings also fixes the factorial when an identical cycle is repeated and works before any vertex-name substitution.

For k=1 coefficient 1; for k=2 coefficient 1 for intersecting distinct cycles, 1/2 for a repeated cycle. For k=3 distinct copies, chromatic polynomial gives 1 for path and 2 for triangle, zero otherwise. A repeated pair with a third intersecting cycle has graph K3, hence coefficient 2/2!=1; three repeated copies have weight 2/3!=1/3. Since minimum cycle length is three, at total 9 or 10 there are at most three copies. Enumerating length partitions yields exactly the stated formulas. The named polynomial version retains x_T x_Q x_R etc, including each repeated vertex's power; setting x_v²=0 removes all of these nonsimple terms, while retaining the genuine simple-cycle coefficient.

## Connections

* [Archive odd-cycle conflict graph explainer](https://github.com/eliottcassidy2000/math/blob/c9dfbc212cf77f01c4f68421f28bd0a1e0f76324/03-artifacts/explainers/03-odd-cycle-formula.md): its independent-set polynomial counts nonoverlapping odd cycle packs. Here use all cycles and a signed determinant followed by log, so the same overlap carrier reads *connected* corrections to closed walks.
* [Complementary seam alternating-cycle expansion](https://github.com/eliottcassidy2000/math/blob/c9dfbc212cf77f01c4f68421f28bd0a1e0f76324/research/complementary-seam-alternating-cycle-expansion.md): disjoint alternating components survive modulo two. Above the exact integral log weights include connected triples rather than only disjoint components.
* [Cut versus cycle and the local Ising shadow](https://github.com/eliottcassidy2000/math/blob/c9dfbc212cf77f01c4f68421f28bd0a1e0f76324/07-reflections/cut-vs-cycle-is-the-universal-seam-mac-mini-S7.md): third-order cluster weights are literally a named correction beyond pair data. This is the explicit next-order read, not a proof of Hamilton extremality.

## Replay

34,926 exact boards: all labeled tournaments orders 2–6 and 1,060 samples at orders 7–10, direct matrix powering, independent simple DFS counts and overlap triple enumeration.

```js
let checked=0;
function check(n, mask){
 const A=Array.from({length:n},()=>Array(n).fill(0));let e=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=Number((BigInt(mask)>>BigInt(e))&1n);A[j][i]=1-A[i][j];e++}
 const C=Array.from({length:11},()=>[]);
 for(let r=0;r<n;r++){function dfs(i,seen,k){if(k>=3&&A[i][r])C[k].push(seen);if(k===10)return;for(let j=r+1;j<n;j++)if(!(seen>>j&1)&&A[i][j])dfs(j,seen|(1<<j),k+1);}dfs(r,1<<r,1);}
 function I(a,b){let t=0;for(let i=0;i<C[a].length;i++)for(let j=a===b?i+1:0;j<C[b].length;j++)if(C[a][i]&C[b][j])t++;return t}
 let t3=0,t334=0;const T=C[3];for(let i=0;i<T.length;i++)for(let j=i+1;j<T.length;j++){
   for(let k=j+1;k<T.length;k++){let a=+(!!(T[i]&T[j]))+(!!(T[i]&T[k]))+(!!(T[j]&T[k]));if(a>=2)t3+=a-1;}
   for(let q of C[4]){let a=+(!!(T[i]&T[j]))+(!!(T[i]&q))+(!!(T[j]&q));if(a>=2)t334+=a-1;}
 }
 const want9=9*(C[9].length+I(3,6)+I(4,5)+t3+2*I(3,3))+3*C[3].length;
 const want10=10*(C[10].length+I(3,7)+I(4,6)+I(5,5)+t334+I(3,4))+5*C[5].length;
 let P=A;for(let k=2;k<=10;k++){P=P.map(row=>row.map((_,j)=>row.reduce((s,x,i)=>s+x*A[i][j],0)));if(k>=9){let got=P.reduce((s,row,i)=>s+row[i],0);if(got!==(k===9?want9:want10))throw Error(JSON.stringify({n,mask,k,got,want9,want10}));}}
 checked++;
}
for(let n=2;n<=6;n++)for(let mask=0;mask<(1<<(n*(n-1)/2));mask++)check(n,mask);
let seed=1;for(let n=7;n<=8;n++)for(let i=0;i<500;i++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;check(n,seed&((1<<(n*(n-1)/2))-1))}
let s=123456789n;for(let n=9;n<=10;n++)for(let i=0;i<30;i++){s=(s*6364136223846793005n+1442695040888963407n)&((1n<<64n)-1n);check(n,s&((1n<<BigInt(n*(n-1)/2))-1n));}return checked;
```
