# S60: exact D² type census, degree multiplicity and Fermat-prime spectral separation

Read [S60](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0) and actual [class_count_formula.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/class_count_formula.py), which groups rounded complete nontrivial magnitude spectra. Its stated sequence 1,1,2,4,6,16,30,94 at p=3,5,7,11,13,17,19,23 is correct; a stray docstring says 32 D² multisets at p=11, inconsistent with both actual output and the theorem below. We do not identify D² classes with H classes (they can merge).

For odd prime p let m=(p-1)/2 and U=(Z/p)^×. By the [prime spectral reconstruction theorem](https://github.com/eliottcassidy2000/each-problem/commit/b8ec01477ec79940ea1a9a869529a7200020d429), two skew sets have equal unmarked D² data iff they are multiplier-equivalent. For a unit of order d, if d is even, its generated subgroup contains -1 and no skew set is fixed. For odd d, each pair of opposite orbits of size d must have exactly one orbit selected. Therefore its fixed set count is 2^(m/d). Since U is cyclic,

**Number of D² types** = (1/(p-1)) sum_{d|m, d odd} phi(d) 2^(m/d).

For each odd d|m the exact number of multiplier orbits whose stabilizer has size d is

B_d = [d/(p-1)] sum_{e|m, d|e, e odd} mu(e/d) 2^(m/e).

Indeed invariance under the unique order-d subgroup is the cumulative fixed count 2^(m/d); Möbius inversion gives the exact stabilizer counts, and orbit-stabilizer gives the division.

**Spectral multiplicity theorem.** Write Q=|sum_{s in S}zeta_p^s|². The stabilizer of Q in Gal(Q(zeta_p)/Q)=U is precisely H union -H, where H is the multiplier stabilizer of S. This follows from the equal-square proof, with no numerical rounding. Hence Q has algebraic degree m/d, and the polynomial whose m roots are the half-spectrum values is an irreducible rational polynomial to the d-th power, separable before taking the power. Each distinct magnitude occurs exactly d times in the half-spectrum. Conversely d is directly readable from that multiplicity. The full characteristic polynomial of skew adjacency has the related irreducible squared modes (affine transform of Q), with the zero eigenvalue kept separate.

Write m=2^r u, u odd. The minimum possible degree of Q is 2^r; it occurs precisely for stabilizer size u, and the number of such D² types is 2^(2^r)/(2^(r+1)). Every other possible d|u occurs exactly when B_d>0. In particular:
* p≡3 mod4 (r=0): one flat spectrum, the two quadratic-residue choices (the Paley tournament and its converse).
* p≡5 mod8 (r=1): exactly one two-level spectrum type, invariant under the odd order subgroup; this is a skew construction unlike the undirected Paley graph at p≡1 mod4.
* p≡1 mod8: at least four distinct modes.
* If p is a Fermat prime, every skew spectrum has m DISTINCT magnitudes whose algebraic degrees are m. There are exactly 2^m/(p-1) types, each one full multiplier orbit. This is an exact Fermat-prime conditional signature, not a proof that only five Fermat primes exist.

Check of exact orbits (no rounding):
```js
for(let p of [3,5,7,11,13,17,19,23,29,31]){
 let m=(p-1)/2,seen=new Set(),hist={};
 for(let mask=0;mask<2**m;mask++){
  if(seen.has(mask))continue;
  let S=Array.from({length:m},(_,j)=>mask>>j&1?j+1:p-j-1),orb=new Set();
  for(let u=1;u<p;u++){
   let b=0;for(let s of S){let v=u*s%p;if(v<=m)b|=1<<(v-1)}
   orb.add(b);
  }
  for(let v of orb)seen.add(v);
  let d=(p-1)/orb.size;
  hist[d]=(hist[d]||0)+1;
 }
 console.log(p,hist);
}
```
Orbit counts by stabilizer d: 3:{1:1}; 5:{1:1}; 7:{1:1,3:1}; 11:{1:3,5:1}; 13:{1:5,3:1}; 17:{1:16}; 19:{1:28,3:1,9:1}; 23:{1:93,11:1}; 29:{1:585,7:1}; 31:{1:1091,3:3,5:1,15:1}. The last two total 586 and 1096. Leading count is 2^m/(p-1) with relative error at most (p-2)2^(-2m/3), since every nonidentity contributing order is >=3. The average and leading trace constraints cannot establish the extremal H claim; no proof of Hamilton maximality is inferred.

Three independent archive lenses: [divisor coordinate matrix](https://github.com/eliottcassidy2000/math/commit/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d) keeps exact conductor strata; [Lucas/Mersenne return separation](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) asks when a primitive period is genuinely maximal; [Fermat-factor pairing group](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/results/gauss_weil_pairing_board_critical_group_20261211.md) distinguishes pair labels from the arithmetic order. The recent named A² skew read and signed Green circulation reconstruct arbitrary regular boards using labels, whereas this theorem is specific to the prime circulant carrier with the unmarked spectrum.
