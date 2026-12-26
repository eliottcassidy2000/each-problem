# Coupling shell counts and lift weights brings the cycle ceiling to 2^76

2026-12-26. This combines the [literal weighted lift certificate](https://github.com/eliottcassidy2000/each-problem/commit/485aae6e965d3a3d1b23df818ee39cd79509f94d) with the collaborator's partial-owner cap and convex midpoint bound. It proves that every hypothetical positive shortcut cycle with minimum ≥2^76 has t=ceil(a log₂3), for t steps and a odd sites. It does not prove nonexistence.

Use the same choices m=k−d and B=2^(d+1)3^o+o, now d≤10. Let J=bitlength(B−1)−1<k. In the owner bound replace the final shell count by min(N_J, floor((B−2^J)/2)); the floor is exactly the number of odd positions available below B. Call the resulting upper bound on the number of low sources A. A rare residue appears at most once in each of the 2^d blocks; there are at most R rare sites in each block. Minimize count bounds A+2^dR to get a common cap N on shell occupancy.

The extra step is using this cap **within every weighted candidate**, not merely taking the smaller of the separate weighted and count-only bounds. To maximize reciprocal mass in the candidate's relaxation, charge up to A low sites to block zero, ignoring its capacity, and put up to R rare sites per block. With total count limited by N, the rearrangement bound fills block zero up to min(N,A+R), then subsequent blocks in order, at most R each. Each site in block i has scaled reciprocal weight ≤2^d/(2^d+i), rounded upward in the integer implementation. Moving low sources to block zero only increases the relaxation since its weight is maximal. The relaxation discards disjointness only in the direction of an upper bound. It is valid even if another horizon supplied the cap N.

As a separate bound the odd positions at the bottom of the full shell maximize reciprocal mass for a fixed count N. Then midpoint convexity bounds it by ½log(1+2x)≤x−x²+4x³/3, x=N/2^k. Taking the minimum of this and the capped weighted candidates gives a certified finite sum <2.078021 through 1536 at K=76.

For the tail use the earlier d=0, o=floor(.58k) test. H₂(.58)<.982 is the integer inequality in the replay. Blocks of 56 starting at 1512 bound the rare contribution by 112·2^(−27)<.000000835. The low-owner coefficient is at most 75 Σ_(h≥60)(25h+25)4^(−h)<10^(−20). Thus S_o<2.078023<3 ln2 (e.g. use the first five positive terms of the series for ln2=2 arctanh(1/3)). The cycle defect is at most S_o/3, which yields the ceiling.

```js
const run=(K=76,L=1536,D=10)=>{
const Q=1n<<32n,U=Array.from({length:D+1},(_,d)=>{let n=1n<<BigInt(d),a=[0n],w=[];for(let j=0n;j<n;j++){const W=(Q*n+n+j-1n)/(n+j);w.push(W);a.push(a.at(-1)+W)}return {a,w,n}});
const P=Array(L+1).fill(0n),ring=new Map([[1,[1n]]]),p3=[1n];let total=0n;
for(let k=1;k<=L;k++)p3.push(3n*p3.at(-1));
for(let k=1;k<=L;k++){
 if(k>1){let a=Array(k).fill(1n),p=ring.get(k-1);for(let j=1;j<k-1;j++)a[j]=p[j-1]+p[j];ring.set(k,a)}
 ring.delete(k-D-1);if(k<K)continue;
 const H=1n<<BigInt(k);let best=H/2n,options=[];
 for(let d=0;d<=D;d++){
   const m=k-d,p=ring.get(m),{n}=U[d];let R=1n<<BigInt(m-1);
   for(let o=1;o<=m;o++){
    R-=p[o-1];const B=2n*n*p3[o]+BigInt(o),J=(B-1n).toString(2).length-1;
    if(J>=k)break;
    if(B>=3n*n*p3[o])throw Error("owner");
    const C=(B-(1n<<BigInt(J)))/2n, NJ=P[J]-P[J-1];
    const A=BigInt(o)*(P[J-1]+(C<NJ?C:NJ)),count=n*R+A;
    if(count<best)best=count;options.push([d,R,A]);
   }
 }
 P[k]=P[k-1]+best;let z=Q*best;
 for(const [d,R,A] of options){
   const {a,w,n}=U[d],first=best<R+A?best:R+A;let left=best-first,f=Q*first;
   if(R>0n&&left>0n){let h=left/R;if(h>=n)h=n-1n;f+=R*(a[Number(h+1n)]-Q);if(h+1n<n)f+=(left-h*R)*w[Number(h+1n)]}
   if(f<z)z=f;
 }
 let num=Q*(3n*best*H*H-3n*best*best*H+4n*best**3n),den=3n*H*H,v=(num+den-1n)/den;
 if(v<z)z=v;total+=z<<BigInt(L-k);
}
if(total*1000000n>=2078021n*(Q<<BigInt(L)))throw Error("bound");
if(50n**500n>=2n**491n*29n**290n*21n**210n)throw Error("entropy");
return "weighted finite sum < 2.078021";
};
console.log(run());
```

Three archive lenses: the [isothermal hidden holonomy](https://github.com/eliottcassidy2000/math/commit/9a2931ff54421774a7140c53a9a1c7d827db558e) separates a held marginal from its compatible realization; the [exceptional Mondrian involution](https://github.com/eliottcassidy2000/math/commit/72f62252f4b52951039bad334e16e08c2db74292) exchanges literal half counts at fixed label count; the [smaller-side prime phase bound](https://github.com/eliottcassidy2000/math/commit/6d91ee00282b2881fcf5d48d2cd6b17f0238487c) suggests applying both physical-side caps before weakening a bound. The next independent test is applying actual endpoint-height eligibility per parity count inside each lift block.
