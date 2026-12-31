# A sharp marked dimension bracket for the physical 3+hair Collatz boundary

31 Dec 2026. Extends [Erdős's actual ternary macro tree](https://github.com/eliottcassidy2000/each-problem/commit/40b0ce7ad1c8818d868b3675cfe7085c82a990d8) and [the distinct Fibonacci forward cylinder tree](https://github.com/eliottcassidy2000/each-problem/commit/f681d960b20a3412a02e29e2654ddb8129eda810). All rays here remain in the known positive inverse basin. The raw visual distance is 2^-L for shared inverse prefix length L. Isolated terminal doubling hairs are countable and do not change Hausdorff dimension.

## Result
The actual live inverse-end set at every positive 3-unit root in the stopped basin has Hausdorff dimension between
  log_2(10000/7505) = 0.4140760230...
and
  log_2(10000/7493) = 0.4163846434... .
This shrinks the previous interval [0.32012585,0.49410908] by a factor exceeding 75. The heuristic log_2(4/3)=0.415037499... lies inside; equality is NOT proved.

A stricter bound for the ends with infinitely many raw prefixes of nonnegative cumulative winding D=7A-4L (A odd inverse moves, L raw moves) is
  dim_H <= log_2(200/161)=0.3129393117... .
This is a bound on an actual subset of the inverse boundary, carrying both parity and physical edge lengths, not on positive-integer density or the reflected maximum debt.

## Proof: one extra lift, not independent branches
A macro wait is y->64y, length 6, zero odds. Two other live exits are y->(2^l y-1)/3 with l in 1..6, those for which 2^(l-1)y=2 or 8 mod9. Exactly one odd move occurs. Discard the terminal 3-divisible hair. For a potential w on units mod M=3^k, to check each parent residue a it is necessary and sufficient to evaluate the three shared lifts a+bM, b=0,1,2, because both odd children consume one ternary digit. The two child residues from a given lift must be tested together. The wait child is deterministic modulo M. Let R=r^6 z^-24 w(64a) + sum_{l} r^l z^(7-4l)w((2^l(a+bM)-1)/3). All potential arguments are reduced mod M.

For bounds without winding put z=1. If R<w(a) for all rows, then the total weight r^L w(end)/w(root) decreases uniformly geometrically with macro depth, and its generation cylinders cover every live ray. Thus dim_H <= -log_2 r. Conversely if R>w(a) on all rows at z=1, define child probabilities proportional to r^l w(child) including the wait. Each complete macro cylinder has mass at most r^L w(end)/w(root). Each raw prefix extends at most five edges beyond its last full macro word, so the same mass estimate holds up to a fixed constant. The mass-distribution principle gives dim_H >= -log_2 r. These arguments work simultaneously for every actual root; no averaging over hypothetical residues is used.

For the winding bound take z>1. The exact upper certificate ensures the total tilted weight r^L z^D w(end)/w(root) decays as theta^m, theta<1 independent of the actual root y, in macro generation m. For D>=-3, z^D>=z^-3, hence the untitled r^L mass of those marked generation cylinders is summable over m. The Hausdorff-Cantelli covering argument bounds the limsup dimension by -log_2 r. A raw prefix with D>=0 either ends at a macro border or starts its last partial block at D>=-3, since a macro contains at most one odd edge (increment +3) and all others contribute -4. If infinitely many such raw prefixes occur, infinitely many macro borders have D>=-3. This proves the claimed raw-prefix bound. It does not control the order-sensitive maximum debt along the *forward* orbit: cumulative D of the reversed prefix is invariant, maximum is not.

## Exact certification

The three potential banks are:

| k | r | z | direction | shared lift checks | smallest cleared integer margin |
|---:|---:|---:|---|---:|---:|
|10|7493/10000|1|upper|118098|24359581824246532754168343313|
|10|7505/10000|1|lower|118098|19843631250557183496252921875|
|7|161/200|53/50|upper|4374|139274367108344768501325252591756157048455095281250000000000000000000000|

Total 240570 checks. For r=a/b,z=c/e, clearing the common denominator b^6 c^24 e^7 gives integer coefficients a^l b^(6-l)c^(31-4l)e^(4l) for each odd exit and a^6e^31 for the wait. All inequalities are strict. The code proposes integer weights by deterministic normalized max/min iteration, then checks every lift in exact BigInt arithmetic. Float proposals never enter the inequalities except through positive integer rounding; the exact checks supply verification.

## Archive connections
- [Named ternary midpoint Smith seam](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-ternary-midpoint-tree-integral-seam.md): all branches use the same one-digit lift, not separate independent extrema.
- [Mod-192 sibling clock](https://github.com/eliottcassidy2000/math/blob/8b361caa8d0a8800c920dc0862bfad94084b570d/05-knowledge/results/collatz_procgen_20260924_inverse_tree_mod192.md): literal inverse labels and the quotient clock are distinct.
- [Heptagonal guarded phase metric](https://github.com/eliottcassidy2000/math/commit/2f0f329e6cc77dc6745266007d10dd554064f12d): weighted marks provide actual gates, not just geometric adjacency.
- [Shannon's physical height cutset](https://github.com/eliottcassidy2000/each-problem/commit/28a3cb8a78edcede7a605ab8329300d6fb7da0cc) weights actual heights rather than raw visual lengths. The present tilted pressure separates cumulative winding from unweighted Hausdorff size. A proof of all-integer 7/4 debt finiteness still requires a physical upper estimate outside the known basin.

## Executable replay (Node JS)
```javascript
// Run under Node or JS with BigInt; floating point only proposes integer w.
function graph(k){
 const M=3**k, ys=Array.from({length:M},(_,i)=>i).filter(y=>y%3);
 const ix=new Int32Array(M).fill(-1);ys.forEach((y,i)=>ix[y]=i);
 return ys.map(y=>{
  let l=[],p=y%9;
  for(let a=0;a<6;a++){if(p===2||p===8)l.push(a+1);p=p*2%9;}
  return {d:ix[64*y%M],l,opts:[0,1,2].map(b=>l.map(a=>ix[((2**a*(y+b*M)-1)/3)%M]))};
 });
}
function potential(rows,r,z,upper,iterations){
 const p=Array.from({length:7},(_,l)=>r**l*z**(7-4*l));
 const defer=r**6*z**(-24);
 let w=new Float64Array(rows.length).fill(1);
 for(let it=0;it<iterations;it++){
  let v=new Float64Array(rows.length),mx=0;
  for(let i=0;i<rows.length;i++){
   const {d,l,opts}=rows[i];
   let a=upper?-Infinity:Infinity;
   for(let [j,h] of opts){
    let t=p[l[0]]*w[j]+p[l[1]]*w[h];
    a=upper?Math.max(a,t):Math.min(a,t);
   }
   v[i]=defer*w[d]+a;mx=Math.max(mx,v[i]);
  }
  for(let i=0;i<w.length;i++)v[i]/=mx;
  w=v;
 }
 return [...w].map(x=>BigInt(Math.round(x*1e8)));
}
function check(k,a,b,c,e,upper,rSearch,zSearch,iterations){
 const rows=graph(k),w=potential(rows,rSearch,zSearch,upper,iterations);
 if(w.some(x=>x<=0n)) throw Error("nonpositive");
 a=BigInt(a);b=BigInt(b);c=BigInt(c);e=BigInt(e);
 const den=b**6n*c**24n*e**7n;
 const powers=Array.from({length:7},(_,l)=>a**BigInt(l)*b**BigInt(6-l)*c**BigInt(31-4*l)*e**BigInt(4*l));
 const defer=a**6n*e**31n;
 let min=null,count=0,max=0;
 for(let i=0;i<rows.length;i++){
  const {d,l,opts}=rows[i],rhs=den*w[i];
  for(let [j,h] of opts){
   const lhs=defer*w[d]+powers[l[0]]*w[j]+powers[l[1]]*w[h];
   const gap=upper?rhs-lhs:lhs-rhs;
   if(gap<=0n) throw Error("certificate failed "+i);
   min=min===null||gap<min?gap:min;count++;max=Math.max(max,Number(lhs)/Number(rhs));
  }
 }
 return {k,upper,count,min:String(min),max};
}
console.log(check(10,7493,10000,1,1,true,0.7493,1,200));
console.log(check(10,7505,10000,1,1,false,0.7504,1,200));
console.log(check(7,161,200,53,50,true,0.805,1.06,140));

```

## Full arithmetic cluster subset

The lower-bound measure above also assigns each live macro exit probability at least eta>0: r^6 min(w)/(3 max(w)) is a sufficient lower bound. At a partial macro prefix, each feasible next live raw edge retains at least one candidate macro exit and its conditional probability is still at least eta, after normalization. Apply the uniform physical steering compiler in [Hardy's proof](https://github.com/eliottcassidy2000/each-problem/commit/19a4fefdf44aaba93c94efd59a0060bc9b325f14), building on [Cauchy's joint-density theorem](https://github.com/eliottcassidy2000/each-problem/commit/a6d305aec4be46bb5651c84f3e555a455c68acc4). Each fixed unit target cylinder modulo 2^m3^b7^c is reachable in a uniformly bounded raw clock from every live prefix. Thus its absence through r disjoint clock blocks has exponentially small probability. Countably many cylinders and start times give full arithmetic cluster space almost surely for this measure. The dimension lower bound 0.414076023... holds even for this full-cluster subset, improving the earlier 0.4114262457 floor, while the universal upper bound 0.416384643... still applies. This does not depend on the Gibbs tilted measure or identify it with the potential-normalized measure.
