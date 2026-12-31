# Transfer 1974 (S570): negacyclic classification of round tournaments and literal transversal realization

Source [opus S570](https://github.com/eliottcassidy2000/math/commit/c5ed6acc155afeb63ae5862d49ba139bb43b4638) and [archived worry framework](https://github.com/eliottcassidy2000/math/blob/c5ed6acc155afeb63ae5862d49ba139bb43b4638/07-reflections/lrc-worry-framework-on-the-64-self-converse-classes-s570.md). The archive's self-converse count 64 at m13 is correct, but its reported total round counts 12 at m7 and 35 at m9 must be 10 and 30. We prove the all-order formula, finer automorphism count, and an actual geometric realization theorem. No claim about arbitrary optimal-time LRC boards.

## 1. Exact negacyclic encoding

A round tournament means an order of vertices on a circle in which each vertex's outneighbors form a consecutive forward interval. Such a tournament is exactly a switching of a transitive tournament. Here switching a set reverses all edges between that set and its complement (not internal edges).

**Round implies switching.** Fix root 0 and let A be its consecutively following outneighbors, B the remaining inneighbors, in the round order. Both shores are transitive in that order. If a later A vertex beat an earlier one, its forward out-interval would include root 0, a contradiction. If an earlier B vertex did not beat a later B vertex, its forward out-interval could not reach root 0. The cross matrix of original A→B arcs has each row a prefix, and each column a suffix, because B_j→A_i implies every earlier A vertex is also beaten by B_j. Thus the row thresholds t_i are nondecreasing. Switch B. Root 0 is then a source, and B_j→A_i iff j≤t_i. Merge the two increasing lists by these thresholds, placing precisely the first t_i B vertices before A_i. The result is transitive.

Conversely any switching of a transitive order is represented by angles θ_i (strictly increasing in (0,π)) with an added π on the vertices of the switched set. An arc points in the positive direction if the positive angular separation is <π. For i<j this gives i→j iff their sign bits are equal. All angles distinct and nonantipodal, hence the tournament is round.

For a word w∈{0,1}^m, write T_w for this signed switch. Complementing the whole word changes no arc. Define σ(w_1...w_m)=w_2...w_m(1−w_1); shifting the transitive list by one position changes the sign of precisely the moved vertex, so σ gives an isomorphic tournament. σ has order 2m, with σ^m global complement.

**Completeness.** Switching a transitive tournament by a binary word produces a transitive one exactly when the word has at most one sign change: an alternating triple i<j<k with first and third signs equal and middle different gives a 3-cycle, while a single threshold simply rotates the original linear ranking. For an isomorphism T_w→T_v, switch back by the two sign sets on the two sides. The induced relabeling between the two transitive reference tournaments exhibits one as a switch of the other. By the preceding characterization the only possible physical ranking change is a cyclic rotation. The required sign change is precisely the toggling of the moved block, with the harmless possibility of global complement. Therefore **two words give isomorphic round tournaments iff they are in the same σ orbit**. This includes transitive and nonregular round tournaments.

## 2. All-order counts and automorphism refinement

For σ^k, let g=gcd(m,k). In the rotation of positions there are g cycles, each crosses the sign seam k/g times. A fixed word exists exactly when k/g is even, and then the bits on the g cycles are free. For k mod 2m group by d=m/g: d must be odd for there to be an even quotient k/g with gcd(k/g,d)=1; there are φ(d) such k. Hence the total number is
```
R_m = (1/(2m)) Σ_{d|m, d odd} φ(d) 2^(m/d).
```
This gives 1,1,2,2,4,6,10,16,30,52,94,172,316,... for m=1,...,13.

Converse sends w to reversal Rw, with RσR=σ⁻¹. The count of σ-orbits fixed by R is (1/(2m))Σ_k |Fix(σ^k R)|: each fixed orbit contributes exactly |<σ>| to the numerator by its stabilizer size, nonfixed orbits none. Even k are conjugate to R, with 2^ceil(m/2) fixed palindromes; odd k are conjugate to Rσ, whose first coordinate is complemented while fixed in position, hence zero. Thus
```
SC_m = 2^(floor((m−1)/2)).
```
In particular the m13 rank is 64. Every converse-fixed class has a palindrome representative, since any witnessing reflection is conjugate to R by a power of σ.

The order of the automorphism group is exactly the stabilizer size d of the word under σ: completeness above identifies each physical rotation with one of its two lifts in the σ group, exactly one lift fixes the word when such a rotation is an automorphism. Since σ^m is complement, d is odd and divides m. The fixed words for the order-d subgroup are the antiperiodic extensions of a word of length m/d (alternating the shorter block and its complement d times). The restriction of σ and reversal gives exactly the shorter-word orbit model. Hence Möbius inversion gives
```
# round classes with |Aut|=d
   = d/(2m) Σ_{e|m/d, e odd} μ(e) 2^(m/(de)).
# SC round classes with |Aut|=d
   = Σ_{e|m/d, e odd} μ(e) 2^(floor((m/(de)−1)/2)).
```
At m13 there are 315 rigid classes (63 SC) and one order-13 class (SC). At m9 the counts by d=1,3,9 are 28,1,1, with SC counts 14,1,1. Exact orbit enumeration through m15 agrees.

## 3. Every SC class has a primitive physical transversal at a specified time

Let Q=2m+1, choose one speed from each pair {a,Q−a}, a=1,...,m. At t=1/Q, double the fractional positions and fold modulo a half-circle, equivalently choose one position from each pair {2a,Q−2a} of integers in [1,2m]. Thus in increasing pair order h=1..m the two positions h,Q−h are reflections; the lower (even) folded positions give sign 0, odd positions sign 1.

Any palindromic binary word w can be obtained as the sorted sign word of these selections. Process pairs h=1,2,...,m. For two consecutive h's, remove one equal-bit outer pair of w. If its bit equals the parity of the first h, choose the left position for this h and the right position for h+1; otherwise choose right then left. These two chosen slots occur at the outermost remaining positions and have the same desired parity, exactly because Q is odd and h changes parity. Repeat; for odd m the last center bit is obtained by choosing its matching parity. This constructs the desired palindrome. By section 2 it realizes any self-converse class.

For m≥3, the only nonprimitive transversal is the all-even selection: if an integer d≥3 divided every chosen speed, then each a∈[1,m] would be congruent to 0 or Q modulo d, impossible already at a=1,2,3. For d=2 there is exactly one all-even choice. If the palindrome construction gives that choice, take its complementary reflected selection, all odd. Its sign word is the complement of the reversed previous word, in the same SC orbit, and it is primitive because it includes 1. For m=2 the only class is represented by {1,2} directly; m=1 is similarly trivial.

This is an actual fixed-time geometric lifting theorem for SC classes, **not** the unproved optimal-time containment or arbitrary-height LRC lifting assertion in S570. At fixed t=1/27, 8191 primitive transversals realize 314 of the 316 total round classes, including all 64 SC classes; 3687 physical transversals have an SC class at that time. Missing canonical words 0000000110000 and 0000000111100 are both non-SC. Thus it is false to identify all transversals with only 64 SC round classes at the same unperturbed time. The old LRC/strictness census was a separate physical max-min test.

## 4. Exact checks

Physical folded profiles m2..15 and literal brute-force graph isomorphism (all permutations of vertices) m2..7. The orbit test agrees with all brute canonical graph classes. The all-order classification, not the finite check, supplies the proof.

```js
function can(s){let best=s,t=s;for(let i=0;i<2*s.length;i++){if(t<best)best=t;t=t.slice(1)+(t[0]==="1"?"0":"1")}return best}
function census(m){let Q=2*m+1,all=new Set(),real=new Map(),gcd=(a,b)=>b?gcd(b,a%b):a;for(let mask=0;mask<2**m;mask++){all.add(can(mask.toString(2).padStart(m,"0")));let p=[],g=0;for(let a=1;a<=m;a++){let b=mask>>(a-1)&1,v=b?Q-a:a;p.push([b?Q-2*a:2*a,b]);g=gcd(g,v)}if(g>1)continue;p.sort((a,b)=>a[0]-b[0]);let c=can(p.map(a=>a[1]).join(""));real.set(c,(real.get(c)||0)+1)}let SC=x=>x===can(x.split("").reverse().join(""));return {m,total:all.size,selfConverse:[...all].filter(SC).length,realized:real.size,realizedSC:[...real.keys()].filter(SC).length,SCprofiles:[...real].filter(([x])=>SC(x)).reduce((a,[,b])=>a+b,0),missing:[...all].filter(x=>!real.has(x))}}
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
function brute(m){const P=perms(Array.from({length:m},(_,i)=>i)),M=new Map();for(let mask=0;mask<2**m;mask++){let w=mask.toString(2).padStart(m,"0"),s=[...w].map(Number),bit=(i,j)=>Number(i<j)^(s[i]^s[j]),least=Infinity;for(let p of P){let z=0;for(let i=0;i<m;i++)for(let j=i+1;j<m;j++)z=2*z+bit(p[i],p[j]);if(z<least)least=z}let c=can(w);if(M.has(least)&&M.get(least)!==c)throw Error("collision");M.set(least,c)}if(M.size!==new Set(M.values()).size)throw Error("split");return {m,classes:M.size}}
for(let m=2;m<=15;m++){let r=census(m);console.log(m===13?r:{m,total:r.total,selfConverse:r.selfConverse,realized:r.realized,realizedSC:r.realizedSC})}
for(let m=2;m<=7;m++)console.log(brute(m));
```

Three archived lenses: [original 64-class worry framework](https://github.com/eliottcassidy2000/math/blob/c5ed6acc155afeb63ae5862d49ba139bb43b4638/07-reflections/lrc-worry-framework-on-the-64-self-converse-classes-s570.md), [converse-fixed Burnside bank](https://github.com/eliottcassidy2000/math/commit/8c17e6cc6e341f46edfbaad5533fae4ab3d63d9e), [Witt necklace counts](https://github.com/eliottcassidy2000/math/commit/56030c366ed557b628ca44438ad618a329b04992). The [cyclic orientation register](https://github.com/eliottcassidy2000/each-problem/commit/24a67d71c5faaea723c5fd92d094380d1b8aac3c) is a related but different reflection action. This theorem keeps the anti-periodic seam instead of treating tournament converse as plain complement.

Independent audit confirmed the switching characterization, exact negacyclic equivalence, the Burnside and automorphism refinements, and the primitive transversal palindrome construction (including m=2). Exact orbit stabilizer and SC refinements separately checked through m15.
