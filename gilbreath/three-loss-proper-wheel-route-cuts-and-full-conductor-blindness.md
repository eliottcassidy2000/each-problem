# Proper CRT reads miss one cut but can veto the route

Use the [Sierpiński read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/5ce68e5636c3d1b19ad9587542d415b481fc646d/abstract-concepts/sierpinski-interval-reads-cyclic-winding-and-sign-reconstruction.md) for the distinction between aliasing a specified linear read and missing every obstruction. The [six-axis checkerboard](https://github.com/eliottcassidy2000/math/blob/4dd774611c0b89c342007abcd00ab46bfb6f84ab/research/gilbreath-full-conductor-blind-spot-in-proper-wheel-margins.md) proves a real blindness for the *specified* cut at 255255. But the implicated low-cost route must pass other cuts, not just that one.

Use exactly the same hypothetical slab as the [full wheel fence](https://github.com/eliottcassidy2000/math/blob/c2283ff5afb751533e205c23e72a8cf2dd2ed6f9/research/nine-clock-joint-petersen-seams-divisor-obstruction-and-residue-fence.md): N=345744867380 gaps, H≡−2 mod 255255, and Q=sum t_i≤259308653508 for the t_i in the physical gaps 2(1+Ht_i). Let w divide 255255, d=(w+1)/2, u=p/4 mod w, and L_c(u)=[u−c]_w. All prime labels in the slab are units as in the full-wheel setup. Reduce the same walk modulo w. As in the [directional cut identity](https://github.com/eliottcassidy2000/math/blob/636401fb4b3c31b4a61f9b665d9478a743a98130/research/gilbreath-synchronized-wheel-sharp-residue-mass-transport.md),

    Q ≥ dN − w B_c + L_c(u_0) − L_c(u_N).

Hence even without reading endpoints, B_c≥floor((dN−259308653508)/w). No stationarity or equidistribution is used here. The normalization u=p/4 is compatible at all divisors.

At w=15 take c=11 and d=8: the marked coordinates are {4,7,8}, i.e. prime residues {1,13,2} modulo 15. The count excludes the terminal prime. To pass the span cap one needs at least **167110019035** of the N labels in these three classes. The uniform benchmark is 3N/8=129654325267.5. This requires **37455693767.5** extra labels, or approximately **10.83333 percentage points** above the natural 3/8 baseline. The full-conductor cut needs about 33.4 million extra labels for its own interval. Passing that one check does not pass the smaller-wheel check.

In particular, **neither** checkerboard histogram can be the residue histogram of a modular walk with the specified cost cap. Its counterexample is intact as an information statement about the full-conductor cut. In both witnesses the mod-15 margin is just the projection of the stated uniform floor plus the 84020 remainder labels. The checkerboard cannot change that projection, and even placing every remainder label on the marked mod-15 arc is more than 37 billion short. This eliminates the witnesses from the low-cost route without any judgment about consecutive-prime realizability.

## Best uniform-reference excess among the 62 proper nontrivial divisors

For each w the endpoint-free quota is independent of c; thus the best count threshold relative to a uniform reference uses the cut with the fewest marked units. The following exact enumeration compares quota minus benchmark (not PNT error bounds). Modulus 15 wins against every other proper divisor; the runner-up is 21, needing 24696061813 2/3 excess labels, or 7.14286 percentage points. A different metric using the precision of a specific analytic estimate may prefer a different modulus.

```js
const N=345744867380n,Q=259308653508n,P=[3,5,7,11,13,17];
const gcd=(a,b)=>b?gcd(b,a%b):a, rows=[];
for(let m=1;m<63;m++){
 const w=P.reduce((s,p,j)=>m>>j&1?s*p:s,1), d=(w+1)/2;
 const U=Uint8Array.from({length:w},(_,i)=>+(gcd(w,i)===1));
 const n=U.reduce((a,b)=>a+b,0);
 let a=0; for(let i=w-d;i<w;i++)a+=U[i];
 let best=a;
 for(let c=0;c<w;c++){
  a+=U[c]-U[(c+w-d)%w];
  best=Math.min(best,a);
 }
 const B=(BigInt(d)*N-Q)/BigInt(w), e=B*BigInt(n)-BigInt(best)*N;
 rows.push({w,n,best,B,e});
}
rows.sort((a,b)=>{
 const x=a.e*BigInt(b.n)-b.e*BigInt(a.n);
 return x>0n?-1:x<0n?1:0;
});
if(rows[0].w!==15||rows[0].best!==3||rows[0].B!==167110019035n||
   rows[1].w!==21||rows[1].best!==5||rows[1].B!==168756423222n)
 throw Error('proper-wheel order');
```

All claims concern a necessary condition on one fixed slab type. No distributional bound here ensures the three classes remain below 48.33333% in *every* relevant physical interval. That specific low-modulus prime-count question, or a proof from adjacency and consecutive-prime constraints, is a valid next target without a full-conductor estimate for this route.
