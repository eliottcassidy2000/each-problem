# Repair the refinement-floor lower bound by charging the certified non-alias tail

Chronological transfer 309/5415, manifest index 4954. Source: [archived session](https://github.com/eliottcassidy2000/math/commit/bfece2fb8a6965155822a596cfacdb556beae122).

The S6 integration correction withdraws the claim that a whole-size tail alone forces failure of a residue-minus-tail test, since aliases can cancel. For the certified explicit leaf family of T3, the omitted alias mass can instead be bounded exactly at the modulus 5^J used by the representation criterion. This yields a genuine necessary scale for THAT crude read, not all source-floor certificates.

Use p_m=λ(6m+3), the source's injection weights, and the proved family k=1 mod9, k≥1, with

 m_k=(4^(k+1)−16)/27,   p_(m_k)=4/[(k+1)(k+2)(k+3)].

For q=5^J, J≥1, let k₀ be the first family index with m_k≥q. The certified whole tail is at least 2/[9(k₀+3)²]. To count aliases of a chosen source m<q, multiply their congruence by the invertible 27: 4^(k+1)≡27m+16 mod q. As k advances by9 the powers have exact period L=ord_q(4^9)=2·5^(J−1) (4 has order 2·5^(J−1) and gcd(9,L)=1). Thus among any L consecutive family indices there is at most one alias. The alias subseries of this certified tail is at most

 4/(k₀+1)³ + 2/[9 L (k₀+1)²],

by taking the earliest possible alias and comparing the rest, spaced 9L in k, with the integral of 4/(k+1)³. Therefore the NON-alias mass of the known family is at least

 max(0, 2/[9(k₀+3)²] − 4/(k₀+1)³ − 2/[9L(k₀+1)²]).

In particular, as J→∞ it is asymptotic to 2/[9(log₄ q)²]; more precisely the bound and the direct sum sandwich the known non-alias family mass by that asymptotic, uniformly in m. The previous whole-tail obstacle can be recovered for this explicit subfamily because aliases are exponentially sparse in the ternary exponent index.

For the marked m=4 (leaf 27), the archive gives p₄=1/11274451650. The exact generic read C_q(m)−R(q)=p_m−(R(q)−A_q(m)) cannot be positive if the displayed family non-alias lower bound exceeds p₄. Here is an explicit conservative cutoff q≤10^30000:
- For 1≤J≤1000, k₀≤1172 (since log₄(27q+16)<1164). The first two tail indices are distinct modulo q; at least one is not the selected alias. Its weight ≥4/(1184·1185·1186)>p₄.
- For J>1000 and q≤10^30000, k₀≤49840 (since log₄(27q+16)<49832) and k₀>1000. L>2^1000. The function 2/[9(k+3)²]−4/(k+1)³ is decreasing for k≥1000 (differentiate and compare 12/(k+1)^4 < 4/[9(k+3)^3]). At k=49840 its value is >8.94·10^−11, while p₄<8.87·10^−11. Subtracting the L-dependent term cannot reverse this strict gap. These conservative inequalities can be certified by integer cross multiplication.

Thus the literal full-size-tail subtraction C_q(4)−R(q) is nonpositive for every q=5^J≤10^30000. This repairs the earlier non-alias defect using the periodic family, rather than assuming all tail mass lies outside the marked residue. The conclusion is about the exact but coarse whole-tail correction in one fixed injection measure: a better source-local resolvent, a nonuniform alias estimate, or a different prior may cost far less. It establishes no new source positivity and no lower bound on all possible proof methods. The earlier 10^90407 number is not needed for this conservative certified cutoff.
