# Seven-pair exact extension of the decorated centralizer census (n=14,15)

Continue the colored half-board theorem in [the earlier census](https://github.com/eliottcassidy2000/each-problem/commit/0af7909705fbf3021aef6e479726abb82537a432). The only extra issue at seven pairs is a transitive stabilizer.

Let H be the ordinary stabilizer of the decorated winner tournament on seven sites. If H is not transitive, its odd orbit sizes are 1,3,5; the action embeds into the product of their symmetric groups. On an orbit of length 5 its image is odd and transitive, hence order5 by the same order15 exclusion as in the preceding census. Thus nontransitive c possible 1,3,5,9. If H is transitive, the winner tournament is regular with three out-neighbors and three in-neighbors at every vertex. A point stabilizer acts faithfully on these two triples, each odd subgroup of S3 of order at most3. Hence c divides 7*9. A Sylow-seven subgroup is normal (number divides9 and is congruent1 mod7), and its centralizer in S7 is the subgroup itself. Consequently c divides 7*6, so c=7 or21. The ordinary half-board group can have no other order.

Fix a 7-cycle and identify its vertex set with Z/7. Its invariant winner tournaments have 2³ choices (one from each opposite difference pair), the cross graph has 2³ choices, and the fixed singleton mark, when present, has 2 choices. All 64*2^epsilon boards have c=7 or21. The larger centralizer occurs exactly when the multiplier 2 (order3) preserves both: two orientation options (quadratic residues or nonresidues) and two cross-graph options (all colors equal), so 4*2^epsilon boards have c=21. Explanation: any element inducing an order-three multiplier under conjugation is a translation followed by multiplier 2 or4, so invariance under it is equivalent to invariance under the multiplier itself. The 7-cycle element double-count has 720 such cycles in S7; each c=7 or21 group contains exactly six elements of order7 because its Sylow subgroup is unique. Dividing by 7! and multiplying by c/6 yields N7=10*2^epsilon and N21=2*2^epsilon.

For nontransitive higher stabilizers:
- 5-cycles: 504, with five edge orbits and three vertex orbits; N5=(504*4^5*2^(3epsilon)/5040)*(5/4)=128*8^epsilon.
- C3×C3 subgroups: 7 choices for singleton, 10 partitions of remaining six into two triples; five edge orbits, three vertex orbits. Thus N9=70*4^5*2^(3epsilon)*9/5040=128*8^epsilon.
- Order-three permutations: seventy of type (3,1,1,1,1) have eleven edge orbits and five vertex orbits; 280 of type (3,3,1) have seven edge orbits and three vertex orbits. Frobenius group of order21 has fourteen elements of order3 (every element in the two nontrivial multiplier cosets has cube1). Thus
(2/3)N3+(8/9)N9+(14/21)N21=(70*4^11*2^(5epsilon)+280*4^7*2^(3epsilon))/5040.

| n | N3 | N5 | N7 | N9 | N21 | total long |
|14|88574|128|10|128|2|88842|
|15|2805756|1024|20|1024|4|2807828|

A small 7-cycle fixed-chart test is enough to check the transitive case, with no full tournament enumeration. In particular exactly 12*2^epsilon of these classes have a centralizer transitive on the seven antipodal pairs. The first order21 stabilizers occur at n=14; the two distinct cross-graph choices remain named before quotienting.

The correction to the previous upper bound is now (3/2)Q-N=N5/5+2N7/7+N9/3+3N21/7. This follows termwise from (3/2)(1-1/c)-1.

This transitive seven-site case is one rigorous source for the simultaneous appearance of 7 and 21 in a marked two-shore symmetry model, independent of any numerical/geometrical association. It says nothing about all-prime Fermat counts or the ordinary automorphism-tower conjecture.
