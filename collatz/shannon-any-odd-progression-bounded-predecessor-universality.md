# Every odd-modulus progression is a bounded-depth Collatz testing set

This extends the peer [two-predecessor primitive-root criterion](https://github.com/eliottcassidy2000/each-problem/commit/8774619235258b35165a3aaa70c584f90b3ee6d2) beyond primitive roots and beyond primes whose exponent periods are coprime to three. It is an unconditional reachability theorem and a conditional convergence equivalence, not a proof of Collatz.

Write the positive odd accelerated Collatz step as T(x)=(3x+1)/2^v2(3x+1). For every odd modulus M=3^e q, gcd(q,6)=1, and every residue a modulo M, there is an integer R=R(M) such that every positive odd 3-unit y has a positive odd ancestor x≡a mod M with T^R(x)=y. In fact this can be done at every depth at least R. If a is a 3-unit when e>0 (or if e=0), x can be required to be a 3-unit too. Otherwise that initial extra condition is impossible and is not required for the theorem.

For q>1 put P=ord_q(2), s=v3(P), E=max(e,1), j0=s+1. One valid, not optimized, bound is
R=max(1,j0−E)+2(q−1)+j0.
For q=1 use s=0 and the same formula. For M=1 this gives R=2 although the actual minimum is zero if no ancestor step is required.

## 1. Exact forward residue states, not a random parity model

Let S_i be the residues modulo m_i=q3^(E+i) reachable from starting congruence a and applying i maps g_k(x)=2^(−k)(3x+1) with freely chosen positive k, successively increasing precision by one ternary digit. S_0 contains all residues satisfying a mod M; if e=0 restrict to units modulo three. If e>0 the starting residues may be divisible by three. In each transition choose any positive k and reduce modulo m_(i+1). The input residue modulo m_i suffices since the factor 3 gains one digit. After the first step all states are 3-units, and S_i for i≥1 is saturated under multiplication by any power of 2, since the final exponent varies over the entire finite cyclic group.

These truly are exactly the possible target residues of positive odd trajectories, in the strong sense that **every positive odd integer y in a reachable residue class has such an actual ancestor**. Proof: reconstruct any modular witness history with positive exponents k_1,...,k_i. From y, apply the inverse maps x=(2^k y−1)/3 in reverse order. Each numerator is divisible by 3 by its modular transition; the quotient has the recorded predecessor residue one ternary digit lower (and the recorded residue mod q), because division by 3 is legal modulo q and removes precisely one known ternary digit. It is positive and odd. Recovering the final target by the next odd step makes v2(3x+1)=k exactly, since the successor is odd. Iterating gives a genuine ancestor with the requested starting congruence. No assumption about independent parity sequences or finite height is made. Conversely any physical trajectory gives one of the states, by reducing its actual exponents. Thus S_i covering all 3-units is necessary and sufficient for exact-depth universality.

## 2. At fixed ternary depth the unit orbits stop refining

For j≥j0=s+1 the projection of multiplication-by-2 orbits on the 3-units of Z/(q3^(j+1)) onto those of Z/(q3^j) is bijective. Indeed powers of 2 have period 2·3^(j−1) on the units modulo 3^j, using the elementary lifting of the primitive root 2 modulo powers of three. Let L=lcm(P,2·3^(j−1)). Then v3(L)=j−1. Multiplying a 3-unit by 2^L fixes its residue mod q3^j and runs freely through the three higher trits mod 3^(j+1); v3(2^L−1)=j. Hence every orbit is the full inverse image of its projected orbit. Inductively every union of orbits at higher precision is the pullback of a unique union at the fixed level M0=q3^j0.

At i0=max(1,j0−E) the nonempty state S_i0 is therefore a pullback of a nonempty set of 3-units modulo M0. The subsequent transitions can be analyzed at this fixed modulus: applying any succession of positive exponents to any reachable state gives at least the resulting projected unit class, and saturation gives its entire orbit at the actual higher precision.

## 3. Finite controllability modulo q, then reset the ternary shore

All maps g_k on Z/q are permutations. Among them occur g_P(x)=3x+1 and, for P≥2, g_(P−1)(x)=2(3x+1); q=1 is trivial (q>1 has P≥2). Finite permutation monoids contain the inverse of each generator (positive powers realize it). Consequently the generated group contains both f(x)=3x+1 and D(x)=2x. It also contains the unit translation (D f D^−1) f^−1 : x↦x+1. Thus the directed graph on Z/q using the two positive-exponent maps is strongly connected. It has a self-loop at the unique f-fixed residue x=−1/2 modulo q. From any source residue to any destination, a path through that fixed residue uses at most 2(q−1) moves, using shortest simple paths on each side. Pad with self-loops to attain exactly 2(q−1) moves. This is a finite modular steering theorem, independent of the 3-adic state.

Given any required unit target y modulo M0, first prescribe a suffix of j0 inverse odd steps on its ternary residue. Such a suffix always exists: for an actual odd positive 3-unit y, as k varies between the required parity and its shifts by 2, 2^k y runs through the three unit classes mod 9 with residue 1 mod3; choose one not equal to 1 mod9 so (2^k y−1)/3 is again a positive odd 3-unit. Repeat j0 times. Retain these positive exponents in forward order. On the q-shore this suffix is a permutation, so first steer to the q-residue that maps to the desired y mod q. On the ternary shore the suffix erases the entire unknown entering residue mod3^j0: its affine slope has a factor 3^j0, and division by powers of two is a unit. Thus the suffix produces the desired ternary residue regardless of the steering prefix's ternary state. This reaches every unit target mod M0 in exactly 2(q−1)+j0 moves.

By orbit saturation and the bijective-orbit projection, the full higher-precision S_R is now all units, so section 1 gives the promised *physical* inverse ancestors. Once universal at R, any larger depth is also universal by taking additional positive odd unit ancestors of the target first. The proof does not depend on any upper bound on the exponents or ancestor height.

## 4. Exact finite certificates and examples

The following direct finite DP computes the least positive depth for each residue a when gcd(q,6)=1. It uses orbit union rather than scanning every exponent. Run in JS.

```js
function profile(q,D) {
 let outs=Array(q).fill(0);
 let states=Array.from({length:q},(_,a)=>Uint8Array.from({length:3*q},(_,i)=>+(i%q===a&&i%3!==0)));
 let depthCounts=[];
 for(let j=1;j<=D;j++){
  let m=q*3**(j+1),id=new Int32Array(m).fill(-1),orbits=[];
  for(let s=1;s<m;s++)if(s%3&&id[s]<0){
   let list=[],x=s;
   do{id[x]=orbits.length;list.push(x);x=2*x%m}while(x!==s);
   orbits.push(list);
  }
  let done=0;
  for(let a=0;a<q;a++)if(!outs[a]){
   let old=states[a],seen=new Uint8Array(orbits.length),out=new Uint8Array(m),ct=0;
   for(let i=0;i<old.length;i++)if(old[i])seen[id[3*i+1]]=1;
   for(let z=0;z<orbits.length;z++)if(seen[z])for(let y of orbits[z]){out[y]=1;ct++}
   if(ct===2*m/3){outs[a]=j;states[a]=null;done++}else states[a]=out;
  }
  depthCounts.push(done);
  if(outs.every(x=>x))break;
 }
 return {q,depthCounts,missing:outs.flatMap((x,a)=>x?[]:[a]),max:Math.max(...outs)};
}
```

Exact replay (counts per first depth 1,2,...):
[
 {
  "q": 5,
  "depthCounts": [
   0,
   4,
   1
  ],
  "missing": [],
  "max": 3
 },
 {
  "q": 7,
  "depthCounts": [
   0,
   0,
   6,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 11,
  "depthCounts": [
   0,
   10,
   1
  ],
  "missing": [],
  "max": 3
 },
 {
  "q": 13,
  "depthCounts": [
   0,
   6,
   6,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 17,
  "depthCounts": [
   0,
   8,
   8,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 19,
  "depthCounts": [
   0,
   0,
   18,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 23,
  "depthCounts": [
   0,
   11,
   11,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 25,
  "depthCounts": [
   0,
   20,
   5
  ],
  "missing": [],
  "max": 3
 },
 {
  "q": 31,
  "depthCounts": [
   0,
   0,
   20,
   11
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 37,
  "depthCounts": [
   0,
   30,
   7
  ],
  "missing": [],
  "max": 3
 },
 {
  "q": 41,
  "depthCounts": [
   0,
   20,
   20,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 43,
  "depthCounts": [
   0,
   0,
   42,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 49,
  "depthCounts": [
   0,
   0,
   42,
   7
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 55,
  "depthCounts": [
   0,
   0,
   54,
   1
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 65,
  "depthCounts": [
   0,
   0,
   48,
   17
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 73,
  "depthCounts": [
   0,
   0,
   36,
   36,
   1
  ],
  "missing": [],
  "max": 5
 },
 {
  "q": 77,
  "depthCounts": [
   0,
   0,
   63,
   14
  ],
  "missing": [],
  "max": 4
 },
 {
  "q": 97,
  "depthCounts": [
   0,
   48,
   49
  ],
  "missing": [],
  "max": 3
 },
 {
  "q": 101,
  "depthCounts": [
   0,
   100,
   1
  ],
  "missing": [],
  "max": 3
 }
]

In particular all seven mod-7 classes are universal by depth four (six by depth three, one first at depth four); q=73 needs depth five in this bank. All q=5,11,25,37,97,101 classes are universal by three steps. Thus even the residue −1/3 mod q, excluded in the earlier two-step primitive-root theorem, eventually works.

## Corollary: conditional convergence equivalence

For every **single** progression a mod M with M odd, the full Collatz conjecture is equivalent to convergence of its positive odd members. Necessity is trivial. Sufficiency: any odd 3-unit y has a finite forward ancestor in the progression by the theorem. That ancestor's convergence forces y's; every positive n reaches an odd number via halving, and a positive odd multiple of three becomes a 3-unit after one accelerated odd step. The proof also permits starting from the 3-unit members alone whenever that set is nonempty as specified in the theorem. A progression-wide proof still has to establish that its actual starts converge; no proof of that remaining step is supplied.

Three archive lenses: [three-strand Pascal/Baer charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa) retains the gained trit, [Lucas/Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) separates the exact period, [primitive scaling](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) retains the unit condition. The peer's [mixed precision two-step compiler](https://github.com/eliottcassidy2000/each-problem/commit/8774619235258b35165a3aaa70c584f90b3ee6d2) is the sharp short-depth case; this general argument handles shared factors of three in the exponent period by first proving that the orbit refinement stabilizes.
