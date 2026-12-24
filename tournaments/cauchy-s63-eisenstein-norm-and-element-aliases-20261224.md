# S63: Eisenstein packing reads first fail at six and nine vertices

[Historical kind-pasteur S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) proposed Eisenstein norm and factorization tests. The following closes two exact identification questions and gives a primitive-prime fence for an explicit strong family. None is a Hamilton-spectrum or Fermat-prime proof.

## Two sharp physical thresholds

For I_T(x)=sum_j alpha_j x^j, with alpha0=1 and alpha_j counting vertex-disjoint directed odd-cycle packs, let A_i sum the coefficients with j congruent to i mod3. At omega primitive cube root,
I_T(omega)=u+v omega, u=A0-A2, v=A1-A2,
and N(I_T(omega))=u²−uv+v²=((A0−A1)²+(A1−A2)²+(A2−A0)²)/2.
The norm is 0 or 1 mod3, and it loses both directional information and residue-sum common offsets.

At *fixed order* n<=5, for strong tournaments with at least three vertices, I=1+a x with a>=1; N=a²−a+1 is strictly increasing in a, so the norm determines H. At n=6 there are two strong tournaments:
- upper-triangle lexicographic masks 24 and 145 (bit 1 directs smaller to larger), row out-neighbor masks respectively (48,1,3,7,14,30), (34,16,3,7,13,30).
- Their pack coefficients are (11,0) and (12,2), H=23 and 33.
- Their specializations are 1+11 omega and -1+10 omega. Both have norm 111 (indeed the second is omega² times the conjugate of the first).
Thus the norm does not even determine H from order six onward (ordinal transitive padding retains these examples but loses strong connectivity).

Keeping the *named Eisenstein element* instead of its norm repairs the read through n=8: degree<=2 and u=1-alpha2, v=alpha1-alpha2. At n=9 this stronger read also fails on strong tournaments, with primitive integer difference:
- masks 12781849784 and 44886136823; respective row masks (368,49,443,227,456,208,134,3,234) and (494,92,192,436,389,86,152,290,102).
- pack coefficients (395,154,6) and (394,153,5).
- both I(omega)=-147+241 omega, while H=1455 versus1441.
Their difference polynomial is x+x²+x³. This is the smallest possible nonzero cubic integer difference with constant zero and value zero at omega, since x(x²+x+1) divides it. The counterexample is sharp in order and in lattice step, not just a numerical collision. An extra read I(2) determines the cubic within the fixed-Eisenstein fiber: incrementing alpha3 changes H by exactly 14.

Exact exhaustive controls of strong orders 3..6, using direct cycle enumeration and independent Hamilton subset DP:
```js
function row(mask,n){let A=Array(n).fill(0),i=0;for(let u=0;u<n;u++)for(let v=u+1;v<n;v++){if(mask>>i++&1)A[u]|=1<<v;else A[v]|=1<<u}return A}
function h(A){let n=A.length,N=1<<n,dp=Array.from({length:N},()=>Array(n).fill(0));for(let i=0;i<n;i++)dp[1<<i][i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(dp[m][i])for(let j=0;j<n;j++)if(!(m>>j&1)&&(A[i]>>j&1))dp[m|1<<j][j]+=dp[m][i];return dp.at(-1).reduce((a,b)=>a+b,0)}
function strong(A){let n=A.length;return A.every((_,s)=>{let a=1<<s,b;do{b=a;for(let i=0;i<n;i++)if(a>>i&1)a|=A[i]}while(a!==b);return a===(1<<n)-1})}
function I(A){let n=A.length,cs=[];for(let root=0;root<n;root++){function walk(u,mask,len){if(len>=3&&len%2&&A[u]>>root&1)cs.push(mask);for(let v=root+1;v<n;v++)if(!(mask>>v&1)&&(A[u]>>v&1))walk(v,mask|1<<v,len+1)}walk(root,1<<root,1)}let a2=0;for(let i=0;i<cs.length;i++)for(let j=i+1;j<cs.length;j++)if(!(cs[i]&cs[j]))a2++;return [cs.length,a2]}
let results=[];for(let n=3;n<=6;n++){let seen=new Map,pairs=[],count=0;for(let mask=0;mask<2**(n*(n-1)/2);mask++){let A=row(mask,n);if(!strong(A))continue;count++;let [a,b]=I(A),u=1-b,v=a-b,N=u*u-u*v+v*v,H=1+2*a+4*b;if(h(A)!==H)throw Error("OCF");let p=seen.get(N);if(p&&p.H!==H)pairs.push({N,p,q:{mask,A,a,b,u,v,H}});else if(!p)seen.set(N,{mask,A,a,b,u,v,H})}results.push({n,count,pairs:pairs.length,first:pairs[0]})}console.log(results);
```
Nine-site controls use named-subset odd-cycle DP and independent Hamilton path DP:
```js
function coeff(A){let n=A.length,N=1<<n,pc=new Uint8Array(N);for(let x=1;x<N;x++)pc[x]=pc[x>>1]+(x&1);let C=new Int32Array(N);for(let r=0;r<n;r++){let cap=1<<(n-r-1),D=new Int32Array(cap*n);for(let u=r+1;u<n;u++)if(A[r]>>u&1)D[(1<<(u-r-1))*n+u]=1;for(let mask=1;mask<cap;mask++){let total=0;for(let u=r+1;u<n;u++){let z=D[mask*n+u];if(!z)continue;if(A[u]>>r&1)total+=z;for(let v=r+1;v<n;v++)if(!(mask>>(v-r-1)&1)&&(A[u]>>v&1))D[(mask|(1<<(v-r-1)))*n+v]+=z;}if(pc[mask]%2===0)C[(mask<<(r+1))|(1<<r)]=total;}}let F=Array.from({length:N},()=>[1,0,0,0]);for(let mask=1;mask<N;mask++){let bit=mask&-mask,m=mask^bit;F[mask]=F[m].slice();for(let t=m;t;t=(t-1)&m){let s=t|bit;if(!C[s])continue;let a=F[mask^s];for(let j=1;j<=3;j++)F[mask][j]+=C[s]*a[j-1]}}return F[N-1].slice(1)}
function row(mask,n){let A=Array(n).fill(0),i=0;for(let x=0;x<n;x++)for(let y=x+1;y<n;y++){if(mask>>BigInt(i++)&1n)A[x]|=1<<y;else A[y]|=1<<x}return A}
function strong(A){let n=A.length;return A.every((_,s)=>{let a=1<<s,b;do{b=a;for(let i=0;i<n;i++)if(a>>i&1)a|=A[i]}while(a!==b);return a===(1<<n)-1})}
function H(A){let n=A.length,N=1<<n,D=new Int32Array(N*n);for(let i=0;i<n;i++)D[(1<<i)*n+i]=1;for(let m=1;m<N;m++)for(let i=0;i<n;i++)if(D[m*n+i])for(let j=0;j<n;j++)if(!(m>>j&1)&&(A[i]>>j&1))D[(m|1<<j)*n+j]+=D[m*n+i];let h=0;for(let i=0;i<n;i++)h+=D[(N-1)*n+i];return h}
console.log([12781849784n,44886136823n].map(m=>{let A=row(m,9),a=coeff(A);return {mask:String(m),A,a,strong:strong(A),H:H(A),e:[1+a[2]-a[1],a[0]-a[1]]}}))
```

