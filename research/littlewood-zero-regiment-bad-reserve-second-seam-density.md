# True second seam for low-reserve Zero-Regiment rails, and exact local-gate density improvement

Source: [December 23 Zero-Regiment projected Collatz audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-23_zero_regiment_projected_collatz_true_seams/README.md). Its exact first projection seam and high dyadic reserve gates are inherited. Here we address the explicit remaining low-reserve cases, using the *true* next orbit or a true join, never the modified descent map.

Write S(n)=oddpart(3n+1), n=2^(m+1)q-1, q positive odd, m>=1. For the bad first seam v=v_2(3^m q-1)>=2, put z=(3^m q-1)/2^v. After the m ascending steps and cooling, n's actual orbit reaches u=3*2^(v-1)z+1. On an exponent e>=3, quartering is exact on 3^r 2^e z+1, decreasing e by two and increasing r by one.

## Exact exits from the reserve

**Even v=2j+2, j>=0.** After exactly j quarterings, the orbit reaches y=2*3^(j+1)z+1. This is a new ascending rail, with true projected root b=3^(j+1)z. Its ascending length is w=v_2(b+1); its new odd parameter is q'=oddpart(b+1). The inherited good seam criterion is v_2(3^w q'-1)=1. When it holds, y and b meet in their actual S futures at the same number of accelerated steps. Thus if b<n the original starting n cannot be the smallest nonterminating Collatz integer. Direct descent if y<n is even stronger and requires no good seam.

Let V=2^v, B=3^(m+j+1), C=3^(j+1). Then b=(Bq-C)/V. For the given v, q lies in the single residue q0=(1+V)(3^m)^(-1) mod 2V, with 1<=q0<2V. Conditions that certify *every lift* of that q-class are:
- direct y<n: J=2^(m+1)V-2B>0 and J q0>2V-2C;
- smaller projected root b<n: J=2^(m+1)V-B>0 and J q0>V-C.
Conditional on m,v, z ranges through a residue class modulo 3^m on odd integers, with step 2*3^m. Thus its 2-adic bits are uniform. At each fixed w, the new q' is uniform over odd 2-adic classes, so exactly half satisfy the good seam. This is independent of q mod3 by CRT. Consequently the latter inequality certifies exactly a half-class for the purpose of our lower bound, whether or not other certificates apply.

**Odd v=2j+1, j>=1.** After j-1 exact quarterings the actual orbit reaches y=4*3^j z+1. Its next Syracuse iterate is
S(y)=oddpart(C z+1), C=3^(j+1).
At w=v_2(Cz+1)>=1 it equals (Bq-C+V)/2^(v+w), B=3^(m+j+1). Therefore descent follows from
J=2^(m+1+v+w)-B>0, J q>K=2^(v+w)+V-C.
For exact w the least q in the combined residue class is
z0=(2^w-1) C^(-1) mod 2^(w+1),
q1=(1+V z0)(3^m)^(-1) mod 2^(v+w+1).
As above q1>0. If J q1>K the entire class descends. If J>K and J>0, all positive q pass, and so do all larger w: J-K is strictly increasing in w. These are exact integer tests.

Examples previously uncovered by the source's high-reserve gates: m=1,v=2; m=2,v=2 or4 all have b<n, so half pass the new good seam. m=2,v=3 gives S(y)<=(81q-1)/16<8q-1=n, every lift. These alone reduce the source's uncovered odd-start local-gate density from 23/192 to 29/384. No true convergence of all covered starts is asserted; a gate excludes only the minimal-counterexample role (by smaller join/first descent).

## Exact finite lower-bound density accounting

Among odd starts the immediate contraction, good first seam and smaller-preimage q≡0 mod3 leave at most 1/6. In the remaining disjoint profile (m,v>=2,q not divisible by3), density is 2/[3*2^(m+1+v)]. The source's high-reserve gates also certify m=1,v>=3 and m=2,v>=5. For the other profiles, apply the even-v tests above (certify fraction1 or1/2) and sum exact odd-v w-classes of mass 2^-w (or their whole geometric tail when J>K). This counts no overlaps: m,v are disjoint and each smaller-join/direct-descent gate is counted at most once. Treat every unexamined tail as uncovered.

Using only m<=20,v<=60,w<=30, the certified additional mass among odd starts (beyond the first three gates, including the source high-reserve classes) is 0.102656714181737... . Exact uncovered upper bound is
232149852814010350056871 / 3626777458843887524118528
=0.064009952484929... < 6.401% of odd inputs (<3.2005% of all integers).
This is a density upper bound on uncovered *profiles of these particular sufficient local induction gates*. It is not a density of nonconvergent orbits, and not a proof of Collatz. It improves the previous 23/192≈11.98% odd-start upper bound by pricing low-reserve exits.

