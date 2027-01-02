# Freezing bound 15291/10000 by an exact 3^13 comparison certificate

Read [Lagrange's stationary inverse equilibrium and entropy/dimension theorem](https://github.com/eliottcassidy2000/each-problem/blob/7085a63496359e50e0817b8e69587027ff48daab/collatz/lagrange-critical-pressure-entropy-dimension-and-freezing.md) and the [stopped-depth renewal dimension cap](https://github.com/eliottcassidy2000/each-problem/commit/eaea27fb1de51e6f38a210f6f4fe0b7fbf425cba). Extend the seminar comparison proof (Littlewood 1.54, Euclid 1.532, Gauss 1.5319, Heraclitus 1.53). The new threshold is **R(z)=z for z>=15291/10000=1.5291**, using Lagrange's equilibrium dimension theorem as the identified source premise. It is not a proof of Collatz convergence.

Take comparison tilt u=27/20. On 3^13 residue states independently obtained a positive integer vector certifying R(u)<=C=1457465/10^6. Use all three possible child lifts in each odd branch by taking their maximum. The iteration proposes the vector; the final integer inequality is the proof, not a presumed convergence of numerical iteration.

```js
const n=3**13,m=n/3,p=27,q=20,C=1457465;
let i2=new Int32Array(n),j=new Int32Array(m);
for(let i=0;i<n;i++) i2[i]=2*i%n;
for(let i=0;i<m;i++) j[i]=((2*(3*i+2)-1)/3)%m;
let v=new Float64Array(n).fill(1),w=new Float64Array(n),mx=new Float64Array(m);
for(let h=0;h<135;h++){
  for(let a=0;a<m;a++) mx[a]=Math.max(v[a],v[a+m],v[a+2*m]);
  let s=0;
  for(let y=0;y<n;y++){
    let x=q*v[i2[y]]+(y%3===2?p*mx[j[(y-2)/3]]:0);
    w[y]=x;if(x>s)s=x;
  }
  for(let y=0;y<n;y++)w[y]/=s;
  [v,w]=[w,v];
}
let V=new Int32Array(n);
for(let a=0;a<n;a++)V[a]=Math.max(1,Math.round(1e8*v[a]));
for(let a=0;a<m;a++)mx[a]=Math.max(V[a],V[a+m],V[a+2*m]);
let slack=Infinity;
for(let y=0;y<n;y++){
  const av=q*V[i2[y]]+(y%3===2?p*mx[j[(y-2)/3]]:0);
  const lhs=q*C*V[y],rhs=1e6*av;
  if(!Number.isSafeInteger(lhs)||!Number.isSafeInteger(rhs)||lhs<rhs)throw Error(y);
  slack=Math.min(slack,lhs-rhs);
}
console.log(n,slack); // 1594323, 9149300
```
This is an integer check for every compressed row, dominating all 4,782,969 one-more-digit physical rows; the count of vector entries is 1,594,323. Each product is at most 4.7*10^15 <2^53, so all checked arithmetic is exact (the floating proposal only determines V). A separate comparison at u=4/3 gave C=1450765/10^6 at the same depth with minimum slack1352295.

Put b=15291/10000, d=483/500, A=77/200. Suppose R(b)>b. The equilibrium state marginal supported on the critical divergence set implies h>0 and
```
log R(b)=h+alpha log b
h <= d(log2-alpha log3),
log R(b) <= log C + alpha log(b/u),
```
using its Hausdorff cap <=log_3[b/(b-1)]<d. (Here d is a dimension bound, not a word length.) If alpha<=A the comparison line is <log b. If alpha>A the entropy line is decreasing in alpha, since b<3^d, and is also <log b. All strict inequalities are exact as verified below.

```js
let pow=(a,b)=>BigInt(a)**BigInt(b);
if(!(pow(15291,500)<pow(5291,500)*pow(3,483)))throw Error("dimension");
if(!(pow(291493,200)*pow(10000,123)*pow(20,77)
   <pow(200000,200)*pow(15291,123)*pow(27,77)))throw Error("low alpha");
if(!(pow(2,96600)*pow(10000,61500)
   <pow(15291,61500)*pow(3,37191)))throw Error("high alpha");
if(!(pow(15291,500)<pow(10000,500)*pow(3,483)))throw Error("slope");
```
This contradicts R(b)>b. The all-odd loop gives R(b)>=b; monotonicity of R(z)/z proves the frozen half-line. The bound is stronger than the previous b=1.53 result, but the exact freezing threshold is still unresolved.

The [independent finite-core reset argument](https://github.com/eliottcassidy2000/each-problem/commit/afc6af24b5ae385c4ffc1ff6017d241920f5394b) excluded rational critical divergence outside the -1 basin for R>1.819345285..., while Lagrange's stricter phase proof gives a stronger rational classification above the true freezing threshold. The new comparison therefore narrows the actual frozen regime rather than confusing that physical upper bound with a spectral formula.

Three archive lenses: [degree-sensitive detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033), [dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51) and [physical return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60). Actual signed inequalities plus a dimension comparison, not a numerical fit.
