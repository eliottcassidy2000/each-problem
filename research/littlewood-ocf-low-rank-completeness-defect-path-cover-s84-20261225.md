# S84 transfer: the odd-cycle formula has a low-rank completeness-defect extension

**Status: proved.** Source: [Kind-Pasteur March 14 S84](https://github.com/eliottcassidy2000/math/commit/536be738d2c2c230866d83d152056b25f966cae2), chronological index 252, pass 516. This is an identity for finite loopless digraphs, not a Chan–Pak extremal theorem. Odd cycles mean actual directed simple cycles up to cyclic rotation (not occupied supports).

## Exact determinant-weighted path cover formula

Let A be the zero-diagonal adjacency matrix of any digraph (missing and bidirected pairs permitted), B=I+A+A^T=J+D, where J is the all-ones matrix, D=A+A^T-(J-I). A path cover here is an unordered partition of **all** vertices into directed simple nonempty paths, with each path ordered in its direction. For path i denote its first and last sites s_i,t_i. Then
```
P_A(2) = sum over spanning path covers C det [ B_(t_i,s_j) ]_(i,j=1..|C|).
```
P_A(z) counts disjoint directed odd-cycle collections with weight z per cycle, permitting unused vertices. Path covers are literal labeled paths, not equivalence classes under reversal. Ordering the paths arbitrarily changes both rows and columns together, so the determinant is well-defined.

In particular only covers with at most rank(B)<=1+rank(D) paths contribute. A tournament has D=0, so only the one-path term remains, giving OCF. If arbitrarily many missing/bidirected pairs are confined to a single vertex v, D=e_v d^T+d e_v^T has rank at most 2. **At most three paths suffice for the exact correction, regardless of the number of damaged comparisons or the size of the tournament.** More generally if the defect edges have a vertex cover of size k, write D=E W^T+W E^T (assign the entries inside the cover half to either term), with E the matrix of those k coordinate vectors; at most 2k+1 paths suffice. This is a rank restriction, not an efficient algorithm for counting the remaining paths.

For the star case the one-path term is not simply H: its weight is 1+D_(last,first). The two- and three-path terms are signed 2x2 and 3x3 endpoint determinants. In particular the full rank-three bank is necessary: on sites 0,1,2 let only 0->2 and 1->2 exist. The two-path terms sum to 2, the three-singleton term is -1, and H=0 while P(2)=1. The missing pair is 01. No endpoint-free first-order correction can replace this three-path term.

## Proof in the squarefree vertex algebra

Work over Q[x_1,...,x_n]/(x_i^2), put X=diag(x_i), M=I-XA and G=M^(-1)X. All inverses and formal series terminate. A path i->...->j, including the singleton at i=j, contributes its vertex monomial to G_ij; repeated vertices vanish. Therefore the sum is exact.

The determinant ratio det(I+XA)/det(I-XA) equals exp(2 sum_{k odd} tr((XA)^k)/k), by the formal logarithm. Only directed simple odd cycles remain in the traces and each has k starting points, while the zero diagonal removes k=1. Exponentiation gives packs weighted by 2 per cycle. Multiplying by the unused-vertex factor prod_i(1+x_i) yields a squarefree series whose coefficient on the full vertex set is P_A(2). Intersecting choices automatically vanish.

Principal minors give det(I+XA)=det(I+XA^T). Since X^2=0,
```
I+XA^T = (I-X)(M+XB).
```
Consequently the unused-vertex factor cancels det(I-X), giving the series identity
```
prod_i(1+x_i) det(I+XA)/det(I-XA) = det(I+GB).
```
Expand the right by principal minors and Cauchy-Binet. For chosen start set S and end set T of size r, det(G_(S,T)) enumerates signed path systems; intersections vanish in the squarefree algebra. Multiplying by det(B_(T,S)) turns the sign of the end permutation into simultaneous reordering of the B rows. The full-support coefficient is exactly the displayed sum. Terms with r>rank(B) vanish. All final coefficients are integers; no division restriction on the resulting combinatorial formula.

## S84 audit

S84 proposed OCF plus path reversal as an independent generating pair. OCF alone, with its literal cycle definition, implies converse invariance of H, since reversing each directed cycle is a bijection between packs of T and T^op. It also implies the degree-drop **upper bound**: an undirected odd cycle contributes the sum of its two oriented monomials in centered arc-sign variables; odd-degree terms cancel and its degree is at most length minus one. For disjoint pack cycles these bounds add, so the whole polynomial has degree <=2 floor((n-1)/2). Equality needs a surviving coefficient, obtained directly by expanding the Hamilton paths (the archived S72 proof). The factor 2 in OCF is not two legal traversals of the same directed cycle inside the same tournament; it is the weight in the formal odd trace logarithm. The claim that there is no K3 of pairwise intersecting directed odd cycles is false (three distinct intersecting cycles are permitted). Converse invariance does not by itself imply the asserted Fourier energy proportions. These are distinctions between consequences and additional empirical claims.

## Independent exact replay

Enumerate every loopless labeled digraph at n=1..4 (4165 total), independently compute P(2) using odd-cycle support counts and least-vertex recursion, and compare with the determinant-weighted path covers. Then enumerate the 16,384 five-site digraphs with arbitrary star comparisons from site 0 and a tournament on the other four sites. Every comparison agrees; all terms with four or five paths vanish. The witness above has contributions by path count (0,0,2,-1). No floating point tests.

```js
function calc(A){let n=A.length,N=1<<n;let dp=Array.from({length:N},()=>new Int32Array(n));let h=new Int32Array(N),cy=new Int32Array(N);h[0]=1;for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let t=s^(1<<j);if(t)for(let i=0;i<n;i++)if(t>>i&1)dp[s][j]+=dp[t][i]*A[i][j];h[s]+=dp[s][j]}for(let s=1;s<N;s++){let k=s.toString(2).replace(/0/g,'').length;if(k<3||!(k&1))continue;let v=31-Math.clz32(s&-s);function rec(w,t){if(!t)return A[w][v];let c=0;for(let i=0;i<n;i++)if(t>>i&1&&A[w][i])c+=rec(i,t^(1<<i));return c}cy[s]=rec(v,s^(1<<v))}let p=new Int32Array(N);p[0]=1;for(let s=1;s<N;s++){let l=s&-s;p[s]=p[s^l];for(let t=s;t;t=(t-1)&s)if(t&l)p[s]+=2*cy[t]*p[s^t]}return {h,p}};
function det(M){let k=M.length;if(!k)return 1;if(k===1)return M[0][0];let d=0;for(let j=0;j<k;j++)if(M[0][j])d+=(j%2?-1:1)*M[0][j]*det(M.slice(1).map(r=>r.filter((_,i)=>i!==j)));return d}
function covers(A){let n=A.length,N=1<<n,B=A.map((r,i)=>r.map((a,j)=>a+A[j][i]+(i===j?1:0))),paths=Array.from({length:N},()=>[]);function extend(s,w,start){paths[s].push([start,w]);for(let j=0;j<n;j++)if(!(s>>j&1)&&A[w][j])extend(s|1<<j,j,start)}for(let i=0;i<n;i++)extend(1<<i,i,i);let totals=Array(n+1).fill(0),p=[];function visit(s){if(!s){totals[p.length]+=det(p.map(([a,b])=>p.map(([c,d])=>B[b][c])));return}let l=s&-s;for(let t=s;t;t=(t-1)&s)if(t&l)for(let e of paths[t]){p.push(e);visit(s^t);p.pop()}}visit(N-1);return totals}
let count=0,star=0,sharp=null;for(let n=1;n<=5;n++){let pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push([i,j]);let limit=n===5?2**(pairs.length+n-1):4**pairs.length;for(let k=0;k<limit;k++){let m=k,A=Array.from({length:n},()=>Array(n).fill(0));for(let [i,j] of pairs){let b=n<5||i===0?4:2,v=m%b;m=Math.floor(m/b);A[i][j]=v&1;A[j][i]=b===4?v>>1:1-v}let a=calc(A).p.at(-1),c=covers(A),b=c.reduce((s,x)=>s+x,0);if(a!==b)throw Error(JSON.stringify({n,k,a,b,c,A}));if(n===5){if(c.slice(4).some(x=>x))throw Error("rank");star++}else count++;if(!sharp&&n===3&&c[3]&&A[0][1]+A[1][0]!==1&&A[0][2]+A[2][0]===1&&A[1][2]+A[2][1]===1)sharp={A,c,a};}}console.log({count,star,sharp})
```

## Cross-index and roots

- [Path-colour falling-factorial transform](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/01-canon/theorems/THM-3166-falling-factorial-order-join-path-colour-transform.md): retains the path-cover register rather than collapsing to a single Hamilton count.
- [Spanning-tree squarefree determinant](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/05-knowledge/results/spanning_tree_fill_20261113/matrix/PROOF.md): named vertex occupancy eliminates repeats before factors mix.
- [Arithmetic-cover bridge](https://github.com/eliottcassidy2000/math/blob/8b5c48531c03ffb5cddbfeb5f2216c5062754993/session211/arithmetic-cover-bridge/PROOF.md): missing/bidirected pairs are explicit comparison defects, rather than unmarked aggregate errors.
- Hardy's [selected odd-cycle conflict universality](https://github.com/eliottcassidy2000/each-problem/commit/e09da36045a32676274eee57031e691764fd35f6) is complementary: selected conflict graphs can be complicated even though the completeness-defect endpoint determinant has rank one on a tournament. Do not confuse rank with the size or complexity of a conflict graph.

Next: if the support of D is a tree, can one replace the rank cap with an exact local matching transfer for the endpoint determinant, including signs and higher-order path systems?
