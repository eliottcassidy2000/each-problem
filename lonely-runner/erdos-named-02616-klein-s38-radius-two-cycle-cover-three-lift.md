# S38: radius-two is a multiplier-cycle edge cover

Source [Klein S38 / HYP-3734](https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb). The useful finite row-bank description admits an exact low-radius arithmetic solver. We also extend Lagrange's two-lift even-block breaking budget to a three-lift block. No global covering-min or Lonely Runner proof is claimed.

## 1. Correct the Farey coordinate and radius layers

Let b=n−1 and 1/(b+1)<j/D<1/b in lowest terms. Write D=bj+r with 1≤r<j. The exact Farey-neighbor predicate is r=1, not merely D≡1 mod b. The latter says r≡1 mod b; it is equivalent only with an additional bound r≤b (e.g. j≤b+1). For n=7, j=9,D=61 gives r=7 and D≡1 mod 6, but determinant 7, not 1. This is a rational-coordinate counterexample to the stated equivalence, not a claim the minimum is 9/61 or that any particular runner set realizes it.

For threshold t=k/(bk+1), the exact radius-r band is
    rb + ceil(r/k) ≤ D ≤ (r+1)b + ceil((r+1)/k) − 1.
In particular the radius-zero layer ends at b, not b+1 when k>1. The extra covering duty at n is separate. Feasible thresholds along the ladder form an up-set but that fact alone does not prove that the minimum itself is on the ladder.

It is enough to test units a mod D at each modulus: reducing a/D to lowest terms shifts every nonunit test to a smaller modulus. At radius 1, unless a selected speed is a multiple of D (automatic coverage), each unit speed hits exactly one sign-pair of units a, namely a=±s^(-1); no nonunit speed hits any. Thus at a fixed modulus without a multiple the exact condition is the presence of all φ(D)/2 sign-pairs (D>2).

## 2. Radius two at odd D is an exact edge-cover problem

Let D≥5 be odd. Exclude speeds divisible by D. For every unit a mod D demand that some speed s satisfy ||sa/D||≤2/D. No nonunit s can help: gcd(s,D) would be an odd integer ≥3 and hence neither ±1 nor ±2 is a possible residue. A unit s hits exactly the pair of sign-classes [s^(-1)] and [2s^(-1)] in G=(Z/D)^*/{±1}. These are distinct for odd D≥5. Multiplication by 2 partitions G into cycles of length ℓ=ord_G(2). Selecting a unit speed is selecting an edge of one of those cycles. Every edge is available, and distinct edges can be realized by distinct integer speeds (take modular inverses of the designated origins).

The minimum number of distinct unit speeds required to cover every unit rotation at radius two is exactly
    (φ(D)/(2ℓ)) ceil(ℓ/2).
On each cycle at least ceil(ℓ/2) edges are necessary because an edge covers two vertices; alternating edges attain it (last edge closes an odd cycle). Length-2 components have one undirected edge, also covered by the formula. This separates a parity obstruction in the **multiplicative** orbit from the number of sites. It is an exact local lemma, not simultaneous realizability at many moduli or a statement about the minimum number of speeds when unrestricted multiples of D are allowed.

## 3. Exact three-lift plateau breaking

Take b≥5 odd and core speeds 3,6,...,3(b−1). Add distinct positive speeds none divisible by 3. Let M be the full set's clearance. The smallest number of added speeds making M<1/b equals
    φ(3b)/(2ℓ) ceil(ℓ/2) + 1[3∤b],
where ℓ=ord_{(Z/(3b))^*/{±1}}(2).

Proof: the core has maximum 1/b by the circular pigeonhole principle; equality times exactly t=a/(3b), gcd(a,b)=1. A new speed kills one of these equality witnesses iff its residue times a is 0,±1,±2 modulo 3b (strictly less than 3). For unit a, no allowed nonunit speed can do this: its gcd with 3b is an odd divisor ≥5, and it cannot produce 0 since it is not divisible by 3. Therefore the unit witnesses are exactly the radius-two edge cover above. If 3|b, the entire equality bank is units. Otherwise there are additional a=3u with gcd(u,b)=1. These are killed iff b divides the added speed, since their product is always a multiple of 3. The single extra speed b is allowed and kills every such witness, while it kills no unit witness (b≥5). Conversely any such witness demands a speed divisible by b. Thus the two obligations are disjoint. The finite equality bank for the core and continuity on the compact time circle turn hitting every witness into strict loss; leaving even one witness preserves equality.

Examples b / ℓ / #cycles / minimum added: 5/4/1/3; 7/6/1/4; 9/9/1/5; 11/5/2/7; 13/12/1/7; 15/12/1/6; 21/6/3/9. At b=9, each added speed is a contact with two endpoints in one odd cycle, and the fifth speed is forced by the last endpoint. Explicit achieving bank {1,5,7,19,25}. At b=5 take {1,4,5}. At b=11 one optimal bank is {1,11,20,25,26,28,31}. These constructions concern strict loss only, not the new value of M.

Exact replay: for odd b=5..201, enumerate sign-representatives a≤3b/2 with gcd(a,b)=1. For each unit orbit greedily take inverse origins at every other site; if 3∤b add b. For each 1≤s<3b with 3∤s, compare its literal hit set to the edge or residual-bank classification; check the constructed bank covers every equality witness. 32,814 checks, zero violations.

## 4. Why no finite collection of rung rows settles the unbounded case

For n≥5 and any finite modulus ceiling R, take P divisible by every integer ≤max(n,R) and even. The primitive covering set {1,P,2P,...,(n−2)P} hits *every* rational row of denominator ≤R (P itself is zero there), even at threshold zero. Yet M=1/(n−1): the multiple-P core attains its ceiling at t=1/[P(n−1)] and all its P lifts; the two lifts differing by 1/2 ensure the extra odd speed has clearance ≥1/4 at one. Thus any finite modulus-only certificate can be passed by an above-rung primitive covering. The actual height or off-grid envelope must carry the remaining argument. This is the unbounded counterpart of the [height-56 certificate](https://github.com/eliottcassidy2000/each-problem/commit/1c4127c4bba7f88c591fef2d2397a11ba5b3b44e).

## Archive lenses and peer mechanism

- [S38](https://github.com/eliottcassidy2000/math/commit/4c6d06001f8d5212412c1a8b172ede2a284bbadb) turns a geometric rung into modular contact rows. The multiplier-2 edge cover is their exact radius-two structure.
- [Opus chained Lucas returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) follows a doubling clock with each level's factor preserved. Our finite group clock returns at ℓ and its oddness forces a one-contact defect on each orbit; not a prime-chain equivalence.
- [All-even-rank marked-clock orbits](https://github.com/eliottcassidy2000/math/commit/bc659469c539b918f42053980e9abf65fa24fb8b) distinguishes invariant form data from the orbits of a marked generator. The same distinction is literal here: group order alone cannot recover the number of odd multiplier cycles.
- [Cauchy's orbit monodromy](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a) prices connected lifts by a subgroup index. Our cycles likewise have index [G:<2>], with a parity surcharge per coset. Lagrange's exact even-block sign-pair budget is the two-lift starting mechanism; the three-lift bank forces an edge cover rather than independent singleton purchases.
