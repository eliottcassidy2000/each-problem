# Uniform physical suffix-record price at integer exponent three

This extends the [cyclic doubling certificate at 157/50](https://github.com/eliottcassidy2000/each-problem/commit/c4696d7513566a055b627d4965d47991ce7c6a89) all the way down to the integer exponent 3, retaining the same rational tilt r=13/20. Lift the finite unit-residue potential from levels 9 through 13, initializing each higher level by reduction modulo the preceding one. At final modulus N=3^13=1594323 the same exact cyclic verifier yields QF<=6631/10000 F for every unit residue and all three lifts modulo 3N. Here Q, legal reverse exponents and record words are defined exactly as in the prior proof.

The contraction for s=3 follows by exact fourth power:

\[
(6631/10000)\lambda^3 r^{-7/4}<1
\]
iff
\[
6631^4 3^{12}20^7<10000^4 2^{21}13^7 .
\]
Numerically this strict factor is approximately .99985481116; the proof uses the integer inequality, not the decimal.

## Reproducible candidate and exact verifier

The damped normalized iteration only proposes the potential. The integer verification is decisive and does not presume floating convergence. In particular this is not an assertion that the chosen potential is optimal.

```js
const r=13/20,S=2**30;
let prev=null,NP=1;
for(let L=9;L<=13;L++){
  const N=3**L,M=3*N,C=2*N;
  let f=new Float64Array(N);
  for(let i=1;i<N;i++)if(i%3)f[i]=prev?prev[i%NP]:1;
  for(let it=0;it<(L===9?120:70);it++){
    let q=new Float64Array(N),v=1,H=r/(1-r);
    for(let j=0;j<2*C;j++){
      let h=v%3===1?f[(v-1)/3]:0;
      v=(v%2===0?v:v+M)/2;
      H=r*(H+h);
      if(j>=C){let i=v%N;if(H>q[i])q[i]=H}
    }
    let max=0;
    for(let i=1;i<N;i++)if(i%3)max=Math.max(max,q[i]);
    for(let i=1;i<N;i++)if(i%3)f[i]=Math.sqrt(q[i]/max*f[i]);
    let mx=0;for(let i=1;i<N;i++)mx=Math.max(mx,f[i]);
    for(let i=1;i<N;i++)if(i%3)f[i]/=mx;
  }
  prev=f;NP=N;
}
const N=NP,M=3*N,C=2*N,F=Int32Array.from(prev,z=>Math.round(z*S));
let minF=S,maxF=0;
for(let i=0;i<N;i++){
  if(i%3===0){if(F[i]!==0)throw Error('nonunit');continue}
  if(F[i]<=0)throw Error('nonpositive unit');
  minF=Math.min(minF,F[i]);maxF=Math.max(maxF,F[i]);
}
if(minF!==15368115||maxF!==S)throw Error('weight bank');
let Q=new Float64Array(N),v=1,H=Math.ceil(13*maxF/7);
for(let j=0;j<2*C;j++){
  let h=v%3===1?F[(v-1)/3]:0;
  v=(v%2===0?v:v+M)/2;
  H=Math.ceil(13*(H+h)/20);
  if(j>=C){let i=v%N;if(H>Q[i])Q[i]=H}
}
if(v!==1)throw Error('cycle');
for(let i=1;i<N;i++)if(i%3 && 10000*Q[i]>6631*F[i])throw Error('row');
if(!(6631n**4n*3n**12n*20n**7n < 10000n**4n*2n**21n*13n**7n))
  throw Error('strict contraction');

```

There are 1,062,882 positive unit weights and 3,188,646 checked unit-lift rows in the full orbit. The largest observed rounded ratio is .6620128891231375, below .6631. The integer arithmetic stays comfortably below 2^53: the verifier's Q bound is on the order of 2^31 and multiplication by 10,000 is exact. The same primitive doubling orbit, upward rounding and induction in the earlier theorem establish that QF upper bounds every actual legal one-step continuation. All distinct physical record sources u of odd target v>=3 therefore obey
\[
\sum u^{-3}\le C v^{-3}
\]
for a universal finite C, with geometric depth tail, using the normalized offset bound of the prior suffix-record theorem. Likewise for reciprocal Discharge debts on a hypothetical escaping component.

The number three here is an actual proved power-price threshold available from this certificate, not an assertion that the exact optimal exponent equals three. It does not imply the harmonic exponent1 bound needed for the new semantic birth ledger or the Principia boundary theorem. In particular the fixed finite forward-guard obstruction still applies to unrestricted harmonic record tariff. No unrestricted convergence theorem is claimed.
