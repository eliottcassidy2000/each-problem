# Two-ended marked pressure: uniform first-return contraction at exponent 9/2

**Exact certificate.** For every odd target y, sum over all legal accelerated strict 7/4 first-return words w with gain G_w=3^m/2^K:
[
 \sum_w G_w^{9/2}<23/25.
]
For Principia's actual reciprocal debt price p(y), the entire inverse paid-return tree therefore has 9/2-power cost ≤(25/2)p(y)^{9/2}. This is an *unweighted row* bound with a small numerical constant, strengthening the earlier [11/2 certificate](https://github.com/eliottcassidy2000/each-problem/commit/e6a1562de132ed46cce0aafd21847995b1064d6f) and Ramanujan's fifth-moment prefix improvement. The weaker weighted finite-potential results at every s>1 and the sharp first-power integral obstruction remain distinct. No proof of Collatz is asserted.

## 1. Both ends of a first return

Write D_i=7i−4K_i. A word of length m is first paid if D_i>0 for 1≤i<m, D_m≤0. Every proper forward prefix is positive. Crucially every proper *reversed suffix* is strictly negative in the same debt convention: for its j steps, D_m−D_{m−j}<0 for j<m. Equivalently its cumulative reverse slack 4K_suffix−7j is positive at every intermediate step.

Fix z=16/25, s=9/2. Since K≥7m/4,
[
 G_w^s\le A^m z^K,\qquad A=3^s(2^{-s}/z)^{7/4}<13051/10000.
]
The bound on A follows by eighth powers. Let M_j be the all-word z-pressure maximum from the previous cyclic trit recurrence, P_j the maximum over legal length-j **forward-positive prefixes**, and S_j the maximum over legal length-j **reversed positive-slack suffixes**. All are measured on every residue mod 3^j. Each is an operator sup norm, so when concatenating disjoint constrained blocks their bounds multiply, irrespective of how the intermediate residues are correlated.

For m=14,…,24 split exactly at m−12, retaining both ends. This gives bound A^m P_{m−12} S_12. For m≥25 retain the first 13 and last 12 separated by an unrestricted middle. With B_j=A^jM_j, B_13<1, the entire tail m≥25 is at most
[
 A^{25}P_{13}S_{12}\left(1+\frac{\sum_{j=1}^{13}B_j}{1-B_{13}}\right).
]
There is no overcounted overlap in these factorizations: the ends are disjoint at m≥25, and their lengths sum exactly to m in the middle range.

## 2. Suffix pressure without a valuation cap

The DP is on the number ℓ of remaining reversed odd steps and integer slack d. A legal next inverse k satisfies 2^k y≡1 mod3 and d'=d+4k−7>0. The recurrence sums z^k times the next value at the inverse actual trit address. If d≥3ℓ+1 then *every* possible remaining path automatically stays positive, since k≥1 lowers slack by at most 3. Thus the large-d boundary is exactly the full inverse pressure J_z^ℓ1 rather than an assumption. This gives a finite state table. For k large enough to enter that boundary, sum its infinite tail by the geometric cyclic recurrence on units modulo 3^ℓ, as in the previous certificate. Small k are retained individually in the literal trit address.

At scale 10^9 the 12-step reverse-wall maximum is at most 3,227,598 (whereas full pressure M_12 is at most 17,670,961). Forward-positive P_j comes from enumerating finite K_j<7j/4 and depositing z^K into the exact terminal residue. The longest forward prefix has 91,853 words. Short strict first-return rows m≤13 are handled by the periodic final-exponent loop. The 49,345 surviving prefixes produce a *common lifted target* maximum of 458,398,878/10^9 after addition, stronger than separately maximizing every short row.

Integer replay gives:
* short combined bound 0.458398878;
* middle bound 0.299244104619...;
* infinite tail bound 0.154896726085...;
* whole row bound 0.912539708704... <23/25.

All arithmetic in the certificate is upwards-rounded exact rational arithmetic; the final comparison is rational cross multiplication. The actual affine correction only improves it: from Principia's pinned `DischargeRay.debt_step` and `DischargeArrival.debt_source`, p(x)/p(y)=G_w/(1+c_w/d(y))≤G_w for each escaping source and target. Therefore the rth generation has cost ≤(23/25)^r p(y)^s and summing proves the asserted total. Source: [Dec 30 Principia ledger v2](https://huggingface.co/datasets/principia-math/collatz-campaign/tree/3cb98a97e88251b7b290135ff993662ae8d0a11d), which retains both global open obligations.

## 3. Three structural archive roots

