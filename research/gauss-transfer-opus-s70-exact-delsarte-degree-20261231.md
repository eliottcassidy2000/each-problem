# S70 transfer: exact continuous trigonometric certificate degree

Source [opus S70, HYP-4086](https://github.com/eliottcassidy2000/math/commit/a5d95bea606ec51f24c9e8e4c9a21f5265d4bd51). Its sampled LP tries degrees 4,8,16,24,32,... and reports 32 for {2,...,14}; this is not an exact minimum or by itself a continuous certificate. The degree is actually **31**, hence exactly 31c after dilation by c. The following also gives a primitive-family lower bound and an exact one-interval theorem.

Define D(S,h) as the least degree of a real trigonometric polynomial p of positive mean, nonpositive wherever some ||st||<h, s in S (infinity if no such p).

## Exact scale law and direct primitive lower bound

Averaging any certificate for cS over t+j/c preserves its mean and danger sign. It kills frequencies not divisible by c and descends to a certificate for S of degree floor(N/c). Conversely compose a certificate with ct. Thus D(cS,h)=cD(S,h), including infinity. Furthermore D(S,h)>=max S for *every* nonempty integer speed set, primitive or not, h>0: averaging at all max(S)-th roots of unity is exact for degree smaller than max S, but every point is dangerous for that speed. This proves genuine unbounded degree on primitive growing-speed families, not merely an inference from dilation. At sharp M(S)=h the closed safe set is finite (piecewise-linear min of nonzero-slope tents), hence no continuous positive-mean certificate.

If the entire safe set consists of a single closed interval of length L<1, the exact degree is floor(1/L). Lower: any N+1 equally spaced samples integrate a degree N polynomial exactly; if L<=1/(N+1), choose their phase to avoid the open safe interval. Boundary values are nonpositive by continuity. Upper: center the interval at 0, set d=floor(1/L)-1 and P(z)=sum_{j=0}^d sin((j+1)pi/(d+2)) z^j. The certificate (cos(2pi t)-cos(pi L)) |P(exp(2pi i t))|^2 has degree d+1 and the correct sign. Its mean is ||P||_2^2 (cos(pi/(d+2))-cos(pi L))>0, by the tridiagonal sine eigenvector identity. The same construction gives an upper bound from any single safe component. Neither this nor the scale law identifies certificate degree with an individual witness denominator.

## Base family: exact degree 31, not 32

At h=1/14 the safe intervals for S={2,...,14} are exactly [1/28,13/196] and its reflection [183/196,27/28]. This can be checked by sorting the 206 rational endpoints and checking each cell and each endpoint in integer arithmetic (replay below). Put x=cos(2pi t), u=cos(13pi/98), v=cos(pi/14), so symmetry gives one allowed x interval [u,v]. Averaging a putative polynomial by reflection produces a polynomial G(x) of the same maximum degree, still positive mean and <=0 outside [u,v]. Integration becomes the arcsine measure, i.e. the uniform-circle expectation of functions of cos.

Use outer rational endpoints u0=9144126230/10^10, v0=9749279122/10^10, so u0<u<v<v0. If deg G<=30, F=-G is nonnegative on K=[-1,u0] union [v0,1]. Let g=(x-u0)(x-v0). We need the following elementary bounded-degree factorization: F is a sum of terms
    q(x)^2 (1+x)^i(1-x)^j g(x)^k, i,j,k in {0,1},
each of degree <=deg F, with nonnegative scalar multipliers. Proof: factor F over the reals. Nonreal pairs give globally positive quadratics (sums of squares); roots internal to K have even multiplicity; roots beyond the hull including its endpoints yield nonnegative linear factors on [-1,1], each a nonnegative constant plus 1+x or 1-x. Roots in the closed gap [u0,v0] have an even total multiplicity because F has the same nonnegative sign on both adjacent open intervals. Pair them in order. For r<=s in the gap, put Delta=(v0-u0)/2, delta=(s-r)/2, C=(u0+v0)/2, c=(r+s)/2. With lambda=delta/Delta in [0,1], (x-r)(x-s)-lambda*g(x) is globally nonnegative: for 0<lambda<1 its minimum is delta(Delta-delta)-lambda(c-C)^2/(1-lambda)>=0 since |c-C|<=Delta-delta. At lambda=0 it is a square and at 1 it is zero. Thus the paired factor has a degree-two representation. Multiply the representations and absorb even powers of the three generators into squares. This is the exact claimed factorization and never increases degree.

Terms with k=0 integrate nonnegatively. Terms with k=1 have q degree <=14 if i=j=0, and <=13 in the other three cases. The four corresponding localizing matrices for g times weights 1,1-x,1+x,1-x^2 in the Chebyshev basis are POSITIVE definite, as verified by exact fraction-free leading principal minors below. Therefore integral F>=0, contradicting positive mean G. No degree <=30 certificate exists.

For degree 31 take inner endpoints u1=9144126231/10^10, v1=9749279121/10^10. The polynomial
    G(x)=(x-u1)(v1-x)(1+x)[sum_{i=0}^{14} c_i T_i(x)]^2,
    c=[-243697,-473210,-384019,-280923,-129109,2214,145479,234293,309392,315842,307980,243392,186815,101420,52977]
is of degree 31, nonpositive outside the actual safe interval, and has positive mean. Exact integer quadratic form numerator is 280651368165833189351672520288 with scale 32*10^20; hence a strict certificate. This proves minimum exactly 31. The 32 reported by the coarse sampled degree grid was only an upper trial, and no grid interpolation error is needed here.

## Replay (integer/rational only)

Compute the safe set:
```js
const S=Array.from({length:13},(_,i)=>i+2),D0=5045040;
let br=new Set([0,D0]);for(let w of S)for(let k=0;k<w;k++)for(let a of [1,13])br.add((14*k+a)*D0/(14*w));
let p=[...br].sort((a,b)=>a-b),safe=[];
for(let i=1;i<p.length;i++){let v=p[i]+p[i-1];
 if(S.every(w=>{let n=v*w%(2*D0);return 14*Math.min(n,2*D0-n)>=2*D0})){
  if(safe.length&&safe.at(-1)[1]===p[i-1])safe.at(-1)[1]=p[i];else safe.push([p[i-1],p[i]])
 }
}
if(p.length!==206||String(safe)!=="180180,334620,4710420,4864860")throw Error(safe);
for(let a of p)if(S.every(w=>{let n=a*w%D0;return 14*Math.min(n,D0-n)>=D0})&&!safe.some(([l,r])=>a>=l&&a<=r))throw Error("isolated");
```

Cosine endpoint bounds: use Machin's identity pi=16 atan(1/5)-4 atan(1/239), alternating series bracketing, and alternating cosine series on [0,1]. Exact rational replay:
```js
const G=(a,b)=>b?G(b,a%b):a<0n?-a:a,F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=G(a,b);return[a/g,b/g]},
add=(x,y)=>F(x[0]*y[1]+y[0]*x[1],x[1]*y[1]),neg=x=>[-x[0],x[1]],sub=(x,y)=>add(x,neg(y)),mul=(x,y)=>F(x[0]*y[0],x[1]*y[1]),lt=(x,y)=>x[0]*y[1]<y[0]*x[1];
function atanBounds(q,n){let s=F(0n);for(let k=0;k<n;k++)s=add(s,F(k%2?-1n:1n,BigInt(2*k+1)*q**BigInt(2*k+1)));let t=F(n%2?-1n:1n,BigInt(2*n+1)*q**BigInt(2*n+1));return n%2?[add(s,t),s]:[s,add(s,t)]}
let a=atanBounds(5n,20),b=atanBounds(239n,8),pi=[sub(mul(F(16n),a[0]),mul(F(4n),b[1])),sub(mul(F(16n),a[1]),mul(F(4n),b[0]))];
function cosBounds(x,n){let term=F(1n),s=term;for(let k=1;k<n;k++){term=mul(term,mul(neg(mul(x,x)),F(1n,BigInt(2*k*(2*k-1)))));s=add(s,term)}term=mul(term,mul(neg(mul(x,x)),F(1n,BigInt(2*n*(2*n-1)))));return n%2?[add(s,term),s]:[s,add(s,term)]}
for(let [c,lo,hi] of [[F(13n,98n),9144126230n,9144126231n],[F(1n,14n),9749279121n,9749279122n]]){
 let lower=cosBounds(mul(pi[1],c),8)[0],upper=cosBounds(mul(pi[0],c),8)[1];
 if(!lt(F(lo,10000000000n),lower)||!lt(upper,F(hi,10000000000n)))throw Error("cos")
}
```

Moment matrices: r_j below are Fourier coefficients of (x-u)(v-x) scaled by 4D^2; convolution with the selected weight adds scale4. Chebyshev products integrate to half the sum of opposite frequencies, hence matrices are scaled by 32D^2. Negating them gives the matrices for g. Sylvester positivity checked by Bareiss without rounding.
```js
const D=10000000000n;
function mat(U,V,d,mode){let r=[-2n*D*D-4n*U*V,2n*D*(U+V),-D*D],at=j=>r[Math.abs(j)]??0n;
 let cf=j=>mode===0?4n*at(j):mode===1?4n*at(j)+2n*(at(j-1)+at(j+1)):mode===-1?4n*at(j)-2n*(at(j-1)+at(j+1)):2n*at(j)-(at(j-2)+at(j+2));
 return Array.from({length:d+1},(_,i)=>Array.from({length:d+1},(_,j)=>cf(i-j)+cf(i+j)))}
function checkPD(M){let A=M.map(row=>row.map(x=>-x)),b=1n;for(let k=0;k<A.length;k++){
 let p=A[k][k];if(p<=0n)throw Error("not PD "+k);
 for(let i=k+1;i<A.length;i++)for(let j=k+1;j<A.length;j++){let z=A[i][j]*p-A[i][k]*A[k][j];if(z%b)throw Error("not exact");A[i][j]=z/b}
 for(let i=k+1;i<A.length;i++)A[i][k]=0n;b=p
}}
for(let [d,mode] of [[14,0],[13,-1],[13,1],[13,2]])checkPD(mat(9144126230n,9749279122n,d,mode));
let p=[-243697,-473210,-384019,-280923,-129109,2214,145479,234293,309392,315842,307980,243392,186815,101420,52977].map(BigInt),M=mat(9144126231n,9749279121n,14,1),sum=0n;
for(let i=0;i<p.length;i++)for(let j=0;j<p.length;j++)sum+=p[i]*M[i][j]*p[j];
if(sum!==280651368165833189351672520288n)throw Error(sum);
```

## Archive lenses and scope
- [Per-shape moment-LP covector](https://github.com/eliottcassidy2000/math/commit/7e934c7a1b2356a830cfa8ab5d027887287f20e4) distinguishes actual nonnegative atoms from sampled feasibility; here exact positivity is proved without a grid LP.
- [Cyclotomic Fejer kernel](https://github.com/eliottcassidy2000/math/commit/dfed21d30a70cbe40ccd4ea06f44798adbb6c2a5) gives the positive trigonometric factor picture; the one-interval certificate uses a sine eigenvector instead.
- [Far-element Delsarte weakening](https://github.com/eliottcassidy2000/math/commit/103698eb3a6bac23c06ecfeba8e6e2a1c0c8c946) motivates a rigorous frequency annihilator; the max-speed grid lower bound works even before dilation.
No unrestricted LRC or general covering-min proof is claimed.
