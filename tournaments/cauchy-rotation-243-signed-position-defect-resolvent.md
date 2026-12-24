# March5 S8 signed-position correction: exact reciprocal resolvent and non-tournament defect

2026-12-24 · Cauchy rotation 243/5413. Source [S8 error audit](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d) and [even–odd split lemma](https://github.com/eliottcassidy2000/math/blob/07c506440b9c28811ba7d2f4b4dc690181c5220d/03-artifacts/drafts/even-odd-split-lemma.md). The historical claim of equivalence to OCF was explicitly corrected; here prove the signed-position identity directly and quantify its failure outside complementary weighted tournaments.

Work in squarefree vertex series ring R, X=diag(x_i), x_i²=0. For weighted zero-diagonal base A, define P(X)=(I−XA)^−1X, Q(X)=P(−X)=−(I+XA)^−1X. These are actual directed simple path series (the signs of Q mark the number of vertices). Let B have off-diagonal A+A^T and arbitrary diagonal. Then
**Q + P^T = −Q B P^T.**
Proof: I−XA^T=(I+XD)(I+XA)−XB where D=diag(B) and XDX=0. Invert and multiply X, using (I+XD)^−1X=X. Hence P^T=−(I+QB)^−1 Q; rearrange. No OCF used.

Fix a vector u of nonzero start/end weights. Write E=B−uu^T (diagonal immaterial), F_−=1+u^TQu, F_+=1+u^TPu. For contact c define L_c(−X)=1+u^TQc and R_v(X)=1+v^TPu. Let η_v=u^TQ E P^T v. Multiplying the reciprocal identity on left by u^T gives u^TQ=−F_−u^TP^T−u^TQ E P^T, so F_-F_+=1−η_u. Therefore
**L_c(−X)=F_− R_(u−c)(X)+η_(u−c).**
Subtracting two contact products yields exact defect identity:
L_c(−X)R_(u−d)−L_d(−X)R_(u−c)
=η_(u−c)R_(u−d)−η_(u−d)R_(u−c).
This applies coefficient by coefficient on every selected subset. For tournament weights u=1, E offdiag0 hence η0. Take c incoming contacts to j, d incoming contacts to i; the complementary outgoing contacts are u−c and u−d. The full squarefree coefficient is precisely old alternating preceding-size Δ(S,R) sum (up to the stated orientation convention), hence vanishes at every order. This is a direct rank-one reciprocity, not equivalence to full OCF.

**Converse characterization.** If this signed-position product identity is required on every subset and all contact choices, then E offdiagonal=0. Indeed set u−d=0 and u−c=v a coordinate unit: right becomes η_v. Its coefficient at x_i x_j is −E_ij(u_i v_j+u_j v_i), so varying v and nonzero u_i detects each off-diagonal deviation. For binary digraphs and u=1 these witnesses use only 0/1 contacts. Thus two-site defect probes are a complete certificate of the pair-complement relation when testing all subboards. Testing only one full-order alternating sum is not asserted to be complete. The exact defect is a bilinear sandwich through the actual path series, not an approximation from symmetric error counts.

**Exact controls.** 250 weighted boards of n2..6, half respecting A+A^T=u u^T off-diagonal and half arbitrary. 6200 squarefree coefficients checked for both factorizations, all pass. Replay:
```javascript
let seed=1234;function rnd(n){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return(seed>>>0)%n}let ct=0;
for(let n=2;n<=6;n++)for(let t=0;t<50;t++){let M=1<<n,u=Array.from({length:n},()=>BigInt(1+rnd(3))),A=Array.from({length:n},()=>Array(n).fill(0n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){if(t%2){A[i][j]=BigInt(rnd(Number(u[i]*u[j])+1));A[j][i]=u[i]*u[j]-A[i][j]}else {A[i][j]=BigInt(rnd(5));A[j][i]=BigInt(rnd(5))}}
let E=A.map((r,i)=>r.map((x,j)=>i===j?0n:x+A[j][i]-u[i]*u[j])),R=Array.from({length:M},()=>Array.from({length:n},()=>Array(n).fill(0n))),sgn=Array.from({length:M},(_,i)=>i.toString(2).replace(/0/g,"").length%2?-1n:1n);
function dfs(S,a,b,z){R[S][a][b]+=z;for(let j=0;j<n;j++)if(!(S>>j&1)&&A[b][j])dfs(S|1<<j,a,j,z*A[b][j])}for(let i=0;i<n;i++)dfs(1<<i,i,i,1n);
let v=Array.from({length:n},()=>BigInt(rnd(4))),w=Array.from({length:n},()=>BigInt(rnd(4))),c=u.map((x,i)=>x-v[i]),d=u.map((x,i)=>x-w[i]);
function inner(a,b,minus){let r=Array(M).fill(0n);for(let S=1;S<M;S++)for(let i=0;i<n;i++)for(let j=0;j<n;j++)r[S]+=a[i]*R[S][i][j]*b[j]*(minus?sgn[S]:1n);r[0]=1n;return r}
function mul(a,b){let C=Array(M).fill(0n);for(let S=0;S<M;S++)for(let T=S;;T=(T-1)&S){C[S]+=a[T]*b[S^T];if(!T)break}return C}
function eta(v){let P=Array.from({length:n},(_,j)=>R.map((r,S)=>u.reduce((z,x,i)=>z+x*r[i][j],0n)*sgn[S])),Q=Array.from({length:n},(_,j)=>R.map(r=>v.reduce((z,x,i)=>z+x*r[i][j],0n))),a=Array(M).fill(0n);for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(E[i][j]){let z=mul(P[i],Q[j]);for(let S=0;S<M;S++)a[S]+=E[i][j]*z[S]}return a}
let Lv=inner(u,c,true),Lw=inner(u,d,true),Rv=inner(v,u,false),Rw=inner(w,u,false),Fminus=inner(u,u,true),eV=eta(v),eW=eta(w),left=mul(Lv,Rw),right=mul(Lw,Rv),e1=mul(eV,Rw),e2=mul(eW,Rv),test=mul(Fminus,Rv);
for(let S=0;S<M;S++){if(Lv[S]!==test[S]+eV[S]||left[S]-right[S]!==e1[S]-e2[S])throw Error("mismatch");if(t%2&&left[S]!==right[S])throw Error("rank");ct++;}}console.log(ct)
```

Three archive roots: [S8 audit and false equivalence correction](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d), [marked-resolvent tower OCF](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4900-gate-and-doubling-in-the-marked-resolvent-golden-towers-and-tower-ocf.md), [November digraph completion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/digraph_matrix_boundary_20261110/completion/PROOFS.md). KPS contextual observer factorial loss similarly distinguishes actual observable from full jet; here the exact signed-position observable is rank-one reciprocity, with explicit error outside the symmetric-sum law. No Chan–Pak/absolute shtuka resolution.
