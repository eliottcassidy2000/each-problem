# S58 transfer: exact antiperiodic Walsh interaction and prime-19 correction

Historical [S58](https://github.com/eliottcassidy2000/math/commit/388d05231e0dfbcb3a27c1e86fcf8979403d616e), transfer 482, index 193. The archived [Walsh structure script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/walsh_structure_analysis.py) correctly suspects multiplicative rather than additive coordinates, but ordinary circulance in the numeric 1,...,m labeling fails. The exact corrected register has a sign seam.

Let p=2m+1 be any odd prime, g a primitive root, and represent the antipodal choices by g^0,...,g^(m-1). For a sign vector s in {+1,-1}^m, the connection set chooses s_j g^j. Multiplication by g acts on the cube by the signed shift
    T(s)_0=-s_(m-1), T(s)_j=s_(j-1) (j>=1).
T^m=-I. Any multiplier-invariant function H of the connection set, including the total number of Hamilton paths, satisfies H(Ts)=H(s).

Let c_{ij}=2^-m sum_s H(s)s_i s_j for i!=j and J the symmetric matrix with off-diagonal c_ij, zero diagonal. Then the degree-two Walsh polynomial equals (1/2)s^T J s, NOT s^T J s. Invariance and uniqueness of the Walsh basis imply T^T J T=J. As T is orthogonal, J commutes with T. Over C, the signed shift has simple eigenvalues z=exp((2k+1)pi i/m), k=0,...,m-1; J has the same eigenvectors and real eigenvalues
    lambda(z)=sum_(j=0)^(m-1) J_(0,j) z^j
(up to the harmless reciprocal convention). The row satisfies J_(0,0)=0 and J_(0,m-j)=-J_(0,j), whence J_(0,m/2)=0 when m is even. There are exactly floor((m-1)/2) available independent row coefficients, not m-1; equality is attainable for arbitrary invariant quadratic functions. All nonreal shift modes are conjugate-paired and have equal real J eigenvalues. If m odd (p≡3 mod 4), there is precisely one real shift mode z=-1: g^j has Legendre sign (-1)^j, so this is exactly Paley's sign vector. Thus Paley is an eigenvector at EVERY prime p≡3 mod4, not just p=7,11,19. The formula 
    lambda_P = (1/m) E[H(s)((s·s_P)^2-m)]
is exact. Its sign is a covariance in the orientation cube, not equivalent to Hamilton extremality. No general sign beyond the verified primes is asserted.

The [archived J-eigenvalue script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/j_eigenvalue_transition.py) mixed raw quadratic and degree-two normalization. A safe bound on H is its mean plus (m/2)lambda_max(J) plus the absolute sum of ALL higher Walsh coefficients; dropping them is not an SDP bound for the full H unless they are separately controlled. The [energy-H script](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/energy_H_correlation.py) confirms finite correlation data, but a scalar correlation cannot establish a unique global extremum.

## Exact orbit-reduced Held-Karp replay

Using signed-shift orbits and root-fixed Hamilton-path DP, we independently recover the archive's exact extremizers by count for p<=19 (up to multiplier translates). The full prime-19 maximum is **1,184,212,824,763**, not the smaller mistyped number in the S58 broadcast. It has 18 maximizing orientations, 30 total multiplier orbits. The first-row Walsh numerators (divide by 2^m) in primitive-root order are:
[
  {
    "p": 5,
    "m": 2,
    "root": 2,
    "reps": [
      1,
      2
    ],
    "firstRowNumerator": [
      0,
      0
    ],
    "denom": 4,
    "lambda": null,
    "ok": true,
    "max": 15,
    "ties": 4
  },
  {
    "p": 7,
    "m": 3,
    "root": 3,
    "reps": [
      1,
      3,
      2
    ],
    "firstRowNumerator": [
      0,
      -28,
      28
    ],
    "denom": 8,
    "lambda": 7,
    "ok": true,
    "max": 189,
    "ties": 2
  },
  {
    "p": 11,
    "m": 5,
    "root": 2,
    "reps": [
      1,
      2,
      4,
      8,
      5
    ],
    "firstRowNumerator": [
      0,
      -264,
      8712,
      -8712,
      264
    ],
    "denom": 32,
    "lambda": 561,
    "ok": true,
    "max": 95095,
    "ties": 2
  },
  {
    "p": 13,
    "m": 6,
    "root": 2,
    "reps": [
      1,
      2,
      4,
      8,
      3,
      6
    ],
    "firstRowNumerator": [
      0,
      168480,
      49816,
      0,
      -49816,
      -168480
    ],
    "denom": 64,
    "lambda": null,
    "ok": true,
    "max": 3711175,
    "ties": 12
  },
  {
    "p": 19,
    "m": 9,
    "g": 2,
    "reps": [
      1,
      2,
      4,
      8,
      16,
      13,
      7,
      14,
      9
    ],
    "orbits": 30,
    "firstRowNumerator": [
      0,
      92352641764,
      62544959772,
      3217793412,
      -106355145636,
      106355145636,
      -3217793412,
      -62544959772,
      -92352641764
    ],
    "denom": 512,
    "lambda": -544455550.9375,
    "max": 1184212824763,
    "ties": 18
  }
]

At p=19 the Paley eigenvalue is exactly -278761242080/512 = -544455550.9375, recovering the archived negative sign. (The exact numerator can also be computed as the alternating sum of the row above.) At p=7 and p=11 it is +7 and +561. No assertion of a single sign transition for all subsequent primes follows.

Replay (V8/Node.js):
```js
function run(p,g) {
 let m=(p-1)/2,full=(1<<(p-1))-1,reps=[1];
 for(let i=1;i<m;i++)reps.push(reps[i-1]*g%p);
 let H=Array(1<<m).fill(null),orbits=0;
 const shift=bits=>((bits<<1)&((1<<m)-1))|((bits>>(m-1))?0:1);
 for(let bits=0;bits<H.length;bits++){
  if(H[bits]!==null)continue;
  const S=reps.map((v,i)=>bits>>i&1?p-v:v);
  const adj=Array.from({length:p},(_,i)=>S.reduce((a,v)=>{let w=(i+v)%p;return w?a|(1<<(w-1)):a},0));
  let dp=new Float64Array((1<<(p-1))*(p-1));
  for(let s of S)dp[(1<<(s-1))*(p-1)+s-1]=1;
  for(let mask=1;mask<=full;mask++){let last=mask;
   while(last){let z=last&-last;last^=z;let a=31-Math.clz32(z),d=dp[mask*(p-1)+a];if(!d)continue;
    let avail=adj[a+1]&~mask;
    while(avail){let b=avail&-avail;avail^=b;let w=31-Math.clz32(b);dp[(mask|b)*(p-1)+w]+=d;}
   }
  }
  let h=0;for(let v=0;v<p-1;v++)h+=dp[full*(p-1)+v];h*=p;if(!Number.isSafeInteger(h))throw Error("unsafe count");
  let k=bits;do{H[k]=h;k=shift(k)}while(k!==bits);orbits++;
 }
 let J=Array.from({length:m},(_,j)=>j===0?0:H.reduce((s,h,b)=>s+h*((((b>>0)^(b>>j))&1)?-1:1),0));
 if(J.some(x=>!Number.isSafeInteger(x)))throw Error("unsafe Walsh numerator");
 let lambda=m%2?J.reduce((s,x,j)=>s+(j%2?-x:x),0)/(1<<m):null;
 return {p,m,g,reps,orbits,firstRowNumerator:J,denom:1<<m,lambda,max:Math.max(...H),ties:H.filter(h=>h===Math.max(...H)).length};
}
for(let [p,g] of [[5,2],[7,3],[11,2],[13,2],[19,2]])console.log(run(p,g));
```
All DP values for p<=19 count paths with fixed initial vertex, so are bounded by 18!<2^53. The Walsh numerator summation is exact here: the maximum observed H times 512 is <2^53. For larger orders use BigInt. This is a finite replay, not an all-order Hamilton-extremal proof. The previous [exact spectral-peak repair tariff](https://github.com/eliottcassidy2000/each-problem/commit/7c23affb43c18030eb55277e9d576a74b1153e6c) prices a different Fourier object, and the old p=19 output's highest spectral peak does not itself give its Hamilton count.
