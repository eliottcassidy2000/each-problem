# Cayley four-cycle: local tree fixed sets and a Bayesian half-ladder

Archive passes:
- [S116f2](https://github.com/eliottcassidy2000/math/commit/0df454bca845a24efb93d297eff83d3716d72016): actual 522-line ten_levels_s116f.py and 470-line output read from commit.
- [S116f3](https://github.com/eliottcassidy2000/math/commit/0d2bc645def66bead933e1adf1d67ad4305cf953): the literal commit changes only agents/.session-state.json (session_start, start_commit, pushed=false, message_sent=false). Despite title there is no additional topology source in that commit. Record as metadata receipt, not a separate mathematical proof.
- [S116f4](https://github.com/eliottcassidy2000/math/commit/864c31d3a1cdfb05a7ba675c71ed477d2b97a781): actual 427-line special_constants_s116f.py and 364-line output read, including the final synthesis.

## 1. An exact three-way local tree topology

Let Q(x)=(1+x)/(1-x) act on P^1(Q_p) via matrix M=((1,1),(-1,1)). M²=2J with J=((0,1),(-1,0)), J²=-I, so Q has order exactly four in every characteristic-zero projective group. Consider the usual lattice tree: vertices are homothety classes of full Z_p lattices in Q_p²; neighbors correspond to the p+1 lines of L/pL, i.e. intermediate lattices pL⊂L'⊂L of index p. This tree has degree p+1. A path between fixed vertices is fixed pointwise (unique tree geodesic). We can classify the actual fixed set of Q, not just its rational matrix order.

**p=2**: let v0 be the standard lattice, and L1=M Z_2² = {(x,y)∈Z_2²:x≡y mod2}, a neighbor v1. Since M²=2J, Q exchanges v0 and v1. J fixes v0 and v1. On the three neighbors of v0 its mod-2 action has just the fixed line (1,1), hence no fixed neighbor other than v1. In basis u=(1,1),v=(0,2) of L1, J has matrix ((1,2),(-1,-1)), which modulo 2 is a nonidentity unipotent with exactly one fixed line, spanned by v. That line corresponds to the neighbor v0. Thus the only J-fixed vertices are v0 and v1: any further fixed vertex would require a further fixed neighbor along the path. The geometric realization of the edge is fixed pointwise by J. Since Q²=J, Q has no fixed vertex and exactly one fixed geometric point, the midpoint of this edge. This is a literal midpoint of a trivalent tree arising from determinant valuation one; no arbitrary identification with Collatz is needed.

**odd p≡3 mod4**: M lies in GL₂(Z_p). The standard vertex is fixed, and no neighbor fixed, because the characteristic polynomial (X-1)²+1 is irreducible over F_p. Thus the fixed set is precisely the standard vertex (no inverted edge away from it, by the path argument). In particular p=3 gives a four-valent tree with three children away from a parent and one fixed center.

**odd p≡1 mod4**: choose i∈Z_p with i²=-1 (simple root lifts). The eigenlines of M have eigenvalues 1±i, both units and with difference 2i a unit. The spectral projections are integral polynomials in M with denominator 2i. If a lattice L is projectively M-invariant, M L=aL implies v_p(a)=0 by determinant, so M L=L. Its projections lie in L and L decomposes as the direct sum of its intersections with the two eigenlines. Conversely every such split lattice is preserved. Up to common homothety these lattices form the bi-infinite apartment (one relative valuation), and the entire apartment is fixed pointwise. No additional geometric fixed point occurs: a fixed vertex exists, and an inverted edge would contradict uniqueness of the paths toward that vertex.

So the first primes 2,3,5 produce midpoint / vertex / line, with respective tree degrees 3,4,6. The mechanism is valuation of the determinant and splitting of X²+1, not a count of Platonic solids. The real Q is conjugate to a quarter-turn on the projective line (normalized lift is a continuous rotation), so the archive's statement that continuous interpolation is impossible is false. The real open interval (-1,1) is not compact. Its group homomorphisms to positive multiplication are powers of Q only with regularity such as continuity, monotonicity or measurability; without regularity additive Cauchy maps give others. Given an arbitrary interval group law, rapidity is not forced. The logarithm maps the complex right half-plane to a horizontal strip, not to R. The real forward KL divergence from the fair bit tends to log 2, not |rapidity|-log2; that latter asymptotic belongs to the reverse KL. No biological threshold follows.

## 2. The archive's dyadic Mersenne ladder and the new half-ladder are different coordinates of one Bayes experiment

S116f4 correctly gives Q(1−2^(-k))=2^(k+1)−1. The rapidity step from k to k+1 is

    1/2 log((2^(k+2)−1)/(2^(k+1)−1))
      = (log 2)/2 + (1/2)log(1 + 1/(2^(k+2)−2)).

It **decreases strictly** to log 2/2, contrary to the source's final prose. Q(3/4)=7 and Q(7/8)=15 are exact arithmetic addresses, not a Hamilton nonrealizability theorem. Also tanh rapitidy uses twice the probability minus one; direct insertion of a probability is a separate convention.

For Heraclitus's actual acceptance ladder take hidden hypothesis C=equal core with prior 1/2. Conditional on C all petal tests succeed; on not-C independently succeed with probability 1/2. Survival S_m has probability (1+2^(-m))/2. Then

    Pr(C|S_m)=2^m/(2^m+1),
    odds(C|S_m)=2^m,
    centered posterior bias=(2^m−1)/(2^m+1),
    posterior rapidity=m log 2/2.

In contrast, the centered *survival* bias is 2^(-m), with rapidity tending to zero, not infinity. The two meanings of half in S116f4 therefore correspond to actual distinct, simultaneous limits: event probability tends to a fair half, posterior of the latent cause tends to certainty. Exact posterior odds, rather than the raw survival mass, supply the constant log2 rapidity increments. If any failure is observed, posterior C becomes zero. For disjoint petal banks of sizes m,n the acceptance indicators have covariance (1−2^-m)(1−2^-n)/4: independent conditional on the hidden branch, strongly correlated unconditionally. This connects the historical odds story to the finite P5/hidden register discussion without asserting an infinite Borel prognostic equivalence.

The local matrix tree and Bayesian ladder are proved as separate, compatible uses of Cayley coordinates. They do not solve Collatz, the global Hamilton count conjecture or elliptic rank.
