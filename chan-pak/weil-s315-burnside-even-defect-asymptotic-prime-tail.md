# S315: full even-defect expansion of the ordinary and paired-site Burnside counts

AI-assisted continuation of the pinned [S315 pointed cycle recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session315_dyadic_pairing_20261113/SPECTRUM_AND_SIEVE.md). The exact Burnside count with weights a,b is P_m=sum_{odd partitions λ of m} a^{ell(λ)} b^{o(λ)}/z_λ. A000568 uses (a,b)=(1,2); the self-converse count at order 2m+epsilon uses (2^epsilon,4). The archived unit-tail split is exact, and the archived first-omitted-prime bound is a geometric upper bound. Here group the **whole** nonidentity contribution by permutation defect, giving a finite polynomial at each exponential scale and a sharp first omitted prime cost.

## Exact defect polynomials
Write λ=μ∪1^{m−t}, where μ=(l_1,...,l_r) has odd parts ≥3, t=Σ l_i, d=t−r=Σ(l_i−1). Put
    o(μ)=Σ_i(l_i−1)/2+Σ_{i<j}gcd(l_i,l_j),
    κ(μ)=dt−binom(t,2)+o(μ).
Then N−o(λ)=dm−κ(μ), N=binom(m,2), by separating the fixed vertices from moved ones. Normalize by the identity term I_m=a^m b^N/m!. The exact contribution of this type becomes
    (m)_t a^(−d)b^κ(μ)/z_μ · b^(−dm),
where (m)_t is the falling factorial (zero if m<t).

For j≥0 let
    A_{2j}(m)=Σ_{μ:Σ(l_i−1)=2j} (m)_t a^(−2j)b^κ(μ)/z_μ.
Every summand is explicit. Each part costs at least two, and t≤3j. Thus A_{2j} is a polynomial of degree exactly 3j, with leading term coming uniquely from j disjoint 3-cycles. For fixed a≥1,b>1 and every fixed J≥0,
    P_m/I_m = Σ_{j=0}^J A_{2j}(m)b^(−2jm)
             + O_{a,b,J}(m^(3J+3)b^(−(2J+2)m)).
For example:
    A_0=1,
    A_2=a^(−2)b^4(m)_3/3,
    A_4=a^(−4)[b^12(m)_5/5+b^14(m)_6/18],
    A_6=a^(−6)[b^24(m)_7/7+b^24(m)_8/15+b^30(m)_9/162].
The leading coefficient of A_{2j} is a^(−2j)b^(3j²+j)/(3^j j!). These are full, simultaneous asymptotic expansions to arbitrary fixed defect, not a bounded-state enumeration of the exact integer.

## Uniform omitted-tail proof
Fix J and choose an integer L>3(2J+2). Every unordered pair touching the support of a nonidentity all-odd permutation has an orbit of length at least three (a fixed unordered pair would have individually fixed endpoints). For support t, the orbit loss is therefore at least (2/3)[t(m−t)+binom(t,2)]≥t(m−1)/3. Normalizing as above, the total contribution from support t is at most m^t b^(−t(m−1)/3), since there are at most m^t supporting permutations and a^(−d)≤1. For m large summing t≥L is exponentially smaller than b^(−(2J+2)m) times any polynomial. For t<L there are only finitely many nontrivial types. Those with d=2J+2 contribute O(m^(3J+3)b^(−(2J+2)m)); larger d have a further factor b^(−2m), absorbing every fixed polynomial. This proves the stated remainder and applies unchanged to any restricted prime palette.

## Sharp omitted-prime tariff
Retain all types whose odd cycle lengths have no prime factor ≥p, for a fixed odd omitted prime p (or any palette containing every smaller prime and excluding p). Let E_p be the exact omitted normalized sum. The least possible defect is p−1, realized only by one p-cycle. Its κ=(p²−1)/2 and z=p. All other omitted types have even defect ≥p+1. The identical tail argument gives
    E_p = (m)_p/p · a^(−(p−1))b^((p²−1)/2)b^(−(p−1)m)
          · [1+O_{p,a,b}(m^((p+3)/2)b^(−2m))].
Indeed the next defect polynomial has degree ≤3(p+1)/2, and division by (m)_p loses degree p. In particular the first omitted prime controls the asymptotic multiplicative error, rather than only its cutoff at m=p. The delayed mirror threshold is literal: replace m by floor(n/2) and (a,b) by (2^epsilon,4). Its exponential factor is then 4^{−(p−1)m} while the ordinary one is 2^{−(p−1)n}; the leading polynomial and constants remain different. No equality of class spectra or Bott periodicity follows.

## Independent replay
For all odd partitions of m=1,...,30, computed orbit count directly via gcd between distinct cycles, z via exact factorials; compared the normalized core identity by cross multiplication for the three parameter pairs (1,2),(1,4),(2,4). 6,102 term checks, plus integer divisibility of each final class numerator by m!. The remainder bound is analytic, not fitted to the replay.

## Three archive mechanisms
[Prime-tail ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/07-reflections/the-burnside-unit-tail-is-soluble-and-the-next-obstruction-is-the-prime-tail-ladder-codex.md) already extracts fixed-point background; the new defect reads the precise exponential price of each retained core. [19-adic adaptive source memory](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/adaptive_mod19_certificate_memory_20261004.md) separates a reduced obligation from completion; an exponentially small relative class-count tail likewise cannot be rounded away in an enormous integer. [Two-sheet square-class halving](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/decoder_prime_square_20260925.md) distinguishes an exact induced-graph transport from deleted incidences. The peer's [seven-step inverse-record staircase](https://github.com/eliottcassidy2000/each-problem/commit/4c8e81331e3203dd6cf79b2a7d9db8cbeddf46bb) has a literal first-improvement clock; here it is an exact first-defect clock, with the rest quantitatively bounded. No connection to full Collatz convergence or exact Chan–Pak coverage is implied.
