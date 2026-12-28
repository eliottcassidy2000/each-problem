# Prime wheel ratio versus gap: exact mark budget, and the modulo-24 tetrahedra

Conversation passage 7, lines 1971–2417 (12493 UTF16 units). The corpus combines the double tetrahedron, units modulo 24, twin-prime transitions and quaternionic signs. Here the precise question is how much named residue information the multiplicative displacement loses about an additive prime gap.

**Theorem (all moduli).** Let M≥3, u,v∈U(M), r=u^{-1}v and d=v−u mod M. For fixed r, put N=M/gcd(M,r−1). As u varies over U(M), the additive gap d has precisely φ(N) possible residues. They are in bijection with U(N), by the mark u mod N. If only the unoriented gap {d,−d} is wanted, exactly φ(N)/2 possibilities occur for N>2, and one for N≤2. Hence the sharp number of auxiliary binary bits in the worst case at fixed r is ceil(log2 φ(N)), or ceil(log2 (φ(N)/2)) for the unoriented gap when N>2.

Proof: d=u(r−1) mod M; its equality for two starts is exactly equality of those starts mod N. Reduction U(M)→U(N) is onto for any divisor N of M: choose arbitrary unit lifts at each prime-power factor, with no constraint at primes removed, then combine by CRT. Negating d corresponds to negating u mod N, and this involution has no fixed units for N>2. The explicit residue mark realizes the information budget by binary enumeration, and counting indistinguishable possibilities gives the lower bound.

A **single universal mark** for all r is u mod M/2 for even M, or u mod M for odd M; identify ± for the unsigned variant. In the even case r is odd, so every N divides M/2, and r=−1 realizes exactly M/2. In the odd case r=2 realizes N=M. Thus the marks and worst-case bit budgets are optimal, not merely sufficient. For a squarefree wheel M=2∏q, this is ceil(log2∏(q−1)) directed bits, and one bit fewer for the unoriented variant. Multiplicative relative motion alone cannot generally replace additive prime adjacency.

## Literal 24 chart and gaps 2,4,8

U(24) is elementary abelian of dimension three: CRT identifies U(8)×U(3); each factor has exponent 2. Conversely for any integer M whose full unit group has exponent at most 2, M divides 24. Indeed odd prime factors must be 3 since the nonzero residues mod p would otherwise have >2 roots of x²=1. No power 3² is allowed (2²≠1 mod9) and no power 2⁴ (3²≠1 mod16). The divisors of 24 all work. This makes 24 the exact maximal cube modulus, not a numerical accident.

For gap d, admissible starts u produce r=u(u+d). The set of multiplicative ratios, with each directed-start multiplicity in parentheses, is:

| unoriented d mod24 | ratios |
|---|---|
| 0 | 1 (8) |
| 2 or 10 | 11 (2),23 (2) |
| 4 | 5 (4) |
| 6 | 7 (4),19 (4) |
| 8 | 17 (4) |
| 12 | 13 (8) |

The ratio loses exactly the ambiguity 2 versus 10 in unsigned gap classes. Its one-bit repair is the source character χ(u)=+1 for u mod12 in {1,11}, −1 for {5,7}; for r=11, χ=+ means gap10, χ=− means gap2; for r=23 reverse the rule. Two independent bits of U(12) are necessary and sufficient for all directed additive gaps. This is the all-modulus theorem at 24.

Let parity be the mod3 character, odd on {5,11,17,23}. There are 24 linear identifications with F2³ in which that character is the sum of three coordinate bits (GL3(2) has 168 elements and acts transitively on its seven nonzero covectors). The two twin-ratio displacements 11,23 are distinct odd vectors. In 6 charts 11 is the weight-three diagonal, in 6 charts 23 is; in the remaining 12 both have weight one. The transcript's two-versus-two diagonal split is therefore a coordinate choice, not an invariant. Including gaps 4 and 8 uses the other odd vectors 5 and17, so **exactly one of the four ratio types** must be the diagonal in every parity-compatible cube. Also 11·23=5·17=13: both pairs share the same even displacement.

The arithmetic ratio group is not the binary tetrahedral group. A concrete noncommutative lift is available: quotient U(24) by <13>, yielding C2². Identify the classes {11,23} and {5,17} with the two quaternion generators mod ±1; choose any complementary coordinate along 13. The pullback of Q8→C2² then has order16 and is isomorphic to Q8×C2 (choose a complement to <13>). Lifts of the gap2/10 ratios anticommute with lifts of gap4/8 ratios, while signs in the same coset commute. This is a central-cover identity on admissible residues; it neither forces gap sequences to occur in actual primes nor identifies their order with a physical spin process.

## Replay
Exact modular replay for every r and every modulus 3≤M≤120 gives 4384 fixed-r tests of the directed and unsigned ambiguity formulas. The small modulo-24 table can be checked by multiplying each admissible source, with 24 parity-compatible frames. No prime-distribution assertion is used. This is an information/CRT theorem, not a proof of twin primes, Fermat primes, Gilbreath, or Collatz.
