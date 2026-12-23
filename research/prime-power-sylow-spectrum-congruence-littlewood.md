# Prime-power spectrum polynomial: Sylow filtration, exact mod-nine shadow, and ternary monomial

Recovering [Opus S81 coefficientwise Korselt congruence](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The source proves P_n≡F_{n,p} mod p by a rotation of order p. We retain the entire cyclic p-power filtration and then the full Sylow p-subgroup. This is a labelled spectrum generating polynomial, NOT the support or the unlabelled count.

Let P_n(X)=sum_{T labelled on n names} X^{H(T)}. For p^a|n, use the rotation of order p^a acting freely on the names. For j=0..a let F_j(X) count tournaments fixed by its order-p^j subgroup (F_0=P_n). Then
   
    F_j−F_(j+1) ≡0 mod p^(a−j)   (0<=j<a),
    P_n ≡ F_(a−r+1) mod p^r     (1<=r<=a).

Proof: the difference consists of orbits of the full cyclic group whose exact stabilizer has order p^j. Every such orbit has p^(a−j) elements and a constant H. Summing differences gives the second formula. The order-p^j subgroup acts freely on the directed Hamilton paths of any fixed tournament, so H is divisible by p^j. For odd p the subgroup has no orientation-reversing orbit of unordered pairs, and every unordered-pair orbit has exactly p^j members: a nonidentity rotation fixing the pair would fix each name or swap them by an involution, impossible. Thus F_j(1)=2^(binom(n,2)/p^j). This determines the entire filtration mass, not its exponent distribution.

There is an independent stronger pointwise divisibility from full relabelling: h [X^h]P_n / n! is an integer, the number of fixed-Hamilton-path presentations of all classes with H=h. Each class has Aut dividing h by free path action. Hence v_p([X^h]P_n)>=max(0,v_p(n!)−v_p(h)), including all 2-adic factorial powers because h odd. This is not a support claim, just a coefficient tariff.

## Full Sylow subgroup at prime-power order

Let n=p^a with p odd. Identify names with a-tuples of p-adic digits, arranged as leaves of the complete p-ary tree. Let G be the iterated wreath product of cyclic p-rotations of the children at every internal node, with order p^m, m=(p^a−1)/(p−1). This is a Sylow p-subgroup of S_n since v_p(n!)=m. Modulo p, P_n is exactly its fixed-tournament polynomial by orbit grouping.

A G-invariant tournament is precisely a lexicographic tower of a circulant tournaments of order p, one common choice per depth. Indeed inside any node, the independent child actions are transitive on each child, so every cross-child orientation is uniform. The cyclic permutation of its children forces the quotient orientation to be circulant. The transitive action on all nodes at each depth identifies their internal quotient choices. Conversely these depthwise circulant quotients are preserved by every local child rotation. Thus

    P_(p^a)(X) ≡ sum_(C_1,...,C_a circulant labelled p-tournaments)
                            X^{H(C_1[C_2[...[C_a]...]])} (mod p).

There are exactly 2^(a(p−1)/2) depthwise choices. Each H in this fixed polynomial is divisible by p^m, again by free action on paths. Therefore P_(p^a)(X) mod p is a polynomial in X^(p^m), MUCH stronger than the cyclic order-p^a support bound. At p=3, both labelled circulant quotient choices are the same directed triangle up to isomorphism. Every full Sylow-fixed tournament is the corresponding iterated C3 tower T_a. In particular

    P_(3^a)(X) ≡ 2^a X^{H(T_a)} (mod 3)  for EVERY a>=1.

It is a single nonzero monomial despite the enormous ordinary spectrum. This is an exact prime-power recursive symmetry read, not a statement that other H values are absent.

## Explicit order-nine and order-27 receipts

Directly enumerated all 4096 boards fixed by the order3 rotation of nine names (12 free unordered-pair orbit bits), and all 16 fixed by the order9 rotation (4 bits). Subset DP counted H at every board; the order3 fixed polynomial has 27 terms, only two coefficients nonzero modulo9. Consequently

    P_9(X) ≡ 3 X^27 + 7 X^3159 (mod 9).
    P_9(X) ≡ X^3159 (mod 3).

The full order9 fixed polynomial is 4X^3159+6X^3267+6X^3357. Its reduction modulo3 agrees exactly with the order3 polynomial, and the complete P_9 mod9 is obtained without enumerating 2^36 boards. In particular the 3-adic monomial is not the same information as the 9-adic two-term shadow.

For T_3 on 27 names, use the exact run decomposition of a path in C3[B,B,B]: maximal runs traverse block labels cyclically. If r runs allocate r_0,r_1,r_2 slots in that cyclic order, the number is three times the product of nonempty ordered path-cover counts of B with those slot counts. Each run sequence starting at one of three blocks is distinct and all cyclic adjacencies are permitted. Sum r=3..3|B|. BigInt subset DP on T_2 and exact ordered-cover convolution give H(T_2)=3159 and H(T_3)=417382500592116023859, with v_3=13. Thus P_27 mod3 = 2X^417382500592116023859. This uses no enumeration of 2^351 boards. The run count is precise and independent of the cyclic fixed-board enumeration.

The cyclotomic and wreath mechanisms connect S149 normalized count bits, S193 marked stabilizer tariff, S196 prime orbit rigidity, S197 pointing, and our recent S76 typed symmetry sampling. Hadamard's S5938 punctured Smith ladder and Cauchy's S246 reset language likewise separate retained group registers from actual values. The mod3 power tower is a literal recursive orbit invariant, not an assertion of a formula for A000568, Fermat-prime finiteness, or full Chan–Pak support.
