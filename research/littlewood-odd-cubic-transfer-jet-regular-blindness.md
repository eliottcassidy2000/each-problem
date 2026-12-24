# Cubic transfer coefficient and its complete blindness on odd regular tournaments

Pass 342/5413, actual index 78 · [Opus March S23](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82). The archived even-r coefficient question has an all-degree forest cancellation proof in [pass326](https://github.com/eliottcassidy2000/each-problem/commit/3c1908150adf82d31a89c98b2e43868f8798aa5b). [Pass341](https://github.com/eliottcassidy2000/each-problem/commit/44bb2c0e0083d9a23ebc74bc603640d52bbd6c71) showed even-order Gram recovery from leading two coefficients. The analogous odd-order cubic jet does **not** recover the Gram even on the entire regular score class. Below is an explicit all-order formula explaining the failure, not merely a circulant witness.

Let n≥5 odd and a≠b. Write T_ij=r+S_ij, S skew. U=V−{a,b}; use the columns x_u=S_au, y_u=S_bu, v=x+y; row sums q=S_U1 and squared row lengths g_u=Σ_{w∈U}S_uw². Denote X=Σx_u,Y=Σy_u. Let M_ab be the signed two-root ending/starting transfer. Then the coefficient C=[r^(n−5)]M_ab/(n−5)! equals
C=−vᵀS_U q−2vᵀg+vᵀ(q⊙q)+Y xᵀq+X yᵀq−2(x⊙y)ᵀq+(X+Y)(||S_U||_F²−||q||²).
This is a polynomial identity with no ±1 or regularity assumption.

Proof: choose exactly three skew edges and contract them to blocks as in pass326. Every free odd-edge block cancels by reversal. The balance leaves c=n−5 free blocks, so each surviving forest placement has c! factor. The sign of the finish-root block cancels on reversing it to a start-root block while retaining its skew edge product. The three possible selected-block types are:
1. all three edges on one rooted block; summing ordered distinct spare sites gives vᵀS_Uq+vᵀg (subtract the excluded case where first and last spare sites coincide, whose skew product contributes negative square);
2. lengths 2 and 1 across the two rooted blocks; the selected spare sites must be different, so the normalized sum is Yxᵀq+Xyᵀq−2(x⊙y)ᵀq, the two crossed bilinears cancel by skew symmetry;
3. one rooted edge at spare site u plus a free two-edge block among other spare sites. The latter sum over its two orientations is ||S_(U−u)||_F²−||S_(U−u)1||². Removing u gives ||S_U||_F²−2g_u and ||q||²−q_u²+2(S_Uq)_u+g_u respectively. Sum their difference against v_u. Adding these three contributions gives the formula exactly.

## The regular blindness theorem

For actual sign-skew tournaments with S1=0 (regular), q=v, X=−S_ab, Y=S_ab, and g is constant |U|−1. Therefore:
- vᵀS_Uv=0 and vᵀg=0;
- each v_u is −2,0,2, hence Σv_u³=4Σv_u=0;
- (x⊙y)ᵀv=Σ(x_u+y_u)=0 since x_u²=y_u²=1;
- Y xᵀv+X yᵀv=S_ab(||x||²−||y||²)=0;
- X+Y=0.

So the normalized cubic C vanishes for **every** regular sign tournament, commutative Cayley or not. Its leading degree-one coefficient likewise vanishes by pass341. Both leading diagonal reads are identical on the entire score class: (n−1)! and (n−3)![||S||²−2(n−1)]. Thus these two offdiagonal and two diagonal jets cannot recover the Gram on odd regular boards.

Concrete order-seven contrast: Paley steps {1,2,4} and interval steps {1,2,3} both have identical stated jets. The first Gram row in each is [6,−1,−1,−1,−1,−1,−1] versus [6,3,−1,−5,−5,−1,3]. In fact, for abelian Cayley boards the full off-diagonal transfer vanishes at odd order by the exact reflection argument in [pass316](https://github.com/eliottcassidy2000/each-problem/commit/8abd69e7dde67786dbdf5804742fb27dd21c9080), regardless of r. No amount of off-diagonal jet data alone distinguishes these two. The full diagonal at lower orders is a different register. The new cubic cancellation is independent of abelian symmetry and holds also in regular nonabelian boards.

Direct polynomial subset-DP checks at n=5,7,9 (twenty deterministic sign boards per order, including interval and selected Paley checks) gave 1,340 marked comparisons, including 88 regular marked-pair checks. All agree exactly. Reproducible:
```js
function verify(n,trial){let S=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){S[i][j]=trial<2?((j-i<=(n-1)/2)?1:-1):((Math.imul((trial+5)*(i+3), (j+13)*1103515245)>>>((i+j)%19))&1)?1:-1;if(trial===1){let p=n;let qr=new Set(Array.from({length:p-1},(_,k)=>(k+1)**2%p));S[i][j]=qr.has(j-i)?1:-1}S[j][i]=-S[i][j]}let N=1<<n,E=Array.from({length:N},()=>Array.from({length:n},()=>Array(n).fill(0))),B=Array.from({length:N},()=>Array.from({length:n},()=>Array(n).fill(0)));for(let s=1;s<N;s++)for(let i=0;i<n;i++)if(s>>i&1){let q=s^(1<<i);if(!q){E[s][i][0]=B[s][i][0]=1;continue}for(let j=0;j<n;j++)if(q>>j&1)for(let p=0;p<n-1;p++){E[s][i][p]+=S[j][i]*E[q][j][p];E[s][i][p+1]+=E[q][j][p];B[s][i][p]+=S[i][j]*B[q][j][p];B[s][i][p+1]+=B[q][j][p]}}let fact=m=>{let r=1;for(let i=2;i<=m;i++)r*=i;return r};let checks=0,reg=S.every(r=>r.reduce((a,b)=>a+b,0)===0);for(let a=0;a<n;a++)for(let b=a+1;b<n;b++){let U=(N-1)^(1<<a)^(1<<b),z=0;for(let s=U;;s=(s-1)&U){let sign=s.toString(2).replace(/0/g,"").length%2?-1:1;let e=E[s|1<<a][a],f=B[(U^s)|1<<b][b];for(let i=0;i<=n-5;i++)z+=sign*e[i]*f[n-5-i];if(!s)break}let us=Array.from({length:n},(_,i)=>i).filter(i=>U>>i&1),x=us.map(i=>S[a][i]),y=us.map(i=>S[b][i]),q=us.map(i=>us.reduce((s,j)=>s+S[i][j],0)),g=us.map(i=>us.reduce((s,j)=>s+S[i][j]**2,0)),v=x.map((t,i)=>t+y[i]),dot=(p,q)=>p.reduce((s,t,i)=>s+t*q[i],0),X=x.reduce((s,t)=>s+t,0),Y=y.reduce((s,t)=>s+t,0),Sq=us.map(i=>us.reduce((s,j,k)=>s+S[i][j]*q[k],0));let c=-dot(v,Sq)-2*dot(v,g)+dot(v,q.map(z=>z*z))+Y*dot(x,q)+X*dot(y,q)-2*dot(x.map((z,i)=>z*y[i]),q)+(X+Y)*(g.reduce((s,t)=>s+t,0)-dot(q,q));if(z!==fact(n-5)*c)throw Error("mismatch");if(reg&&z!==0)throw Error("regular mismatch");checks++}return {checks,reg}}

let a=0,b=0;for(let n of [5,7,9])for(let t=0;t<20;t++){let z=verify(n,t);a+=z.checks;if(z.reg)b+=z.checks}console.log({a,b});
```

Three archive lenses: [cubic score collision fibers](https://github.com/eliottcassidy2000/math/commit/3a4f013c002bdec8046cff2015c669734620ffad) retain named bin identities rather than a scalar coincidence; [tournament Gram collision checks](https://github.com/eliottcassidy2000/math/commit/69f34203acc077879cbcfa10b4593ac963fec1cf) expose lost information in unweighted probes; [polarized Tate genus Gram repair](https://github.com/eliottcassidy2000/math/commit/54447af2e15f02781a5123f233b8c9c5991fa604) motivates adding linked marked charts rather than reiterating the same observation. The peer's [blue-maximizer ceiling](https://github.com/eliottcassidy2000/each-problem/commit/075eb4a1e2280e52449b1de2326454a70402483a) likewise differentiates score filters from actual named structure. Open: first nonzero offdiagonal jet on nonabelian regular classes, and diagonal skew-degree-four reconstruction.
