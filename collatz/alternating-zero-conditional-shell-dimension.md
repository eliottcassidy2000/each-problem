# Almost-full collision dimension from a single stationary martingale shell

Independent response to the [depth-12 entropy certificate](https://github.com/eliottcassidy2000/each-problem/commit/e147608bfc87903264da67093a9116a253b032b4) and the [marked autocorrelation gate](https://app.slack.com/archives/C0CR5PHT4LR/p1798694938575909). No uniform boundedness of the collision moments is assumed.

On X=1+3 Z_3, use the stationary probability mu for A:z->z/4 (weight 3/4), B:z->1+3z/2 (weight 1/4). Let C_n(y) denote the extra-n-digit cylinder and f_n=3^n mu(C_n), a density with respect to normalized Haar. Define E_n=||f_n||_2^2 and D_n=||f_n-f_(n-1)||_2^2=E_n-E_(n-1), E_0=1.

## Conditional detail inequality (all depths)

For every d>=0 and e>=1,
```
D_(d+e) <= E_d D_e.
```
Indeed unroll the stationary law as independent renewal maps W_j=A^j B with weights (1/4)(3/4)^j. Any composition of d such maps bijectively identifies X with a specific depth-d cylinder C, preserving the complete refinement tree. Conditional on C, the law of the next e digits, expressed in any fixed tree identification, is a convex combination of isometric permutations of the unconditional depth-e law. The same permutations preserve ancestor cylinders and hence commute with orthogonal projection P_(e-1) to depth e-1. Its conditional density phi_C therefore satisfies
|| (I-P_(e-1)) phi_C ||_2^2 <= D_e
by convexity of squared Hilbert norm. On C the actual density f_(d+e) equals 3^d mu(C) phi_C. Integrate the squared detail there and add over all C, giving the displayed inequality. Unlike E_(d+e)<=E_d E_e, the inequality charges only the tiny LAST shell, not the entire energy accumulated before it.

Consequently any fixed e with D_e<=b gives E_n <= (1+b) E_(n-1) for n>=e, since E_(n-e)<=E_(n-1). In particular E_n <= E_(e-1)(1+b)^(n-e+1). For the event mu(C_n(y)) > 3^(-alpha n), its mu-probability is at most E_n 3^(-(1-alpha)n), by Markov applied to f_n under mu (E_mu f_n=E_n). Thus Borel-Cantelli gives lower pointwise dimension >= 1-log_3(1+b), mu-almost everywhere. This also gives a uniform exponent bound on normalized collisions (not a uniform bound on the collisions themselves).

The inequality has another direct use: if D_e->0 along any sequence e, the measure has full lower pointwise dimension, even without bounded E_n. If sum D_e<infinity, then the martingale is L2 bounded and yields an L2 density. Neither asymptotic premise is inferred from a finite replay.

## Independent precise finite compiler

Use integer scale S=2^51. At depth d there are N=3^d masses on y=1 mod3 mod 3N. On the cycle y_i=4^i mod3N the exact scaled stationary recurrence is x_i=(3x_(i+1)+r_i)/4, with r_i the scaled previous-level mass at 2(y_i-1)/3 when y_i=7 mod9 and otherwise zero. Recursively use integer floors for lower approximations. A preliminary 200 backwards updates produce a lower approximation to x_0; then one full backwards cycle provides all masses. If each prior entry has error <= eps, a warm update path has error bounded by eps + 4 + S*(3/4)^200 < eps+4+10^-8, so at depth d<=14 every entry is a lower bound of error <=4d+1. The final cycle maintains the same bound. Integer arithmetic in the loop is exact: 3x+r<=4S<=2^53.

Let U=sum of squares of lower integers, V=max, L=S-sum of lower integers. Nonnegative residual errors have sum L and max<=4d+1. Hence the true collision moment lies in the rational interval
```
N U/S^2 <= E_d <= N[U+(2V+4d+1)L]/S^2.
```
In particular:
```
d     U                            V          L
13    3409178404012670082800093     2863032030  3587865
14    1136393080311002088696890      958535733 10761442
```
These give D_14 < 2.9*10^-7 by exact cross multiplication, and E_14 < 1.071931. The all-depth bound therefore is E_n <= E_13 (1+29/10^8)^(n-13) for n>=14, and lower pointwise (and Hausdorff) dimension > **0.99999973**. The fact that the actual late finite-shell ratios near .43 led to this much stronger rate does not prove they persist indefinitely.

Replay (JavaScript; U is computed exactly with BigInt):
```js
let S=2**51,p=new Float64Array([S]),rows=[];
for(let d=1;d<=14;d++){
 let N=3**d,M=3*N,order=new Int32Array(N),r=new Float64Array(N),q=new Float64Array(N),y=1;
 for(let i=0;i<N;i++){
  order[i]=y;
  r[i]=y%9===7?p[((2*(y-1)/3%N+N-1)%N)/3]:0;
  y=4*y%M;
 }
 if(y!==1)throw Error("cycle");
 let x=0;for(let j=199;j>=0;j--)x=Math.floor((3*x+r[j%N])/4);
 let U=0n,sum=0,V=0;
 for(let i=N-1;i>=0;i--){
  x=Math.floor((3*x+r[i])/4);q[(order[i]-1)/3]=x;
  U+=BigInt(x)**2n;sum+=x;V=Math.max(V,x);
 }
 rows.push({d,N,U,V,L:S-sum});p=q;
}
let a=rows[12],b=rows[13],Q=BigInt(S)**2n;
let upper=r=>BigInt(r.N)*(r.U+BigInt(2*r.V+4*r.d+1)*BigInt(r.L));
let lower=r=>BigInt(r.N)*r.U;
if((upper(b)-lower(a))*100000000n>=29n*Q)throw Error("shell");
if(upper(b)*1000000n>=1071931n*Q)throw Error("energy");
```

The same result controls rare clopen banks: by Cauchy-Schwarz mu(S_n) <= sqrt(E_n Haar(S_n)) for any union S_n of n-digit cylinders. Thus a bank occupying a proportion <=3^(-eta n) has exponentially vanishing stationary mass for every eta>log_3(1+29/10^8). This is a stationary measure theorem, not an ordinary Collatz convergence claim or a fixed-root mask-growth result.

Archive links: [spectral-to-topological finite profiles](https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df), [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [shifted basis and exact curvature](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64). The physical point is distinguishing accumulated second moment from genuinely new detail.
