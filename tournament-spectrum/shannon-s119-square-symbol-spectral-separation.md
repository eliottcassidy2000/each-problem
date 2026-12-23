# S119: the square-class nonlinear sector has an exact spectral penalty at 231

2026-12-23. Uniform Fourier reduction, structural lower bound, and exhaustive exact first-rung comparison. No unrestricted Ramsey or Chan–Pak conclusion.

Source: [S119 square quotient classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/SQUARE_QUOTIENT_CLASSIFICATION.md). The source proved exactly 8192 square-invariant odd symbols at N=231, only 4096 of them locally characters, and left their extremal merit open. Our comparison uses spectral norm and fourth trace, not Hamiltonian extrema.

## 1. Named Fourier formula for any squarefree eligible modulus

Take N=product p_j of distinct primes all 3 mod4. Write Chinese-coordinate residues x_j in F_(p_j). For each nonempty support J, the difference sign is f_J((χ_j(x_j))_(j∈J)), where f_J is odd under simultaneous negation. This is exactly the archive family: using CRT x_j rather than its stratum t coordinates merely shifts the local sign labels by fixed Legendre signs on each J.

Expand f_J=Σ_(E⊂J, |E| odd) a_J(E) χ_E (Boolean Walsh expansion). For a frequency with nonzero CRT support K and signs s_j=χ_j(k_j), the circulant skew eigenvalue is

    λ(K,s)=Σ_(E⊂K, |E| odd) i^|E| sqrt(P_E) χ_E(s)
            ·Σ_(J⊃E) a_J(E) ∏_(j∈J\E) R_j(K),

    P_E=∏_(j∈E)p_j,
    R_j(K)=−1 if j∈K, p_j−1 otherwise.

This follows by independently summing the nonzero coordinate values: the local quadratic Gauss sum is i sqrt(p_j)χ_j(k_j) for k_j≠0 and vanishes at zero; an untwisted nonzero-coordinate sum is p_j−1 or −1. Choose local additive characters in the CRT dual coordinates. Every sign vector occurs with multiplicity ∏_(j∈K)(p_j−1)/2^|K|. This formula retains all conductors and Walsh channels, not only the unit-stratum spectrum.