```js
function inv(a,m){let r=m,s=a%m,x=0n,y=1n;while(s){let k=r/s;[r,s]=[s,r-k*s];[x,y]=[y,x-k*y]}return (x%m+m)%m}
const pow2=x=>2n**BigInt(x),pow3=x=>3n**BigInt(x),mod=(x,m)=>(x%m+m)%m;
let E=115,den=3n*pow2(E),covered=0n;
for(let m=1;m<=20;m++)for(let v=2;v<=60;v++){
 let base=2n*pow2(E-(m+1)-v),a=pow3(m),V=pow2(v),
 q0=mod((1n+V)*inv(a,2n*V),2n*V),good=0n;
 if((m===1&&v>=3)||(m===2&&v>=5))good=base;
 else if(v%2===0){
  let j=v/2-1,B=pow3(m+j+1),C=pow3(j+1);
  let J=pow2(m+1)*V-2n*B,K=2n*V-2n*C;
  if(J>0n&&J*q0>K)good=base;
  else{let J2=pow2(m+1)*V-B,K2=V-C;if(J2>0n&&J2*q0>K2)good=base/2n}
 }else{
  let j=(v-1)/2,B=pow3(m+j+1),C=pow3(j+1);
  for(let w=1;w<=30;w++){
   let J=pow2(m+1+v+w)-B,K=pow2(v+w)+V-C;
   if(J>0n&&J>K){good+=base/pow2(w-1);break}
   let z0=mod((pow2(w)-1n)*inv(C,pow2(w+1)),pow2(w+1));
   let modQ=pow2(v+w+1),q1=mod((1n+V*z0)*inv(a,modQ),modQ);
   if(J>0n&&J*q1>K)good+=base/pow2(w);
  }
 }
 covered+=good;
}
let remain=den/6n-covered;
if(remain*1000000n>=den*64010n)throw Error("density");
console.log(String(remain),String(den));
```

## Literal true-map control

Check every bad-reserve pair m=1..14, odd q<4096, giving 14,336 cases. The following checks only true accelerated trajectories, including the same-time common-future seam (no projected descent substituted).
```js
function S(n){let x=3n*n+1n;while(x%2n===0n)x/=2n;return x}
function v2(x){let v=0;while(x%2n===0n){x/=2n;v++}return v}
let checks=0;
for(let m=1;m<=14;m++)for(let q=1;q<4096;q+=2){
 let Q=BigInt(q),a=3n**BigInt(m)*Q,v=v2(a-1n);if(v<2)continue;
 let n=2n**BigInt(m+1)*Q-1n,z=(a-1n)/2n**BigInt(v),u=(3n*a-1n)/2n;
 if(v%2===0){
  let j=v/2-1,y=u;for(let k=0;k<j;k++)y=S(y);let b=3n**BigInt(j+1)*z;
  if(y!==2n*b+1n)throw Error("even");
  let w=v2(b+1n),q2=(b+1n)/2n**BigInt(w);
  if(v2(3n**BigInt(w)*q2-1n)===1){let x=y,t=b;for(let k=0;k<=w;k++){x=S(x);t=S(t)}if(x!==t)throw Error("join")}
  if(((m===1&&v===2)||(m===2&&(v===2||v===4)))&&b>=n)throw Error("smaller");
 }else{
  let j=(v-1)/2,y=u;for(let k=0;k<j-1;k++)y=S(y);
  if(y!==4n*3n**BigInt(j)*z+1n)throw Error("odd");
  let r=S(y),c=3n**BigInt(j+1)*z+1n;
  if(r!==c/2n**BigInt(v2(c)))throw Error("exit");
  if(m===2&&v===3&&r>=n)throw Error("descent");
 }
 checks++;
}
console.log(checks);
```

Three archive roots: [affine endpoint content](https://github.com/eliottcassidy2000/math/commit/77aed30fb60819b4adf7a1e2b8207d2ab4d8e189), [composable descent packets](https://github.com/eliottcassidy2000/math/commit/b5856050379c343303db3e4bea32074ac1c44af8), [curvature reset](https://github.com/eliottcassidy2000/math/commit/78c6574c3ebef14b66fc7a925d1a17be9b1e1db9). Weil's correlated Hydra hazard formula (80e6496de4e3278aa504b5f1c364bf8a706f820e) is the relevant caution: the new half-good probability follows from the exact congruence of z, not assumed independent random Collatz iterates. Hadamard's opposite-end packet valuation similarly tracks the literal carry. The unconditional modified-map proof still does not establish the true plus-side seams for every uncovered integer.
