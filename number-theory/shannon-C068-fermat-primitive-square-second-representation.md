# Corpus 68: a primitive Fermat compositeness witness and its exact even-leg fence

Conversation lines 29343–29910 link the Fermat square-plus-one circle, Zsigmondy, 3x−1, and framed product/sum rectangles. We strengthen the circle formulation without assuming squarefreeness.

Let j≥2, M=2^(2^(j−1)), N=M²+1=F_j. Every prime p|N has ord_p(2)=2^(j+1), hence p≡1 mod 2^(j+1). In particular p≡1 mod8 so the supplementary quadratic reciprocity law (2/p)=1 implies ord_p(2)|(p−1)/2. Thus every divisor d of N is 1 mod 2^(j+2), in particular 1 mod16.

**Theorem.** For a primitive positive representation X²+Y²=N with X even, Y odd, other than (M,1), there is a literal complementary divisor pair
    D_−=gcd(X−MY,N), D_+=gcd(X+MY,N),
both proper and >1, with D_−D_+=N. Conversely the complementary nontrivial coprime divisor pairs correspond bijectively to the other primitive representations. The positive primitive representation count is exactly 2^(ω(N)−1), irrespective of repeated prime factors. Moreover every nontrivial primitive representation has
    8 | X,       Y ≡ ±1 mod32.
The first of these bounds is sharp at F5, X=62264.

Proof. Since gcd(X,Y)=1, Y is invertible modulo N (any prime dividing Y and N would divide X). For each prime power p^a exactly dividing N, (X/Y)^2≡−1 mod p^a, whose two roots are ±M by the simple-root lift. Exactly one of X−MY and X+MY vanishes mod p^a, so the gcds are coprime and their product is N. If one gcd were N, Cauchy–Schwarz gives |X±MY|≤N, and equality would force the vector parallel to (1,±M), violating the parity X even. The only remaining multiple of N is zero, giving (M,1). This proves forward properness.

In Z[i], M+i is primitive, so for each rational prime dividing N it contains the full exponent of exactly one prime above p, never both. The Euclidean Gaussian ring gives a unique factor α=a+bi of M+i of branch norm d for every unitary divisor d; write M+i=αβ, β=c+di (here d in the coordinate is an integer, not the divisor label). Choose the unit so a is odd, b even; since M is even and imaginary part 1, c even and d odd. Both norms are 1 mod16. An odd square is 1 or9 mod16, so an even leg congruent 2 mod4 would give norm 5 or13 mod16. Therefore 4|b,c. Conjugating α gives
    αbar β = (M+2bd) + i(1−2bc).
Its whole Gaussian norm is N, the representation is primitive because the branch prime packets are preserved, the real coordinate is divisible by8 (M is divisible by8 for j≥3; at j=2 N=17 prime and no such nontrivial rep), the imaginary coordinate is 1 mod32. Taking absolute values gives the stated fence. The residue-root gcd distinguishes all branch allocations up to complementary switch and sign. Equivalently unique factorization gives exactly 2^ω(N) primitive signed root choices, and each complementary pair determines one positive even/odd representation.

No Fermat number is a nontrivial prime power: if F_j=p^e with e even it would be a square strictly between M² and (M+1)²; if e odd>1 then (p^e−1)/(p−1) is odd and >1 yet p^e−1 is a power of two. Hence every composite F_j has ω≥2, and the second-representation criterion remains valid even without knowing whether F_j is squarefree. The original claim of exactly five Fermat primes is equivalent to finding one additional *primitive* square-lattice witness with even leg divisible by8 and odd leg ±1 mod32 for every j≥5.

Example 65536²+1=62264²+20449², gcd(X−MY,N), gcd(X+MY,N) recover 641 and 6700417 in an order depending on sign. 62264/8 is odd, so a universal 16-divisibility assertion would already fail. This geometric branch certificate is not a uniform existence theorem; the global Fermat prime problem remains open.
