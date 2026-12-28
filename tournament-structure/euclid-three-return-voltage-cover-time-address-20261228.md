# Exact time-to-address law for the four-window three-return tournament

Corpus pass 50, chunk 123. The directed four-vertex graph is the spine S→E→D→I→S with shortcuts S→D and E→I. All three directed simple cycles use the reset I→S. The two shortcuts each give length 3, the spine length 4. Nothing here assumes a model of cognition: the result concerns the specified directed graph and its finite voltage covers.

Let G be a finite abelian group and let g_D,g_I,g_F be the additive transports on the length-4 and two length-3 cycles. After gauging the three spine edges to zero, the reset has transport g_D and the two shortcuts g_I−g_D and g_F−g_D. A reset-to-reset walk is uniquely a word of these three cycles; transports and lengths add exactly.

## The exact cycle address, not only its determinant

The signed cycle determinant in the group algebra is
D(z)=1−([g_I]+[g_F])z³−[g_D]z⁴.
Its inverse is the generating series for all reset-to-reset walks with their end addresses (including the empty walk). Character evaluation gives det(I−z A_χ)=1−(χ(g_I)+χ(g_F))z³−χ(g_D)z⁴. Thus the entire determinant bank distinguishes g_D and the *unordered multiset* of shortcut transports, but cannot distinguish the two named shortcuts; one named read resolves that exact twofold ambiguity when their transports differ. In particular a vanishing degree-three term over a sign character means the two cycles cancel in that character, not that either cycle is absent.

If the three transports generate G, the cover is strongly connected. Indeed any group element is a nonnegative combination of the generators (negative coefficients can be replaced modulo their finite orders); one can reach any vertex by a fixed path from a reset and return via a fixed path to a reset. Let L be the kernel of the map Z³→G determined by these transports. Its period is exactly gcd{4a+3b+3c:(a,b,c)∈L}. For proof, the periods of closed resets are precisely the positive lengths of nonnegative relations. Adding sufficiently large multiples of each generator order makes every signed relation nonnegative, so its length is the difference of two genuine nonnegative-relation lengths. This gives equality of the gcds. Equivalently this gcd is the largest modulus h for which a homomorphism G→Z/h sends (g_D,g_I,g_F) to (4,3,3) mod h. It is necessarily finite since each generator has finite order.

## Independent equal-modulus register: a sharp threshold at 15q−9

Take G=(Z/q)³ with the three cycle transports a basis, q≥1. Use representatives d,i,f∈[0,q−1] and minimum length s=4d+3i+3f. Then the exact reachability criterion at t is

t=s+qj, where j≥0 and j∉{1,2,5}.

Indeed counts of the three cycles must be d+qa,i+qb,f+qc with a,b,c nonnegative, and excess length is q(4a+3b+3c). The semigroup <3,4> is precisely the nonnegative integers other than 1,2,5. Every solution of those counts can be put in any order and yields a valid walk; no graph closure condition was discarded.

The phase constraint t≡s mod q is necessary and has q² addresses at each time (the coefficients 3,4 have gcd 1). The period is exactly q by the relation-lattice law. The all-phase horizon is **15q−9**: every permitted address is reached for every t≥15q−9, and at t=15q−10 the maximal address (q−1,q−1,q−1), s=10(q−1), has excess 5q and is missing. This bound is exact, not an asymptotic mixing estimate. For q=2, the eight address minima are 0,3,3,4,6,7,7,10; complete access to all four admissible addresses starts at even time 22 and odd time 19. Period 2 prevents any single time from reading all eight. The number 21 is the all-time horizon, not the Chan–Pak obstruction by implication.

For independent unequal moduli q_D,q_I,q_F the exact criterion is membership of t−s in <4q_D,3q_I,3q_F>, and the period is their gcd. Thus the missing-time set reduces to a numerical semigroup, not simply a count of states. In the equal-modulus case the complete physical count at a marked time is

N_t(d,i,f)=Σ multinomial(d+qa+i+qb+f+qc; d+qa,i+qb,f+qc),

summed over a,b,c≥0 with 4a+3b+3c=(t−s)/q; it vanishes exactly at the above excluded times.

At q=2, the 8 character factors give full characteristic determinant (with variable z):
(1−z⁸)² · ((1+z⁸−4z⁶)²−4z⁸).
The factors with opposite shortcut signs contribute (1−z⁸)²; the remaining four give the second factor. This degree-32 determinant is a parity-sensitive projection of the named walk cover; it cannot substitute for its exact time-address deck.

## Three archive mechanisms and peer connection
* [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) supplies the idea of using literal reset boundaries.
* [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggests the length-vs-phase split.
* [Hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05) distinguishes physical cover variables from spectral traces.
* The peer's all-coprime-duration valuation extension and variable contact-word results motivate accounting for exact lengths before treating a phase match as a realization.

The proof does not assert that a general tournament is of this reset type, nor that its Hamilton path counts can be compiled by this word model.

### Replay, 462,015 exact marked time-address comparisons

```js
let checks=0;
for(let q=1;q<=9;q++){
 let N=30*q, S=Array.from({length:N+1},()=>new Set());
 S[0].add(0); let idx=(d,i,f)=>d*q*q+i*q+f;
 for(let t=0;t<=N;t++)for(let v of S[t]){
  let d=Math.floor(v/q/q),i=Math.floor(v/q)%q,f=v%q;
  if(t+4<=N)S[t+4].add(idx((d+1)%q,i,f));
  if(t+3<=N){S[t+3].add(idx(d,(i+1)%q,f));S[t+3].add(idx(d,i,(f+1)%q))}
 }
 let last=-1;
 for(let t=0;t<=N;t++)for(let d=0;d<q;d++)for(let i=0;i<q;i++)for(let f=0;f<q;f++){
  let k=t-(4*d+3*i+3*f);
  let w=k>=0&&k%q===0&&![1,2,5].includes(k/q);
  if(w!==S[t].has(idx(d,i,f)))throw Error('reachability');
  if(!w&&k%q===0)last=t;checks++;
 }
 if(last!==15*q-10)throw Error('horizon');
}
console.log(checks); // 462015
```
