# S546: exact zero-branch survival polynomials below the first collision

Source [S546 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L58237-L58244) scans product p-adic zero-branch obligations q=2,...,n. Its entire even-order survivor table has a simple all-order explanation.

Let M≥3 and require a chosen speed in [B] divisible by each q=2,...,M. It suffices to require divisibility for the maximal divisibility elements J={floor(M/2)+1,...,M}, since every smaller q divides some maximal member (keep doubling until it exceeds M/2). For distinct a<b in J, b<2a, hence b/gcd(a,b)≥3, so lcm(a,b)≥3a≥3(floor(M/2)+1). Whenever B is below that latter cutoff, the multiple sets D_q={q,2q,...,floor(B/q)q} for q∈J are pairwise disjoint. A cover requires one selection from each, with all other choices free. Exact cardinality generating polynomial is
 P_{M,B}(z)=(1+z)^(B−Σ_{q∈J}floor(B/q)) ∏_{q∈J}[(1+z)^floor(B/q)−1].
The minimum possible cover size is |J|=ceil(M/2), attained by J itself, with gcd one since J contains consecutive integers. For a prescribed size k>B/2, primitivity is automatic (a nontrivial common divisor would leave at most floor(B/2) available distinct positive speeds). These are divisor-sieve survivors, not actual forbidden-arc covers or LRC counterexamples.

Apply to total order n=2m≥6, B=2m+2, speed count 2m−1 (always >B/2). For the OPEN sieve M=2m−1, J=m,...,2m−1: exactly two groups m,m+1 have two elements, the others one, and m leftover speeds. Thus P=z^m(2+z)^2(1+z)^m and the coefficient of z^(2m−1) is
 O_m=m(m+2)(m+7)/6.
For COMPACT sieve M=2m, J=m+1,...,2m: exactly one group m+1 has two elements, and m+1 leftovers. Thus P=z^m(2+z)(1+z)^(m+1) and
 C_m=m(m+1)(m+5)/6.
Both grow cubically, and both formulas exactly recover the archived seven rows: 25/16,44/30,70/50,104/77,147/112,200/156,264/210. The difference is O_m−C_m=m(3m+9)/6=m(m+3)/2. The first collision above the disjoint-conductor regime requires a shared multiple of two maximal moduli, so this formula need not persist to arbitrary heights.

The term “cover” here means zero witnesses blocking t=a/q at the listed denominators. It does not count failure at other phases without exact zeros and in particular does not resolve any real-time LRC target.