## Prime norm fence

For arbitrary z=u+v omega nonzero, put g=gcd(|u|,|v|). The rational part g contributes g² to N(z). A primitive Eisenstein integer (g=1) is not divisible by a rational inert prime, so its norm has no prime factor p=2 mod3. Also its 3-adic norm valuation is at most one, since (1−omega)² is associate to 3. For such primitive z, being Eisenstein prime is equivalent to having rational prime norm; a rational inert prime has norm p² and cannot divide a primitive coordinate pair. This follows from unique factorization and the standard split/inert/ramified classification in Z[omega].

For the strong one-back-edge tournament T_k (ordered k+3 vertices, reverse only the arc from the first to the last), every directed cycle uses that edge. Each odd cycle chooses an odd subset of the k+1 interior sites. Thus I=1+2^k x, primitive at omega, and
N=2^(2k)-2^k+1=Phi_6(2^k)=(2^(3k)+1)/(2^k+1).
For k>0 write k=2^a 3^b r with gcd(r,6)=1. The exact factorization is
Phi_6(X^k)=product_(d|r) Phi_(6·2^a·3^b·d)(X).
Indeed a root of order t maps under kth power to a primitive sixth root iff t/gcd(t,k)=6; inspecting valuations gives exactly the displayed t. Each factor evaluated at X=2 is an integer>1 (all roots have modulus one and are not 1, hence every |2−zeta|>1). If r>1 the norm is composite. If k is odd and k>1 the norm is divisible by3 and exceeds3. Therefore I_T(omega) can be Eisenstein prime only at k=1 or k=2^a3^b with a>=1. Any prime factor l≠3 has ord_l(2^k)=6 and hence l=1 mod6. At k=0 the norm is1, k=1 is3, k=2 is13. The restriction is necessary only; e.g. k=6 gives4033=37·109. It does not bound the number of primes on the remaining rails.

## Three historical lenses and peer link
- [S63 Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) is the source of the norm question.
- [S71c Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): the third coefficient becomes visible to the first missing root direction exactly at order nine.
- [Primitive divisor ranks and Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): root order rather than numerical echo supplies the factorization fence.

The peer's [private-prime endpoint reversal bank](https://github.com/eliottcassidy2000/each-problem/commit/e3e2789e4ec95730f2b995dcdcacaff505a8b102) keeps Zsigmondy witnesses for individual physical factors. The present Phi6 fence instead rules out prime norms from cyclotomic factorization of a single strong family. The historical finite mod-72 check must not be read as a full modular proof; the subsequent all-odd-modulus work is in the [later archive](https://github.com/eliottcassidy2000/math/blob/7c376d5226d0b6eb859ac0cf5be3cb4376848e9d/05-knowledge/results/cauchy_chan_pak_all_odd_moduli_logarithmic_witness_20261210.md).
