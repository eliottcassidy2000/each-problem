# Leading transfer jet exactly recovers scores and even-order skew Gram

Pass 341/5413, actual index 77 · [Opus March S22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62608) (pinned witness). The archived even-r conjecture was already closed by [pass326's Walsh forest proof](https://github.com/eliottcassidy2000/each-problem/commit/3c1908150adf82d31a89c98b2e43868f8798aa5b). This transfer uses it to compute the next exact coefficient and shows that a small leading jet recovers the entire skew Gram in even order, hence the adjacency spectrum via [pass340](https://github.com/eliottcassidy2000/each-problem/commit/79906fb51f5617c64f5ac7ef8cd0ceedafff4177). It does not claim nominal transfer is a scalar matrix function.

For a skew matrix S and offdiagonal arc weight T_ab=r+S_ab, let M_ab for distinct roots be the archive alternating split sum of ending path at a and starting path at b; define M_aa to be the signed positional Hamilton sum (the two paths share their root). Write d=S1, G=SSᵀ, g_a=G_aa, h=Sd=−G1. Frobenius norms are squared sums. All coefficients below are polynomial identities over characteristic zero (integral after clearing the explicit factorials).

## Leading-coefficient theorem

For n odd:
- [r^(n−3)] M_ab/(n−3)! = d_a+d_b, a≠b;
- [r^(n−1)] M_aa=(n−1)!;
- [r^(n−3)] M_aa/(n−3)! = ||S||_F²−2g_a−||d||²+2d_a².

For n even:
- [r^(n−2)] M_aa = 2(n−2)! d_a;
- [r^(n−2)] M_ab=(n−2)!, a≠b;
- [r^(n−4)] M_ab/(n−4)! = ||S||_F²−||d||²+d_a²+d_b²−2g_a−2g_b−h_a−h_b+d_a d_b+S_ab²−G_ab, a≠b.

For the last coefficient let U=V−{a,b}, x_u=S_au, y_u=S_bu, q=S_U1, X=Σ x_u and Y=Σ y_u. Select exactly two skew edges from a two-root path-cover expansion. The even-edge free-block cancellation leaves only these shapes:
1. both selected edges in one rooted block, contribution (x+y)ᵀq;
2. one selected edge in each rooted block, contribution XY−xᵀy;
3. a free two-edge path, contribution ||S_U||_F²−||q||².
The factorial of r-edge/free-block count is (n−4)!, by the balanced two-port forest argument; all signs above include the finish-root sign. Thus normalized sum is their sum. Substitute q=d_U+x+y and X=d_a−S_ab,Y=d_b+S_ab. The mixed terms involving S_ab cancel, leaving exactly the displayed formula. For a shared root in odd order take U=V−{a}, y=x, q=d_U+x (not d_U+2x because the root is physically one site), and X=Y=d_a. The same three shapes simplify to the displayed diagonal formula. Constant skew-degree zero gives the factorial by balanced placements. Skew-degree one leaves only one selected root edge, giving the odd off-diagonal and even diagonal coefficients. The shared-root version still has two distinct rooted paths and disjoint spare sets, so the same block ordering proof applies.

## Inversion for even actual tournaments

Set S=A−Aᵀ, i.e. offdiagonal signs ±1. This scaling makes the actual adjacency weight evaluation r=1 equal 2A, but the jet is computed symbolically. Then g_a=n−1=g, S_ab²=1 for a≠b. The leading diagonal coefficient reads d directly. Let C_ab be normalized next offdiagonal coefficient and subtract
W_ab=C_ab−(||S||²_F−||d||²−4g+1)−d_a²−d_b²−d_a d_b.
The preceding identity gives W_ab=q_a+q_b−G_ab with q=G1=−h. Summing over b≠a yields
Σ_{b≠a} W_ab=(n−3) q_a+||d||²+g,
because Σ q=||d||². Thus for even n≥4,
q_a=[Σ W_ab−||d||²−g]/(n−3),
G_ab=q_a+q_b−W_ab, G_aa=g.
Every entry of the entire skew Gram is recovered from the leading diagonal and next off-diagonal jet; no orientation choices or Gram matrix completion are involved.

Since G=−S², its spectrum determines the conjugate-paired skew spectrum, and uᵀG^j u determines all even marked skew moments (odd ones zero). Hence the characteristic polynomial of C=S+J=2A+I is determined: det(zI−S) comes from G and the rational resolvent uᵀ(zI−S)^−1u has its expansion at infinity fixed by these moments. This is the exact spectral split established in pass340. It does not claim the Gram recovers T, or that the spectrum reads M evaluated at r=1.

All five displayed coefficient laws were checked against direct polynomial endpoint subset DPs at each n=4,…,8, twelve deterministic boards per n: 2,052 coefficient comparisons.
```js
function verify(n,trial){let S=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){S[i][j]=((Math.imul((trial+5)*(i+3), (j+13)*1103515245)>>>((i+j)%19))&1)?1:-1;S[j][i]=-S[i][j]}let N=1<<n,E=Array.from({length:N},()=>Array.from({length:n},()=>Array(n).fill(0))),B=Array.from({length:N},()=>Array.from({length:n},()=>Array(n).fill(0)));for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let q=s^(1<<i);if(!q){E[s][i][0]=B[s][i][0]=1;continue}for(let j=0;j<n;j++)if(q>>j&1)for(let p=0;p<n-1;p++){E[s][i][p]+=S[j][i]*E[q][j][p];E[s][i][p+1]+=E[q][j][p];B[s][i][p]+=S[i][j]*B[q][j][p];B[s][i][p+1]+=B[q][j][p]}}let d=S.map(r=>r.reduce((a,b)=>a+b,0)),g=S.map(r=>r.reduce((a,b)=>a+b*b,0)),norm=g.reduce((a,b)=>a+b,0),dn=d.reduce((a,b)=>a+b*b,0),h=S.map(r=>r.reduce((a,b,i)=>a+b*d[i],0)),G=S.map(r=>S.map(q=>r.reduce((a,b,i)=>a+b*q[i],0))),fact=(m)=>{let r=1;for(let i=2;i<=m;i++)r*=i;return r};let checks=0;
for(let a=0;a<n;a++)for(let b=a;b<n;b++){let U=(N-1)^(1<<a);if(a!==b)U^=1<<b;let z=Array(n).fill(0);for(let s=U;;s=(s-1)&U){let sign=s.toString(2).replace(/0/g,"").length%2?-1:1;let e=E[s|1<<a][a],f=B[(U^s)|1<<b][b];for(let i=0;i<n;i++)for(let j=0;j+i<n;j++)z[i+j]+=sign*e[i]*f[j];if(!s)break}
if(n%2){if(a!==b){if(z[n-3]!==fact(n-3)*(d[a]+d[b]))throw Error("odd off");checks++}else{if(z[n-1]!==fact(n-1)||z[n-3]!==fact(n-3)*(norm-2*g[a]-dn+2*d[a]**2))throw Error("odd diag");checks+=2}}else{if(a===b){if(z[n-2]!==2*fact(n-2)*d[a])throw Error("even diag");checks++}else{let x=norm-dn+d[a]**2+d[b]**2-2*g[a]-2*g[b]-h[a]-h[b]+d[a]*d[b]+S[a][b]**2-G[a][b];if(z[n-4]!==fact(n-4)*x||z[n-2]!==fact(n-2))throw Error("even off");checks+=2}}}return checks}

let checks=0;
for(let n=4;n<=8;n++)for(let t=0;t<12;t++)checks+=verify(n,t);
console.log(checks);
```

Three archive lenses: [weighted binary Gram tomography](https://github.com/eliottcassidy2000/math/commit/863a412b4c1c1d9f8dc61afa79dea68381a721ad) suggests separating Gram recovery from full orientation; [Fermat Gram attachment fork](https://github.com/eliottcassidy2000/math/commit/4a513b5cfa86ccaa97d3238ed43d1d72dcd96506) tests which marks distinguish physical boards; [pair Green kernel](https://github.com/eliottcassidy2000/math/commit/4adadb5d5e3c8f95fd91f7e08bbf24d1f22d7035) retains the exact pair coordinate instead of its total. The peer's [marked owner-chart triangle-pair law](https://github.com/eliottcassidy2000/each-problem/commit/fff1017fae35c196c48691e25b5de60bf073ef7e) similarly distinguishes contributions sharing root labels from free components. Open: odd-order analogue using the skew-degree-three coefficient, and additional jet needed to separate actual cospectral Gram collisions.
