# Anti-involution centralizers as colored tournaments; exact long-map counts through 13

Starting from [Cauchy's anti-Burnside class-fraction theorem](https://github.com/eliottcassidy2000/each-problem/commit/132b2977433f34ab9bb9f05232f6f95c21349038), this derives a smaller exact orbit model, then resolves the next four orders without enumerating tournaments.

## Exact reduction

A self-converse tournament T of order n=2m+epsilon (epsilon=0,1, n>=2) has a chosen anti-involution s. All ordinary automorphism groups have odd order: an even group would contain an order-two element swapping two vertices, impossible for a tournament. Any anti-map has even order twice an odd integer (its square lies in the odd subgroup), hence a power that is an anti-involution. All anti-involutions are conjugate by the odd subgroup, e.g. Sylow conjugacy in the order-two extension, and an odd-group conjugator can be chosen by multiplying a possible odd-coset conjugator by the involution. No anti-involution can have two fixed vertices.

Name the winner a_i of each of its m interchanged pairs, the loser b_i=s(a_i). Mark the optional fixed vertex r. The entire tournament is now determined by:
* a tournament U on the m winners;
* an independent binary edge color K_ij = [a_i -> b_j] for each unordered distinct pair {i,j}, since the anti-law says a_i->b_j iff a_j->b_i;
* when epsilon=1, an arbitrary binary mark h_i=[a_i->r] on each winner (which also says r->b_i).
The loser tournament is the converse of U. Conversely all these data give a valid tournament and anti-involution.

An ordinary automorphism commuting with s preserves winner/loser status and the fixed vertex, and gives exactly an automorphism of (U,K,h). The reverse extension is unique. Since all s for each T are conjugate, isomorphism classes of the colored m-vertex boards correspond BIJECTIVELY to unmarked self-converse tournament classes of order 2m+epsilon. There is no remaining factor 2^m and each colored automorphism order is the centralizer c(T) in Cauchy's theorem. In particular long anti-map classes are exactly colored classes with nontrivial automorphism group.

For any odd-order H <= S_m, the number of labeled colored boards fixed by H is exactly 4^e(H) 2^(epsilon v(H)), with e(H) the number of orbits on unordered pairs, and v(H) the number of vertex orbits. Indeed no element of H can exchange endpoints of an edge; one orientation bit and one color bit are free per edge orbit, one optional bit per vertex orbit. Even-order H fixes no tournament. This gives a finite stabilizer-lattice inversion formula for all c. Write F(H) for the above fixed count (0 if even), and E(H)=F(H)-sum_{K>H}E(K) in descending subgroup order. The number of self-converse classes with centralizer of size c is c/m! * sum_{|H|=c}E(H). This is a smaller subgroup/partition model, not a claim of fast general enumeration. It also gives the ordinary Burnside total by summing 4^e 2^(epsilon v) over odd-cycle permutation types.

## Exact next orders

For m=5,6, c divides m! and is odd. The only possible values are 1,3,5 for m=5; 1,3,5,9 for m=6. Indeed a group with order 15 or45 has a normal Sylow-five subgroup (Sylow count divides 3 or9, congruent 1 mod5); an odd group then centralizes it because Aut(C5) has order4. This would give an element of order15, impossible on at most 6 vertices.

Let N_c be the number of classes of centralizer size c. Double-count a labeled board and an order-p automorphism, divide by m!; its class contributes number of order-p elements divided by c. For c=3,5 powers of the generator contribute 2,4; for c=9 its group is C3×C3, because S6 has no element of order9, so it contributes 8 order-three elements.

For m=5:
- Order-five actions: 24 cycles, 2 unordered-edge orbits, one vertex orbit. Thus N5=(24*4^2*2^epsilon/120)*(5/4)=4*2^epsilon.
- Order-three actions: 20 cycles with 4 edge orbits and 3 vertex orbits. Thus N3=(20*4^4*2^(3epsilon)/120)*(3/2)=64*8^epsilon.

For m=6:
- Order-five actions: 144 cycles with 3 edge orbits, 2 vertex orbits. N5=16*4^epsilon.
- Subgroups C3×C3: 10 unordered partitions into two triples (each has unique product of the cyclic groups). Three edge orbits (one each inside triples, one cross), two vertex orbits. Every fixed board has c=9 and its own unique such subgroup. Thus N9=10*4^3*2^(2epsilon)*9/720=8*4^epsilon.
- Order-three actions have types (3,1,1,1) and (3,3), each with 40 permutations, edge orbits 7 and 5, vertex orbits 4 and 2. Hence (2/3)N3+(8/9)N9=(40*4^7*2^(4epsilon)+40*4^5*2^(2epsilon))/720.

Exact counts:
| n | c=3 | c=5 | c=9 | any long anti-map |
|---|---:|---:|---:|---:|
|10|64|4|0|68|
|11|512|8|0|520|
|12|1440|16|8|1464|
|13|22144|64|32|22240|

In particular the two-thirds fraction inequality is no longer exact at m=5: (3/2)Q-N = N5/5+N9/3. This isolates the marked three/five/square-of-three corrections. All statements include reducible self-converse tournaments; no assumption of strong connectivity.

## Source links and scope

Compare [principal self-converse paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138), [order-five symmetry frame](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418). The result is an exact marked quotient of two shores under reversal; the four states per pair are independent before taking ordinary symmetry. This is a finite invariant description, not an automorphism-tower halting result.
