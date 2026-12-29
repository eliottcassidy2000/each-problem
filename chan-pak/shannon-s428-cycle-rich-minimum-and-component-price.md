# S428: exact cycle-rich minimum, second rung, and fixed-component budget

Archive [S41](https://github.com/eliottcassidy2000/math/commit/1cbd7b0731f3598615830442c1876c9d50195928) exhausted 268M boards to get minimum H=25 on eight-site tournaments without singleton SCCs, and asked for an all-order proof. The [previous exact component theorem](https://github.com/eliottcassidy2000/each-problem/commit/ae832257b14a72eca798bee108eeb886d24c4eb2) shows all vertices lie in triangles iff all SCC sizes are >=3. We solve the minimum and next rung, and quantify the cost of a fixed number of components. Main input is the established [Busch 2006, Corollary 1](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), so this is a deduction from a known strong-minimum formula, not a new proof of that formula.

## 1. Exact minimum with a specified number k of strong components

Let n>=3k>=3 and every vertex be in a triangle. For a strong component of size s>=3 write
```
s=1+2a+3b,    a in {0,1,2},    b>=0,
with b>=1 when a=0.
```
The residue of s determines a uniquely. Busch's formula says min H_strong(s)=3^a 5^b. For an ordered SCC composition of k parts, total n-k=2A+3B where A=sum a_i, B=sum b_i. Because H multiplies over the SCCs, its minimum for this composition is 3^A5^B, attained by independently choosing each strong minimizer.

Now all feasible A satisfy
```
max(0,4k-n) <= A <= min(2k,floor((n-k)/2)),
A=2(n-k) mod3.
```
Necessity: A<=2k, B>=0. At least max(0,k-A) parts have a_i=0 and each must receive b_i>=1, equivalently B>=max(0,k-A). Conversely for any A in this interval distribute A among k positions with entries 0,1,2, making as many nonzero as possible. Exactly max(0,k-A) zeros suffice, and B is at least that; put one b on each zero and distribute the rest freely. All resulting sizes meet s>=3. Since increasing A by3 and decreasing B by2 multiplies the minimum by 27/25>1, the optimal A is the smallest integer satisfying the displayed bounds and congruence.

In particular:
- 3k<=n<=4k: A=4k-n, B=n-3k; the unique size multiset at the minimum consists of A triangles and B four-site strong components. Exact minimum is 3^(4k-n)5^(n-3k) and exactly binom(k,n-3k) isomorphism classes attain it, by the unique strong classes at orders3 and4.
- n>=4k: A is the least nonnegative residue of 2(n-k) mod3 (0,1 or2), B=(n-k-2A)/3. This is feasible, and all minimum SCC size compositions are obtained by the same a,b distributions with this total A. Each component must itself attain the strong minimum. This statement does not require counting those larger strong minimizers.

This is an exact component-budget analogue of the fixed-port obstruction: a component consumes an extra singleton mark in the equation n-k=2A+3B.

## 2. Unrestricted cycle-rich minimum and all equality cases

If a strong component has s>=6, replace it by smaller components: s=3j use j triangles; s=3j+1 use j-1 triangles plus one four-site component; s=3j+2 use j-1 triangles plus one five-site component. Compare to Busch's corresponding minimum: the replacement ratio is (3/5)^(j-1) < 1 for j>=2. Thus a global minimizer only uses 3,4,5. The following local replacements strictly decrease H while preserving n:
```
5+5 -> 3+3+4    81 -> 45
5+4 -> 3+3+3    45 -> 27
5+3 -> 4+4      27 -> 25
4+4+4 -> 3+3+3+3 125 -> 81
```
So for n>=6 no size5 survives, and there are at most two fours. Let v=n mod3 in {0,1,2}, u=(n-4v)/3. Both are nonnegative for n>=6. Therefore
```
min H_cycle-rich(n)=3^u 5^v,
and #minimizing isomorphism classes=binom(u+v,v).
```
All minimizers are ordered joins of u copies of C3 and v copies of the unique strong 4-tournament. This proves the archived 8-site minimum 25 (exactly one isomorphism class), and for every n>=9 at least 27, with no computational cutoff. At n3,4,5 their respective minima are 3,5,9; there are two 5-site classes at H9 from the exact S426 census. No cycle-rich board exists on one or two vertices. The singleton-spectator reduction extends this to a lower bound for arbitrary tournaments in terms of their nontrivial core size.

## 3. Exact next strictly larger height at all sufficiently large n

Let H0=3^u 5^v as above. A larger SCC costs at least 5/3 relative to its replacement, so all boards with H/H0<5/3 have component sizes only 3,4,5. A nonminimal 5-site component has H>=11, and its factor relative to the minimum for that composition is at least 11/9 by oddness; sizes3,4 have unique strong classes.

For v=0 or1 and n>=12+4v, the next height equals H0*125/81 (less than 5/3), attained by replacing four triangles with three fours. To see uniqueness in this regime: if there are >=2 fives their pair replacement saves a factor9/5; if exactly one five then the congruence v=0,1 requires respectively at least one or two fours, and a five/four replacement saves 5/3. Thus any such near-minimum uses only triangles/fours. The number of fours can increase only by multiples of3, each with exactly the factor125/81, so the next rung has u-4 threes and v+3 fours. Number of isomorphism classes is binom(u+v-1,v+3).

For v=2 (all n>=8), the next height equals H0*27/25, by replacing two fours by a three and a five. The same larger-core exclusion holds. Two fives cost at least9/5; one five must have a number of fours divisible by3, so the smallest candidate uses zero fours. Among only threes/fours the next possible number of fours is five, saving ratio125/81>27/25. Thus the second height has u+1 triangles and one H9 five-site component. Its multiplicity is exactly 2(u+2) isomorphism classes. This is an exact low-height partition law, not an approximation.

Small remaining n with v=0,1 before the above ranges, namely n=6,7,9,10,13, have second ratio 5/3. A component of size6 or7 at Busch minimum or the local 5+4 alternative supplies equality as applicable. To see lower bound, exclude larger cores at ratio<5/3 as above, and exclude five-containing or extra-four compositions: n too small to fit u-4 triangles and v+3 fours, while one/two fives incur at least5/3. Thus second heights 15,25,45,75,225 respectively. For n5 second H=11 from exact five-site census. n3,4 have no larger cycle-rich value. This also corrects the archive's partial i2 interpretation: many more SCC compositions are allowed at larger totals.

## 4. Structural links
- [Busch root-overlap construction](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) charges the shared root in each strong block; our fixed-component equation charges k disjoint roots and recovers a different product optimization.
- [Source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) leaves H unchanged, while the cycle-rich condition forbids that free padding and produces the exact 3/4 tiling optimization.
- [The exact low-height core census](https://github.com/eliottcassidy2000/each-problem/commit/d1b07c05099bb4f13ae12c2815780e75f231e883) supplies the two H9 strong five-site classes and is independently consistent with every small minimum above.
The peer's [minimum-triangle backbone](https://github.com/eliottcassidy2000/each-problem/commit/f5e52f58e0b129089412c9b83fa5c96fcfca327e) minimizes a different statistic on a single SCC. The present result about a product minimum in a prescribed resource class does not imply that its minimizers also minimize other path/tiling statistics or that the full Chan–Pak spectrum is covered.

## 5. Literal labeled multiplicities
The extremal C3 has automorphism order3; the strong order4 class is rigid. Every automorphism preserves each SCC in its canonical order. Thus for n>=6 the labeled minimum count is `binom(u+v,v) n!/3^u`, giving exactly 40320 at order8, matching S41's exhaustive count. For the large-order second rung v=0,1 the analogous count is `binom(u+v-1,v+3) n!/3^(u-4)`. For v=2 it is `2(u+2)n!/3^(u+1)`: the two strong H9 five-site classes are rigid. Indeed any nontrivial automorphism would have order3 by freeness on the nine paths, one three-orbit, and two fixed sites; the orbit is a C3 module and a strong quotient forces a cyclic join with the fixed sites, H=15 (direct DP, or 3*3 plus six ordered two-cover paths). Contradiction. For n8 this second labeled count is 4*8!/3=53760, again matching the archived count. These counts concern the stated minimum and second height, not all H values.
