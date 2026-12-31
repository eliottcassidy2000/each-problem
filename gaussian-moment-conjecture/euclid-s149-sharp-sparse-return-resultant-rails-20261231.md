# S149 — unbounded radial shifts: sharp sparse Gaussian moment returns and the four-term obstruction

Read [mac-mini S149 / THM-1725](https://github.com/eliottcassidy2000/math/commit/3902e949ac078794885122056ae78389da616010), full computation and both outputs. Its 132 three-term all-pairs saturation certificates at degree <=4 and 40 sampled four-term certificates give the stated bounded examples; existence of a finite ideal basis alone is not a terminating emptiness algorithm, and the charge-only extrapolation is not valid for arbitrary supports. We extend [Riemann's actual S149 trinomial proof for u<=2](https://github.com/eliottcassidy2000/each-problem/commit/0f3781e7376e66d66a3734faa61fe15efcad1707) in two independent ways: finite symbolic rails covering all radial shifts, and an explicit all-rail large-shift theorem. We also give a sharp four-term obstruction on an infinite family (extending the small radial-product examples in [Riemann's S413](https://github.com/eliottcassidy2000/each-problem/commit/5f9794e8886d483d0562dd44f4f23fabe278c223)). Wilson's later [GMC(2) lower-face proof](https://arxiv.org/abs/2607.23887) is a different general eventual-vanishing question. No new claim about its priority or full theorem is made.

Use R=ZW and E[Z^a W^b]=a! if a=b and 0 otherwise. For
    P=Z^p R^a(A+B R^d)+C W^q R^c,
positive p,q,d, nonnegative a,c, define g=gcd(p,q), u=q/g, v=p/g, m=u+v, N=up+ua+vc.
Charge balance makes all positive moments outside multiples of m identically zero. At the j-th return jm the moment is, up to a positive nonzero binomial factor,
    C^(jv) integral_0^infinity exp(-s) s^(jN) (A+B s^d)^(ju) ds.
When B,C nonzero normalize A/B=x. The decisive two univariate polynomials in x are
    F_(u,d,N)(x)=sum_(k=0)^u binom(u,k) (N+1)_(dk) x^(u-k),
    G_(u,d,N)(x)=sum_(k=0)^(2u) binom(2u,k) (2N+1)_(dk) x^(2u-k),
with rising factorials. For B=0 or C=0 the ordinary single-pair or one-sided conclusion is immediate.

## 1. Explicit all-u,d large-shift regime

If
    N >= (2du+1)^2 * 9^(2u+1),
then F and G have disjoint root sets, hence the first two returns force one-sidedness. In fact both polynomials have all their roots in separate disks.

For L=N or 2N and n=u or 2u respectively, evaluate the normalized polynomial at x=L^d y and divide by L^(dn). The coefficient normalized rising factorial (L+1)_(dk)/L^(dk) is a product of terms 1+i/L, i<=2du. Its deviation from 1 is <= exp((2du)(2du+1)/(2N))-1 <9^(-2u). On |y+1|=1/4, |y|<=5/4, the error from (y+1)^n is at most 9^(-2u)*(9/4)^n <= (1/4)^n, strictly. Rouché gives all n roots in the disk |x+L^d|<L^d/4. The disks for L=N,2N are disjoint since 5/4< (3/4)2^d. This proves the stated uniform coefficient-independent result for every u,d. Its 2m detection horizon is sharp there: take x a root of the monic F, B=C=1; F vanishes and G does not, and there are no intermediate returns. The bound is very conservative, but explicit; it does not cover low-shift general u,d.

## 2. Exact symbolic rails including all N>=0

We computed Res_x(F,G) as an ordinary polynomial in N by fraction-free Bareiss elimination of the Sylvester matrix in ascending coefficient convention. Every coefficient (including constant) is strictly positive in these 30 rails:

| u | d tested | degree in N |
|---:|---:|---:|
|1|1..6|2d|
|2|1..6|8d|
|3|1..5|18d|
|4|1..4|32d|
|5|1..3|50d|
|6|1..2|72d|
|7..10|1|2u²|

The count is 30 rails including u=1,2 (6+6+5+4+3+2+4); 18 are new relative to Riemann's all-d u<=2 theorem. Thus on those rails for all N>=0, including arbitrarily high total degree, the sharp horizon is exactly 2m. This is a finite family of symbolic N-polynomial proofs, not sampled interpolation in N and not a proof of all-u,d coefficient positivity. The last u=10,d=1 determinant has degree200, 180-digit constant and leading coefficient1.

### Reproducible exact certificate

```js
const Z=[0n],ONE=[1n];
function tr(a){while(a.length>1&&a.at(-1)===0n)a.pop();return a}
function A(a,b){return tr(Array.from({length:Math.max(a.length,b.length)},(_,i)=>(a[i]||0n)+(b[i]||0n)))}
function S(a,c){return tr(a.map(x=>x*c))}
function M(a,b){if((a.length===1&&a[0]===0n)||(b.length===1&&b[0]===0n))return Z;let o=Array(a.length+b.length-1).fill(0n);for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++)o[i+j]+=a[i]*b[j];return tr(o)}
function div(a,b){if(b.length===1&&b[0]===1n)return a;if(a.length<b.length){if(a.length===1&&a[0]===0n)return Z;throw Error("small")}a=a.slice();let q=Array(a.length-b.length+1).fill(0n);for(let i=a.length-b.length;i>=0;i--){if(a[i+b.length-1]%b.at(-1))throw Error("nonexact");let c=a[i+b.length-1]/b.at(-1);q[i]=c;for(let j=0;j<b.length;j++)a[i+j]-=c*b[j]}if(a.some(x=>x!==0n))throw Error("remainder");return tr(q)}
function C(n,k){let o=1n;for(let i=1;i<=k;i++)o=o*BigInt(n-i+1)/BigInt(i);return o}
function res(u,d){
 function f(n,h){let w=ONE,out=Array(n+1);for(let k=0;k<=n;k++){out[n-k]=S(w,C(n,k));for(let i=1;i<=d;i++)w=M(w,[BigInt(d*k+i),BigInt(h)])}return out}
 let x=f(u,1),y=f(2*u,2),mat=[];
 for(let i=0;i<2*u;i++)mat.push(Array.from({length:3*u},(_,j)=>x[j-i]||Z));
 for(let i=0;i<u;i++)mat.push(Array.from({length:3*u},(_,j)=>y[j-i]||Z));
 let prev=ONE,sg=1n;
 for(let k=0;k<mat.length-1;k++){
  let pos=mat.findIndex((r,i)=>i>=k&&!(r[k].length===1&&r[k][0]===0n));
  if(pos<0)return Z;if(pos!==k){[mat[k],mat[pos]]=[mat[pos],mat[k]];sg=-sg}
  let piv=mat[k][k];
  for(let i=k+1;i<mat.length;i++){for(let j=k+1;j<mat.length;j++)mat[i][j]=div(A(M(mat[i][j],piv),S(M(mat[i][k],mat[k][j]),-1n)),prev);mat[i][k]=Z}
  prev=piv
 }
 return S(mat.at(-1).at(-1),sg)
}
const D=[0,6,6,5,4,3,2,1,1,1,1];
for(let u=1;u<=10;u++)for(let d=1;d<=D[u];d++){
 let r=res(u,d);
 if(r.length-1!==2*u*u*d||!r.every(x=>x>0n))throw Error("failed rail");
 console.log(u,d,r.length-1,String(r[0]).length,String(r.at(-1)));
}
```

The determinant's sign convention is irrelevant for coprimality; all given results used the same ascending convention. Bareiss division checks exact polynomial remainders and intermediate integer divisibility.

## 3. Four-term opposite-charge obstruction with exact sharp 3m depth

Now take u=1 (q divides p), three positive monomials in arithmetic radial progression of stride 1, and one negative monomial:
    P=Z^p R^a (A+B R+C R²)+D W^q R^c.
Set N=p+a+vc, m=1+v. If D=0 the positive side is one-sided. If C=0 the previous u=1 binomial theorem gives horizon 2m. Otherwise normalize C=1; the first return forces
    A=−(N+1)B−(N+1)(N+2).
The j-th return is the normalized Gamma(jN+1) expectation of (B(s-N-1)+s²-(N+1)(N+2))^j. Thus F2(B) is quadratic and F3(B) cubic. Their ascending coefficients (polynomials in N, listed in ascending powers) are
    F2: [20,76,97,50,9]; [8,24,22,6]; [1,2,1]
    F3: [592,4320,11748,15588,10800,3744,512];
        [240,1632,3900,4212,2088,384];
        [36,228,456,360,96]; [2,12,18,8].
Direct Sylvester expansion gives the factorization
    Res(F2,F3)=4(N+1)^7 (N+2)^6 (29+247N+731N²+865N³+344N⁴+16N⁵),
in the same ascending convention, hence no common root for N>=0. The factors in F2 provide an independent check: its leading coefficient is (N+1)², and its discriminant is strictly negative since the square of any nonzero real member of the two-dimensional polynomial span has strictly positive Gamma integral. Choose either complex root B of F2, the specified A, and C=D=1. The first two returns vanish, the third does not. Thus **exact sharp first-witness horizon 3m** on this entire four-term family, while the source S149 proposed 2m universal charge-only cutoff. Already p=q=1,a=c=0 gives N=1, A=−2B−6 and B²+15B+63=0, the degree-five radial-product example. The all-N formula extends that specific example, and rules out the source's extrapolation at every such charge ratio. It does not refute its observed degree-four trinomials.

Replay for F2,F3: expand (B(s−N−1)+s²−(N+1)(N+2))^j, replace s^k by (jN+1)_(k). Compute the 5×5 Sylvester determinant using the same polynomial arithmetic; all coefficient arrays and the factored polynomial above were independently computed with BigInt, with exact synthetic division by N+1 and N+2 seven and six times. No numerical root tolerance.

Archive lenses: [THM1650 effective Newton polygon](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215), [THM1720 multiway saturation](https://github.com/eliottcassidy2000/math/commit/b64a61b876f8142fdd1f422f2efa3d78442fa713), [Gamma domination audit](https://github.com/eliottcassidy2000/math/commit/4c35409c941fdc691f197da9a52c7cec9c2ef83a). The actual radial degree/number of independently tunable terms is the missing register; no arbitrary-degree Gaussian moment horizon follows.
