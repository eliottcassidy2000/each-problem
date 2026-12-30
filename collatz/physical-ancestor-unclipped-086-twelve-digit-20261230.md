# Unclipped uniform physical ancestor exponent 43/50 with only 18 gaps
2026-12-30. Extends the peer's complete [two-price stop proof at .85](https://github.com/eliottcassidy2000/each-problem/commit/18b44966e1fbcc2b6bf5066c6301fd2c262d2686). Its proof yields root-independent O(log R) depth, without clipping the true contraction g1=2/3. The exact certificate below raises the exponent to .86, with gap cap 18 rather than 36. Independent replay of the .85 verifier with cap18 also passes, with slack 6081826666.

Set s=43/50, q=3^12=531441, D=10^9, potential normalization L=10^6. The minimum-over-three-lift operator uses all actual unit odd predecessors with a<=18 and weights W_a <= D*(3/2^a)^s. Normalize and round down for 40 steps. Final unit potential min3620, max1000000; worst of 1,062,882 physical lift inequalities has exact positive slack 7,319,838,875.

The normalized child probabilities give every leaf at multiplier crossing H probability <=(max h/min h) H^-s. Each node has at least two positive-weight children (both occur by delay6), so every path of depth >=c log H has probability <=H^-s regardless of multiplier. Stop at whichever bound occurs first. All endpoints are below B H u, B=2^18/3, and the initial off-cycle unit predecessor makes endpoints distinct. This is exactly the peer's two-price proof; the new achievement is the explicit shorter-gap arithmetic certificate. It proves >=cR^.86 distinct odd unit ancestors below Ru for each positive odd unit u, within O(log R) accelerated odd steps. Combining with the marked sharp gain bank yields the same exponent for fresh visitors on the novel-root subpopulation; not a claim of optimality or priority in wider literature.

```js
const m=531441,n=2*m/3,D=1000000000,L0=1000000,A=18,
W=[0,1417223949,780823160,430196517,237017871,130585602,71946471,39639092,21839259,12032395,6629279,3652418,2012309,1108686,610833,336540,185417,102156,56283];
const rhs=BigInt(D)**50n*3n**43n;
for(let a=1;a<=A;a++)
 if(BigInt(W[a])**50n*2n**BigInt(43*a)>rhs)throw Error("weight");
if(W.reduce((a,b)=>a+b,0)*L0>=2**53)throw Error("unsafe");
const idx=x=>Math.floor(2*x/3);
const rows=Array.from({length:3*n},()=>[]);
for(let u=1;u<3*m;u++)if(u%3){
 let id=3*idx(u%m)+Math.floor(u/m),v=u;
 for(let a=1;a<=A;a++){
  v=2*v%(3*m);
  if(v%3===1){let w=(v-1)/3;
   if(w%3&&W[a])rows[id].push(idx(w),W[a]);
  }
 }
}
let h=new Float64Array(n).fill(L0),nh=new Float64Array(n);
function sweep(){
 let min=Infinity,max=0;
 for(let i=0;i<n;i++){
  let best=Infinity;
  for(let l=0;l<3;l++){
   let row=rows[3*i+l],sum=0;
   for(let j=0;j<row.length;j+=2)sum+=row[j+1]*h[row[j]];
   best=Math.min(best,sum);
  }
  nh[i]=best;min=Math.min(min,best-D*h[i]);max=Math.max(max,best);
 }
 return {min,max};
}
for(let j=0;j<40;j++){
 const {max}=sweep(),M=BigInt(max);
 for(let i=0;i<n;i++)nh[i]=Number(BigInt(nh[i])*BigInt(L0)/M);
 [h,nh]=[nh,h];
}
const {min}=sweep();
if(min!==7319838875||h.reduce((a,b)=>Math.min(a,b),L0)!==3620||
 h.reduce((a,b)=>Math.max(a,b),0)!==L0)throw Error("certificate");
console.log({rows:rows.length,min});
```

The unadjusted positive transfer's annealed ceiling is now near one, rather than .683; the gap cap 18 changes it only slightly. The current result does not settle the limiting worst-case exponent or positive-orbit convergence.
