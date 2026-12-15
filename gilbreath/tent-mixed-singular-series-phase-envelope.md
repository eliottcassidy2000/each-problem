# Sharp phase envelopes for mixed tent singular series

The [same-scale concurrency ledger](https://github.com/eliottcassidy2000/math/blob/57aaae3f4326d9bcf89df6c214407f0d9194f131/research/gilbreath-tent-mixed-singular-series-concurrency.md) evaluates two tent weights at one shared scale. Keep a single clock but let the second template have an integer phase shift: on a fixed positive scale progression, evaluate the singular series \(S_A(t)\) and \(S_B(t+h)\). Restrict to \(h\ge0\) and assume both marginal means are positive. Write
\[
R(h)=\frac{\operatorname{mean}_t S_A(t)S_B(t+h)}
{\operatorname{mean} S_A\,\operatorname{mean}S_B}.
\]
For each prime \(q\) define \(R_q(a)\) similarly with uniform \(t\bmod q\) and the single local factors. Then
\[
\inf_{h\ge0}R(h)=\prod_q\min_{a\bmod q}R_q(a),\qquad
\sup_{h\ge0}R(h)=\prod_q\max_{a\bmod q}R_q(a).
\]
Extremal shifts need not attain the infinite products. The comparison is of weights, not of prime occurrences.

## Why finite tuning is exact in the limit

For fixed \(h\), the mixed Euler product follows from the cited shared-clock proof applied to the shifted affine forms. The two local mean factors are shift invariant. At a prime dividing the progression period all local weights are constant. Beyond a finite exceptional set independent of \(h\), each marginal collision-deficit profile is supported on at most the number of nonparallel pairs, with bounded values. Shifting the second merely translates its finite-field address. Thus the covariance expression in the same-scale proof gives \(R_q(a)=1+O(q^{-3})\) uniformly in \(a\); no exclusion depending on new cross-profile collisions is necessary. The product tail is uniformly close to 1. By CRT any finite list of minimizing (respectively maximizing) residues is realized by a nonnegative integer shift. This proves both identities. Averaging \(R_q(a)\) over \(a\) gives 1 exactly, so if one prime's local ratio is nonconstant, both signs of global covariance are realizable. More generally the average of \(R(h)\) over \(h\) is 1 by finite CRT and the same uniform convergence.

## A concrete mod-seven pair

Use words 1639 and 12700 at the common translation \(W=255255\), and scales \(s_A=Wt, s_B=W(t+h)\). At primes dividing \(W\) both patterns have all labels in one residue class, so the normalized ratio is 1. At q=19 the exact local minimum and maximum are 15314/16128 and 17005/16128, attained at shifts 16 and 12 respectively. Across primes 19 through 251, the products of minima and maxima are respectively less than 9/10 and greater than 11/10, as checked with integer products below.

For q>251, no parallel pair can coincide identically. Each pair has at most one collision per prime, so \(D_A,D_B\le\binom{18}{2}=153\) and the overlap is at most \(17\cdot153\). The product-of-local-means numerator is at least \((1-18/q)^2\). It follows that \(|R_q-1|\le3200/q^3\); the tail logarithm has absolute value at most \(3200/251^2\) using \(|\log(1+x)|\le2|x|\) here and the integral bound on \(\sum_{n>251}n^{-3}\). So choosing the minimizing residues through 251 by CRT gives a global ratio below 0.95, and the maximizing choice gives a ratio above 1.04, without any assumptions on the remaining shift residues.

```js
const A=[3,3,4,6,9,5,0,6,13,6,0,5,9,6,4,3,3];
const B=[4,4,3,1,4,8,13,7,0,7,13,8,4,1,3,4,4];
const prof=(z,p)=>{let a=[0];for(const x of z)a.push(a.at(-1)+x);
return Array.from({length:p},(_,t)=>p-new Set(a.map((x,i)=>(i+x*t)%p)).size);};
const bounds=p=>{const u=prof(A,p),v=prof(B,p);
 const su=u.reduce((a,b)=>a+b),sv=v.reduce((a,b)=>a+b);
 let hi=-Infinity,lo=Infinity, hmin=[],hmax=[];
 for(let h=0;h<p;h++){
  let z=0;for(let i=0;i<p;i++)z+=u[i]*v[(i+h)%p];
  if(z<lo){lo=z;hmin=[]} if(z===lo)hmin.push(h);
  if(z>hi){hi=z;hmax=[]} if(z===hi)hmax.push(h);
 }
 return {p,den:su*sv, numLo:p*lo,numHi:p*hi,hmin,hmax};
};
let lo=1n,hi=1n,den=1n;
for(let p=19;p<=251;p++){
 let prime=true;for(let b=2;b*b<=p;b++)if(p%b===0){prime=false;break;}
 if(!prime)continue;
 const r=bounds(p);lo*=BigInt(r.numLo);hi*=BigInt(r.numHi);den*=BigInt(r.den);
}
if(10n*lo>=9n*den||10n*hi<=11n*den)throw Error("sign brackets");
console.log(bounds(19));
```
