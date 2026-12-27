# Transfer 2232 — a genuine tournament Euler product from cyclic SCC words

Source https://github.com/eliottcassidy2000/math/commit/d203d49efb4410fe3727f88a1aedbc33b8024a80 (KPS June14 S7, special-value lens). The archived analogy between eta modular products and Hamilton realizability can be made into an actual formal Euler product, but it is not automatically a modular L-function.

Let B be the alphabet of isomorphism classes of nonempty strong tournaments, including the singleton. A strongly connected component is a module and the condensation of any tournament is transitive. Therefore every tournament class is a unique ordered word of elements of B. Hamilton paths must traverse SCCs in their order, so H of the word equals product of the H values. Give each letter b the commuting weight w_b=z^|b| H(b)^(-s), where s is a formal Dirichlet parameter (or any complex fixed value). Let W=sum_b w_b. Then the class double-generating function is
Z(z,s)=sum_T z^|T| H(T)^(-s)=1/(1-W),
including the empty word. The series is formal in z: each coefficient is a finite sum.

Primitive cyclic SCC words are cyclic necklaces of letters which are not proper powers, and their weights multiply over letters. Then
Z(z,s)=prod_{primitive necklaces C}(1-w_C)^(-1).
Proof via the formal logarithm: log Z=sum_{k>=1}W^k/k. Each ordinary length-k word is a d-fold repeat of a primitive word of length l, k=dl. The cyclic orbit of that repeated word has precisely l distinct rotations; summing its contribution to W^k/k gives w_C^d/d. Summing over d and primitive necklaces yields the logarithm of the product. This is a true Euler/Bowen-Lanford product: its atoms are primitive cyclic SCC necklaces, not individual strong tournament classes. In particular the alternative product over individual strong letters counts commutative multiplicities, forgetting order, and is usually different already at two distinct letters. The difference is physically relevant because dominance order is part of the isomorphism class. At s=0, coefficient z^n is A000568(n); at s=-1 it is the sum of all class Hamilton counts.

**Analytic obstruction.** For any fixed real s, the full unnormalized series has zero complex-z radius: at n the number of tournament isomorphism classes is at least 2^binom(n,2)/n!, and 1≤H≤n!. If s≥0 every contribution is at least (n!)^-s; if s<0 it is at least1. Thus the coefficient grows like exp(Ω(n²)), beyond any exponential. This invalidates treating this particular formal Euler product as an ordinary analytic modular form without normalization or restriction. For a finite strong-letter library, by contrast W(z,s) is a finite polynomial in z and the identity gives a rational function with an ordinary positive pole (real s); its necklace product converges for |z| below that pole. The formal product is an exact addition/multiplication bridge, but no automorphic L-function or BSD implication follows.

This is a second real connection to the eta product after transfer 2216: there the analytic inversion supplies the zeros; here the primitive-cycle product is purely formal until a growth restriction is imposed.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ad7c6a132c973d0c94d031dd4ee6ad16fad1a881 — oracle-2026-06-01-S536o: dual sector mapping (nodes=sectors); most-restricted sector-tournament; DFT-duality with resonance picture (HYP-2022)
- https://github.com/eliottcassidy2000/math/commit/bbc1370d1d649dbb04877a187e8e446b96258f55 — opus-2026-06-03-S584: rigidity in LRC -- symmetry pins the clock; AP lonely at j/n iff gcd(j,n)=1; local pinch cascades via (Z/n)*; non-units = C' (HYP-2124)
- https://github.com/eliottcassidy2000/math/commit/750ea1c553259a897acb5547691a77d19e797043 — opus-2026-03-23-S244: session close — recursive tiling decomposition
