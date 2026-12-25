# Gauss transfer 359 — cyclic doubly regular tournaments are necessarily Paley at prime order

Source [Kind-pasteur S21](https://github.com/eliottcassidy2000/math/commit/b7ab7c5eef1489a18638765444be0a6a03b00a96) labels the connection set {1,2,3,5,8} mod 11 a second cyclic DRT. This is an actual difference set (every nonzero difference occurs twice), but it is not skew: 3 and 8 are opposites and 4 and 7 are both absent. Its Cayley graph has bidirected pairs and missing pairs, so the reported Hamilton comparison does not compare two tournaments. There are exactly two skew (11,5,2) sets with the origin fixed, QR and nonresidues, which yield isomorphic Paley tournaments.

Here is a self-contained general classification on cyclic groups. No cyclic DRT exists at composite order; at prime order any cyclic DRT is Paley. It is a character-theoretic deduction, not a claimed new classification of arbitrary DRTs.

## Prime-order uniqueness
Let D be the skew connection set of a DRT on Z/n; n=4t+3, |D|=2t+1, every nonzero difference is represented t times. For any nontrivial character with value z on a generator, set F(z)=sum_{d in D} z^d. Skewness gives F(z)+conjugate F(z)=-1. The difference-set equation gives |F(z)|²=t+1=(n+1)/4. Thus
F(z)=(-1±i√n)/2.

For n=p prime, quadratic residues Q have the same two-valued evaluation at a primitive pth root ζ, by the quadratic Gauss sum. Replacing Q by -Q exchanges the signs. Hence F_D(ζ)=F_Q(ζ) for one of the two choices. Their two indicator polynomials differ by a multiple of Φ_p over Q and have degrees <=p-1; since both constant coefficients are zero the multiple is zero. Thus D is exactly Q or -Q.

## Composite-order impossibility
For each prime p|n, use a character of order p. The same evaluation implies Q(√(-n)) is contained in Q(ζ_p). The unique quadratic subfield of Q(ζ_p) is Q(√((-1)^((p-1)/2)p)): the Galois group is cyclic, and the quadratic Gauss sum generates its unique index-two fixed field. Consequently every prime divisor of n must equal its squarefree part and must be 3 mod4. Thus n=p^(2a+1) for some p≡3 mod4 and a>=0.

Suppose a>=1, and put L=p^(2a), ζ primitive n-th root, η=ζ^L primitive pth root. Choose Q among the square or nonsquare subsets of Z/p so that sum_{j in Q}η^j=(-1±i√p)/2 with the sign of F_D(ζ). Then
F_D(ζ)=p^a sum_{j in Q} ζ^(jL)+(p^a-1)/2.
Both sides are polynomial evaluations of degree<n with rational integer coefficients. Their difference vanishes at ζ hence is divisible by Φ_n(X)=sum_{j=0}^{p-1} X^(jL). The quotient has degree <L; consequently the coefficients of the difference at exponents 0,L,...,(p-1)L are all the same. Comparing a nonzero j in Q with one not in Q forces the corresponding D indicator coefficients to differ by p^a>1. Impossible for two 0/1 indicators. Therefore a=0.

This proof uses only the cyclic carrier; noncyclic prime-power DRTs and arbitrary non-Cayley DRTs are outside its scope.

## Small controls and source correction
Enumerating all 2^5 skew sets on Z/11 and retaining the (11,5,2) difference condition gives {1,3,4,5,9} and {2,6,7,8,10}, the two converse Paley connection sets. Uniform cyclic triangle counts cannot distinguish genuine DRTs at a fixed order by c3 or c5: those are fixed by regularity and the [exact DRT gap formula](https://github.com/eliottcassidy2000/each-problem/commit/b83b65ec94fda7f229f4adfea591d4b493622f95). The non-Paley connection set in the archive is a valid difference set but not a tournament. No comparison of arbitrary DRT Hamilton counts is settled by this.

Separate source question H=7 and H=21: the current peer [low-cycle SCC classification](https://github.com/eliottcassidy2000/each-problem/commit/0aee8b2ac5a19db7a1e349c5299e6837f699e715) and prior archive address those gaps, so this transfer focuses on the genuinely distinct arithmetic-carrier error rather than repeating the small-order enumeration.

Three archive lenses: [time-as-orbit resonance folding](https://github.com/eliottcassidy2000/math/commit/aeb97c98d565ab0f1b83bfb0bd4e846b99e5df10) motivates the passage from a primitive clock to its prime projection; [formal-group telescopes](https://github.com/eliottcassidy2000/math/commit/50cfd6837af151c9f52ad41aeb07d4897471f91b) distinguishes a quotient relation from actual coefficient bounds; [Fubini gap rotation identity](https://github.com/eliottcassidy2000/math/commit/86cf614ba865c4b928c08c840559bf2f90390fe5) retains the actual rotational carrier rather than a nominal count. Next: use analogous character projections for noncyclic abelian groups, where the cyclic impossibility argument no longer applies.
