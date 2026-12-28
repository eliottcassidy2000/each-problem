# Corpus30: full affine prime rail graph spectrum, tree count and diameter

Source: user-supplied convo.md passage30, lines13408–14039 (the two-rail p,t architecture, Heisenberg p³ clocks and binary Moore plaquettes). This develops the full t=p architecture at every prime p>=5, r∈F_p\{0,±1}, rather than only its Moore equality. Vertices L_(i,x), R_(j,y) with i,j,x,y in F_p; internal steps ±1 on L and ±r on R, cross edges y=x+ij. Order 2p², degree p+2. No triangles or quadrangles: internal p-cycles have girth≥5, any triangle crossing shores has incompatible same-rail contacts, an alternating rectangle has nonzero mixed difference (i−i')(j−j'), and a quadrangle with one internal edge per shore would require r=±1. Any other four-cycle crossing pattern is impossible by the matching condition. Thus p=5,r=2 is the Hoffman–Singleton Moore graph (order50, degree7), whereas p>5 is not Moore.

## Exact Fourier spectrum

Take ζ=exp(2πi/p). Fourier transform the site coordinate x (not rail label). For frequency h, internal blocks are scalar
a_h=ζ^h+ζ^(-h), b_h=ζ^(rh)+ζ^(-rh).
The p-by-p cross block F_h has entries ζ^(hij) (or conjugate by convention), and the full Hermitian adjacency block is [a_h I, F_h; F_h*, b_h I]. For h=0 the cross block is all ones, so eigenvalues are p+2, 2−p and 2 with multiplicity 2p−2. For each h≠0, orthogonality of additive characters gives F_h F_h*=pI. A singular-vector change of basis decomposes into p equivalent 2×2 blocks, so the two roots of
(λ−a_h)(λ−b_h)=p
each occur p times in that block. This is a multiset statement: coinciding roots in different frequency blocks add multiplicities. It recovers the familiar spectrum at p5 (7 once,2 twenty-eight times,−3 twenty-one times). No claim that the Fourier carrier at larger primes is Moore.

For L=(p+2)I−A, the matrix tree theorem therefore gives
τ(p,r) = p^(2p−3) ∏_(h=1..p−1) [(p+2−a_h)(p+2−b_h)−p]^p.
The product over h is an integer cyclotomic norm, a square because factors for h and −h coincide. Thus there is an exact integer method using the determinant of multiplication by f(z)=(p+2−z−z^(-1))(p+2−z^r−z^(-r))−p in Z[z]/Φ_p(z), followed by the indicated power and prefactor. For p=5,r=2 the norm is 50^4=6250000 and τ=2^20*5^47, exactly the Hoffman–Singleton eigenvalue result. Swapping h→rh and r→r^(-1) leaves the product and spectrum unchanged; so does changing the sign of r. No converse is claimed.

Exact Bareiss norm checks:
- p=5,r=2: 6250000
- p=7,r=2: 233282238049
- p=7,r=3: 233282238049
- p=11,r=2: 11969088322106784052921
- p=11,r=3: 11978159576593060067569
- p=11,r=4: 11978159576593060067569
- p=11,r=5: 11969088322106784052921
- p=13,r=2: 9817687670205303457150358569
- p=13,r=3: 9822694980388484484587929801
- p=13,r=4: 9822694980388484484587929801
- p=13,r=5: 9823046490500148367470750625
- p=13,r=6: 9817687670205303457150358569

## Exact metric cutoff

Two vertices in distinct rails on the same shore have distance at most2: for L_i and L_i', solve j=(x'−x)/(i−i'), giving the common opposite contact. Opposite-shore pairs have distance≤3: for a missing cross edge, choose distinct i'≠i and j'≠j so that the mixed difference (i−i')(j'−j) equals the desired nonzero discrepancy, which is possible over F_p. The alternating three-edge path then has the given endpoints. Distinct vertices in a single rail have distance≤4 by an alternating rectangle using another rail on that shore and two distinct opposite rail addresses, choosing their difference to give the desired nonzero site shift.

For a single left rail, nonzero shifts reached within at most three steps are exactly ±1,±2,±3,±r. Zero cross-edges give the first six shifts. Two cross edges along a three-edge path either sandwich an internal edge in a right rail, giving ±r, or put the internal edge first/last on the original left rail, giving ±1. Cross-edge count must be even; no other possibilities. On a right rail the corresponding set is ±r,±2r,±3r,±1. Therefore the precise distance-four counts from a left or right vertex are p−1 minus the cardinality of its respective named set of shifts. At p7 both sets exhaust all six nonzero shifts, so diameter3 (not2 by the Moore count). At prime p≥11 each set has at most8 elements but p−1≥10, so diameter4, with exact number of unordered distance-four pairs
(p²/2)·[(p−1−|S_L|)+(p−1−|S_R|)].
At p5 diameter2 by the Moore equality. This gives the complete prime-size diameter transition 2→3→4.

Three archive lenses: [Moore tournament products 5,10,50](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/moore_tournament_products_5_10_50_20261130/README.md), [27/125 ramified-split address registers](https://github.com/eliottcassidy2000/math/blob/main/research/nemenyi-moore-27-125-ramified-split-pollock-addresses.md), [Moore XOR stencil](https://github.com/eliottcassidy2000/math/blob/main/research/moore-xor-stencil-cubic-classification-fermat-returns_20261215.md). The peer's branchwise fixed action obstruction for Moore57 similarly starts from the actual matching blocks, not a numerical equality. Here arbitrary prime rails give exact spectra and tree factors rather than pretending that 125 creates a new Moore graph. No Moore57 existence/exclusion.
