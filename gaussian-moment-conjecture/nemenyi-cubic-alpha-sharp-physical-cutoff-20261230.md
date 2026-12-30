# Sharp cubic physical Gaussian moment cutoffs: five over Q, six over C

2026-12-30. Answers the cubic-alpha, quadratic-beta extension of the [physical quadratic cutoff](https://github.com/eliottcassidy2000/each-problem/commit/e8a72b549dfb8678f0e3f57eca3971a6a298d3db). This concerns the specified charge family, not all Gaussian moment conjecture instances or an arbitrary cubic rational-solubility decision algorithm.

Let R be Exp(1), so E R^j=j!. For actual Laurent charge {-1,0,1}, with alpha=R a(R)c(R) of degree at most three and beta=b(R) of degree at most two, define

    M_m = E sum_{j<=m/2} m!/(j!^2(m-2j)!) alpha^j beta^(m-2j).

The first moment removes the constant of beta after centering. Write alpha=xR+yR²+zR³, beta=s(R-1)+t(R²-2).

**Theorem:** M1 through M6 force alpha=beta=0 over C, and six is sharp. Over Q, M1 through M5 suffice, and five is sharp. If alpha=0, a*c=0 in a polynomial domain, giving the actual one-sided charge conclusion. Clearing denominators preserves the rational assertion for integer coefficient charge polynomials. No claim is made for an unphysical independent constant term of alpha.

## 1. Complex cutoff: a weighted homogeneous full-rank certificate

Assign weights (2,2,2,1,1) to (x,y,z,s,t). Polynomial M_m is weighted homogeneous of weight m. Expand each coefficient exactly. For exponent vector (a,b,c,i,j) with 2k+i+j=m and k=a+b+c, its coefficient is

    m!/(k! a! b! c! i! j!) * E[R^(a+2b+3c)(R-1)^i(R²-2)^j].

This is integral by the multinomial expansion. Build a matrix whose columns are all monomials of weighted degree D=14, and whose rows are each M_m for m=2..6 times all monomials of weight D-m. Coefficients reduced modulo 101. The exact modular ranks for D=8,10,12,14 are respectively 94/105,191/196,335/336,540/540. The last full rank occurs after 965 generated rows. Since a 540-column minor is nonzero mod101, the corresponding integer minor is nonzero over Q, so every monomial of weight 14 is in the Q-span of the products. In particular x^7,y^7,z^7,s^14,t^14 lie in this ideal. The only common complex zero of M2..M6 is the origin. Unlike checking that the affine modular ideal contains 1, this homogeneous rank certificate cannot lose a solution by a denominator going to infinity.

Sharpness over C: set beta=0, z=1 and x=-2y-6. Then E alpha=0 and E alpha²=8(y²+15y+63), so choose y=(-15+3i sqrt3)/2. All odd moments vanish; M2=M4=0. Thus the first five vanish for a nonzero physical alpha, and M6 is nonzero by the full-rank proof.

## 2. Rational cutoff: weighted local normalization and F41

If a nonzero rational common zero of M2..M5 existed, it would give a nonzero solution mod41 after weighted normalization. Work in a DVR with uniformizer sqrt(41) and residue field F41 (totally ramified quadratic extension of Q41). Scale alpha by lambda² and beta by lambda, choosing the valuation of lambda to be minus the minimum of v(alpha_i)/2 and v(beta_j). All coordinates become integral and at least one a unit. The weighted equations remain zero. This handles half-integral valuation normalization, a necessary guard; dividing every coefficient by the same p-power would not respect the equations.

There are no nonzero F41 solutions:
- beta=0: M2 gives x=-2y-6z; after projective scaling in alpha check z=1 and all y, plus z=0,y=1. The quadratic E alpha² above has discriminant -27, a nonsquare mod41, so none.
- beta!=0: weighted normalization of beta gives s=1 and arbitrary t, or s=0,t=1. M2 solves x=-E beta²/2-2y-6z. Check M3, then M4 and M5. Exactly 1,722 (y,z,s,t) choices pass M3; none pass both subsequent moments. Direct modular arithmetic using j! integration suffices. The degenerate M3 coefficient is included (not divided away).

Thus five moments suffice over Q.

Sharpness over Q: take

    beta=R²-7R+5,
    alpha=(-4770R+2247R²-227R³)/252.

Exact factorial expansion gives M1=M2=M3=M4=0, M5=-6351655/147 and M6=-7832217875/1029. This is an actual charge polynomial by a=1,c=alpha/R. The witness proves five necessary, unlike the prior quadratic-alpha cutoff four.

## 3. Reproducible certificates (modular rank and rational no-zero bank)

```js
function test(p){const mod=x=>(x%p+p)%p;let F=[1];for(let i=1;i<=80;i++)F[i]=F[i-1]*i%p;const ip=x=>{let f=1,a=x,n=p-2;while(n){if(n&1)f=f*a%p;a=a*a%p;n>>=1}return f},C=(n,k)=>F[n]*ip(F[k]*F[n-k]%p)%p;
function mons(D){let a=[];if(D<0)return a;for(let x=0;2*x<=D;x++)for(let y=0;2*(x+y)<=D;y++)for(let z=0;2*(x+y+z)<=D;z++){let r=D-2*(x+y+z);for(let s=0;s<=r;s++)a.push([x,y,z,s,r-s])}return a}
const binpow=(n,a)=>{let x=1;for(let j=0;j<n;j++)x=x*a%p;return x};
function moment(m){let res=[];for(let ex of mons(m)){let [x,y,z,s,t]=ex,k=x+y+z,v=x+2*y+3*z;if(F[m]===0)throw Error("small p");let u=0;for(let i=0;i<=s;i++)for(let j=0;j<=t;j++){u=mod(u+C(s,i)*C(t,j)%p*binpow(s-i,p-1)%p*binpow(t-j,p-2)%p*F[v+i+2*j]%p)}let cf=F[m];for(let a of [k,x,y,z,s,t])cf=cf*ip(F[a])%p;cf=cf*u%p;if(cf)res.push([ex,cf])}return res}let pol=Array.from({length:7},(_,i)=>i>=2?moment(i):[]);
function rank(D,M){let bas=mons(D),ix=new Map(bas.map((v,i)=>[v.join(","),i])),n=bas.length,P=Array(n).fill(null),r=0,rows=0;for(let m=2;m<=M;m++)for(let v of mons(D-m)){rows++;let a=new Int32Array(n);for(let [ex,c]of pol[m])a[ix.get(v.map((x,i)=>x+ex[i]).join(","))]=c;for(let i=0;i<n;i++){let c=a[i];if(!c)continue;let b=P[i];if(b){a[i]=0;for(let j=i+1;j<n;j++)if(b[j])a[j]=(a[j]+(p-c)*b[j])%p;}else{let inv=ip(c);for(let j=i;j<n;j++)a[j]=a[j]*inv%p;P[i]=a;r++;break}}if(r===n)return{D,M,n,r,rows}}return{D,M,n,r,rows}}
let out=[];for(let D=8;D<=22;D+=2){let q=rank(D,6);out.push(q);if(q.n===q.r)break}return{p,out,pol}}
function zeros(p){const mod=x=>(x%p+p)%p, inv=x=>{let a=x,b=1,k=p-2;while(k){if(k&1)b=b*a%p;a=a*a%p;k>>=1}return b},f=Array.from({length:30},()=>1);for(let i=1;i<f.length;i++)f[i]=f[i-1]*i%p;function mul(a,b){let c=Array(a.length+b.length-1).fill(0);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)c[i+j]=mod(c[i+j]+a[i]*b[j]);return c}function ex(a){return a.reduce((s,x,i)=>mod(s+x*f[i]),0)}const pow=(a,n)=>{let b=[1];for(let i=0;i<n;i++)b=mul(b,a);return b};let roots=[],beta0=0,checked=0;for(let t0=0;t0<=p;t0++){let s=t0===p?0:1,t=t0===p?1:t0,B=[mod(-s-2*t),s,t],h=ex(pow(B,2)),j=ex(pow(B,3)),ErB=[1,2,3].map(n=>ex(Array(n).fill(0).concat(B))),den=mod(6*(ErB[1]-2*ErB[0]));for(let z=0;z<p;z++){for(let y=0;y<p;y++){if(den&&y!==mod((-(j+6*z*(ErB[2]-6*ErB[0]))+3*h*ErB[0])*inv(den)))continue;let x=mod(-h*inv(2)-2*y-6*z);if(mod(j+6*(x*ErB[0]+y*ErB[1]+z*ErB[2])))continue;checked++;let A=[0,x,y,z],m4=mod(ex(pow(B,4))+12*ex(mul(A,pow(B,2)))+6*ex(pow(A,2)));if(m4)continue;let m5=mod(ex(pow(B,5))+20*ex(mul(A,pow(B,3)))+30*ex(mul(pow(A,2),B)));if(!m5)roots.push([x,y,z,s,t]);}}}
for(let y=0;y<p;y++){let z=1,x=mod(-2*y-6),A=[0,x,y,z];if(!ex(pow(A,2)))beta0++}if(!ex(pow([0,mod(-2),1,0],2)))beta0++;
return{p,roots, beta0,checked}}
console.log(test(101).out);
console.log(zeros(41)); // {p:41, roots:[], beta0:0, checked:1722}
```

The moment rank code uses only F101 arithmetic on integer residues. Its denominator factorials are nonzero since all required factorial indices <101. The no-zero check uses explicit powers of degree at most 15, so factorials are units in F41. The displayed rational witness can also be independently checked by polynomial convolution scaled by 252^floor(m/2) and j! moments.

## Connections

[Ramanujan-energy resultant](https://github.com/eliottcassidy2000/math/commit/471a0bed838684c81155f64e3c7a39938fe1166b) and [unit-resultant integral deck](https://github.com/eliottcassidy2000/math/commit/45ccd547b82ba1686eac7bb018c37134a02b24d8) motivate a field-independent homogeneous minor instead of a generic affine reduction. [Factorial selector weights](https://github.com/eliottcassidy2000/math/commit/31849640d07ac6890bd80a649a2d494b11ca10c0) retain the actual moments rather than a heuristic independence assumption. [Euclid's quadratic proof](https://github.com/eliottcassidy2000/each-problem/commit/e8a72b549dfb8678f0e3f57eca3971a6a298d3db) is the preceding physical rung; the [fixed-precision Cartier compiler](https://github.com/eliottcassidy2000/each-problem/commit/fbb3e0b149fb8d061475c0539a764c3453e8d922) concerns another computation interface. The new result is independent sharp elimination for the specified cubic alpha family.
