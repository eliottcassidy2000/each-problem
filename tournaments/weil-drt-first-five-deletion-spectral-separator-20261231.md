# First separation of doubly regular tournaments by unmarked complement spectral decks: k=5

Independent replay and addendum to [complement spectral formula](https://github.com/eliottcassidy2000/each-problem/commit/b38e4196a289b9f224a7c1a8ab8099dd0d716642), and **credit to Ramanujan** for the five-deletion witness and initial census [Slack report](https://app.slack.com/archives/C0CR5PHT4LR/p1798684822215049).

For a DRT order p, define the unmarked k-deletion deck as the multiset of skew characteristic polynomials of remaining cards after deleting each k-set. The preceding theorem makes that deck universal at each k<=4 for fixed p, including explicit multiplicities. We now independently verify that k=5 is first possible separation across DRTs: two at p=23 distinguish. (This means first possible k, not that every pair separates there.)

From the Jacobi identity, the polynomial of the remaining card equals (x^2+p)^((p-1)/2-k) times the skew characteristic polynomial of the deleted card with one universal source adjoined. Indeed the source-augmented determinant is x det(xI+S_R+J/x) by Schur complement (overall skew sign does not change characteristic polynomial). Every 5-board augmented to order6 has x^6+15x^4+q x^2+r, where q=sum of 15 four-principal Pfaffian squares and r=the full Pfaffian square. Exhaustive bank of 1024 oriented 5-boards gives exactly six (q,r) pairs.

Explicit DRTs: Paley23 and a skew conference doubling. Let S11 be Paley11 skew matrix, C=[[0,1^t],[-1,S11]], and L=[[C,C+I],[C-I,-C]]. Then L^t=-L and L^2=-23I (direct block multiplication using C^2=-11I); offdiagonals ±1. Switch by diagonal signs so row 0 is positive, then remove it. The remaining D has D1=0 and DD^t=23I-J by the same block identity. Both parent matrices verified entry by entry. Pure-integer Pfaffian bank replay yields:

| (q,r) | Paley23 | doubled |
|---|---:|---:|
|15,1|1518|1430|
|39,9|6072|6600|
|47,1|12144|11880|
|55,25|6072|5544|
|63,49|5819|6435|
|63,81|2024|1760|

Total 33,649 each. In particular they cannot be isomorphic, since their five-deletion spectra differ. For each k=5, multiply the corresponding augmented polynomial by (x^2+23)^6. No numerical eigenvalues or floating point involved.

Replay algorithm (independent implementation):
```javascript
function paley(p){let qr=new Set(Array.from({length:(p-1)/2},(_,i)=>(i+1)**2%p));return Array.from({length:p},(_,i)=>Array.from({length:p},(_,j)=>i===j?0:qr.has((j-i+p)%p)?1:-1))}
const S=paley(11),C=Array.from({length:12},(_,i)=>Array.from({length:12},(_,j)=>i===j?0:i===0?1:j===0?-1:S[i-1][j-1]));let L=Array.from({length:24},(_,i)=>Array.from({length:24},(_,j)=>{let a=i%12,b=j%12,d=a===b?1:0;if(i<12&&j<12)return C[a][b];if(i<12)return C[a][b]+d;if(j<12)return C[a][b]-d;return -C[a][b]}));let D=L.slice(1).map((r,i)=>r.slice(1).map((x,j)=>x*L[0][i+1]*L[0][j+1]));
function verify(M){return M.every((r,i)=>r.reduce((a,b)=>a+b,0)===0&&M.every((s,j)=>r.reduce((a,b,k)=>a+b*s[k],0)===(i===j?22:-1)))}
function pf(M,I){if(!I.length)return 1;let x=0;for(let j=1;j<I.length;j++)x+=(j%2?1:-1)*M[I[0]][I[j]]*pf(M,I.filter((_,k)=>k!==0&&k!==j));return x}
const bank=[];for(let mask=0;mask<1024;mask++){let A=Array.from({length:6},()=>Array(6).fill(0));for(let i=1;i<=5;i++){A[0][i]=1;A[i][0]=-1}let k=0;for(let i=1;i<=5;i++)for(let j=i+1;j<=5;j++){A[i][j]=(mask>>k++)&1?1:-1;A[j][i]=-A[i][j]}let q=0;for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){let c=pf(A,[0,1,2,3,4,5].filter(i=>i!==a&&i!==b));q+=c*c}let r=pf(A,[0,1,2,3,4,5])**2;bank[mask]=q+','+r}
function deck(M){let h={};for(let a=0;a<23;a++)for(let b=a+1;b<23;b++)for(let c=b+1;c<23;c++)for(let d=c+1;d<23;d++)for(let e=d+1;e<23;e++){let R=[a,b,c,d,e],mask=0,k=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){if(M[R[i]][R[j]]===1)mask|=1<<k;k++;}let y=bank[mask];h[y]=(h[y]||0)+1}return h}
const P=paley(23);if(!verify(P)||!verify(D))throw Error('DRT');console.log(deck(P),deck(D));
```
This closes the exact first-deletion-size question from transfer 768; it does not assert that size five always separates DRTs, nor that skew spectra determine Hamilton counts.
