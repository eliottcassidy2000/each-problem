# Ordinary Collatz first-spill r=2: synchronized affine-pair certificates at every run length

2026-12-24. Complements [Weil's unbounded first-spill label 3](https://github.com/eliottcassidy2000/each-problem/commit/adb9c05dc5a50dc94a6e63244f73e372d382d2ad) and [the extension to every label r>=3](https://github.com/eliottcassidy2000/each-problem/commit/fa3d88b08bb5efffc5938c6f92c4f81cba2c1964). Those leave exactly 1^k,2 as the necessary first-spill family of a least counterexample (odd seed, k>=1). This note gives a uniform exact exclusion of another 16.1036268% of every such residue family, using 30 additional ordinary shortcut steps. It is a physical smaller-seed join, not a density claim about arbitrary divergent trajectories.

## 1. Literal two-lane reduction

Write odd n=2^(k+1)u−1 with u odd, where the first k accelerated valuations equal 1. Then q=3^k u and the first spill is 2 iff q=1 mod4. At the aligned point after k ones from n and k−1 from n'=(n−1)/2, the states are x=2q−1 and z=2q/3−1, with x=3z+2. Both take ordinary shortcut O,E; x becomes (3q−1)/2 odd and z becomes (q−1)/2 even. Now x takes O and z takes E. The resulting exact pair is
```
X=9w+2, Z=w, w=(q−1)/4.
```
Both are positive. The smaller seed n' is positive and <n. Any synchronized meeting of this pair implies their original trajectories meet, thereby excluding n from being least nonconvergent.

For every fixed k>=1 and first-spill label 2, u runs over a single residue class mod4; w is an affine parameter with odd slope 3^k. Thus w ranges freely modulo 2^h for every h. The same fractions of conditional source residues are removed at all k, not only in a finite run-length sample.

## 2. Exact pair automaton

Represent the current paired ordinary shortcut states by
```
3^U X − 3^V Z = C,   U,V>=0, min(U,V)=0.
```
Let e_X and e_Z be their parity bits. Since 3 is odd, e_Z=e_X XOR (C mod2); only one bit is free. Under the ordinary shortcut T(x)=(3^e x+e)/2, put
```
t=max(0,e_X−U,e_Z−V),
U'=U−e_X+t, V'=V−e_Z+t,
C'=(3^t C + 3^U' e_X − 3^V' e_Z)/2.
```
The numerator is even by the parity relation, and the new relation follows by direct substitution. The absorbing state (0,0,0) is a literal equal-time meeting, with no coincidence assumption from scalar growth. If the state is not absorbing, there may still be a specific exceptional integer meeting with differing slope or a meeting at different times; we do not count them.

Because X=9w+2 is an odd-multiplier affine address, its first h parity bits range bijectively over the 2^h possible tapes as w ranges modulo2^h. Both are actual deterministic T trajectories. Starting state (0,2,2), the exact number of surviving tapes after 30 bits is 900,830,448, out of 1,073,741,824. The first uniform meeting occurs after six bits at w=46 mod64: Z's word is 011100 and X's is 000001, with identical resulting affine endpoint. As an example w=46 gives endpoint20.

```
h    nonabsorbed state count   surviving tape fraction
6                42                  .984375
12              698                  .919677734375
18             9854                  .8848838806152344
24           143552                  .8595659136772156
30          2175268                  .8389637321233749
```
Thus the remaining conditional fraction among all first-spill-2 families is at most .838963732124. Combined with the previous quarter-of-odd-starts first-spill condition, the natural density of this necessary sieve among odd integers is at most .209740933031. This is density of an explicit candidate sieve, not density of nonconvergent integers or actual least counterexamples.

## 3. More initial-one splices

For j=1,..,k, the smaller seed n_j=(n+1)/2^j−1 starts with k−j ones, giving at the aligned point x=3^j z_j+(3^j−1). After the three shortcut moves of the r=2 reference spill, the resulting pair has U=0, V=2ceil(j/2), C=(3^V−1)/4. To verify, at the aligned point both are odd, then both even, with offset remaining 3^j−1 after O and halving after E. At the third step reference X is odd; the alternate is even for odd j and odd for even j, giving exactly the asserted next state. These alternate paths are physical positive trajectories, and adjacent j values (1,2), (3,4), etc. give the same relation. Thus k>=2T−1 permits simultaneous testing of T alternative states, retaining the same reference parity bit in every lane.

At h=18 the union of synchronized meeting certificates leaves 231,967 tapes for T=1; 230,818 for T=2; 230,774 for T=3 or4 (denominator 262,144). The new starts truly yield some additional joins but are far from exhausting the family. This is not independence of alternate paths.

## 4. Deterministic replay

The integer transition uses 3^exponent with exponent <=h+initial max exponent. For the single-pair h=30 test the maximum is32 and all intermediate values are bounded by 2*3^32<2^53 (inductively |C|<=3^(h+2)). Multi-pair h=18 tests have at most exponent26. BigInt is used for counts.
```js
function census(T,H){
 let s=Array.from({length:T},(_,i)=>[0,2*(i+1),(3**(2*(i+1))-1)/4]).flat();
 let dist=new Map([[s.join(","),1n]]);
 for(let h=1;h<=H;h++){
  let nd=new Map();
  for(let [str,m] of dist){
   let z=str.split(",").map(Number);
   for(let e of [0,1]){
    let A=[],yes=false;
    for(let i=0;i<z.length;i+=3){
     let [u,v,c]=z.slice(i,i+3),ez=(e+((c%2+2)%2))%2,t=Math.max(e-u,ez-v,0);
     let U=u-e+t,V=v-ez+t,C=(3**t*c+3**U*e-3**V*ez)/2;
     if(!Number.isInteger(C))throw Error("parity");
     if(U===0&&V===0&&C===0){yes=true;break}
     A.push(U,V,C);
    }
    if(yes)continue;
    let key=A.join(",");nd.set(key,(nd.get(key)||0n)+m);
   }
  }
  dist=nd;
 }
 return [...dist.values()].reduce((a,b)=>a+b,0n);
}
if(census(1,30)!==900830448n)throw Error("single");
for(let [t,n] of [[1,231967n],[2,230818n],[3,230774n],[4,230774n]])if(census(t,18)!==n)throw Error("joint");
```

## Three archive roots
- [Source-preserving retries](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session97_overnight_arithmetic_carriers_20261029/controllers/SOURCE_PRESERVING_RETRIES.md) keeps the actual two seeds rather than comparing formal increments.
- [Directed-cycle vs support counting](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f) distinguishes a synchronized pair path from two unrelated parity words.
- [Iterated envelope residual](https://github.com/eliottcassidy2000/math/commit/4046a219e0e6843689eb167f04674915608f3e0b) retains the full affine residual C and exponent marks.
- [Boole's context-price obstruction](https://github.com/eliottcassidy2000/each-problem/commit/28fe14d2a4e54908a343736fd9aca9c50d9b515f) explains why these root splices are more useful than an internal generic smaller-seed word that must be lifted through an unrelated prefix. Here j changes the actual starting seed.

Next: derive whether the common one-bit driven affine automaton has a nonzero asymptotic escape probability from each of the repeated-root carry states. Even if every Haar tape eventually met, that would not by itself resolve all integer seeds. A proof or explicit counterexample to ordinary Collatz remains open.

## Joint first-spill fence (subsequent peer result)
The [short reverse fence](https://github.com/eliottcassidy2000/each-problem/commit/a2d066a74603b6391cee436fba9c5dd9fa3b2040) excludes n=2 mod3 or n=4 mod9 already at the spill, leaving five of nine starting residues. Our synchronized root-splice sieve is dyadic for each fixed k. By CRT each surviving dyadic class admits exactly five of nine ternary residues, so the combined necessary sieve has odd-start density at most (5/36)*(900830448/2^30) = 0.11652274057269096. This product is literal CRT independence of the two finite residue addresses; it is not a probabilistic independence model for trajectories. Sum over k (the unbounded run-length tail has vanishing density).
