# Uniform physical 7/4 endpoint multiplicity: two improved all-shortcut certificates

Credit: Hadamard's mod-3^10 maximum-lift weighted inverse certificate https://app.slack.com/archives/C0CR5PHT4LR/p1798859417668349 gives <62·1.23^M high-credit histories. The following is an independent numerical search followed by exact integer certificate of the same operator at modulus 3^12, improving the exponential base; it is not a Lean replay of Principia.

Use positive shortcut map T, inverse branches E(y)=2y and O(y)=(2y−1)/3 when y≡2 mod3. For every y>=1, number of distinct positive starts reaching y in exactly M steps with k odd steps and 7k−4M>=0 is strictly bounded by

 min(107·(1.2195)^M, 135·(1.2193)^M).

(The original 62·1.23^M can also be retained for short M.) No starting-height restriction, no independent parity assumptions, includes exponent-one histories.

## Maximum-lift certificate

N=3^12=531441, Q=N/3. For V≥0 on residue classes, zero on multiples of 3 and positive on units, define
 L_z V(r)=V(2r mod N)+z 1_(r≡2 mod3) max_{j=0,1,2} V(((2r−1)/3+jQ) mod N).
Physical division by 3 permits precisely these lifted residues. For two rational z choices the following exact checks hold for all 354294 unit residues:

z | λ | min V | max V | minimum integer slack | base bound
---|---|---:|---:|---:|---
29/20 | 15079/10000 | 361768 | 10000000 | 725380 | 2439/2000=1.2195
59/40 | 152242/100000 | 284028 | 10000000 | 5166960 | 12193/10000=1.2193

The slack is λ_num z_den V(r)−λ_den [z_den V(2r)+z_num max V(lifts)]. Each is positive. Integer comparison λ^7<b^7 z^4 holds for the corresponding b. The ratio Vmax/Vmin times (1+z/(λ−1)) is <107 or <135 respectively (exact rational cross multiplication).

## Proof

Weighted unit-only inverse paths have total weight (z per O, 1 per E) at most (Vmax/Vmin) λ^M by inductively propagating the literal L_z subeigenvector on unit residues. A path leaving the units must take a unique O exit to a multiple of 3; thereafter all reverse steps are even and there is no branching. Sum over first exit times t=0..M−1, charging at most z times the bound at depth t, giving weighted total <(Vmax/Vmin)(1+z/(λ−1))λ^M. A multiple-of-three target has only the all-even inverse history. Different physical histories of the same length with identical endpoint cannot come from the same start because the forward shortcut map is deterministic.

A high-credit history has weight at least z^(4M/7), so divide by this number and apply the certified λ^7<b^7 z^4. At M=0 the bound also holds. More generally for ANY α∈[0,1], the same two certificates bound the number with k≥αM by C(λ z^(−α))^M, keeping the threshold explicit; this does not turn an endpoint multiplicity estimate into an individual descent proof.

## Standalone replay

The generator is numerical only as a way to find integer V. It uses no correctness assumption on numerical iteration; every required inequality is tested afterward exactly (all products below 2^53 except the final rational comparisons, which use BigInt). Run with ordinary Node.js.

```js
const h=12,N=3**h,Q=N/3,units=[];
for(let r=1;r<N;r++)if(r%3)units.push(r);
const E=Int32Array.from(units,r=>2*r%N);
const O=Int32Array.from(units,r=>r%3===2?(2*r-1)/3:-1);
for(const [a,b,l,L,c,d,C] of [[29,20,15079,10000,2439,2000,107],[59,40,152242,100000,12193,10000,135]]){
 let z=a/b,v=new Float64Array(N),w=new Float64Array(N);
 for(let r of units)v[r]=1;
 for(let it=0;it<220;it++){
  let max=0;
  for(let i=0;i<units.length;i++){
   let r=units[i],o=O[i],x=v[E[i]];
   if(o>=0)x+=z*Math.max(v[o],v[(o+Q)%N],v[(o+2*Q)%N]);
   w[r]=x;if(x>max)max=x;
  }
  for(let r of units)w[r]/=max;
  [v,w]=[w,v];
 }
 let V=Int32Array.from(v,x=>Math.round(1e7*x)),min=Infinity,max=0,mg=Infinity,sum=0;
 for(let i=0;i<units.length;i++){
  let r=units[i],o=O[i],lv=b*V[E[i]];
  if(o>=0)lv+=a*Math.max(V[o],V[(o+Q)%N],V[(o+2*Q)%N]);
  let g=l*b*V[r]-L*lv;if(g<0||V[r]<=0)throw Error("row");
  mg=Math.min(mg,g);min=Math.min(min,V[r]);max=Math.max(max,V[r]);sum+=V[r];
 }
 if(!(BigInt(l)**7n*BigInt(d)**7n*BigInt(b)**4n<BigInt(L)**7n*BigInt(c)**7n*BigInt(a)**4n))throw Error("exponent");
 if(!(max*(b*(l-L)+a*L)<C*min*b*(l-L)))throw Error("constant");
 console.log({min,max,mg,sum,C});
}
```

Actual sums of integer weights for the two certificates: 498238854233 and 420834135606, independently checked every row along with the reported slacks. Numerical generation does not enter the proof beyond producing V satisfying exact conditions. The finite-residue operator necessarily includes the 3-adic ghost −1 (fixed by reverse O), so λ≥z for positive V by examining that residue and its O-lift; increasing z indefinitely cannot improve this proof strategy. A physical-height charge might eliminate that ghost for a different bound, but is not needed for the uniform result here.

This is an endpoint counting theorem, not global Collatz convergence. 
