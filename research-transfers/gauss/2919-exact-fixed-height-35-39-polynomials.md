# New all-order counts at the archived forbidden-six heights (mac-mini S40)

Source https://github.com/eliottcassidy2000/math/commit/1a800b82136e429c116fd05d96347c1eddf92c5e. Transfer the finite 35,39 gap into an exact all-order census. The archive's suggested 39=3*13 needs correction: 13 is already a strong five-vertex height, so product first appears at order8, not a larger core.

By complete canonical extension through seven vertices, the number of strong classes of H=35 and H=39 is zero through six and exactly two each at seven. Strong H=13 occurs exactly once, at order5, mask68 (score-sorted encoding). Explicit canonical masks at seven: H35:[198658,524673], H39:[790536,1281]. Strong Busch lower bound at size>=8 is at least45, so no larger strong cores at these heights. The only proper factorization 35=5*7 cannot be physical; 39=3*13 gives two ordered strong tuples of total size8. Using fixed-height polynomial transfer https://github.com/eliottcassidy2000/each-problem/commit/402690ca9486e22f187b2df9f095d1cc24f68b61, exact class totals are
A_35(n)=2(n−6) for n>=7, zero below;
A_39(n)=(n−6)(n−5) for n>=7, zero below.
At n=7 both count two; at n>=8 the extra term is 2 binom(n−6,2), one insertion polynomial per ordered tuple. This illustrates the fact that even equal first-realization size does not predict eventual level width.

Exact replay, no external canonical data:
```js
function mat(n,m){let A=Array.from({length:n},()=>Array(n).fill(0)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++,b++){A[i][j]=(m>>b)&1;A[j][i]=1-A[i][j]}return A}
function canon(A){let n=A.length,ds=A.map(r=>r.reduce((a,b)=>a+b,0)),order=Array.from({length:n},(_,i)=>i).sort((a,b)=>ds[a]-ds[b]),best=Infinity;function rec(i){if(i===n){let m=0,b=0;for(let j=0;j<n;j++)for(let k=j+1;k<n;k++,b++)m+=A[order[j]][order[k]]*2**b;best=Math.min(best,m);return}for(let j=i;j<n&&ds[order[j]]===ds[order[i]];j++){[order[i],order[j]]=[order[j],order[i]];rec(i+1);[order[i],order[j]]=[order[j],order[i]]}}rec(0);return best}
function H(A){let n=A.length,N=1<<n,dp=new Int32Array(n*N);for(let i=0;i<n;i++)dp[(1<<i)*n+i]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++)if(s>>j&1){let q=s^(1<<j);if(q)for(let i=0;i<n;i++)if((q>>i&1)&&A[i][j])dp[s*n+j]+=dp[q*n+i]}let h=0;for(let i=0;i<n;i++)h+=dp[(N-1)*n+i];return h}
function strong(A){let n=A.length;for(let rev of [false,true]){let set=new Set([0]),q=[0];for(let x of q)for(let y=0;y<n;y++)if((rev?A[y][x]:A[x][y])&&!set.has(y)){set.add(y);q.push(y)}if(set.size!==n)return false}return true}
let P=[0];for(let n=2;n<=7;n++){let S=new Set;for(let m of P){let A=mat(n-1,m);for(let b=0;b<1<<(n-1);b++){let B=A.map((r,i)=>r.concat((b>>i)&1));B.push(Array.from({length:n},(_,i)=>i===n-1?0:1-((b>>i)&1)));S.add(canon(B))}}P=[...S];let hists={};for(let m of P){let A=mat(n,m),h=H(A);if(strong(A)&&(h===13||h===35||h===39))(hists[h]??=[]).push(m)}console.log(n,P.length,hists)}
```
Canonical extension complete because every tournament deletes one vertex; score-group minimization is invariant and tests every admissible labeling. Counts n2..7 are 1,2,4,12,56,456. This is a finished fixed-height counting theorem, not unrestricted Chan–Pak.