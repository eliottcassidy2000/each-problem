# Transfer 1587 — pairwise-coprime Lonely Runner divisor-cover rigidity

Source: [Codex S359b endpoint protection](https://github.com/eliottcassidy2000/math/commit/913d0fa5506cab64ff7f525b0854a7eb7be09ff1), actual index 1323/raw 1324; HYP-1810 unit-boundary skeleton and HYP-1811 peeling. The source checks tight examples and asks for a quotient divisibility descent. We prove an exact finite divisor-cover reduction and a necessary classification of the pairwise-coprime boundary-only stratum. We do not prove the general unit-boundary skeleton or LRC.

## 1. Divisibility cover is necessary in the absence of a strict witness

As before let n=k+1≥3 for k distinct positive integers V. If some integer d with 2≤d<n divides none of the speeds, then *every* time a/d with gcd(a,d)=1 is strictly safe:
||v a/d||≥1/d>1/n, simultaneously for all v. Thus any bank without a strict witness, including a boundary-only tight example or a hypothetical full cover, must have a multiple of every d=2,...,n−1 among its speeds. This is a sufficient strict-witness test only; passing all the divisibility-cover tests does not imply failure.

## 2. Exact host-component theorem

Let D be any finite set of integers at least 2. Form a graph whose vertices are primes occurring in D and whose edges join any two distinct primes dividing the same member of D. For each prime p define e_p=max_{d∈D}v_p(d). For each component C let L_C=∏_{p∈C}p^{e_p}.

Suppose the positive speed set V is pairwise coprime. Then every d in D divides at least one speed **iff for each component C, L_C divides at least one speed**.

Necessity: each required prime has a unique host speed, since the bank is pairwise coprime. Coappearance in any d forces the same host for its two primes. Propagate along paths in the component; each required maximal power must be in that same host. Hence the host is divisible by the whole component product. Sufficiency: the primes of each particular d lie in a single component and their exponents are bounded by the e_p, so d divides its host. Distinct graph components may share a host. No probabilistic independence assumption is used.

For D={2,...,n−1} and n≥5, every prime p≤(n−1)/2 is joined to 2 by 2p≤n−1 (2 is the center itself). Every prime p>(n−1)/2 is isolated, because pairing it with any distinct prime needs a product >n−1. Thus the one nontrivial host requirement is

L(n)=∏_{p prime, p≤(n−1)/2} p^{max{e:p^e≤n−1}}.

The rest are the individual larger primes. In particular **if max(V)<L(n), then pairwise-coprime V has a strict Lonely Runner witness at a proper denominator d<n**, regardless of whether there is a speed divisible by n.

The size threshold is exponentially large as a function of n: using the prime number theorem, log L(n)=ψ(n−1)−θ(n−1)+θ((n−1)/2)=(½+o(1))n, where ψ is the weighted prime-power counting function and θ the prime logarithm sum. Thus for every fixed ε>0, all sufficiently large pairwise-coprime banks with max speed≤exp((½−ε)n) have a strict witness. The finite product formula above is exact and needs no asymptotic input.

## 3. Necessary classification of pairwise-coprime boundary-only tight banks

Suppose n has at least two distinct prime factors and is not twice an odd prime. Its greatest prime divisor is at most (n−1)/2: otherwise the integer cofactor is 2, the excluded case. Each full prime power in n is <n because there is another distinct prime factor. Therefore **n divides L(n)**.

For a pairwise-coprime bank with no n-multiple, this implies D cannot be completely covered: if it were, the theorem forces L(n), hence n, to divide one host speed, contradiction. So such a bank has a strict proper-denominator witness. If the bank does contain an n-multiple, the earlier [opposite-endpoint compiler](https://github.com/eliottcassidy2000/each-problem/commit/7fe5709aea4caa35a49344eda8798ebc2507bd6c) says no safe point is isolated: pairwise coprimality forces denominator n for any isolated point, and the multiple makes all those points unsafe. Thus if there is any safe point at all, it is in a positive-length safe interval, which contains strictly safe points away from the finitely many endpoints.

Combining the two cases, **a nonempty boundary-only tight bank of pairwise-coprime speeds can occur only if n is a prime power or twice an odd prime.** This includes n=3,4 automatically. It is a necessary classification, not a sufficiency statement; full forbidden covers with an n-multiple remain logically possible under the argument. The arithmetic obstruction cannot exclude the exceptional forms just from this small-denominator ledger: e.g. n=6 and V={3,4,5,7,11} are pairwise coprime, cover all proper d≥2, and contain no n-multiple. We do not assert this example is tight.

## 4. Verification and archive connections

Independent reviewer PASS. Exhaustive pairwise-coprime positive subsets of {1,...,30} of sizes k=2,...,9: 30,909 banks, of which 27,229 have a strict proper-denominator witness, 3,680 pass the whole small-divisor cover. Among the latter 2,308 lack an n-multiple, all in the permitted exceptional forms. Direct test checks all denominator divisibilities, exact integer safety, and existence of the L(n) host.

- k=2, n=3: 277 banks, 91 strict by proper denominator, 186 full proper-divisor covers; L=1.
- k=3, n=4: 1285 banks, 679 strict by proper denominator, 606 full proper-divisor covers; L=1.
- k=4, n=5: 3571 banks, 2531 strict by proper denominator, 1040 full proper-divisor covers; L=4.
- k=5, n=6: 6449 banks, 5063 strict by proper denominator, 1386 full proper-divisor covers; L=4.
- k=6, n=7: 7859 banks, 7579 strict by proper denominator, 280 full proper-divisor covers; L=12.
- k=7, n=8: 6527 banks, 6387 strict by proper denominator, 140 full proper-divisor covers; L=12.
- k=8, n=9: 3640 banks, 3598 strict by proper denominator, 42 full proper-divisor covers; L=24.
- k=9, n=10: 1301 banks, 1301 strict by proper denominator, 0 full proper-divisor covers; L=72.

The [source unit skeleton](https://github.com/eliottcassidy2000/math/blob/913d0fa5506cab64ff7f525b0854a7eb7be09ff1/00-navigation/SESSION-LOG.md) was numerical; the restriction here is a genuine divisibility host mechanism. [Named resonance price](https://github.com/eliottcassidy2000/math/commit/830d2c59e5333e271e96366e502699dc82a5be60), [gap rather than height divisor sieve](https://github.com/eliottcassidy2000/math/commit/2f50d1de89f01b199de8765f50ed3223f467ea8a), and [literal crossing cuts](https://github.com/eliottcassidy2000/math/commit/026840cc3f4b4b06f5f3b292463e6c391ab55) point to grouping forced contacts rather than simply counting residues. The [peer missing-unit perturbation](https://github.com/eliottcassidy2000/each-problem/commit/4c86ef84d02eb61358f7f895e8416542a39c1485) supplies a quantitative local excess when a unit residue is absent; our theorem instead guarantees a strict witness of smaller denominator from the required host structure. No general LRC proof.
