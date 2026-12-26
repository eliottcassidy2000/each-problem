# Intermediate Young hooks have no Walsh-grade holes

In the full signed tournament cube on n vertices, let M_n=binom(n,2) and let hook r mean exterior power ∧^r W_n of the vertex standard representation. The [sharp endpoints and component product](https://github.com/eliottcassidy2000/each-problem/commit/751106c596a0b1ba09f1b804f09e11eabb124984) identify first and last grades
`ceil(r/2), M_n−ceil((n−1−r)/2).`
For every intermediate hook 1≤r≤n−2, **every integer grade between these endpoints occurs**. This is a characteristic-zero signed occurrence statement. It does not transpose to mod 2 or to the class quotient, which keeps only the trivial hook.

## Physical padding

A support graph contributing hook r continues to do so upon adding an isolated vertex. When an isolate is already present, the relevant stabilizer eigenvectors are the edge-reversal character in ∧^r of the same active vertex permutation module, unchanged by additional isolates. For full support on the old vertices, adding the first isolate replaces W_old by its direct sum with one trivial line, so the old exterior power occurs as a summand. Complementing a support twists by vertex sign and sends r to n−1−r and j to M_n−j. We use this operation at the new order n, even though the isolate was appended at the old order.

If 2≤r≤n−3, both relevant hooks at order n−1 are intermediate. Applying isolate padding to old r and, separately, to old n−1−r then complementing at new order gives the two intervals
`[ceil(r/2), M_(n−1)−ceil((n−2−r)/2)]`
and
`[n−1+ceil((r−1)/2), M_n−ceil((n−1−r)/2)]`.
For n≥6 these overlap or touch (indeed the gap inequality is immediate from M_(n−1)≥n−2+ceil((n−2−r)/2)+ceil((r−1)/2)). Thus they fill the full new range.

For r=1, the low interval still comes from the intermediate hook r=1 at n−1. The high interval comes by complement from the old sign hook. The [ordinary support theorem](https://github.com/eliottcassidy2000/each-problem/commit/495853da80d8f36d32711a337cea5c6e3f41679d) says that old trivial support misses only degree 1 and, if n−1 is odd, its penultimate allowed-span degree. By two complement transfers these omissions in the high interval are j=n (already inside the low interval for n≥6) and, when n is even, the grade just before the new top. Hence only one physical carrier is needed. The case r=n−2 follows by the same full-spin involution.

## The remaining wedge carrier

At even n=2m the complement of that one missing r=1 grade would be hook n−2 at grade m. Take one wedge P3, m−2 disjoint edges, and one isolate. Its active vertex count is s=n−1. The hook r=n−2 uses ∧^(s−1)V_s≅det(V_s)⊗V_s*. In consistently oriented wedge edges from its center, swapping its leaves has reversal sign + but vertex determinant −. The difference of its two leaf basis vectors in V_s* supplies the extra −. Matching edge swaps have edge sign equal to vertex determinant and the leaf difference is invariant under them. Permuting identical edge blocks contributes neither sign. Thus the exterior vector has the required reversal character, closing the only residual gap. Its complement fills the old-sign padding hole.

The exact finite base through n=6 follows from the signed cycle-index calculation (below); hence the proof ascends one order at a time. The wedge is usable here precisely because it supplies a leaf-antisymmetric vector one exterior degree below its top, although its top exterior line failed the minimum-grade stabilizer test in the endpoint theorem.

```javascript
function support(n){const E=[],idx=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)idx[i][j]=E.push([i,j])-1;
let M=E.length,tot=Array.from({length:n},()=>Array(M+1).fill(0));function go(p,a){if(a.length){for(let i=0;i<a.length;i++)go([...p,a[i]],a.filter((_,j)=>i!==j));return;}
let seen=new Set(),Q=Array(n+1).fill(0);Q[0]=1;for(let i=0;i<n;i++)if(!seen.has(i)){let j=i,L=0;do{seen.add(j);L++;j=p[j];}while(j!==i);let sign=L%2?1:-1;for(let m=n;m>=L;m--)Q[m]+=sign*Q[m-L];}let W=Q.slice(0,n);for(let i=1;i<n;i++)W[i]-=W[i-1];
seen=new Set();let P=Array(M+1).fill(0);P[0]=1;for(let i=0;i<M;i++)if(!seen.has(i)){let j=i,L=0,sign=1;do{seen.add(j);L++;let [v,w]=E[j],a=p[v],b=p[w];if(a>b){sign=-sign;[a,b]=[b,a];}j=idx[a][b];}while(j!==i);for(let m=M;m>=L;m--)P[m]+=sign*P[m-L];}
for(let r=0;r<n;r++)for(let j=0;j<=M;j++)tot[r][j]+=W[r]*P[j];}
go([],Array.from({length:n},(_,i)=>i));for(let r=1;r<n-1;r++)for(let j=Math.ceil(r/2);j<=M-Math.ceil((n-1-r)/2);j++)if(tot[r][j]<=0)throw Error(n+","+r+","+j);return tot.map(row=>row.flatMap((x,i)=>x>0?[i]:[]));}
for(let n=3;n<=6;n++)console.log(n,support(n));
```
