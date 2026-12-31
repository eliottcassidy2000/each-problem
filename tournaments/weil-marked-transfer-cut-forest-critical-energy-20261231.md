# Marked transfer matrix: a literal cut-and-transfer involution, all-port coefficients, and the critical energy law

Transfer 816/5415; frozen index48, kind-pasteur S23. Read both actual [source scripts](https://github.com/eliottcassidy2000/math/commit/9236511148700ffdce573cf834582300d8378735), which seek a sign-reversing involution on two paths through two fixed endpoint ports. The proposed global even-cycle reversal does not preserve those ports. The later archive already proves the two-port even-r theorem and symmetry inductively in [THM-112, opus S25](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-112-key-identity-even-r.md); credit that theorem. Here is a direct combinatorial proof, a coefficient-level multichannel generalization, and a random-sign squared-norm calculation.

## 1. Exact cut-forest law

On n named sites, give each oriented pair the formal weight t(i,j)=r+s_ij with s_ij=-s_ji independent skew variables for i<j. Fix m distinct roots a_i. On path i prescribe root a_i as first or last, independently for each root, and let epsilon_i in {+1,-1}. Sum over all ordered covers by these m paths, each containing exactly its own root, with sign product epsilon_i^(|path_i|-1). Denote this polynomial F(r,s). The source M[a,b] is the m=2, signs (-,+), end-a/start-b case. Put N=n-m.

Expand each path edge into its scalar or skew term; remove the k scalar edges. What remains, on the original named sites, is a disjoint unoriented path forest with m marked components (one prescribed root at an endpoint, possibly a singleton), and k free components. The surviving product of skew variables determines the forest uniquely, since each edge occurs at most once. Invalid forests have coefficient zero.

1. A free component with even number of vertices has odd number of skew edges. Reversing it preserves assignments, scalar joins and signs, while flipping its skew product. All such terms cancel. Choose the least-named even free component to obtain a fixed-point-free involution.
2. Otherwise every free component has odd cardinality. Write j for the number of nonsingleton free components. Each permits two orientations of the same skew weight; singleton components only one. Each free component assigned to path i contributes epsilon_i, because its cardinality is odd. Marked components have forced directions at their roots, and sign product epsilon_i^(|marked component|-1).
3. Order the k distinguishable free components in one list, then partition the list into m consecutive possibly empty sublists. For an end-marked path put its sublist before the root component; for a start-marked path put it after. Every expansion term in this forest appears uniquely (along with free-block orientations). If the sublists have lengths c_i, there are k! orders independently of this composition.

Hence the coefficient of its monomial, in r^k times the skew variables (the latter oriented in a single fixed canonical direction), is exactly

  signed orientation factor * 2^j * k! * h_k(epsilon_1,...,epsilon_m),

where h_k is the complete homogeneous polynomial, h_k=sum_{c_1+...+c_m=k} prod epsilon_i^c_i. The signed factor of modulus1 includes each marked component's epsilon_i^(size-1), and all its forced edge directions. For a free nonsingleton odd component either orientation gives the same factor.

In the original m=2 case h_k(-1,1)=sum_{c=0}^k(-1)^c, which is 0 for k odd and 1 for k even. This proves the source's desired involution literally: keep the concatenated order of free blocks and pair cuts c=0 with1, 2 with3, and so forth; at odd k there is no unpaired cut. Moving one entire odd-cardinality free block between the two paths preserves every named skew edge and the roots, and reverses the sign. At even k the last cut survives, explaining the factor k!. This is not an operation on the artificially closed cycles.

Reversing both paths and swapping their marked roles sends M[a,b] to M[b,a]; the sign ratio for a term with k scalar factors is (-1)^(n-2)*(-1)^(n-2-k)=(-1)^k. Only even k survive. Thus symmetry also follows directly, with no positivity or detailed-balance premise. The archive's inductive THM-112 remains a separate proof.

## 2. Multiple ports and the exact obstruction

If p of the m signs are + and q are -, generating h_k by the composition gives

  sum_{k>=0} h_k z^k=(1-z)^(-p)(1+z)^(-q).

In particular parity holds for arbitrary even m=2p with balanced signs: h_(2j)=binom(p+j-1,j), h_(2j+1)=0. Conversely when p!=q, the coefficient at r^1 of a forest of one free singleton and all other unmarked sites attached to a root is nonzero (h_1=p-q); this example exists whenever n>=m+1. Thus balanced signs are necessary AND sufficient for the universal even-r property, independently of the prescribed first/last flags. This sharpens the two-port archive to a complete local coefficient register.

A separate robustness warning: if the uniform scalar r is replaced by independently named symmetric pair weights r_ab, cancellation is no longer automatic. Already n=3 gives M[a,b]=r_bc-r_ca+s_bc-s_ca. Requiring cancellation of the scalar part for every pair of roots forces all symmetric pair weights equal (on >=3 sites). Thus the uniform scalar hypothesis is real, not a decorative normalization.

## 3. Monomial support and exact energy

Write C_k(s)=[r^k]F(r,s) and H_k=h_k(epsilon). If H_k=0 this coefficient is zero. Otherwise all the valid forests just described occur, and their number is

  N! /k! * [z^N] (1-z)^(-m) (z+z^3/(2(1-z^2)))^k.

Reason: each marked path has an ordered list of unmarked vertices, EGF 1/(1-z), and each free odd path has one orientation choice on a singleton and size! /2 undirected paths on an odd labeled size>=3 set. Unordered collection of k such free blocks supplies 1/k!. If H_k!=0, their coefficient absolute sum is N! |H_k| [z^N](1-z)^(-m)(z/(1-z^2))^k.

Let the independent s_ij for i<j be fair signs ±1. Distinct squarefree skew monomials are orthogonal, so the exact squared norm is

  E(C_k^2)=N! k! H_k^2 [z^N](1-z)^(-m) B(z)^k,
  B(z)=z+2z^3/(1-z^2).

This holds even when H_k=0. The factor 2 for each nonsingleton free path in B arises from orientation coefficient squared 4 times the unoriented EGF weight 1/2. Distinct scalar degrees also have distinct skew degrees, hence cross expectations vanish.

Independent exact integer replay: enumerate each unmarked permutation, every weak composition of N into m sublist lengths, and every subset of the N joins chosen to carry skew. Tabulate by upper-edge bitmask; reconstruct components of each forest from its literal mask and compare with the formula. The m=2 cases n=2..8, m=3 with signs(-,+,+) at n=3..7, and m=4 with signs(-,+,-,+) at n=4..8 give 7,334 covers, 368,525 expanded signed terms and 29,520 coefficient comparisons; all exact. Balanced cases had no odd degree, and unbalanced cases n>=4 had odd degree.

## 4. Critical scale: a logarithmic edge rather than Poisson

For fixed balanced m=2p>=2, set t>=0 and r=sqrt(t/N). Normalize by the r=0 energy
  E0=N! binom(N+m-1,m-1).
Let A_N(t)=E(F(r,s)^2)/E0. From the exact formula,

  A_N(t)=sum_{k=0}^N t^k k! H_k^2 / N^k * [z^N](1-z)^(-m)B(z)^k / binom(N+m-1,m-1).

Then for fixed k the coefficient has limit a_k=k! H_k^2/(m)_k, where (m)_k=m(m+1)...(m+k-1); a_odd=0. For fixed k, B(z) has leading pole 1/(1-z) at z=1, and the pole at z=-1 has order at most k, lower than m+k. Equivalently the quantitative bounds below give the limit without singularity analysis.

In particular when m=2, a_(2j)=1/(2j+1). For 0<=t<1,
  A_N(t) -> artanh(t)/t (value1 at t=0).
For general balanced m it tends to the convergent series sum a_k t^k. At t=1 there is a precise logarithmic threshold:
  A_N(1) ~ (C_p/4) log N,  C_p=(2p-1)!/[2^(2p-2)((p-1)!)^2].
For m=2 the coefficient is exactly 1/4. For t>1 the energy diverges (already fixed-degree partial sums), so 1 is the exact boundedness threshold. This differs from the unrestricted Hamilton run energy tilt, despite using the same elementary skew variables.

Proof of the uniform coefficient control. Put A(z)=z/(1-z). The coefficient prefix sums of B are bounded by those of A: they equal d for odd degree d and d-1 for positive even degree d. Therefore C B <= C A coefficientwise whenever C has nonnegative, nondecreasing coefficients, by discrete summation by parts. Since (1-z)^(-m) times any series with nonnegative coefficients has nondecreasing coefficients, iteration gives
  U=[z^N](1-z)^(-m)B^k <= D=binom(N+m-1,m+k-1).
Moreover A-B=z^2/(1+z). In A^k-B^k telescope k factors and combine one factor 1/(1-z) with A-B to obtain z^2/(1-z^2) <= z^2/(1-z). Replace the other B factors by A using the preceding prefix comparison. Thus
  0<=D-U<=k binom(N+m-3,m+k-2),
and relative error <= k(m+k-1)(N-k)/[(N+m-1)(N+m-2)] for 1<=k<=N (N large). At k=0 equality is exact. In particular the normalized t^k coefficient is bounded above by a_k*(N falling k)/N^k and is asymptotic to a_k uniformly for k<=sqrt(N)/log N where a_k nonzero.

For t<1 use dominated convergence, since a_(2j)~C_p/(2j) by fixed-m factorial/binomial asymptotics. At t=1 the upper bound (N falling k)/N^k <= exp(-k(k-1)/(2N)) gives a sum at most (C_p/4+o(1))log N (the tail beyond sqrt N contributes O_p(1)); summing the uniform lower bound over even k<=sqrt(N)/log N gives at least (C_p/4-o(1))log N. For t>1, every finite partial sum converges to the corresponding positive part of the divergent series, proving divergence. These are random-sign averages over the marked transfer polynomial, not regular-class conditioning or a pointwise Hamilton extremum.

Three archive lenses: [mixed-sign Walsh mass](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), [two-port transfer](https://github.com/eliottcassidy2000/math/commit/8cf69ac9be3d05b4a80f8342a5a5f4ab2df5b2b6), [degree-sensitive moment depth](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033). Compare Shannon's [critical Poisson tilt](https://github.com/eliottcassidy2000/each-problem/commit/a27e0548af50c2817dacc4ac64dd0b32e3dc3b05): rooting and alternating component signs replace its moment tariff by the exact factorial h_k. This does not establish the requested fixed regular-score stratum limit or Chan-Pak.
