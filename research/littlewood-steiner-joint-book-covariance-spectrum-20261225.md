# S99: full Steiner book covariance, and an exact binary/ternary spectral dictionary

**Proved, all STS and two explicit infinite geometries.** [KPS March 14 S99](https://github.com/eliottcassidy2000/math/commit/c4fa5c9da4ec3a1f24c11d90fd3252d3f5902560), index 267, pass 531. The review's statistical/network feature proposal requires an actual shared-contact covariance law, not treating triangle books as independent. This completes the noncollinear-anchor part of [Shannon's collinear three-matching transfer](https://github.com/eliottcassidy2000/each-problem/commit/4a79f0ae1089ad150f49e32078a2b750a49f80e0) and gives an all-edge matrix and explicit spectra.

Take an STS on n vertices, orient every block cyclically with independent fair sign, and let B_e count cyclic triangles through the unordered edge e (in its actual tournament direction). By the [single-book law](https://github.com/eliottcassidy2000/each-problem/commit/7deddc418f6fe96b472fc9d52193129dd66866af), µ=(n+1)/4 and Var B_e=(n-3)/16. Define the scaled covariance matrix K=16 Cov(B_e,B_f) on all binom(n,2) edges.

**Complete entry formula.**
- K(e,e)=n-3.
- If e={x,y} and f={x,w} share a site, K=0 if {x,y,w} is a Steiner block, and K=-1 otherwise.
- If e={x,y}, f={u,v} are disjoint, K is the number (0,1,2) of cross pairings whose two Steiner third points coincide: third(x,u)=third(y,v), or third(x,v)=third(y,u).

Every column in an explicit factorization K=M M^T is a literal signed four-edge checkerboard attached to two distinct Steiner blocks through one site. In particular this simultaneously explains the negative adjacent noncollinear covariance and the positive disjoint covariance. Every row star is an exact null direction.

## Derive the checkerboard carrier

Write s_ab=±1 for the sign a→b; s_ab=-s_ba. For any triangle xyz its cyclic indicator is (1+s_xy s_yz+s_yz s_zx+s_zx s_xy)/4. If z is the Steiner third of xy the indicator is one. Over all other z, the signed terms linear in s_xy cancel: the x-link and y-link partition the remaining points into pairs with opposite signs. Therefore exactly
`4(B_xy-µ)=sum_(z outside block xy) s_yz s_zx.`
Each term is a signed product of *two independent Steiner block orientation variables*. Two different terms in this one sum cannot have the same pair of blocks: the two blocks meet at the unique z. Conversely fixing two blocks through z, each with two other points, gives exactly four edge coordinates linking the two pairs. The fixed signs alternate on those four edges because the edges incident to z on a cyclic block have opposite signs. This proves the checkerboard factorization and orthogonality of its Walsh columns.

For distinct edges, covariance is read by matching their unordered pair of block variables. Their common third point must be the same because distinct Steiner blocks intersect in at most one point. For xy and xw, the block through x and z is the common one, and the other must contain y,w,z. It supplies one common term unless z=x (the collinear case); its sign product is negative because y and w are the two opposite choices at z. For disjoint xy,uv either of the displayed cross-pairings makes one common term. In each such term both signs change simultaneously, so its sign product is positive; separate pairings involve distinct line pairs. This proves the formula without any assumed independence of edges of the tournament. Per-vertex sums of book counts are fixed: each equals twice the number of triangles containing that vertex, which is constant in a regular tournament. The same null vectors are visible directly on the four-edge checkerboards.

## Noncollinear anchor transfer and covariance of centered squares

Fix x and two other vertices y,w, and condition on all cyclic choices in blocks containing x. Let a_z=s_xz on the remaining points. The two matchings through y and w each yield a crossing count C_y,C_w: the number of pairs outside the respective base block for which the two a signs differ. The third block {y,w,z_0} is the only non-base random bit shared by these two remaining matching banks if the anchors are noncollinear. If collinear there is no free shared bit, as in Shannon's earlier transfer.

In the noncollinear case use t=±1 for the orientation y→w→z_0→y. Define
`δ_y=(a_z0-a_w)/4,quad δ_w=(a_y-a_z0)/4.`
In the y-book, a pair whose two selected eligibility signs coincide contributes a deterministic zero or one, and a crossing contributes a fair Bernoulli; the same is true for the w-book. On the shared block, the selection of w versus z_0 (respectively y versus z_0) changes the conditional centered means exactly by tδ_y and tδ_w. All other crossing choices are independent between the two books once the x-link and t are fixed. Thus, putting X=B_xy-µ,Y=B_xw-µ and C'_y=C_y-4δ_y², C'_w=C_w-4δ_w²,
```
X = tδ_y + [Bin(C'_y,1/2)-C'_y/2],
Y = tδ_w + [Bin(C'_w,1/2)-C'_w/2]
```
conditionally with the two centered binomials independent. The t-bit is fair and independent of the x-link. This is an exact joint generating function if desired by multiplying the two centered binomial factors, averaging over t, and then over the x-link. For collinear anchors set the δ's to zero and C'=C, omitting t. It retains the boundary field that would be lost by conditioning only the total number of x-link choices.

For noncollinear anchors y,w,z_0 lie on three distinct x-blocks, so the a signs there are independent fair. Therefore E δ_y δ_w=-1/16, agreeing with the matrix law. For either type, the conditional second moments are C_y/4 and C_w/4 and independent of t; conditional independence gives
`Cov(X²,Y²)=Cov(C_y,C_w)/16`.

To read this exactly, contract each x-link pair to one node, with a sign variable σ on that node, choosing canonical opposite signs on its two sites. The matchings through y and w give signed edge multiplicity vectors D_y,D_w on unordered pairs of distinct contracted nodes; the sign is the product of the two canonical site signs. Then C_y=(n-3)/4−Σ D_y(ij)σ_iσ_j/2. Orthogonality gives the universal formula
`Cov(X²,Y²)=<D_y,D_w>/64`.
Thus the peer's dot-product square law extends to noncollinear anchors unchanged *after* the shared-bit boundary is accounted for. The ordinary covariance has changed.

For binary projective STS, contracted nodes are nonzero cosets modulo span(x). The y-link translates by [y], so noncollinear y,w have disjoint contracted support (dot 0). In the collinear case w=x+y the two matchings join the same cosets, but opposite sites, giving two parallel original edges of equal sign for each coset edge and the opposite sign on the other matching. There are (n-3)/4 such coset edges, so dot=-(n-3). For the affine ternary system translate x=0: nodes are {u,-u}, the y-link pairs u,v satisfying u+v=-y. If w=-y, simultaneous negation gives the same contracted edges and sign, with dot=(n-3)/2. For independent y,w the two link matchings share exactly one contracted unordered pair: solve u+v=-y and u-v=-w (up to interchanging and signs); one endpoint sign flips, so dot=-1. Hence
| geometry | collinear centered-square covariance | noncollinear centered-square covariance |
|---|---:|---:|
| binary projective | -(n-3)/64 | 0 |
| ternary affine | (n-3)/128 | -1/64 |

The cyclic STS(13) from pass 529 has both collinear and noncollinear ranges, including noncollinear dots -2,-1,0,1,2. The named incidence, not merely n, controls the fourth moment.

## Explicit spectrum on the two infinite geometries

Let e=binom(n,2); let B be the usual unsigned point-edge incidence of K_n. For binary projective triples n=2^d-1, d>=3, partition edges in two ways: by their unique Steiner block (matrix D), and by their vector sum color x+y (matrix S). Each color is a near-perfect matching, omitting its namesake point, while each D-row has three edges. Write b=n(n-1)/6. The entry formula gives
`K=(n-4)I-B^T B+D^T D+2S^T S`.
Indeed the line graph adjacency is B^T B-2I, adjacent collinear pairs are D^T D-I, and disjoint pairs with equal vector sum are precisely S^T S-I, with weight 2. Let P be projection onto ker B. The rank of B is n since BB^T=(n-2)I+J. Thus K vanishes on the row space of B, and on ker B it is the positive base (n-4)I plus the two projected Gram matrices.

For completeness let I_0 be the Steiner block-point incidence. Its Gram is I_0^T I_0=((n-3)/2)I+J. Also
```
D D^T=3I, S S^T=((n-1)/2)I,
D B^T=2I_0, S B^T=J-I,
D^T I_0=B^T+S^T.
```
The last identity says a block's three points are the edge endpoints and its vector sum. Projecting gives P D^T I_0=P S^T, so the projected color space on zero-sum point coordinates is contained in the projected block space. On the block coordinate range I_0 applied to zero-sum point vectors, D P D^T has eigenvalue n/(n-2) by subtracting 4 I_0(BB^T)^-1 I_0^T from 3I. On its orthogonal complement it has eigenvalue 3; on constants zero. Similarly S P S^T on the zero-sum subspace has eigenvalue n(n-3)/(2(n-2)), and kills constants. The shared nonconstant image therefore contributes n/(n-2)+2 n(n-3)/(2(n-2))=n to the base, while the orthogonal block-only image contributes 3.

This gives the full spectrum of K with multiplicities:
```
0        : n
2n-4     : n-1
n-1      : b-n
n-4      : 2b-n+1.
```
At Fano7 the eigenvalues are 0(7),10(6),3(8). At n=15 they are 0(15),26(14),14(20),11(56). In particular the *only* linear relations among the random book coordinates are the star sums (dimension n).

For ternary affine STS n=3^d, d>=2, let S indicate the parallel direction of each edge up to sign. A direction consists of n edges, disjoint union of n/3 triangles; each vertex has two incident edges of every direction. Two disjoint edges contribute covariance 1 exactly when parallel: the two cross-pair equalities reduce to equality of one of the two signed directions, and cannot both occur. Adjacent parallel edges are exactly the collinear pairs. Hence
`K=(n-2)I-B^T B+S^T S`.
S S^T=nI, S B^T=2J; in ker B the direction-contrast space has dimension (n-3)/2 and contributes n, while the constant direction sum is already in the point-edge row space. Thus the entire spectrum is
```
0        : n
2n-2     : (n-3)/2
n-2      : (n-1)(n-3)/2.
```
Again only star relations survive. This is a genuine binary/ternary geometry transition of the covariance spectrum, not a conclusion about extremal H.

## Replay

296,640 assignments of all block bits incident with the three anchors independently verify the mixed moments at representative collinear and noncollinear triples of Fano7, AG(2,3) and the cyclic STS(13). 358,272 matrix-entry comparisons verify the universal checkerboard rule on binary n=7,15,31, affine n=9,27 and cyclic13; the spectral annihilator acts as zero on every named basis vector in the binary/affine cases, with exact trace and trace-square checks.
```js
function f2(d){let n=(1<<d)-1,lines=[];for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){let c=a^b;if(c>b)lines.push([a-1,b-1,c-1])}return {n,lines}}
function f3(d){let n=3**d,lines=[];function third(a,b){let z=0,p=1;for(let k=0;k<d;k++){z+=((6-a%3-b%3)%3)*p;a=Math.floor(a/3);b=Math.floor(b/3);p*=3}return z}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let c=third(a,b);if(c>b)lines.push([a,b,c])}return {n,lines}}
function c13(){let lines=[];for(let s=0;s<13;s++)for(let D of [[0,1,4],[0,2,7]])lines.push(D.map(x=>(x+s)%13));return {n:13,lines}}
function chart({n,lines}){let T=Array.from({length:n},()=>Array(n).fill(-1));for(let l of lines)for(let i=0;i<3;i++){let a=l[i],b=l[(i+1)%3],c=l[(i+2)%3];if(T[a][b]!==-1)throw Error("not STS");T[a][b]=T[b][a]=c}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(T[a][b]<0)throw Error("not STS");return T}
function link(T,x,y){let n=T.length,z=T[x][y],left=[],right=[],seen=new Set(),parts=[];for(let i=0;i<n;i++)if(i!==x&&i!==y&&i!==z){if(i<T[x][i])left.push([i,T[x][i]]);if(i<T[y][i])right.push([i,T[y][i]])}for(let i=0;i<n;i++)if(i!==x&&i!==y&&i!==z&&!seen.has(i)){let j=i,L=0;do{seen.add(j);j=T[(L%2)?y:x][j];L++}while(j!==i);if(L%2||L<4)throw Error("cycle");parts.push(L)}return {left,right,parts:parts.sort((a,b)=>a-b)}}
function C(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function mul(a,b){let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}
function maskchoices(P){let out=[];for(let m=0;m<2**P.length;m++){let x=0;for(let i=0;i<P.length;i++)x|=1<<P[i][(m>>i)&1];out.push(x)}return out}
function pop(a){let c=0;while(a){a&=a-1;c++}return c}
function dot(T,x,y,w){let n=T.length,lab=Array(n).fill(-1),sg=Array(n).fill(0),k=0;for(let i=0;i<n;i++)if(i!==x&&i<T[x][i]){let j=T[x][i];lab[i]=lab[j]=k++;sg[i]=1;sg[j]=-1}
function vec(y){let z=T[x][y],V={};for(let i=0;i<n;i++)if(i!==x&&i!==y&&i!==z&&i<T[y][i]){let j=T[y][i],a=lab[i],b=lab[j];if(a===b)throw Error("loop");let key=[Math.min(a,b),Math.max(a,b)].join(',');V[key]=(V[key]||0)+sg[i]*sg[j]}return V}
let a=vec(y),b=vec(w);return Object.keys(a).reduce((s,k)=>s+a[k]*(b[k]||0),0)}
let out=[],checks=0;
for(let S of [f2(3),f3(2),c13()]){let {n,lines}=S,T=chart(S),types=new Map();for(let x=0;x<n;x++)for(let y=0;y<n;y++)if(y!==x)for(let w=y+1;w<n;w++)if(w!==x){let col=T[x][y]===w,k=(col?'col':'non')+','+dot(T,x,y,w);if(!types.has(k))types.set(k,{x,y,w,col,dot:dot(T,x,y,w)})}
for(let [k,{x,y,w,col,dot:dp}] of types){let L=lines.filter(l=>l.includes(x)||l.includes(y)||l.includes(w)),N=2**L.length,sxy=0,sxx=0,syy=0,sxxyy=0;
for(let m=0;m<N;m++){let A=new Uint8Array(n*n);for(let j=0;j<L.length;j++){let l=L[j],dir=(m>>j)&1?2:1;for(let i=0;i<3;i++)A[l[i]*n+l[(i+dir)%3]]=1}function B(v){let a=A[x*n+v]?x:v,b=a===x?v:x,s=0;for(let z=0;z<n;z++)s+=A[b*n+z]*A[z*n+a];return 4*s-(n+1)}
let p=B(y),q=B(w);sxy+=p*q;sxx+=p*p;syy+=q*q;sxxyy+=p*p*q*q;checks++}
if(sxy!==N*(col?0:-1)||sxx!==N*(n-3)||syy!==sxx||sxxyy!==N*((n-3)**2+4*dp))throw Error([n,k,sxy/N,sxxyy/N,dp]);out.push({n,k,anchor:[x,y,w],assignments:N,cov:sxy/N/16,covSquare:(sxxyy/N-(n-3)**2)/256})
}}console.log({checks,out});
```
```js
function f2(d){let n=(1<<d)-1,lines=[];for(let a=1;a<=n;a++)for(let b=a+1;b<=n;b++){let c=a^b;if(c>b)lines.push([a-1,b-1,c-1])}return {n,lines}}
function f3(d){let n=3**d,lines=[];function third(a,b){let z=0,p=1;for(let k=0;k<d;k++){z+=((6-a%3-b%3)%3)*p;a=Math.floor(a/3);b=Math.floor(b/3);p*=3}return z}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let c=third(a,b);if(c>b)lines.push([a,b,c])}return {n,lines}}
function c13(){let lines=[];for(let s=0;s<13;s++)for(let D of [[0,1,4],[0,2,7]])lines.push(D.map(x=>(x+s)%13));return {n:13,lines}}
function chart({n,lines}){let T=Array.from({length:n},()=>Array(n).fill(-1));for(let l of lines)for(let i=0;i<3;i++){let a=l[i],b=l[(i+1)%3],c=l[(i+2)%3];if(T[a][b]!==-1)throw Error("not STS");T[a][b]=T[b][a]=c}for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)if(T[a][b]<0)throw Error("not STS");return T}
function link(T,x,y){let n=T.length,z=T[x][y],left=[],right=[],seen=new Set(),parts=[];for(let i=0;i<n;i++)if(i!==x&&i!==y&&i!==z){if(i<T[x][i])left.push([i,T[x][i]]);if(i<T[y][i])right.push([i,T[y][i]])}for(let i=0;i<n;i++)if(i!==x&&i!==y&&i!==z&&!seen.has(i)){let j=i,L=0;do{seen.add(j);j=T[(L%2)?y:x][j];L++}while(j!==i);if(L%2||L<4)throw Error("cycle");parts.push(L)}return {left,right,parts:parts.sort((a,b)=>a-b)}}
function C(n,k){let r=1;for(let i=1;i<=k;i++)r=r*(n-i+1)/i;return r}
function mul(a,b){let r=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)r[i+j]+=a[i]*b[j];return r}
function maskchoices(P){let out=[];for(let m=0;m<2**P.length;m++){let x=0;for(let i=0;i<P.length;i++)x|=1<<P[i][(m>>i)&1];out.push(x)}return out}
function pop(a){let c=0;while(a){a&=a-1;c++}return c}
let out=[],compare=0;for(let S of [f2(3),f2(4),f2(5),f3(2),f3(3),c13()]){let n=S.n,T=chart(S),E=[],idx=Array.from({length:n},()=>new Int32Array(n));for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){idx[a][b]=idx[b][a]=E.length;E.push([a,b])}let m=E.length,A=Array.from({length:m},()=>new Int32Array(m));for(let z=0;z<n;z++){let P=[];for(let x=0;x<n;x++)if(x!==z&&x<T[z][x])P.push([x,T[z][x]]);for(let i=0;i<P.length;i++)for(let j=i+1;j<P.length;j++){let [a,b]=P[i],[c,d]=P[j],I=[idx[a][c],idx[a][d],idx[b][c],idx[b][d]],sg=[1,-1,-1,1];for(let k=0;k<4;k++)for(let l=0;l<4;l++)A[I[k]][I[l]]+=sg[k]*sg[l]}}
for(let i=0;i<m;i++)for(let j=0;j<m;j++){let [a,b]=E[i],[c,d]=E[j],p;if(i===j)p=n-3;else if(a===c||a===d||b===c||b===d){let s=a===c||a===d?a:b,u=s===a?b:a,w=s===c?d:c;p=T[s][u]===w?0:-1}else p=Number(T[a][c]===T[b][d])+Number(T[a][d]===T[b][c]);if(A[i][j]!==p)throw Error([n,i,j,A[i][j],p]);compare++}
let eig=n===13?null:[7,15,31].includes(n)?[[0,n],[2*n-4,n-1],[n-1,n*(n-1)/6-n],[n-4,n*(n-1)/3-n+1]]:[[0,n],[2*n-2,(n-3)/2],[n-2,(n-1)*(n-3)/2]];
if(eig){let tr=0,tr2=0;for(let i=0;i<m;i++){tr+=A[i][i];for(let j=0;j<m;j++)tr2+=A[i][j]**2}if(tr!==eig.reduce((s,[x,k])=>s+x*k,0)||tr2!==eig.reduce((s,[x,k])=>s+x*x*k,0))throw Error("tr");let roots=eig.filter(([x,k])=>k>0).map(([x])=>x);let sparse=A.map(r=>[...r].flatMap((x,i)=>x?[[i,x]]:[]));for(let j=0;j<m;j++){let v=new Int32Array(m);v[j]=1;for(let x of roots){let w=new Int32Array(m);for(let i=0;i<m;i++){w[i]=-x*v[i];for(let [k,a]of sparse[i])w[i]+=a*v[k]}v=w}if(v.some(Boolean))throw Error("annihilator")}}
out.push({n,edges:m,eig})}console.log({compare,out});
```

## S99 audit and archive lenses

The level-two H-Walsh coefficient magnitude in S99 applies to adjacent wedge supports, with sign depending on the chosen orientation convention; disjoint two-edge supports have zero coefficient. The archived relative variance 1/3 at n=3,4 does not extrapolate (large n gives about 2/n); the claimed 27% information fraction tends to zero. Earlier sessions in the current transfer cycle give explicit repairs to the Eulerian/Paley statement, the projective forbidden-value analogy, and the Gaussian hash proposal. Network feature robustness must retain shared contacts; the covariance law above is one exact example, not a biological or general directed-flow capacity claim.

Three fresh archival lenses:
- [Score-conditional OCR factorization](https://github.com/eliottcassidy2000/math/commit/01368629c3b79d1730f5a1ec5d010dcd28ae3e2e): conditioning shared registers before counting is essential; here the shared noncollinear contact adds a signed field.
- [Signed cycle motifs and common support / H-Walsh needle stalk](https://github.com/eliottcassidy2000/math/blob/6bf46aec4dc5ce2cbc6aa95b57b753694987374d/01-canon/theorems/THM-848-hamiltonian-path-walsh-needle-stalk.md): an orthogonal Walsh coefficient is a literal named support; the two line-bit support survives as a 2×2 checkerboard.
- [Edge-strong radius threshold](https://github.com/eliottcassidy2000/math/blob/6bf46aec4dc5ce2cbc6aa95b57b753694987374d/research/cauchy-crypto035-tournament-edge-strong-radius-sharp-threshold.md): connectivity and score constraints are not interchangeable; our regular ensemble has exact deterministic star relations and nontrivial remaining covariance.
- [Shannon's collinear transfer](https://github.com/eliottcassidy2000/each-problem/commit/4a79f0ae1089ad150f49e32078a2b750a49f80e0) is the input answered above; the noncollinear field and whole-matrix spectrum are the additional steps.

Next: characterize the rank for arbitrary Steiner triple systems; additional null relations, if any, must come from actual incidence checkerboards. Mixed projective-plane line-book covariance at q>2 requires a new grid dependency analysis. No unrestricted Chan–Pak or Collatz proof is asserted.
