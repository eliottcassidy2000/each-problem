# Dyadic centered pairs miss at least a third of these octahedral windows

Let O(n)=(2n³+n)/3. The candidate seven-summand chart uses three symmetric pairs centered at the same power of two c, together with one positive singleton O(b). This is a proof obstruction for that chart, not a counterexample to Pollock. It complements the [prior positive-density result for dyadic centers](https://github.com/eliottcassidy2000/math/blob/6c569d480e32ede605b5a9c7299aa427931da771/05-knowledge/results/pollock_octa_dyadic_actual_short_interval_density_20261210.md). [Brady's published theorem](https://academic.oup.com/jlms/article-abstract/93/1/244/2459335) gives unrestricted seven positive octahedra for N>exp(10^7); its theorem does not close the finite gap under that explicit cutoff.

**Theorem.** For each power of two A≥1024, in the integer interval [4A³,4A³+A³/64], at least a third of the targets have no representation by three symmetric pairs with any common dyadic center and one positive singleton. This holds even allowing index zero inside a symmetric pair and relaxing away all three-square restrictions.

The pair identity is O(c+h)+O(c−h)=2O(c)+4ch². Positivity implies |h|≤c. Thus every such target is of the form

    N=6O(c)+4cS+O(b),    0≤S≤3c²,    b≥1,

with S a sum of three squares in the box. For the upper bound on what the chart covers, allow every integer S in that range. Write X=4A³ and L=A³/64. For a fixed b and c at most L/(4c)+1 values of N in the interval can occur. No c>A is possible, since the next center is 2A and its baseline already exceeds X+L.

- **Top c=A.** The pair baseline is 4A³+2A, so O(b)≤L and b≤A/3 (O(b)≥2b³/3 and 3/128<1/27). This chart contributes at most (A/3+1)(L/(4A)+1).
- **Middle c=A/2,…,A/32.** Now b≥4A/3: O(b)≥4A³−16c³−2c≥2A³−A≥O(4A/3). Over the possible b interval the derivative of O is at least 3A². The possible O(b) values lie in an interval of width at most L+12c³, so there are at most (L+12c³)/(3A²)+1 possible integer b. Multiply each by L/(4c)+1 and sum.
- **Tail c≤A/64.** Since O(2A)>X+L, there are at most 2A choices of b for each c. Multiply by 3c²+1, and sum the dyadic squares using Σ_(c≤A/64)c²≤(4/3)(A/64)².

The main terms, divided by L, give 1/12 + 62/768 + 341/1024 + 1/8 = 637/1024. For clarity, the middle sums are Σ A/c=62 and Σ c²/A²=341/1024; c runs through the five marked middle centers. With k=log₂ A and A≥1024, the combined error is at most (63/256)A²+(3+2k)A. Indeed the top error is at most A²/256 + A, the middle error at most (31/128)A²+2A, and the tail error at most 2kA. Divide by L and use k≤A/32 to get an error at most 79/(4A)+192/A². The resulting upper bound is less than 2/3, uniformly from A=1024 onward. There are L+1 integer targets, so the missing proportion is at least one third.

## Replay and what to try next

For the exact square-box chart (not the relaxation), at A=16,32,64,128,256 the dyadic centers reach 9,66,617,5090,43483 targets from windows of size 65,513,4097,32769,262145. Allowing **all** positive integer centers at A=16,32,64,128 raises coverage to 60,507,4096,32769. Exact finite holes in the all-center chart include 16,397; 131,212; and 1,050,123 in the first three windows respectively. They are not Pollock exceptions: they are sums of just four positive octahedra, at indices (10,17,20,22), (21,22,43,46), and (2,32,80,101).

The filter therefore identifies a real proof choice: can an interval of nondyadic centers close these gaps uniformly at large height, or do some targets require unequal pair centers? Local solvability alone does not adjudicate that.

```js
const O=n=>(2*n*n*n+n)/3;
function coverage(A,dyadic){
 const X=4*A**3,L=A**3/64,F=new Uint8Array(L+1);
 for(let c=1;6*O(c)<=X+L;c=dyadic?2*c:c+1){
  const S=new Uint8Array(3*c*c+1);
  for(let i=0;i<=c;i++)for(let j=i;j<=c;j++)for(let k=j;k<=c;k++) S[i*i+j*j+k*k]=1;
  for(let b=1;6*O(c)+O(b)<=X+L;b++){
   const base=6*O(c)+O(b);
   for(let s=Math.max(0,Math.ceil((X-base)/(4*c)));s<=Math.min(S.length-1,Math.floor((X+L-base)/(4*c)));s++)
    if(S[s])F[base+4*c*s-X]=1;
  }
 }
 const missing=F.findIndex(x=>!x);
 return [A,L+1,F.reduce((a,b)=>a+b,0),missing<0?null:X+missing];
}
for(const A of [16,32,64,128,256]) console.log("dyadic",coverage(A,true));
for(const A of [16,32,64,128]) console.log("all centers",coverage(A,false));
```
