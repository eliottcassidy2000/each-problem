# S315c3: one rooted forest jet repairs all four coning towers forever

Pass 173 / final index3884. Source [THM-918 coning](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-918-coning-tower.md), [literal output](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/coning_tower_klein_S315.out). THM-924 already gives cpA→cpK. Roots: S315c3 tree laundering, S128c33 rooted imbalance, S315 marked spectral geometry; peer Cauchy Paley apex deletion and Weil anti-fixed root transport both motivate preserving the named root.

## Forest jet ordinal-sum theorem
For a tournament T define D_T(z)=det(zI+L_T), F_{T,i}(z)=det((zI+L_T) with row/column i deleted), the diagonal adjugate polynomial. Its constant is the rooted in-tree count; coefficient of z is a rooted two-component forest register by the matrix-forest identity (or simply principal minors). If A⊕B denotes every vertex of A beating every vertex of B, b=|B|, then
  F_{A⊕B,i}(z)=F_{A,i}(z+b)D_B(z) for i∈A,
  F_{A⊕B,j}(z)=D_A(z+b)F_{B,j}(z) for j∈B.
Proof: delete the indicated row/column from the upper block triangular zI+L, determinant factors. Thus a sink kills the constant for all old vertices but shifts the entire polynomial rather than losing it. For t singleton sinks appended in transitive order, D_B(z)=z(z+1)...(z+t−1), and for an old vertex i the first jet equals (t−1)! F_{A,i}(t). The added sink root jets depend only on D_A and t. This is an exact named forest transport and not an isomorphism assertion.

## Four double-blind seed pairs from THM-918
Reconstructed six-vertex strong cores using lexicographic edge masks, then added an all-out source to obtain seven-vertex bases. Their root constants match the source's four examples, and A and L traces through order7, Hamilton paths, and converse tree vectors match pairwise. Masks are (24,28), (177,181), (146,149), (344,345) respectively with H=23,29,31,43. Nonisomorphism follows from differing original tree vectors; source is unique and coning preserves the ordered SCC decomposition.

Let m_i(t) be minimum F_{base,v}(t) over the six core vertices (excluding the source). Inspecting polynomials after t=1+y, every core polynomial's coefficient vector dominates one fixed minimizing vertex's vector coefficientwise; this proves the same minimum for ALL t≥1. Here are these minimizing coefficient vectors (ascending y powers; per differing seed).
| mask | minimizing old vertex (source index0) | coefficients F(1+y) |
|---:|---:|---|
|24|6|1764,3465,2636,1018,213,23,1|
|28|6|1680,3404,2622,1017,213,23,1|
|177|6|1757,3464,2636,1018,213,23,1|
|181|6|1673,3403,2622,1017,213,23,1|
|146|6|1722,3452,2635,1018,213,23,1|
|149|6|1638,3391,2621,1017,213,23,1|
|344|2|2583,4681,3297,1188,234,24,1|
|345|5|2485,4618,3283,1187,234,24,1|

For first 3 pairs the difference of their minima equals (y+3)(y+4)(y+7)=(t+2)(t+3)(t+6); for fourth it equals (y+7)(y²+7y+14)=(t+6)(t²+5t+8). Thus the minimum marked first derivative gap is exactly (t−1)! times those positive integers. At the first cone these are 84,84,84,98, respectively. Even the **unmarked multiset of all vertex first derivatives** distinguishes every pair at every rung: added sink contributions are shared by the D_A tie, and the original source polynomials are equal; subtract those same multisets to get distinct core multisets. Ordinary joint in/out tree counts remain tied as in THM-918. All four infinite towers are therefore not invisible to first-jet forests.

## Exact replay
```js
function adj(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),k=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let x=m>>k++&1;A[i][j]=x;A[j][i]=1-x}return A}
function lap(A){return A.map((r,i)=>r.map((v,j)=>i===j?r.reduce((a,b)=>a+b,0):-v))}
function det(A){A=A.map(r=>r.slice());let n=A.length,d=1,s=1;for(let k=0;k<n-1;k++){let j=k;while(j<n&&A[j][k]===0)j++;if(j===n)return 0;if(j!==k){[A[j],A[k]]=[A[k],A[j]];s=-s}let q=A[k][k];for(let i=k+1;i<n;i++)for(let j=k+1;j<n;j++)A[i][j]=(A[i][j]*q-A[i][k]*A[k][j])/d;d=q;for(let i=k+1;i<n;i++)A[i][k]=0;}return s*A[n-1][n-1]}
function rv(A,t=0){let L=lap(A);return L.map((r,k)=>det(L.map((r,i)=>r.map((v,j)=>v+(i===j?t:0))).filter((_,i)=>i!==k).map(r=>r.filter((_,j)=>j!==k))))}
function source(A){let n=A.length;return [[0,...Array(n).fill(1)],...A.map(r=>[0,...r])]}
function sink(A){let n=A.length;return [...A.map(r=>[...r,1]),Array(n+1).fill(0)]}
function poly(A){
 let n=A.length,tr=[],M=A.map(r=>r.slice());
 for(let k=1;k<=n;k++){tr.push(M.reduce((s,r,i)=>s+r[i],0));M=M.map(r=>A[0].map((_,j)=>r.reduce((s,x,i)=>s+x*A[i][j],0)))}
 let c=[1];for(let k=1;k<=n;k++){let x=0;for(let j=1;j<=k;j++)x+=(-1)**(j-1)*tr[j-1]*c[k-j];if(x%k)throw Error("noninteger");c.push(x/k)}return c.reverse()
}
function coeff(A){let L=lap(A);return L.map((_,k)=>poly(L.filter((_,i)=>i!==k).map(r=>r.filter((_,j)=>j!==k))))}
function C(n,k){let a=1;for(let j=1;j<=k;j++)a=a*(n-j+1)/j;return a}
function shift(r){return r.map((_,k)=>r.slice(k).reduce((s,x,i)=>s+x*C(i+k,k),0))}
let mins=[];
for(const m of [24,28,177,181,146,149,344,345]){
 let A=source(adj(6,m)),P=coeff(A),Q=P.slice(1).map(shift),i=Q.findIndex(r=>Q.every(s=>s.every((x,j)=>x>=r[j])));
 if(i<0)throw Error("no uniform min");mins.push(Q[i]);console.log(m,i+1,Q[i],P[0]);
}
for(let i=0;i<4;i++){let diff=mins[2*i].map((x,j)=>x-mins[2*i+1][j]);if(diff.join()!==(i<3?[84,61,14,1,0,0,0]:[98,63,14,1,0,0,0]).join())throw Error("gap");}
```
5,600 exact direct rooted-minor checks across 200 deterministic small ordinal sums and four z values, plus eight archive seed checks. Polynomial arithmetic from trace recurrence exact at these sizes. This shows a cheap repaired observer for the four named tower families; no complete characterization of all strong tournament cospectral collisions.
