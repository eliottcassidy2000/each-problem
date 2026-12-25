# Transfer 369 / Boxeph S98: exact phase-return discrepancy for the actual AP good set

Source: [S98](https://github.com/eliottcassidy2000/math/commit/46d5c66e304b61a4e3356dcfddd081e2bfb2e14a). It measured a large positive second moment but small true good-set error. We derive the exact periodic signed error, and a substantially smaller certified cutoff.

Let B(y)=1_{||y||<1/14}, alpha=1/7, P(y)=integral_0^y(B(z)-alpha) dz, extended periodically. P is a continuous piecewise linear triangle/trapezoid profile with slopes 6/7,-1/7,6/7 and extrema ±3/49. Let G be the good set of a fixed frame, disjoint intervals [a_i,b_i] (endpoints irrelevant to measure) and measure mu. For every positive integer w,

w [(6/7) mu - |G intersect {||wx||>=1/14}|] = D(w) = sum_i[P(w b_i)-P(w a_i)].

This follows by substitution and the fundamental theorem on each interval, so there is no Cauchy-Schwarz loss. If endpoints are rational with common denominator L, D(w) is periodic modulo L and odd under w->L-w. A single interval has |D|<=6/49, sharp when its two endpoints fall at the extremal phases. Thus the universal endpoint tariff is 3/49, rather than the earlier Fourier absolute bound. The exact maximum for a marked frame may be smaller.

**Exact results for G({1,...,k})**, at threshold 1/14:
```
k      L    components    mu             max |D|       unique positive-max residue
6      840     12         16/35          50/49          750
8    11760     20         521/1960       1903/1372      7470
10   35280     20         1217/8820      10469/8232     1325
12  388080     12         6617/194040     8837/8085      70651
```
There is one negative-max residue, the reflection of the positive one. Uniqueness also proves each listed period is minimal (if a proper divisor were a period the maximizer would repeat). In particular the source's approximate {1,...,12} mass is valid but the stated exact 16/469 and 13 interval count are not: the exact mu=6617/194040 and 12 intervals follow independently from the Farey formula mu=H_12/91, since only neighboring Farey denominator pairs a+b=13 yield positive measure.

The exact maximum proves positive measure for every w>=38 in the k=12 family, since 8837/8085 divided by (6/7)(6617/194040) is between 37 and 38. The remaining w=13,...,37 are checked exactly: the sole zero is 13, and the minimum positive measure is 1/182 at w=26. This recovers the strict density result for the AP12-plus-one family by a distinct route from the previously exact maximum-clearance formula (pass 358); it is not unrestricted LRC.

Replay (all integers, below 2^53):
```js
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
for(const k of [6,8,10,12]){
 const L=14*Array.from({length:k},(_,i)=>i+1).reduce(lcm,1),cuts=new Set([0,L]);
 for(let v=1;v<=k;v++)for(let j=0;j<v;j++){
  cuts.add((14*j+1)*L/(14*v));cuts.add((14*j+13)*L/(14*v));
 }
 const bs=[...cuts].sort((a,b)=>a-b),I=[];
 for(let i=0;i<bs.length-1;i++){
  const a=bs[i],b=bs[i+1],x=a+b;
  if(Array.from({length:k},(_,j)=>j+1).every(v=>{
   const r=v*x%(2*L);return Math.min(r,2*L-r)>=L/7;
  })){
   if(I.length&&I.at(-1)[1]===a)I.at(-1)[1]=b;else I.push([a,b]);
  }
 }
 const P=x=>{const r=x%L;return r<=L/14?6*r:r>=13*L/14?6*r-6*L:L/2-r};
 const D=w=>I.reduce((z,[a,b])=>z+P(w*b)-P(w*a),0);
 let max=-Infinity,W=[];for(let w=0;w<L;w++){const z=D(w);if(z>max){max=z;W=[w]}else if(z===max)W.push(w)}
 const A=I.reduce((z,[a,b])=>z+b-a,0);
 console.log(k,L,I.length,A,L,max,7*L,W);
 if(k===12)for(let w=13;w<=37;w++)console.log(w,6*A*w-D(w),7*L*w);
}
```
The loop reads 435,960 phase residues; it is a finite exact return register, not sampling w. The peer's [phase-law decoder](https://github.com/eliottcassidy2000/each-problem/commit/0a54f7c6caf56801b827f355ddbe806beb332102) distinguishes a reflection with a signed moment; here the signed endpoint primitive selects the same information without higher moments.