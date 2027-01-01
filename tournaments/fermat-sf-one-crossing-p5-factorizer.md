# A tournament one-crossing factorizer: exact weak-independence classification

January 1, 2027. Exact theorem in a marked one-crossing Hamilton observer, not a general P5 representation theorem or a Chan–Pak solution.

## Source distinctions

The linked [SF Lean source](https://github.com/sigilante/lean-ski/blob/master/Ski/SFBasis.lean), blob 57225142ecefdf66e1f67b11e5bcf26e66d30ef0, gives the eight-copy F extraction, S extraction by two additional factorization steps after generating F, uniqueness at leaf-size <=2, and left/right destructors for factorable compounds. This is a source read, not a Lean build. The other link [Mghirbi–Douglas strong Atiyah preprint](https://arxiv.org/html/2612.50377v1#S1.SS2) is a different result: its equation (1.2) is a rank minimization through actual edge-algebra projections with compatibility hypotheses. Neither theorem licenses recovery from an unmarked scalar. [Glazer on prognostics](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L1313-L1374) uses weak independence of disjoint even/odd coordinate events to select one Bernoulli law after the section-preorder theorem. The [prior finite tournament P5 classification](https://github.com/eliottcassidy2000/each-problem/commit/0490f130640b2599ece8d4243685cf1010f5ebd4) is a different complete-support question in a score class.

## 1. The actual destructor

Fix two labelled shores A,B, sizes a,b>=2, and fix a binary cross-arc mask C (C_ij=1 for i in A beating j in B). Internal cards U,V vary over ALL labeled tournaments on their respective marks. Let N_U(u,v) count spanning paths in U starting at u and ending at v; similarly N_V(x,y). Let K(U,V) be the number of Hamilton paths in the joined board whose shore word has exactly ONE crossing, in either direction.

With distinct u,v in A and distinct x,y in B define
    M_(u,v),(x,y)=1+C_(v,x)-C_(u,y).
Then exactly
    K(U,V)=sum_(u!=v,x!=y) N_U(u,v) N_V(x,y) M_(u,v),(x,y).
Indeed a pair of internal paths can concatenate in two orders, requiring either the forward seam v->x or the reverse seam y->u. These are literal disjoint witness classes, not a cancellation argument.

A transitive card whose unique ordered path begins at u and ends at v has N_U equal to the corresponding coordinate unit vector. Thus the matrix of K over all internal cards has EXACTLY rank(M), and its support-factorization criterion reduces to that of M: the full K matrix is a nonnegative row/column aggregation of M, and M occurs as a submatrix. A card is nonnull in the K-weighted law iff at least one of its endpoint pairs has a nonzero row of M. Consequently the two-shore weak independence property for ALL internal card events is equivalent to M having no zero whose row and column are both nonzero.

For the forward-only observer K_plus(U,V)=# paths reading all A then all B, its matrix is e_U^T C s_V, where e,s count end/start positions. Again transitive cards provide every unit selector. All cross bits are exactly recovered by a*b named selector reads, rank(K_plus)=rank(C), and weak independence holds (after dropping zero rows/columns, assuming nonzero C) iff C is an all-ones rectangle on its active rows/columns. This is equivalent to rank one for binary C. One may view this as a small observable factorization that really has the endpoint destructors; replacing it by ordinary total H is not justified.

## 2. Full classification for exactly one crossing, allowing both directions

**Theorem.** For a,b>=2, the K-weighted law has two-shore weak independence iff one of the following occurs:

* every row of C is constant, so C depends only on its A-label;
* every column of C is constant, so C depends only on its B-label;
* a=b=2 and C is one of the two checkerboards.

In all these cases K has real rank one, and the weighted law under counting measure on internal cards is numerically independent across A,B. Conversely if weak independence fails, K has rank at least two. There are exactly 2^a+2^b-2 good cross masks, plus two in the 2-by-2 case.

Proof. A row (u,v) of M is null exactly when the entire C row at u is 1 and the entire row at v is 0. A column (x,y) is null exactly when the entire C column at x is 0 and at y is 1. This follows from the explicit entry formula and availability of a distinct other label on each side.

If every row is constant M only depends on (u,v), and if every column is constant it depends only on (x,y). In a 2-by-2 checkerboard the opposite entries are always equal, so M is identically one. All these cases give a nonzero nonnegative rank-one matrix. Now suppose C has both a mixed row i and a mixed column j. For P5, every entry C_(k,l), k!=i,l!=j, must equal C_(i,j). Otherwise take these unequal opposite entries as the seam zero and seam one in M, assigning start/end roles accordingly. The mixed row and mixed column of the first entry ensure that neither the resulting M row nor its column is null. This violates P5.

Let c=C_(i,j). Since row i and column j are mixed, select a different column l in row i and row k in column j, with C_(i,l)=C_(k,j)=1-c. The opposite-entry condition forces C_(k,l)=c. These four entries form a checkerboard, so both rows and both columns are mixed. If there is a third column h, applying the opposite-entry condition at (i,j) and (i,l) forces C_(k,h)=c and 1-c respectively. Contradiction. A third row is ruled out symmetrically. Therefore a=b=2 and the only remaining C is a checkerboard.

Rank-one nonnegative matrices have rectangular support on their nonzero rows and columns; thus failure implies rank >=2. Normalizing rank-one count weights gives product probabilities, so support weak independence and numerical independence coincide in this one-crossing binary model. This coincidence is NOT true for general P5: a strictly positive matrix with nonunit rank would have full rectangular support but dependent weights. It also does not apply to the full Hamilton count without the marked crossing restriction: multiple visits add higher path-cover tensors.

## 3. Exact finite replay

74,896 binary cross masks with a,b in 2..4; 34,880 full tournaments with both banks in 2..3, literal Hamilton path permutation enumeration filtered by exactly one crossing. Agreement with the formula and classification throughout.

```js
function perms(n){let out=[];function f(a,seen){if(a.length===n){out.push(a);return}for(let x=0;x<n;x++)if(!(seen>>x&1))f([...a,x],seen|1<<x)}f([],0);return out}
const P={2:perms(2),3:perms(3),4:perms(4),5:perms(5),6:perms(6)};
let p5checks=0,direct=0;
for(let a=2;a<=4;a++)for(let b=2;b<=4;b++){
 const R=[],S=[];for(let u=0;u<a;u++)for(let v=0;v<a;v++)if(u!==v)R.push([u,v]);for(let x=0;x<b;x++)for(let y=0;y<b;y++)if(x!==y)S.push([x,y]);
 for(let M=0;M<2**(a*b);M++){const C=(i,j)=>M>>(i*b+j)&1;const K=R.map(([u,v])=>S.map(([x,y])=>1+C(v,x)-C(u,y)));let rr=K.map(r=>r.some(Boolean)),ss=S.map((_,j)=>K.some(r=>r[j]));let ok=K.every((r,i)=>!rr[i]||r.every((k,j)=>!ss[j]||k>0));let row=Array.from({length:a},(_,i)=>Array.from({length:b},(_,j)=>C(i,j)).every(x=>x===C(i,0))).every(Boolean),col=Array.from({length:b},(_,j)=>Array.from({length:a},(_,i)=>C(i,j)).every(x=>x===C(0,j))).every(Boolean);let checker=a===2&&b===2&&[6,9].includes(M);if(ok!==(row||col||checker))throw Error("P5");p5checks++;
  if(a>3||b>3)continue;
  const EA=[];for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)EA.push([i,j]);const EB=[];for(let i=0;i<b;i++)for(let j=i+1;j<b;j++)EB.push([i,j]);
  for(let A=0;A<2**EA.length;A++)for(let B=0;B<2**EB.length;B++){let adj=Array.from({length:a+b},()=>Array(a+b).fill(0));for(let [k,[i,j]] of EA.entries()){adj[i][j]=A>>k&1;adj[j][i]=1-adj[i][j]}for(let [k,[i,j]] of EB.entries()){adj[i+a][j+a]=B>>k&1;adj[j+a][i+a]=1-adj[i+a][j+a]}for(let i=0;i<a;i++)for(let j=0;j<b;j++){adj[i][a+j]=C(i,j);adj[a+j][i]=1-C(i,j)}
   const aa=P[a].filter(p=>p.slice(1).every((x,k)=>adj[p[k]][x]));const bb=P[b].filter(p=>p.slice(1).every((x,k)=>adj[a+p[k]][a+x]));let want=0;for(let x of aa)for(let y of bb)want+=1+C(x.at(-1),y[0])-C(x[0],y.at(-1));let have=0;for(let p of P[a+b]){if(p.slice(1).reduce((s,x,k)=>s+((x<a)!==(p[k]<a)),0)!==1)continue;if(p.slice(1).every((x,k)=>adj[p[k]][x]))have++}if(want!==have)throw Error("path");direct++}
 }
}
console.log({p5checks,direct});
```

Archive mechanisms: [squarefree endpoint reciprocity](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/session197/path-polynomials/ENDPOINT_RECIPROCITY.md) preserves the individual start/end registers; [endpoint grammar replay](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/session195/endpoint-grammar-bridge/verify.py) keeps the actual root through graph macro composition; [arc-flip allowed path formulas](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/01-canon/theorems/THM-121-arcflip-path-count.md) distinguish local changes in allowed paths from Hamilton evaluation.

Next question: classify fixed cross masks for actual two-crossing (A-B-A or B-A-B) path weights, using joint endpoint path-cover matrices rather than scalar H. Recovering a marked observer is not a positive inverse to Hamilton count, and this theorem does not resolve the numerical Chan–Pak target.
