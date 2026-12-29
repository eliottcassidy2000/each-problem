# C087 — minimum free symmetry lift of pairwise switching addresses, at every prime

Source: private conversation C087, lines 38097–38346, read in full. The conversation proposes replacing natural numbers by relationships and generalizing binary arcs to prime-state arcs. Its equality n!=binom(2^(n−1),2) at n=3,5 is numerical; here is the exact symmetry cost, with a prime-power extension.

Let G=F_p^n/<1> (p prime, n≥2). S_n acts by coordinate permutation on X=unordered pairs of distinct addresses in G. A free symmetry lift means an S_n-set Y with free action and equivariant projection Y→X such that each fiber has the same finite cardinal m. Then

**minimum m = n!/q if n=q^a is an odd prime power and q≠p; otherwise m=n!.**

In particular the binary n=5 equality with the 120 complete orderings does not identify their S5 actions: one uniform freely labeled lift needs 24 marks per pair. At binary n=3 it needs 2; at every even n it needs n!.

## Proof
For each orbit X_i with stabilizer H_i, any equivariant free lift is a disjoint union of regular S_n-orbits over X_i, each with fiber cardinal |H_i|. Therefore minimum m=lcm_i |H_i|. Conversely this lcm is attained by taking m/|H_i| regular copies over each orbit.

Fix a prime q≤n and a Sylow q-subgroup P of S_n. If q does not divide n or n is not a q-power, P cannot act transitively on n coordinates (orbit sizes are powers of q). Then the indicator of a proper nonempty P-orbit is a nonzero address d∈G, and {0,d} is fixed by P. Thus full q-primary factor occurs.

The only remaining case is n=q^a. If q=p, realize a Sylow q-subgroup by q equal blocks with cyclic rotation at the top and independent Sylows within each block (order by Legendre). Label blocks by their elements of F_q. Its address d is invariant modulo the diagonal, so {0,d} has full q-primary stabilizer. If q=2 and p is odd, the two top blocks have indicator x and complementary indicator −x modulo constants. The pair {x,−x} is fixed, again giving full 2-primary contribution.

Finally q odd and q≠p. A q-subgroup acting on a two-element pair fixes both addresses individually. If it is Sylow then it is transitive on coordinates (a transitive Sylow exists by iterated wreath construction, all Sylows conjugate). For a fixed address x mod constants, coordinate permutations satisfy gx−x=c(g)1, a homomorphism to additive F_p. As q≠p, it is zero, hence an invariant representative is constant, making x=0. Thus a transitive Sylow cannot fix a pair of distinct addresses. At most one q factor is lost: use d the indicator of a q^(a−1)-element block, whose pair {0,d} is fixed by S_{q^(a−1)}×S_{n−q^(a−1)}. The index binom(q^a,q^(a−1)) has q-adic valuation 1 by Legendre, so its stabilizer has q-part exactly the Sylow order divided by q. This completes all cases.

## Binary orbit dictionary, including the odd/even wall
For p=2 choose the difference d as a subset D up to complement. For k=|D|≤n/2, an address pair modulo x↔x+d and global complement is exactly an independently complemented subset on D and on D^c. Write a=min(|x∩D|,k−|x∩D|), b=min(|x∩D^c|,n−k−|x∩D^c|); write U(m,a)=binom(m,a) except divide by 2 when 2a=m. For k<n/2 the orbit length is binom(n,k)U(k,a)U(n−k,b). At k=n/2 identify a,b up to exchange, keep a≤b; the same length is halved if a=b and unchanged if a≠b. This classification follows by transitivity of coordinate permutations on marked subset sizes, so there are no additional orbit invariants.

At n=5 this gives 7 orbits of sizes 5,20,15,10,30,10,30, with stabilizer orders 24,6,8,12,4,12,4. There is no nonempty equivariant partial injection into the 120 complete orders with regular action, because every pair has nontrivial stabilizer. A nonuniform smallest free cover uses one regular orbit over each orbit, total 840 sites, whereas the minimum uniform cover has 120·24=2880. The n=3 pair action has two orbits of size 3.