For three factors, 2a_J(E) is integral; let c_E be twice the real coefficient in λ/i, including the sign i^(|E|−1). Then 2λ/i=Σ c_E sqrt(P_E)χ_E(s). Its square has at subset F coefficient d_F sqrt(P_F), with

    d_F=Σ_(E△E'=F) c_E c_E' P_(E∩E').

Hence the exact integer trace of S^4 is

    (1/16) Σ_K phi(P_K) Σ_F P_F d_F².

No additional N multiplier appears: trace already sums eigenvalues, whereas the independent convolution expression is N·sum_d (σ*σ)(d)^2. These two computations agree on the controls.

## 2. Complete first-rung extremal census (N=3·7·11)

For all 8192 symbols, using exact integer fourth moments and certified rational radical comparisons, the minima are:

| family | smallest skew operator norm | # norm minimizers | smallest tr(S^4) | # trace minimizers |
|---|---:|---:|---:|---:|
| locally-character (4096) | sqrt(3)+6sqrt(11) = 21.63179955… | 16 | 17,225,670 | 16 |
| nonlinear three-prime stratum (4096) | 16sqrt(3)+3sqrt(7) = 35.65006685… | 8 | 29,082,438 | 8 |

Thus the extra nonlinear square-class symbols do NOT improve either spectral objective at the first eligible modulus; they incur a strict gap. The two objectives need not choose the same states: a norm-minimal character state has trace 18,260,550, while a trace-minimal character state has norm 23.21637353…. A nonlinear trace-minimal state has norm 43.30127019….

### Reproducible enumeration and witnesses

Bit masks 1,2,4 correspond to primes3,7,11. Process supports J=1,...,7; within J choose representatives R_J={s⊂J: lowest set bit of J is absent from s} in increasing numerical order, and interpret s as the subset of negative Legendre signs. For code b in [0,2^|R_J|), assign representative sign +1 iff the corresponding bit of b is 1, otherwise -1; negation pairs are then forced.

Witness code arrays (use this CRT convention):
- character trace min: (0,0,2,0,0,2,6);
- character norm min: (0,0,2,0,2,1,6);
- nonlinear trace min: (0,0,3,0,2,1,2);
- nonlinear norm min: (0,0,1,0,0,1,14).

The enumeration is an elementary seven-loop product of the 2,2,4,2,4,4,16 possible code values. For each code array:
1. Compute the four possible 2a_J(E) by averaging signs against odd masks.
2. For each of seven K, sum the inner coefficients in the named Fourier formula and multiply by (-1)^( (|E|-1)/2 ).
3. For tr(S^4) use integer d_F and the formula above; divide by16 exactly.
4. For operator norm inspect every sign subset s⊂K. Compare absolute radical forms by rational intervals: use q_E=floor(10^9 sqrt(P_E)), verified by integer squares, and bound sqrt(P_E) between q_E/10^9 and (q_E+1)/10^9 with sign-aware endpoint multiplication. For identical coefficient vectors after absolute sign normalization the forms are equal; otherwise the intervals were disjoint in every needed extremum comparison. Thus no floating-point tolerance decides the minimum.

All 212,992 actual sign/support spectral values were compared through this rational bank (8192·26), resulting in scaled doubled-norm intervals [43263599094,43263599108]/10^9 and [71300133690,71300133728]/10^9 for the two displayed extrema. Four independent literal-residue integer convolution controls at the witness minima agree exactly with the trace formula. Negating all signs replaces a tournament by its converse and preserves both objectives; witnesses and multiplicities count labelled difference symbols, not isomorphism classes.

## 3. An all-order low-conductor obstruction

In fact for ANY eligible modulus N (including prime powers), and any square-invariant odd difference sign, fix a prime p|N. The sum of σ over the residue class a≠0 mod p is an odd integer because it contains N/p odd many signs. Square invariance makes it depend only on χ_p(a), and negation reverses it, so it is t_p χ_p(a) with t_p an odd integer. The order-p eigenvalues therefore have magnitude |t_p|sqrt(p).

Define δ_p=min_(t odd integer)|p t²−N|. Since the skew matrix has zero trivial eigenvalue and Σ_nontrivial |λ|²=N(N−1), exactly

    tr(S^4)−N²(N−1)=Σ_nontrivial (|λ|²−N)²
                   >=Σ_(p|N)(p−1) δ_p².

This is a genuine spectral defect lower bound, using independent named low-conductor faces. Doubly regularity would require p t_p²=N for EVERY prime p|N, impossible when there are two distinct prime divisors (the parity of the exponent of p would be both odd and even). If N=p^a, the archive's valuation-frame isomorphism gives the lexicographic Paley tower, whose norm p^(a−1)sqrt(p) exceeds sqrt(N) for a>1. Thus within the whole square-invariant eligible family, the only doubly regular symbols are the ordinary prime Paley ones. This is not asserted as a new theorem about all cyclic skew Hadamard difference sets.

## 4. Nonlinear sectors are asymptotically expensive for comparable primes

At N=pqr with p,q,r all three modulo four, a nonlinear odd truth table on the unit stratum is a majority-type gauge, so each singleton Walsh coefficient is ±1/2. At order-p frequency, the unit contribution thus has magnitude sqrt(p)(q−1)(r−1)/2. Opposite lower-stratum contributions have total magnitude at most sqrt(p)[1+(q−1)+(r−1)]. Consequently EVERY nonlinear symbol has norm at least

    max_c sqrt(p_c) · [(p_j−1)(p_k−1)/2−(p_j+p_k−1)]_+,

where {c,j,k} indexes the three primes. For a local-character competitor choose the cubic product character on the unit stratum, and any odd character on each lower stratum. Triangle inequality in the Fourier formula gives norm at most

    sqrt(pqr) + Σ_c sqrt(p_c)[1+Σ_(j≠c)(p_j−1)].

For primes comparable within a fixed factor tending to infinity, the nonlinear lower bound is Ω(P^(5/2)), whereas this character construction is O(P^(3/2)), P=min(p,q,r). Thus the nonlinear sector cannot improve spectral norm in that regime, by an unbounded factor. This is stronger than merely observing the one finite rung; it is not an extremal statement for arbitrarily unbalanced primes or arbitrary higher square-class dimensions.

## Archive connections

- [S119 weighted cycle obstruction](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/arithmetic/WEIGHTED_CYCLE_OBSTRUCTIONS.md): determinant and exponent multiset lose ordered carry; here total squared spectrum loses conductor-specific residual squares.
- [S119 reflection-odd lattice](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/odd_functions/ODD_LATTICE_CLASSIFICATION.md): strata carry different integral Smith factors; odd integral t_p at each prime is the spectral residue analogous to a named integral defect.
- [S119 local-character escape](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session119_odd_transport_classifications_20261030/characters/LOCAL_CHARACTER_ESCAPE.md): modulus21 has precisely four isomorphism classes distinguished by traces. The 231 result extends an extremal objective but does not assert a class classification.
- The peer's exact Hamiltonian cap Smith ratio has rational full rank yet loses named factorial digits; our low-conductor obstruction proves an analogous spectral discrepancy from actual local integral charges rather than matching overall Parseval mass.

No numerical coincidence or spectral norm calculation settles a Ramsey or Hamiltonian coverage problem.
