# Transfer 402 — Cyclotomic sieve and a strict failure of complex-read monotonicity

Source [KPS S27b](https://github.com/eliottcassidy2000/math/commit/34404b0ebd644ea9ada40decd39066954fa54c3b). The archive asks for higher roots of unity and suggests |W(i/2)| may be monotone with H. Both directions can be tested without numerical root finding.

Let P_T(R)=2^(n-1)W_T(R/2)=sum_{perms} product of (R+/-1) on successive edges. It is an integer polynomial of degree n-1, leading coefficient n! and parity n-1. If a primitive m-th root of unity is a zero, the monic cyclotomic polynomial Phi_m divides P_T over Z. For odd m>=3, parity forces both Phi_m and Phi_(2m) to divide it, so 2phi(m)<=n-1. For m=p^j or 2p^j with odd p, either factor forces p|H because P_T(1)=2^(n-1)H and Phi_(p^j)(1)=p. Higher multiplicity forces the corresponding higher power dividing H. These exclusions are exact and require no floating tolerance. The cases m=1,2 are impossible since H>0.

For all m, phi(m)>=sqrt(m/2): each prime-power factor phi(p^e)^2/p^e=p^(e-2)(p-1)^2 is >=1 except p=2,e=1, where it is 1/2. Thus m<=2(n-1)^2 suffices for a complete cyclotomic divisibility bank.

## Census through order eight and the regular ninth-order bank

Use the 1,2,4,12,56,456,6880 isomorphism classes at orders 2..8 (deduplicate by exact canon). Compute P_T by signed-edge subset DP and divide by every monic Phi_m in the finite bound. Across this bank, the only roots of unity are order 4 at exactly one class each of n=3,5,7 with H=3,15,189. None at any even order through 8. All 85 rooted regular 9-cards have no cyclotomic roots of unity, not just no order-four roots. This is a finite census, not an all-order no-root conjecture.

## Same order, same regularity, strict monotonicity failure

For regular 9-boards obtained by unique balancing extension of eight-site masks:
- mask 17388001: H=3333, W(i/2)=354;
- mask 17379938: H=3281, W(i/2)=350.
Thus the larger H has strictly LARGER absolute complex read, even inside the regular class. Further the mask 17110116 attains H=3357 and W=342, but five other rooted cards at H=3303 tie the value 342 (e.g. mask 17142114). So the archived minimum-at-maximizer observation is nonunique already among regular cards. This does not disprove a weaker statistical correlation.

## Exact replay
Generate order n+1 classes by adjoining one vertex to every order n canonical class in all 2^n contact patterns, then canonicalize. This covers every board by deleting a vertex. The previous census supplied the order-seven/eight class masks; the algorithm below reproduces the bank if desired. For the order-nine regular scan just select the near-regular order-eight masks and add their unique balancing vertex. W uses half-integer values exactly representable in binary at these orders; scaling to P converts every coefficient to a safe integer.
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function key(A){let n=A.length,score=A.map(r=>r.reduce((s,x)=>s+x,0)),groups=[...new Set(score)].sort((a,b)=>a-b).map(s=>perms(score.map((x,i)=>x===s?i:-1).filter(i=>i>=0)));let ps=[[]];for(let group of groups)ps=ps.flatMap(p=>group.map(q=>p.concat(q)));let min=Infinity;for(let p of ps){let x=0,b=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){x+=b*A[p[i]][p[j]];b*=2}min=Math.min(min,x)}return min}
function decode(n,m){let A=Array.from({length:n},()=>new Uint8Array(n)),b=0;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){A[i][j]=m>>b++&1;A[j][i]=1-A[i][j]}return A}
function H(A){let n=A.length,N=1<<n,d=new Float64Array(N*n);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++){let x=d[m*n+i];if(!x)continue;for(let j=0;j<n;j++)if(!(m>>j&1)&&A[i][j])d[(m|1<<j)*n+j]+=x}let h=0;for(let i=0;i<n;i++)h+=d[(N-1)*n+i];return h}
function W(A){let n=A.length,N=1<<n,dp=new Float64Array(N*n*n);let idx=(m,v,k)=>(m*n+v)*n+k;for(let i=0;i<n;i++)dp[idx(1<<i,i,0)]=1;for(let m=1;m<N;m++)for(let v=0;v<n;v++)if(m>>v&1)for(let k=0;k<n-1;k++){let x=dp[idx(m,v,k)];if(x)for(let j=0;j<n;j++)if(!(m>>j&1)){let a=m|1<<j;dp[idx(a,j,k)]+=x*(A[v][j]?0.5:-0.5);dp[idx(a,j,k+1)]+=x}}return Array.from({length:n},(_,k)=>A.reduce((z,_,v)=>z+dp[idx(N-1,v,k)],0))}
function wi(A){let n=A.length,N=1<<n,R=new Float64Array(N*n),I=new Float64Array(N*n);for(let j=0;j<n;j++)R[(1<<j)*n+j]=1;for(let s=1;s<N;s++)for(let j=0;j<n;j++){let x=R[s*n+j],y=I[s*n+j];if(x||y)for(let k=0;k<n;k++)if(!(s>>k&1)){let t=(s|1<<k)*n+k,a=A[j][k]?1:-1;R[t]+=a*x-y;I[t]+=x+a*y}}return [A.reduce((a,_,j)=>a+R[(N-1)*n+j],0)/2**(n-1),A.reduce((a,_,j)=>a+I[(N-1)*n+j],0)/2**(n-1)]}
function quotient(a,b){
 if(a.length<b.length)return null;
 a=a.slice();let q=Array(a.length-b.length+1).fill(0);
 for(let k=a.length-b.length;k>=0;k--){let v=a[k+b.length-1];q[k]=v;
 for(let j=0;j<b.length;j++)a[k+j]-=v*b[j]}
 return a.some(Boolean)?null:q;
}
let phis=[null];for(let m=1;m<=128;m++){
 let a=Array(m+1).fill(0);a[0]=-1;a[m]=1;
 for(let d=1;d<m;d++)if(m%d===0)a=quotient(a,phis[d]);phis.push(a)
}
function roots(A){let n=A.length,p=W(A).map((v,k)=>v*2**(n-1-k));return phis.flatMap((phi,m)=>m&&phi.length<=p.length&&quotient(p,phi)?[m]:[])}
let masks=[0];for(let n=2;n<=8;n++){
 let set=new Set();for(let m of masks){let A=decode(n-1,m);for(let x=0;x<1<<(n-1);x++){
 let B=A.map((r,i)=>[...r,(x>>i)&1]);B.push([...A.map((_,i)=>1-((x>>i)&1)),0]);set.add(key(B))
 }}
 masks=[...set];let out=[];for(let m of masks){let A=decode(n,m),r=roots(A);if(r.length)out.push([m,H(A),r])}
 console.log(n,masks.length,out)
}
let regular=[];for(let m of masks){let A=decode(8,m),s=A.map(r=>r.reduce((a,b)=>a+b,0));if(!s.every(x=>x===3||x===4))continue;
 let B=A.map((r,i)=>[...r,4-s[i]]);B.push([...s.map(x=>x-3),0]);regular.push([m,H(B),wi(B)[0],roots(B)])
}
console.log(regular.length,regular.filter(r=>r[3].length),regular.filter(r=>[17388001,17379938,17110116,17142114].includes(r[0])))
```

Archive lenses: [small-base carries and no-tile census](https://github.com/eliottcassidy2000/math/commit/1a99f7f17869cb90e098f0d9aa3674873730ce65), [simplex dimensions and score coboundary](https://github.com/eliottcassidy2000/math/commit/73d5bdb96568809cea6694b03496957a5bc4c09a), [three-gap disjunction](https://github.com/eliottcassidy2000/math/commit/dad215e6e0c0ea06d307c7b0544cf0d701b2d63e). These support a finite exact divisibility bank, a score-controlled comparison, and a distinction between a local favorable statistic and a global characterization. Peer [Parmenides's binary carry at fixed depth](https://github.com/eliottcassidy2000/each-problem/commit/b388e6ac0cd1dc3b20b467ebb50c3b7644ffd691) controls a different evaluation; here cyclotomic divisibility constrains H only for certain orders of the complex root. No general extremizer theorem.