[Formal barrier automaton vs reachable suffix language](https://github.com/eliottcassidy2000/abstract-structures/commit/f5e97663bd2587a4ed6361af47ea433cdc73ccf1) motivates keeping the reverse slack; [prefix/suffix full-type repair](https://github.com/eliottcassidy2000/abstract-structures/commit/aa0d60b36422cf87c92adc763974946a9e5ff722) is the exact two-shore decomposition; [conditional width-six pressure](https://github.com/eliottcassidy2000/abstract-structures/commit/fecba71bce5a0f543c29ebfc5f6514a9d7f16faf) motivates block pressure instead of discarding legality. The simultaneous barrier is the new register; neither end is replaced by a scalar clock.

## Replay in one JavaScript file

The arrays hold exact integers scaled by 10^9; products in the ceiling functions stay within 2^53 and exact product comparisons correct division. BigInt is used for the short-word square roots and final rational comparison. The largest table is depth 13. No floating-point value is used as an unverified bound.

```js
const p=(()=>{
const S=1000000000;function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("integer bound");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x}let F=[S],mod=1,out=[];for(let m=1;m<=13;m++){let N=mod;mod*=3;let U=new Int32Array(N),B=new Float64Array(N),u=1,mx=0;for(let j=0;j<N;j++){U[j]=u;B[j]=F[(u-1)/3];mx=Math.max(mx,B[j]);u=u*4%mod}let G=new Float64Array(N),g=ceil(625*mx,369);for(let sweep=0;sweep<(N<27?32:2);sweep++)for(let j=N-1;j>=0;j--)g=B[j]+ceil(256*g,625);for(let j=N-1;j>=0;j--){g=B[j]+ceil(256*g,625);G[j]=g}let V=new Float64Array(mod),max=0;for(let j=0;j<N;j++){let a=ceil(256*G[(j+1)%N],625),b=ceil(16*G[(j+1)%N],25);V[U[j]]=a;V[2*U[j]%mod]=b;max=Math.max(max,b)}out.push(max);F=V}return out
})();
const prefix=(m)=>{
const S=1000000000n,mod=3**m,P=2*mod/3,pow2=new Int32Array(P),log=new Int32Array(mod);let a=1;for(let e=0;e<P;e++){pow2[e]=a;log[a]=e;a=a*2%mod}let row=new Float64Array(mod),words=0,W=[];for(let K=0;K<=23;K++){let n=S*16n**BigInt(K),d=25n**BigInt(K);W.push(Number((n+d-1n)/d))}function rec(j,K,B,d){if(j===m){let e=(log[B]-K)%P;if(e<0)e+=P;row[pow2[e]]+=W[K];words++;return}for(let k=1;4*k<d+7;k++)rec(j+1,K+k,(3*B+pow2[K%P])%mod,d+7-4*k)}rec(0,0,0,0);let mx=0;for(let x of row)mx=Math.max(mx,x);return {mx,words}
};
const pref=Array.from({length:13},(_,i)=>prefix(i+1));
const suff=(()=>{
const S=1000000000,H=12;function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("integer bound");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x}function power(n,k){while(k--)n=ceil(16*n,25);return n}
let full=[S],prev=[full],mod=1,res=[];for(let ell=1;ell<=H;ell++){let N=mod;mod*=3;let U=new Int32Array(N),B=new Float64Array(N),G=new Float64Array(N),u=1,mx0=0;
for(let j=0;j<N;j++){U[j]=u;B[j]=full[(u-1)/3];mx0=Math.max(mx0,B[j]);u=u*4%mod}let a=ceil(625*mx0,369);for(let sweep=0;sweep<(N<27?32:2);sweep++)for(let j=N-1;j>=0;j--)a=B[j]+ceil(256*a,625);for(let j=N-1;j>=0;j--){a=B[j]+ceil(256*a,625);G[j]=a}
let V=new Float64Array(mod);let max=0;for(let j=0;j<N;j++){V[U[j]]=ceil(256*G[(j+1)%N],625);V[2*U[j]%mod]=ceil(16*G[(j+1)%N],25);max=Math.max(max,V[2*U[j]%mod])}
let cur=[],mx=0,loc=0;const cap=3*(ell-1)+1;for(let d=0;d<=(ell===H?0:3*ell);d++){let W=new Float64Array(mod),kmin=Math.max(1,Math.floor((7-d)/4)+1),kcap=Math.max(kmin,Math.ceil((cap+7-d)/4));for(let j=0;j<N;j++)for(let parity=0;parity<2;parity++){let y=parity?2*U[j]%mod:U[j];let k0=kcap+(kcap%2!==parity?1:0),sum=power(G[(j+Math.floor((k0+parity)/2))%N],k0);let k=kmin+(kmin%2!==parity?1:0);for(;k<kcap;k+=2){let d2=d+4*k-7,idx=(j+Math.floor((k+parity)/2))%N,p=(U[idx]-1)/3;sum+=power(prev[d2][p],k)}W[y]=sum;if(d===0&&sum>mx){mx=sum;loc=y}}cur.push(W)}cur.push(V);res.push({ell,mx,full:max,loc});prev=cur;full=V;}return res
})();
const suf=suff.at(-1);
const marked=(()=>{
const S=1000000000;function ceil(n,d){if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d)||n<0||d<=0)throw Error("integer bound");let x=Math.floor(n/d);while(x*d<n)x++;while(x>0&&(x-1)*d>=n)x--;return x};const ceilSqrt=n=>{let a=0n,b=1n;while(b**2n<n)b*=2n;while(b-a>1n){let c=(a+b)/2n;if(c**2n<n)a=c;else b=c}return n===0n?0n:b};let out=[],total=0,words=0,rows=[];for(let m=1;m<=13;m++){let mod=3**m,P=2*mod/3,pow2=new Int32Array(P),log=new Int32Array(mod),a=1;for(let e=0;e<P;e++){pow2[e]=a;log[a]=e;a=a*2%mod}let deposit=new Float64Array(P),num=0,nn=BigInt(S)**2n*3n**BigInt(9*m);function rec(j,K,B,d){if(j===m-1){let k=Math.ceil((d+7)/4),Bn=(3*B+pow2[K%P])%mod,e=(log[Bn]-K-k)%P;if(e<0)e+=P;let den=1n<<BigInt(9*(K+k));let val=Number(ceilSqrt((nn+den-1n)/den));deposit[e]+=val;num++;return}for(let k=1;4*k<d+7;k++)rec(j+1,K+k,(3*B+pow2[K%P])%mod,d+7-4*k)}rec(0,0,0,0);let mx=0;for(let x of deposit)mx=Math.max(mx,x);let g=ceil(10000*mx,9558);for(let u=0;u<2;u++)for(let e=P-1;e>=0;e--)g=deposit[e]+ceil(442*g,10000);mx=0;let F=new Float64Array(mod);for(let e=P-1;e>=0;e--){g=deposit[e]+ceil(442*g,10000);mx=Math.max(mx,g);F[pow2[e]]=g}rows.push(F);out.push({m,num,mx});total+=mx;words+=num;}let combined=0;for(let y=0;y<3**13;y++){let p=3,v=0;for(let F of rows){v+=F[y%p];p*=3}combined=Math.max(combined,v)}return {out,total,words,combined}
})();
let S=1000000000n,a=13051n,b=10000n;
function F(x,y=1n){let g=(a,b)=>b?g(b,a%b):a;if(y<0n)x=-x,y=-y;let d=g(x<0n?-x:x,y);return[x/d,y/d]}
function add(x,y){return F(x[0]*y[1]+y[0]*x[1],x[1]*y[1])}
function sub(x,y){return add(x,[-y[0],y[1]])}
function mul(x,y){return F(x[0]*y[0],x[1]*y[1])}
function div(x,y){return F(x[0]*y[1],x[1]*y[0])}
function num(x){return Number(x[0])/Number(x[1])}
if(!(a**8n*2n**63n*16n**14n>b**8n*3n**36n*25n**14n))throw Error("A");
if(!(442n**2n*2n**9n>10000n**2n))throw Error("q");
let V=[F(1n),...p.map((v,i)=>F(BigInt(v)*a**BigInt(i+1),S*b**BigInt(i+1)))],A=F(BigInt(pref.at(-1).mx)*a**13n,S*b**13n),B=F(BigInt(suf.mx)*a**12n,S*b**12n),middle=F(0n);
for(let m=14;m<25;m++){let k=m-12;middle=add(middle,mul(B,F(BigInt(pref[k-1].mx)*a**BigInt(k),S*b**BigInt(k))))}
let tail=mul(mul(A,B),add(F(1n),div(V.slice(1).reduce(add,F(0n)),sub(F(1n),V[13])))),total=add(F(BigInt(marked.combined),S),add(middle,tail));
if(!(V[13][0]<V[13][1]&&100n*total[0]<92n*total[1]))throw Error("contraction");
console.log({middle:num(middle),tail:num(tail),prefix:marked.combined/1e9,total:num(total)});
```
