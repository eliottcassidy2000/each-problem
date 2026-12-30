# Exact signed prime-power refinement of the complete 360-clock

This extends the [factor-complete period-360 bank](https://github.com/eliottcassidy2000/each-problem/commit/29011f3a9e5e3dc38ff656c0ef383d4eb9a2e184) and the [actual prime-witness diameter theorem](https://github.com/eliottcassidy2000/each-problem/commit/d4003911d112c0d95740b7a3915ced0bf061a839). We retain the five outstanding multipliers K=(21181,22699,24737,55459,67607). No actual prime term is discovered.

The new results are complete for each stated period, with **no prime size cutoff**:

* The first seven dyadic refinements of the complete period-360 bank, through 46,080, add **no new exclusions** for any of the five multipliers. At the eighth level 92,160, the prime 12,289 produces exactly six new cuts and destroys exactly one of the 256 minimum-width phase starts.
* The first genuine mixed-axis guard already appears at period 3,600: its factor 1,601 has doubling order 400, so neither a pure dyadic first refinement nor a pure quinary first refinement sees it. Both separate refinements are inert, but together they destroy one of the ten minimum-width phase starts. At period 18,000, five of the 48 independently predicted starts are destroyed.
* A contrasted pair of axes, 3² and 5², combines exactly at period 81,000: 192 minimum starts, the product 8·24. The difference is not a heuristic density effect, but a literal mixed-order prime guard.

## 1. General exact lift, without factoring a cyclotomic integer

For even L, define U_L(k) as the residues of n modulo L such that gcd(2^L−1,k·2^n+1)=1. This is exactly avoidance of *all* primes whose doubling order divides L. Suppose U_L is known and refine L to ℓL, for any positive integer ℓ≥2. Put

    M = (2^(ℓL)−1)/(2^L−1) = Σ_{j=0}^{ℓ−1}2^(jL),
    G_u(k) = gcd(M,k^L 2^(Lu)−1), u mod ℓ.

The new allowed set is the set of ℓ lifts of U_L after discarding precisely those n for which

    gcd(G_{n mod ℓ}(k), k·2^n+1) > 1.

**Proof.** If a lifted allowed n fails the new wheel, a prime p divides k·2^n+1 and 2^(ℓL)−1, but not 2^L−1 (otherwise n would not be an old allowed phase). Hence p divides M. Raising the divisibility equation to even power L gives k^L 2^(Ln)≡1 mod p. Since p|2^(ℓL)−1, replace n by u mod ℓ, giving p|G_u. Conversely any prime dividing both G_u and the term divides 2^(ℓL)−1, so excludes it from the new avoidance set. This proves exactness, even if the new cyclotomic factor itself is enormous or only partially factored.

In particular for ℓ=2 the two guards become

    G_0=gcd(2^L+1,k^L−1),
    G_1=gcd(2^L+1,k^L+1).

The five candidates' allowed parities are (0,0,1,0,1) by the prime 3. Therefore only **one signed gcd per multiplier** is needed throughout dyadic refinement. Old phase marks determine the sign; a separate unsigned gcd would carry irrelevant factors.

All new cuts found in the following tables have an explicit proper prime divisor (shown below, and all are smaller than even the smallest positive term). Thus these particular deletions are actual compositeness exclusions, not merely avoidance of a possible divisor equal to the entire term.

## 2. Complete lift counts

At period 360 the five complete allowed counts are (12,4,9,14,4). A width-22 common window, if any, starts at m≡118 mod360 and must use offsets (22,0,9,0 or 12,13). Refinement can only delete such old-compatible starts, never create a new offset pattern.

Starting from 360 and repeatedly refining along one prime axis, the exact counts of phases deleted *from the lifted old set* and the remaining width-22 starts are:

| refinement | new period | newly deleted counts in multiplier order | width-22 starts |
|---|---:|---|---:|
|2^1|720|(0,0,0,0,0)|2|
|2^2|1,440|(0,0,0,0,0)|4|
|2^3|2,880|(0,0,0,0,0)|8|
|2^4|5,760|(0,0,0,0,0)|16|
|2^5|11,520|(0,0,0,0,0)|32|
|2^6|23,040|(0,0,0,0,0)|64|
|2^7|46,080|(0,0,0,0,0)|128|
|2^8|92,160|(0,4,0,0,2)|255|
|3^1|1,080|(0,0,1,0,0)|3|
|3^2|3,240|(5,0,0,0,0)|8|
|3^3|9,720|(0,0,2,8,0)|24|
|3^4|29,160|(0,0,0,0,0)|72|
|3^5|87,480|(0,0,0,0,0)|216|
|5^1|1,800|(0,0,0,0,0)|5|
|5^2|9,000|(0,0,0,0,2)|24|
|5^3|45,000|(1,0,0,0,0)|120|

The dyadic signed gcds at eight successive refinements are

| depth | five G values |
|---:|---|
|1|97,97,97,1,97|
|2|193,1,1,1,1|
|3|1,1,26881,3457,641|
|4|1,1,1,1,1|
|5|1,1,7681,1,15361|
|6|1,1,1,1,1|
|7|1,1,1,1,61441|
|8|1,12289,12289,1,12289|

Although some of the first seven gcds are nontrivial, none hits a lifted old-allowed phase. At depth eight, ord_12289(2)=6144=2^11·3. The actual exponent classes for the three potentially affected multipliers are 22699:2110, 24737:665, 67607:4851 modulo 6144. The 24737 class is already covered on the old bank. The newly deleted residues are 22699's {8254,45118,63550,81982} and 67607's {4851,60147}; among width-22 starts only m=45118 dies.

The other pure-axis cuts have exact proper prime guard labels: 271 at 3^1; 163 and 6481 at 3^2; 487 and 1459 at 3^3; 751 at 5^2; and 22501 at 5^3. The replay obtains these as gcds with actual terms, rather than relying on primality of a large cofactor.

## 3. Mixed axes are not products

Both first refinements 360→720 and 360→1800 are inert. However 360→1800→3600 is not inert. The signed gcd vector on that last doubling is

    (97,97,155297,4801,97).

Exactly the prime 1601, with ord_1601(2)=400, newly excludes 24737's residues {247,1447,2647} in the 3600 period. This order requires both a new binary factor and a new quinary factor, so cannot occur in either of the separate pure first-refinement periods. In the width-22 chart it kills m=2638. Hence 9 starts remain instead of the product prediction 2·5=10.

With the pure quinary second refinement 9000 as base, the same mixed guard enters at 18,000. It excludes 24737's fifteen residues 247+1200j, 0≤j≤14, and kills exactly the five width-22 starts

    2638,6238,9838,13438,17038.

Thus 43 starts survive instead of 2·24=48. Three further doublings are inert, giving respectively 86,172,344 starts at periods 36,000,72,000,144,000.

In contrast, starting from the pure ternary second refinement 3240, the first four dyadic refinements are exactly inert (16,32,64,128 starts at 6480,12960,25920,51840). Combining 3² with 5² gives 192 starts at 81,000, exactly 8·24. More strongly, all 405,000 named candidate/residue bits agree with the literal intersection of the two pure lifted masks, not merely their counts. On that route the additional deletions are exactly the old pure-five 751 cuts replicated over the ternary lifts, with no new mixed-order loss.

These are explicit finite examples of both independence and its failure. The mechanism is the order of a named prime, not a numerical coincidence.

## Exact replay (all branches)

The code starts with the [complete active period-360 bank](https://github.com/eliottcassidy2000/each-problem/commit/29011f3a9e5e3dc38ff656c0ef383d4eb9a2e184). Each new branch is complete by the proved gcd identity. BigInt modular exponentiation and Euclid implement exact integer arithmetic.

```js
const K=[21181n,22699n,24737n,55459n,67607n],
 P=[3n,5n,7n,11n,13n,17n,19n,31n,37n,41n,61n,73n,109n,181n,331n,433n];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
function pow(a,b,n){let y=1n;for(;b;b>>=1n,a=a*a%n)if(b&1n)y=y*a%n;return y}
const U0=K.map(k=>Array.from({length:360},(_,n)=>n)
 .filter(n=>P.every(p=>(k*pow(2n,BigInt(n),p)+1n)%p!==0n)));
if(U0.map(a=>a.length).join()!=="12,4,9,14,4")throw Error("base");
function lift(L,U,ell){
 let M=0n;for(let u=0;u<ell;u++)M+=1n<<BigInt(u*L);
 let gs=[],V=[],dead=[];
 for(let i=0;i<K.length;i++){
  const kL=pow(K[i],BigInt(L),M),G=[];
  for(let u=0;u<ell;u++)
   G[u]=U[i].some(n=>n%ell===u)?gcd(M,kL*pow(2n,BigInt(u*L),M)%M-1n):1n;
  const keep=[],removed=[];
  for(let h=0;h<ell;h++)for(let o of U[i]){
   const n=o+h*L,q=G[n%ell],g=q===1n?1n:gcd(q,K[i]*pow(2n,BigInt(n),q)+1n);
   if(g===1n)keep.push(n);else removed.push([n,String(g)]);
  }
  gs.push(G.map(String));V.push(keep);dead.push(removed);
 }
 L*=ell;
 const sets=V.map(a=>new Set(a)),starts=[];
 for(let m=118;m<L;m+=360)
  if([0,1,2,4].every(i=>sets[i].has((m+[22,0,9,0,13][i])%L))&&
   [0,12].some(d=>sets[3].has((m+d)%L)))starts.push(m);
 return {L,U:V,gs,dead,starts};
}
const root={L:360,U:U0},pure={};
function seq(r,ell,targets){
 const out=[];
 for(const [remove,starts] of targets){
  r=lift(r.L,r.U,ell);
  if(r.dead.map(x=>x.length).join()!==remove||r.starts.length!==starts)
    throw Error("lift census");
  out.push(r);
 }
 return out;
}
pure[2]=seq(root,2,[
 ["0,0,0,0,0",2],["0,0,0,0,0",4],["0,0,0,0,0",8],
 ["0,0,0,0,0",16],["0,0,0,0,0",32],["0,0,0,0,0",64],
 ["0,0,0,0,0",128],["0,4,0,0,2",255]
]);
pure[3]=seq(root,3,[
 ["0,0,1,0,0",3],["5,0,0,0,0",8],["0,0,2,8,0",24],
 ["0,0,0,0,0",72],["0,0,0,0,0",216]
]);
pure[5]=seq(root,5,[
 ["0,0,0,0,0",5],["0,0,0,0,2",24],["1,0,0,0,0",120]
]);
const z=pure[2].at(-1);
if(z.dead[1].map(x=>x[0]).join()!=="8254,45118,63550,81982"||
   z.dead[4].map(x=>x[0]).join()!=="4851,60147"||
   z.starts.includes(45118))throw Error("dyadic first cut");
const firstMix=seq(pure[5][0],2,[["0,0,3,0,0",9]])[0];
if(firstMix.dead[2].map(x=>x[0]).join()!=="247,1447,2647"||
   firstMix.dead[2].some(x=>x[1]!=="1601")||firstMix.starts.includes(2638))
 throw Error("first mixed guard");
const mixed25=seq(pure[5][1],2,[
 ["0,0,15,0,0",43],["0,0,0,0,0",86],["0,0,0,0,0",172],["0,0,0,0,0",344]
]);
const mixed23=seq(pure[3][1],2,[
 ["0,0,0,0,0",16],["0,0,0,0,0",32],["0,0,0,0,0",64],["0,0,0,0,0",128]
]);
const mixed35=seq(pure[3][1],5,[["0,0,0,0,0",40],["0,0,0,0,18",192]]);
const combo=mixed35.at(-1);
for(let i=0;i<5;i++){
 const a=new Set(pure[3][1].U[i]),b=new Set(pure[5][1].U[i]),c=new Set(combo.U[i]);
 for(let n=0;n<combo.L;n++)
  if(c.has(n)!==(a.has(n%3240)&&b.has(n%9000)))throw Error("literal product");
}
console.log("all signed and mixed-axis checks passed");
```

The [archived signed prime CRT digit budget](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_signed_prime_crt_digit_cover_lower_bound_20261213.md) treated different axes from one forced root; the current lift formula instead maintains the literal actual prime divisors, with an explicit mixed-order guard demonstrating the limitation of axis independence. The [profinite witness nerve](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/selfridge-witness-nerve-infinite-clique-profinite-address.md) highlights the difference between independent orders and coupled residue data. The [Sierpiński Rule90 width-36 clock](https://github.com/eliottcassidy2000/math/blob/34fd58028e7c907ebe1fc9dd787577b288a86572/research/sierpinski_78557_rule90_width36_clock_20261213.md) and [Fermat–Bott clock atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/fermat-bott-clock) motivate retaining the prime-power depth rather than pretending all phase refinement is homogeneous.

The calculations are exact finite refinements, not a claim that pure higher powers will remain inert forever or that a prime exists for any smaller multiplier.
