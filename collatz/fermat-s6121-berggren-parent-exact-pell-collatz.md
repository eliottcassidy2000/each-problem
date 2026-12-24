# S6121 — Complete Pell classification of Collatz steps from a child hypotenuse to its Berggren parent

Source: [7,9,15 parent functional](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lemoine_collatz_pythagorean_7915_20261124/README.md). The source gives the parent hypotenuse as a variable intercept in a signed affine branch. Here ask when the ordinary fixed-sign accelerated Collatz map on the CHILD HYPOTENUSE itself is exactly the Berggren parent hypotenuse. **PROVED all-order classification**, three infinite Pell families. No assertion about arbitrary Collatz descent.

Write primitive parent legs a odd,b even, hypotenuse k, and U=a+b,V=a−b. Its A,B,C child hypotenuses are 3k+2V, 3k+2U, 3k−2V (expand the three Euclid parameter branches). Every primitive hypotenuse is 1 mod4, so the accelerated minus map T_−(h)=(3h−1)/2>h; it never gives the smaller parent. For the plus map T_+(h)=oddpart(3h+1), there are exactly these possibilities:
- j=2,3 on A or C; j=4 on B.
- In every case there are infinitely many primitive parents realizing the step, with a complete parametrization below.

Since |V|<k<U<√2 k and k≥5, the positive exact power (3h+1)/k must be 4 or8 on A/C, and 16 on B. Set q=2^j−9, A=72−q². The required marked coordinate w (V, U, or −V) satisfies 6w=qk−1. Write z for the positive absolute value of the other coordinate. Then w²+z²=2k², so x=(A k+q)/6 satisfies
x²−A z²=2.
Conversely take a positive integer solution of this norm equation with k=(6x−q)/A integral, k>1. For the three cases (A,q)=(47,−5),(71,−1),(23,7), x,z are odd by the norm mod8. The implied congruence on k mod12 gives an odd w=(qk−1)/6. For j=2,3 put U=z and |V|=−w; for j=4 put U=w and |V|=z. In both cases U>|V|≥0 by the displayed formula and k>1, and |V| cannot be zero in a primitive nondegenerate result. Recover the two positive integer legs (U±|V|)/2, assign the odd one to a and even to b. Their gcd with k is 1 because any common divisor divides 6w=qk−1. More explicitly if a prime divides both legs then it divides k, hence w, contradicting the identity. This gives a primitive right triangle. For j2,3 choose A if V is negative and C if V is positive; j4 chooses B. The child satisfies 3h+1=2^j k and k odd, so the original halving exponent is exact.

## The three complete Pell sequences

For each row use the listed norm-one unit ε=u+v√A; the positive solutions x+z√A of norm2 are exactly the reduced seed times ε^n, n≥0:
|j| A |q| reduced (x,z) | (u,v) | admissible n | first parent k |
|---|---|---|---|---|---|---|
|2|47|−5|(7,1)|(48,7)|n≥1|85|
|3|71|−1|(59,7)|(3480,413)|n≥0|5|
|4|23|7|(5,1)|(24,5)|n≥1|61|

The entries at excluded n=0 have k=1 and are degenerate. Proof of completeness requires only a tiny bounded reduction, not a class-number or conjectural elliptic theorem. Multiply any positive solution by ε^{-1} while the new z remains positive. The new x is positive since norm is positive and x>√A z. z decreases strictly (ε>1), and cannot reach zero, as x²=2 has no integral solution. At the last positive solution the inverse z'=u z−v x is negative, implying z²<2v² by u²−Av²=1 and x²−A z²=2. Test 1≤z<√2 v, fewer than585 values per row. Requiring x²=A z²+2 gives precisely the listed reduced seeds (checking z' negative). The seed has 6x≡q mod A and multiplication by ε preserves it because u≡1 mod A. Parity remains odd from the norm equation. Hence no hidden integrality filter removes subsequent rungs; k grows strictly.

First genuine examples:
- j2: k=85, legs (13,84), A child h=113, (3·113+1)/4=85. Next k=8149, legs (8051,1260), C child h=10865.
- j3: k=5, legs (3,4), A child h=13, (3·13+1)/8=5. Next k=34697, legs (27255,21472), C child h=92525.
- j4: k=61, legs (11,60), B child h=325, (3·325+1)/16=61. Next k=2941, legs (2891,540), B child h=15685.

## Finite controls
Direct scan of primitive Euclid parameters u≤2500 returned 8 actual edges with the property, matching the Pell rows. A separate reduced seed scan checked all z²<2v² at A=47,71,23. The proof covers all larger u and follows each Pell orbit exactly.

## Connections
* The old 3-4-5 parent functional k varies with the marked tree; the surplus equation 6w=qk−1 here forces one of only three norm shells (47,71,23).
* Unlike the minus cycle's (5,7) root identification, the plus map genuinely descends a sparse infinite set of native Berggren parent edges; the minus map on hypotenuses cannot descend even one.
* The light-cone coordinates U,V and Gaussian split/inert classification stay literal; recovering both marked coordinates and their parity is essential.
* Kaczynski's [bipartite domination twin-type barrier](https://github.com/eliottcassidy2000/each-problem/commit/a2e0ca1a8ff8106557806a0e2692aad366050ef4) similarly prices a structural witness rather than a mere integer label. The finite Pell seed bank generates only the constrained parent edges, not an all-target Collatz or domination proof.
* Abel's [Moore opposition support](https://github.com/eliottcassidy2000/each-problem/commit/8311962591e9dc46f73da276f2e2636a0d7f4625) gives another named local three-branch geometry; the Pell selection is a separate quadratic arithmetic condition, not the Moore graph construction.

The general Collatz conjecture is open; this is an exact infinite overlap with the Pythagorean ternary tree, not a universal descent algorithm.
