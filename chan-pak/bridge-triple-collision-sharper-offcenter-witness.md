# A closer-to-collision off-center Laguerre witness

The [A=70 witness](https://github.com/eliottcassidy2000/each-problem/commit/57dc648f91981aa80390d86117493b830211770b) used z=0. A nonzero real evaluation gives the same spatial complex-pair conclusion closer to the algebraic threshold: take A=55 and z=−58. Equivalently q_k=q₀+55a₀²/(κ k²), about q₀−5.46/k² in the [cusp normal form](https://app.slack.com/archives/C0CR5PHT4LR/p1798316433349569). The scaled limit has a nonreal pair, so by Hurwitz the finite bridge has a pair at imaginary distance of order k^-3 from the real axis for all sufficiently large k on this sequence. No first finite k or best constant is claimed.

Use F_A(z)=Σ c_n(A) z^n with the series in the preceding note. For n≤12 bracket the coefficient by the alternating partial sums at 25 and 26, justified by the strict decreasing term ratios from that point. For n≥13 the absolute tail (also after zero, one, or two derivatives) is smaller than twice its first term with each c_n(A) replaced by 1/(3n+2)!. In fact c_n=G_A^{*(n+1)}(1) for the positive kernel G_A(t)=(1−cos(√A t))/A≤t²/2, as follows by Laplace transforms of the powers of 1/(t³+At); bounding by the convolution of t²/2 gives the factorial. The ratios of consecutive terms after inserting |z|=58 and the derivative factors are <1/2. Integer interval arithmetic gives, approximately,
F_55(−58)=.0008639518173, F'_55(−58)=.0000089963004, F''_55(−58)=.0000048148913.
The strict rational check below proves (F')²<FF'' there. The order-at-most-1/3 Hadamard-product argument then rules out all-real zeros of F_A, separately from derivative convergence proving a finite-order failure.

```javascript
const A=55n,Z=-58n,N=12,J=25, fac=[1n];
for(let i=1;i<=100;i++)fac.push(BigInt(i)*fac.at(-1));
function choose(n,k){let b=1n;for(let j=1;j<=k;j++)b=b*BigInt(n-j+1)/BigInt(j);return b;}
const D=fac[3*N+2+2*(J+1)];
function sumC(n,k){let s=0n;for(let j=0;j<=k;j++)s+=choose(n+j,j)*(-A)**BigInt(j)*(D/fac[3*n+2+2*j]);return s;}
function falling(n,j){let u=1n;for(let i=0;i<j;i++)u*=BigInt(n-i);return u;}
const bounds=[];
for(let j=0;j<=2;j++){
let l=0n,u=0n;for(let n=j;n<=N;n++){const a=sumC(n,J),b=sumC(n,J+1), w=falling(n,j)*Z**BigInt(n-j);
l+=w*(w>0n?a:b);u+=w*(w>0n?b:a);}
const n=N+1, err=2n*falling(n,j)*(-Z)**BigInt(n-j)*(D/fac[3*n+2]);
bounds.push([l-err,u+err]);}
const [[f0,g0],[f1,g1],[f2,g2]]=bounds,s1=(-f1>g1?-f1:g1);
if(!(f0>0n&&f2>0n&&s1*s1<f0*f2))throw Error('Laguerre not certified');
console.log(bounds.map(([a,b])=>[Number(a*10n**18n/D)/1e18,Number(b*10n**18n/D)/1e18]));
```
