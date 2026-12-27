# Transfer 980 — the path and ring polynomial barrier is stronger than the conflict-graph barrier

Source [Kind-Pasteur March 21 S19e, LiH and Alkanes](https://github.com/eliottcassidy2000/math/commit/17694aa9d25a8a46bd1b876ee71f10785677c3e8), raw717/index716.

The path recurrence and Jacobsthal evaluation are correct. The root statement needs the entire oblong ladder: integer roots of r²-r-x=0 occur iff x=k(k+1) with integer k>=0 (roots k+1 and -k), so x=2 is the first positive such fugacity, not the only one. The numeric equalities for Fibonacci and Lucas values are exact, not evidence of shared chemistry. The earlier [Fibonacci conflict-path theorem](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/session313_zeckendorf_target_selection_20261113/FIBONACCI_CONFLICT.md) proved that the full odd-cycle occurrence conflict graph cannot be P_n for n>=3. Here the obstruction extends to **its entire independence polynomial**, even allowing any nonisomorphic graph and disjoint products of path/ring polynomials.

## 1. Common cyclotomic factor bank

For d>=3 define

    Q_d(x)=prod_{a in (Z/d)^*/±1} [1+(2+ζ_d^a+ζ_d^(-a))x].

It is a primitive irreducible integer polynomial, normalized constant1. Its degree k_d=φ(d)/2 and linear coefficient m_d=φ(d)+μ(d)=2k_d+μ(d). Indeed each factor corresponds to one real cyclotomic conjugate, and the roots -1/(2+ζ+ζ^-1) form one Galois orbit (denominator nonzero for d>=3; this rational transformation is invertible). Thus irreducibility follows from the real cyclotomic field degree. Coefficients are algebraic integers fixed by Galois, hence integers. The linear coefficient is the sum over conjugates; the Ramanujan sum of all primitive d-th roots equals μ(d) by Möbius inversion. Different Q_d are distinct: equality of ζ+ζ^-1 forces the primitive roots to agree up to inversion.

For n>=0 the path and, for m>=3, ring independence polynomials factor EXACTLY as

    I(P_n,x)=prod_{d|n+2, d>=3} Q_d(x).
    I(C_m,x)=prod_{d|2m, d does not divide m, d>=3} Q_d(x).

Proof: characteristic roots λ± of r²-r-x=0 give the path formula (λ+^(n+2)-λ-^(n+2))/(λ+-λ-) and cycle formula λ+^m+λ-^m. At x=-1/(4 cos² θ), 0<θ<π/2, the two roots are exp(±iθ)/(2cosθ). Thus path zeros correspond to θ=jπ/(n+2), 0<j<(n+2)/2; cycle zeros to θ=(2j+1)π/(2m), 0<2j+1<m. The former have primitive order a divisor of n+2, and the latter exactly the divisors of 2m not dividing m. In each case inverse roots pair, and the degree count (ceil(n/2) or floor(m/2)) and constant coefficient1 give the displayed products. This is also the exact trace interpretation of the Lucas/oblong recurrence.

## 2. Strong-component restriction on a product of Q_d

Let Ω(T) use **actual directed simple odd-cycle occurrences**, with conflict by shared vertices, and let I(Ω(T),x) be its OCF polynomial. By the [Rédei–Berge expansion](https://arxiv.org/abs/2307.05569), H(T)=I(Ω(T),2); equality at 2 is much weaker than polynomial equality. Every directed cycle is within its SCC; consequently OCF factors into the products of the SCC polynomials.

Suppose one nonsingleton strong component has OCF polynomial P which is a product of Q_d's, allowing repetitions. Write k=degree P (maximum number of disjoint odd cycles), b=[x]P (total odd cycles), and s=number of vertices in the strong tournament. Since nontrivial cycles have at least three sites, s>=3k. From the Q_d factors individually m_d<=2k_d+1<=3k_d, we have b<=3k.

On the other hand a strong tournament has at least s-2 directed triangles: start with one triangle and an induced strong subtournament of each order up to s, available by deleting a vertex using Moon's pancyclic theorem ([Moon's original theorem](https://doi.org/10.4153/CMB-1966-038-7)). When adding a vertex to a strong induced subtournament while preserving strongness, both its in- and out-neighbor sets inside are nonempty. Strongness of the old subtournament gives an edge from the new vertex's out-neighbors to its in-neighbors, forming a new triangle. In addition pancyclicity supplies at least one cycle of every odd length from5 to s. Hence

    b >= s-2+floor((s-3)/2)
      >= 3k-2+floor((3k-3)/2).

For k>=3 this is strictly larger than 3k. So k<=2. This bound uses actual occurrences, but one per distinct length suffices for its proof.

### Exclude k=2

Here b>=5 and b<=6. The strong component's Ω has a universal vertex, supplied by a cycle of length s or s-1 that is odd; it meets every other nontrivial cycle. The independent-pair graph (complement of Ω) has that vertex isolated and has no triangle because k=2. Mantel's bound therefore gives

    [x²]P <= floor((b-1)²/4).

If P is one degree-two factor, φ(d)=4, so d in {5,8,10,12}. Only d=10 has μ(d)=+1 and b>=5; Q_10=I(C5,x)=1+5x+5x². But its coefficient5 is greater than floor(4²/4)=4. If P has two degree-one factors, φ(d)=2 gives d in {3,4,6}, whose factors are 1+x,1+2x,1+3x. To achieve b>=5 they must be (1+2x)(1+3x) or (1+3x)². Their x² coefficients6 and9 exceed the corresponding bounds4 and6. Repetitions are permitted and included in this argument. Thus k=2 is impossible.

### Finish k=1

A linear component factor is uniquely one of Q3,Q4,Q6=1+x,1+2x,1+3x. Strong tournaments of order3 and4 have one and two triangles respectively. Strong order>=5 has at least three triangles AND an odd cycle of length5 or more, so b>=4. Thus Q6 is impossible as a linear component. The only allowed components are Q3 and Q4 themselves, attained by a directed triple and a strong four-site tournament.

## 3. All-order polynomial nonrealization, and multiplicative version

Unique factorization over Q and normalization at constant1 imply that if the OCF polynomial of ANY tournament is a product of Q_d, EACH strong component's polynomial is a product of a submultiset of those same irreducible factors. The preceding theorem forces exactly

    I(Ω(T),x)=(1+x)^a(1+2x)^b, a,b>=0

in this cyclotomic-product class. Conversely every such polynomial is realized by an ordinal join of a directed triples and b strong four-site tournaments (plus optional singleton SCCs). Thus the intersection of the OCF polynomial family with the multiplicative monoid generated by all path/cycle independence polynomials is precisely these products. In particular:

- I(P_n,x) is an OCF polynomial iff n<=2. For n>=3 its factor Q_(n+2) is neither Q3 nor Q4.
- I(C_m,x) is NEVER an OCF polynomial for m>=3; it contains Q_(2m).
- No product including even one path of length n>=3 or one ring m>=3 is an OCF polynomial, since the forbidden irreducible factor cannot cancel from a polynomial product.

This is stronger than nonisomorphism of the conflict graph: no other tournament conflict graph can have that same entire polynomial. It does NOT prove J_(n+2)=I(P_n,2) is impossible as a numerical H. For example P3 gives11, which the one-apex tournament in the old conflict-path study already realizes with a different polynomial. The arithmetic Chan–Pak target remains separate. It does close the proposed exact polynomial-preserving compiler for the entire typed Jacobsthal language; any construction must rearrange the coefficients or select a subset of occurrence packs rather than keeping this full polynomial.

## Independent controls and archive lenses

An exact order-six enumeration checks the lower-bound regime: all 32,768 labeled tournaments, 22,320 strong, and among strong with disjoint triangles the minimum total actual odd-cycle occurrences is6 (720 labeled realizations). Mask83 in lex upper-pair convention has four triangles, two pentagons, one disjoint triangle pair, OCF=1+6x+x², not one of the allowed cyclotomic factors. This is a check only; no finite enumeration is needed for the all-order proof.

- [Old physical conflict-path exclusion and typed Jacobsthal decoder](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/session313_zeckendorf_target_selection_20261113/FIBONACCI_CONFLICT.md): carrier obstruction becomes polynomial obstruction.
- [Baer cyclotomic factorization](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/baer_cyclotomic_factorization.out): here the irreducible real factors, not just values at cyclotomic integers, determine the forbidden allocation.
- [Oblong fugacity computation](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/oblong_fugacity_23.py) gives the correct full integer-root ladder, countering the archived uniqueness assertion.
- [Hardy's new deformed Eulerian integral basis](https://github.com/eliottcassidy2000/each-problem/commit/8c87d0a28ae3c024dceb74f4d551aeafa0a5f5d2) shows integral span of actual joint pack vectors, but this proof supplies a constraint on individual positive polynomial realizability. Integral linear combinations are not actual tournaments.

Cross-index searches each-problem (Jacobsthal tournament), abstract-structures/numerology/translations (Jacobsthal) returned no indexed matches. No chemistry inference and no general Chan–Pak proof.
