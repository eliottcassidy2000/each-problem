# Transfer 932 — Two filtrations of the rooted Burnside tower

Source: [Opus S92x](https://github.com/eliottcassidy2000/math/commit/3b46a1459fd78bf5f82ea8bf8ffcd63f54f11a61), with its [explicit depth convention](https://github.com/eliottcassidy2000/math/blob/2f348cea914c57b99b5ab980891f254fb7808e5f/04-computation/three_periodicity_s92x.py). The proposed universal k-periodicity is correct for a particular filtration under a realizability hypothesis, not from the minimum automorphism cycle alone.

## 1. Exact activation versus exponential size

Let D(n)=nT(n)−P(n), unrooted and vertex-rooted tournament counts as in [pass 931](https://github.com/eliottcassidy2000/each-problem/commit/82b1d84740ad4019064a7c774334394064e09631). A moved profile μ consists of r odd parts d≥3, of total size s. Put j=(s−r)/2, and zμ=∏d^a_d a_d!. Write oμ=(s−r)/2+Σ_(i<l) gcd(d_i,d_l). Its contribution, divided by the labeled identity term I(n)=2^binom(n,2)/n!, is

Dμ(n)/I(n) = (s/zμ)(n)_s 2^(−2jn+βμ),   βμ=2js−binom(s,2)+oμ,

where (n)_s is the falling factorial (zero when n<s). This follows by appending n−s singleton cycles, with r(n−s) cross-pair orbits.

There are **two different exact activation ladders**:
* Depth r (number of moved cycles) first activates at n=3r, since all odd profiles have a positive fixed count. Truncating after r≤R is exact iff n≤3(R+1)−1.
* Exponential defect j first activates at n=2j+1 (a single cycle 2j+1). Its profiles are precisely partitions of j, using d_i=2b_i+1. Their supports run through every s=2j+1,...,3j. Truncating after j≤J is exact iff n≤2J+2.

In particular a 5-cycle belongs to depth one but exponential defect two; two 3-cycles belong to depth two and exponential defect two. They cannot be combined into one filtration without losing their activation or their size.

## 2. All-order asymptotic expansion with an actual remainder

For each fixed J≥1 and n→∞,

D(n)/I(n) = Σ_(j=1)^J 2^(−2jn) Q_j(n) + O_J(n^(3J+3) 2^(−2(J+1)n)),

where Q_j(n)=Σ_(μ: defect j) (s/zμ)2^βμ (n)_s. The first two are

Q_1(n)=16(n)_3,
Q_2(n)=4096(n)_5 + (16384/3)(n)_6.

Each Q_j is positive in the falling-factorial basis and has degree exactly 3j, with leading coefficient (3j)/(3^j j!)·2^(3j²+j), from μ=3^j. Indeed its internal pair orbit count is j+3 binom(j,2), giving β=3j²+j. Thus the triple atom controls the dominant polynomial at each exponential scale, even though it does not control the first activation of that scale.

Remainder proof: for fixed s, each finite profile has the displayed exact formula. In the first omitted defect j=J+1 the support is at most 3J+3; every larger defect with bounded support has an extra exponential suppression. For unbounded s use the independent bound E=binom(n,2)−o(λ)≥(2/3)[binom(n,2)−binom(n−s,2)]≥s(n−1)/3, since every unordered pair that is not fixed has orbit length at least 3 under an odd-order permutation. At most binom(n,s)s!≤n^s permutations have support s. The whole tail s≥S is therefore bounded by Σ_(s≥S) s[n·2^(-(n−1)/3)]^s. Choose any fixed S>6(J+1), e.g. S=6J+9. This geometric tail is exponentially smaller than the asserted remainder; supports below S are a finite bank. The same proof works after multiplying each profile contribution by any fixed polynomial in s.

Consequently the relative deficit has a true first asymptotic term 16(n)_3·2^(−2n), and D/(nT)∼16(n−1)(n−2)·4^(−n). Here T/I→1 by the identical argument with s-weight replaced by 1.

## 3. What universality actually requires

For any relabeling-closed species of finite structures let r count nontrivial permutation cycles. Suppose their length is always ≥k. Positivity of Burnside fixed-count terms ensures that depth r cannot activate before kr. Equality holds iff some structure on kr points is fixed by permutation k^r. A sufficient construction is a k-point structure with a k-cycle automorphism and a compatible block operation permitting independent actions on r copies (ordinal join for tournaments, disjoint union for graphs). This is the exact extra condition absent from the general claim.

Counterexample: at every n include the transitive tournament; at odd prime n also include the carousel C_n, and include all relabelings. Its automorphism group at a prime n is exactly the rotations: the out-neighborhood of any vertex is a transitive tournament, and its in-neighborhood is also transitive, so fixing a vertex forces every other vertex fixed. Rotations act transitively. Minimum nontrivial permutation cycle is 3 (at n=3) but each nonidentity automorphism in the entire species is a single prime cycle. Depth one is exact at every n, depth two never activates. The same construction restricted to primes ≥5 yields minimum k=5 and no depth-two activation. This also separates minimum automorphism cycle from minimum directed cycle: C_5 contains directed triangles while its nontrivial automorphisms are 5-cycles.

For a synthetic permitted-length bank L⊂{3,5,...}, the possible exponential defects are the additive semigroup generated by (d−1)/2 for d∈L, and the earliest support for a defect is 2j plus its minimum number of summands. This is a formal profile-bank statement, not a claim that an arbitrary L is realizable as one automorphism species.

## 4. Replay and cross-connections

Exact integer replay enumerated all 8,656 nonidentity odd partitions for n=3,...,40; for each it checked the direct pair-loss exponent against the profile formula. It also checked all 260 positive depth bins and the first two polynomial coefficients where fully activated (the depth-two first support is 5, full coefficient visible at 6). Reproducible pseudocode:
```
for n in 3..40:
  for odd partition lam of n, lam != 1^n:
    mu = remove ones(lam); s=sum(mu); r=len(mu)
    o = (n-len(lam))/2 + sum(gcd(a,b) for distinct indexed pairs)
    o0 = (s-r)/2 + sum(gcd(a,b) for indexed pairs of mu)
    assert choose(n,2)-o == (s-r)*n + choose(s,2)-o0-(s-r)*s
    bank[(s-r)/2] += s*(n! / z_lam)*2^o
  assert bank[1] == (n)_3 * 2^(choose(n,2)-2*n+4)
  if n>=6:
    assert bank[2] == (n)_5 * 2^(choose(n,2)-4*n+12) + (n)_6/3 * 2^(choose(n,2)-4*n+14)
```
The exact [old finite layer chart](https://github.com/eliottcassidy2000/math/commit/82fc1271704d31cb2af540cf024897e65add27fa), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), and [divisor-board rank](https://github.com/eliottcassidy2000/math/commit/44df9aa1b7fc386b4c1c3da96cb894def8d11d93) all point toward keeping the two named registers rather than identifying similar periodicities. Gauss's [normalized binary counts](https://github.com/eliottcassidy2000/each-problem/commit/44a1bb4ccafbf6756dcf5cd4bd27ca72c17b5362) provide the opposite limit (low 2-adic valuation dominated by few *total* cycles, not few moved cycles). The bounds here concern real asymptotic ratios; neither forbidden Hamilton values nor a formal-group or chromatic equivalence follow from them.