Validated the orbit-size formula by independent orbit BFS under adjacent transpositions on EVERY pair for n=2..11, normalizing addresses by setting last bit zero:
```json
[{"n":2,"lens":{"1":1},"orbits":1,"num":1},{"n":3,"lens":{"3":2},"orbits":2,"num":6},{"n":4,"lens":{"3":2,"4":1,"6":1,"12":1},"orbits":5,"num":28},{"n":5,"lens":{"5":1,"10":2,"15":1,"20":1,"30":2},"orbits":7,"num":120},{"n":6,"lens":{"6":1,"10":1,"15":2,"30":1,"45":2,"60":4,"90":1},"orbits":12,"num":496},{"n":7,"lens":{"7":1,"21":2,"35":1,"42":1,"70":1,"105":5,"140":1,"210":2,"315":1,"420":1},"orbits":16,"num":2016},{"n":8,"lens":{"8":1,"28":2,"35":1,"56":2,"168":4,"210":1,"280":5,"315":1,"420":2,"560":2,"840":2,"1680":1},"orbits":24,"num":8128},{"n":9,"lens":{"9":1,"36":2,"72":1,"84":1,"126":1,"252":4,"315":1,"378":1,"504":3,"630":1,"756":2,"840":1,"1260":4,"1512":1,"1890":1,"2520":2,"3780":2,"5040":1},"orbits":30,"num":32640},{"n":10,"lens":{"10":1,"45":2,"90":1,"120":1,"126":1,"210":1,"360":4,"630":1,"840":3,"1260":5,"1575":2,"2100":1,"2520":5,"3150":2,"3780":1,"4200":1,"5040":1,"6300":1,"7560":1,"8400":1,"9450":1,"12600":4},"orbits":41,"num":130816},{"n":11,"lens":{"11":1,"55":2,"110":1,"165":1,"330":1,"462":1,"495":4,"990":1,"1320":3,"1386":1,"1980":2,"2310":3,"2772":1,"3960":1,"4620":5,"5775":1,"6930":5,"9240":2,"11550":1,"13860":2,"17325":1,"20790":1,"23100":1,"27720":3,"34650":2,"46200":2,"69300":1},"orbits":50,"num":523776}]
```
The closed formula gives the same counts, and the uniform mark lcm checked through n=12:
```json
[{"n":2,"mark":"2","orbits":1,"total":"1","cells":[[1,0,0,"1","2"]]},{"n":3,"mark":"2","orbits":2,"total":"6","cells":[[1,0,0,"3","2"],[1,0,1,"3","2"]]},{"n":4,"mark":"24","orbits":5,"total":"28","cells":[[1,0,0,"4","6"],[1,0,1,"12","2"],[2,0,0,"3","8"],[2,0,1,"6","4"],[2,1,1,"3","8"]]},{"n":5,"mark":"24","orbits":7,"total":"120","cells":[[1,0,0,"5","24"],[1,0,1,"20","6"],[1,0,2,"15","8"],[2,0,0,"10","12"],[2,0,1,"30","4"],[2,1,0,"10","12"],[2,1,1,"30","4"]]},{"n":6,"mark":"720","orbits":12,"total":"496"},{"n":7,"mark":"720","orbits":16,"total":"2016"},{"n":8,"mark":"40320","orbits":24,"total":"8128"},{"n":9,"mark":"120960","orbits":30,"total":"32640"},{"n":10,"mark":"3628800","orbits":41,"total":"130816"},{"n":11,"mark":"3628800","orbits":50,"total":"523776"},{"n":12,"mark":"479001600","orbits":65,"total":"2096128"}]
```
These finite computations support the all-order proof but are not used in it.

## Archive connections
- [Odd-order Burnside versus signed cycle index](https://github.com/eliottcassidy2000/math/commit/3b2b78491d5dc847bfe54edf8c688168da717c1b): a transitive Sylow may or may not act trivially on a *quotient* address; retain the diagonal shift character.
- [Finite-time Burnside stabilizer](https://github.com/eliottcassidy2000/math/commit/36d013ca99f95ece21ea5656e160c9f84889f522): free lift tariff is lcm of physical stabilizers, not count of states.
- [Integral root transport](https://github.com/eliottcassidy2000/math/commit/6a5a45919c37cdf071468310894fbddbad6d0263): p-primary obstruction is selective, not universal.
- [C093's different Cayley S4 pair action](https://github.com/eliottcassidy2000/each-problem/commit/2cde5586a77168f181cd05f5af0cf65efee3df06) left 24 unmatched states, while here 24 is a uniform fiber multiplicity. Distinguish the two meanings.
- [Klein's metagraph torsion](https://github.com/eliottcassidy2000/each-problem/commit/6ee214cfe112fac3878a0f2a0b28e8f27cff0f86) uses Sylow fixed orientations; here the address-pair stabilizer misses only a single prime factor in precisely the exceptional odd-prime-power case.

The result abstracts the requested prime-state relationship geometry and first-four-prime arithmetic. It is not a proof of exactly five Fermat primes, Chan–Pak, Hardy, or an absolute shtuka identification.
