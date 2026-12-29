# Collatz progression testing: exact stabilized depth and the ternary precision cutoff

This independently extends the bounded accelerated-depth testing theorem in [Shannon's progression proof](https://github.com/eliottcassidy2000/each-problem/commit/3f617cd09a2a36ce15a70551e99d680c69c04271). The result is about positive odd ancestors, not a convergence proof.

Let M=q3^e, gcd(q,6)=1, and P=ord_q(2) (P=1 for q=1), s=v3(P), j₀=s+1. Let `G_q` have as vertices the orbits of multiplication by2 on 3-units modulo M₀=q3^(s+1), with an arrow O→O' whenever some x∈O has 3x+1∈O'. Write K for its number of vertices and γ for the least nonnegative integer such that every ordered pair of vertices has a directed walk of exactly γ edges.

**Theorem.** (1) For every e≥s, the least positive odd accelerated depth at which a progression a mod q3^e contains an ancestor of every positive odd 3-unit depends only on the residue of a modulo q3^s. In particular, the exact worst depth over **all** e≥0 and all progressions for a fixed q is 1+γ. (2) K≤q and γ≤2(K−1). For q=1 the worst positive depth is exactly1. The status of requiring the starting progression itself to be 3-unit is as in the original theorem: admissible if the class permits it, not forced when a≡0 mod3. The worst in (1) allows all a.

**Proof.** The original proof shows that for ternary precision j≥s+1, projection of 2-power orbits from j+1 to j is bijective and every orbit is the full inverse image of its projection. It also establishes the modular-history-to-positive-odd-ancestor lift. Briefly, if exponent k sends a predecessor residue forward, inversion (2^k y−1)/3 is integral at the required precision, positive and odd; the successor is odd so the valuation is exactly k. Each transition gains one ternary digit, and saturation by all exponents is exactly multiplication-by-2 orbit closure.

For e≥s, the first-step numerator 3a+1 modulo M₀ is uniquely determined by a modulo q3^s. At e=s=0, the optional starting 3-unit assumption still gives 3a+1≡1 modulo3, so the conclusion holds. At the actual first-step precision E+1≥s+1, where E=max(e,1), saturation gives exactly the pullback of the single orbit of 3a+1. Since every higher lift of any projected orbit member is present, the subsequent reachable orbit sets are *exactly* the out-neighborhood iterates in G_q. Every orbit contains an element b≡1 modulo3 (doubling toggles the ternary sign), so solve 3a+1=b mod M₀ to realize every possible source orbit by a class modulo q3^s. It follows that the worst depth over e≥s is precisely 1+γ, including the physical lifting statement. For e<s, choose a compatible finer class modulo q3^s (a 3-unit finer class for e=0 when requested); this only restricts the possible ancestors, so the worst depth cannot increase at the coarser modulus.

The steering/reset argument in the original proof implies strong connectivity of G_q. The residue −1/2 modulo M₀ is a 3-unit and 3x+1=x there, giving a loop. Route from any orbit to this orbit and then to any target on shortest paths, each of length≤K−1, and add loops to attain exactly 2(K−1). Finally each orbit length is at least 2·3^s from the ternary projection, and there are 2q3^s 3-units, so K≤q. ∎

For completeness the exact orbit count is
K=Σ_(d|q) φ(d)·gcd(ord_d2,2·3^s)/ord_d2, taking ord_1=1.
Stratify by gcd(x,q)=q/d. After dividing by q/d the representative ranges over the units modulo d3^(s+1), with orbit size lcm(ord_d2,2·3^s). This formula and graph-loop bound also arise naturally from the independent stabilized orbit approach. The exact depth cutoff above uses every source orbit and the primitive exponent, not just a diameter upper bound.

## Exact stabilized graph census

For all 334 q≤1001 coprime to6, enumerate the orbit graph and use Boolean reachability matrices until every row is full. Worst positive ancestor-depth distribution: depth1:1; depth3:103; depth4:203; depth5:25; depth6:2. The two depth-six cases are q455 (P12,s1,M₀4095,K231) and q511 (P9,s2,M₀13797,K511). The 19 earlier q tests through101 agree. Independently, for 99 marked residue classes with q∈{1,5,7,13,19,25,31}, e=s,s+1,s+2, literal increasing-precision orbit DP reaches the full 3-unit set at exactly the graph-prescribed depth. This is a finite graph census, not a universal depth-six theorem.

```js
function fixedDepth(q){
 let P=1;if(q>1){let x=2%q;while(x!==1){x=2*x%q;P++}}
 let s=0,v=P;while(v%3===0){s++;v/=3}
 let m=q*3**(s+1),id=new Int32Array(m).fill(-1),O=[];
 for(let x=1;x<m;x++)if(x%3&&id[x]<0){
  let y=x,o=[];do{id[y]=O.length;o.push(y);y=2*y%m}while(y!==x);O.push(o)
 }
 let K=O.length,all=(1n<<BigInt(K))-1n;
 let adj=O.map(o=>o.reduce((a,x)=>a|(1n<<BigInt(id[(3*x+1)%m])),0n));
 let R=O.map((_,i)=>1n<<BigInt(i)),k=0;
 while(!R.every(v=>v===all)){
  R=R.map(a=>{let z=0n;for(let i=0;i<K;i++)if(a>>BigInt(i)&1n)z|=adj[i];return z});k++;
  if(k>2*(K-1))throw Error("bound");
 }
 return{q,P,s,m,K,depth:1+k}
}
```

Independent reviewer passed the theorem. Three cross-links: [ternary strand](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa), [Lucas/Mersenne return clock](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [primitive scaling](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) distinguish a bounded number of odd steps from bounded exponents or uniform forward descent. Neither the original theorem nor this depth classification bounds ancestor heights or establishes convergence on any progression.
