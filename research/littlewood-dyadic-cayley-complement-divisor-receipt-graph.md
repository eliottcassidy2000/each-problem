# Odd Cayley addresses: complement-chain normal form and exact divisor-receipt graph

Transfer 644/5413, chronological index 380, [Kind-Pasteur S116f5](https://github.com/eliottcassidy2000/math/commit/419d629d987d26f9e32419861d061a9f67ab3e06). The numerator+denominator identity for odd n follows from (n−1)/2+(n+1)/2=n and holds without exceptions. It does not explain forbidden Hamilton values. The literal Cayley address is an arithmetic coordinate, not an orientation or an intrinsic measure of physical asymmetry. We extend the [preceding two-rail grammar](https://github.com/eliottcassidy2000/each-problem/commit/af679b319309ade4ccdfa2d75d7f1fb01a8b5f2b) to unrestricted positive dyadic biases.

## Every odd integer is a positive dyadic Cayley product

Let Q(x)=(1+x)/(1-x). A positive reduced odd rational a/b>1 (odd coprime a,b) comes from a dyadic bias in (0,1) iff a+b is a power of two: the inverse is (a−b)/(a+b), with gcd(a−b,a+b)=2. More precisely a+b=2^k, k>=2, so its reduced denominator is 2^(k−1).

For positive odd n>1 put k=bitlength(n), C(n)=2^k−n. Then 0<C(n)<n, C(n) is odd and gcd(n,C(n))=1. Thus
n=C(n) Q((n−C(n))/2^k).
Iterating until n=1 expresses every odd n as an exact product of positive dyadic odds. In bias coordinates this is the associative Mobius composition (x+y)/(1+xy). In particular 7 is obtained in one factor (bias 3/4), and 21 in two factors (odds 3 and 7, biases 1/2 and 3/4). No corresponding tournament construction follows.

## The complement spine is a Boolean lattice of levels

The map C at bit length k>=2 bijects odd n of length k with all positive odd numbers <2^(k−1). Its reverse extension from any such m is uniquely n=2^k−m. Hence an odd number of bit length k is in bijection with the subset of intermediate bit lengths from {2,...,k−1} visited on its canonical descent to 1. Explicitly for decreasing levels k=k0>k1>...>k_(d-1)>=2 the unique odd number is
2^k0−2^k1+2^k2−...+(-1)^(d-1)2^k_(d-1)+(-1)^d.
Exactly binom(k−2,d−1) have descent length d, for 1<=d<=k−1. Under uniform sampling in the k-bit odd shell, depth is precisely 1+Bin(k−2,1/2). Its mean is k/2, variance (k−2)/4. The unique shortest spine is 2^k−1. The unique longest spine follows every level: J(k)=2^k−J(k−1), J(1)=1, hence J(k)=(2^(k+1)+(-1)^k)/3, the shifted Jacobsthal sequence 1,3,5,11,21,43,85,... . This is a real numerical echo, not a geometric identification of 7 or 21 with a tournament obstruction.

## Exact divisor-receipt graph (integer checkpoints)

Now allow any sequence of positive dyadic odds, but require every partial product to be an odd integer (an integer receipt). The full reverse graph from n to smaller odd m is exactly
m=(n/a) C(a), for any divisor a>1 of n.
Proof: let g=gcd(n,m). The reduced odds a=n/g, b=m/g have a>b>0 and a+b a power of two. The only such power strictly between a and 2a is 2^bitlength(a); hence b=C(a). Conversely every divisor a produces this edge and gcd(n,m)=n/a, so distinct divisors give distinct parents. This is a finite absolute chart, not merely CRT solvability.

Define L(1)=0, W(1)=1. In increasing n the exact shortest integer-receipt length and the number of all ordered factorizations with integer checkpoints are
L(n)=1+min_(a|n,a>1) L((n/a)C(a)),
W(n)=sum_(a|n,a>1) W((n/a)C(a)).
A chosen minimizing divisor recovers an actual word. For primes the parent is forced (a=p). For n=21 the three integer-receipt parents are 11,3,7? In fact the a=21 parent is 11, a=7 parent is 3, and a=3 parent is 7; the canonical spine uses four edges, but two shortest paths multiply 3 and 7 in either order. For n=15 the canonical path has one edge and there are four total integer-receipt paths. This recurrence does not enumerate arbitrary products with noninteger intermediate receipts; those may have shorter words.

We checked all 65,535 odd n=3..131071, and all 371,063 divisor-receipt arcs. All canonical depth histograms agree with the binomial law. The first shortcut is n=21, canonical depth 4, optimum 2. For bit lengths 2..17 the exact maximum of L on the shell is
1,2,3,3,4,4,5,6,6,7,7,7,8,8,8,9.
At length 17 the maximum nine is attained at exactly 75323,86539,89819,94603,103963. The finite census also gives a uniform additive extension: for any k>=17, follow the canonical spine until it first reaches a node of length <=17, using at most k−17 edges, then use the verified optimal receipt. Thus L(n)<=k−8 for every k>=17. This is not a bound with asymptotic prefactor 1/2; the small-shell maxima alone do not prove one.

Reproduction: sieve the smallest prime factor through 131071, enumerate divisors by multiplying the full sets of p-powers, and apply the two recurrences (BigInt for W). The standard binomial check is on each k-bit shell. Example (n,canonical depth,L,W): (21,4,2,3), (43,5,3,3), (63,1,1,17), (85,6,4,52), (171,7,3,140), (255,1,1,687).

## A triangular prime basis for every odd rational

For each odd prime p define R_p=p/C(p), a positive dyadic odds. The R_p are a multiplicative Z-basis of the group of all positive rationals with odd reduced numerator and denominator. Independence: in a finite signed relation take the largest indexed prime p; all smaller generators' numerators and denominators have prime factors <p, and the p-valuation of R_p is exactly one. Generation: p=R_p C(p); all primes of C(p) are smaller, so induction expresses p and thus every odd rational. Moreover every odd positive INTEGER has a nonnegative prime-basis expansion, by the same recursion. The unique expansion is an integer-receipt path: replace one prime divisor p by C(p) repeatedly. Its number of factors is <=sum_{p^e||n} e floor(log2 p)<=floor(log2 n), because floor(log2 C(p))<=floor(log2 p)−1 and the sum of floor-log values of factors of C(p) is at most its own floor-log. This proves the potential drops at least one at every prime step.

For rational p/q>1 with odd reduced entries, the basis gives a signed expansion by subtracting the positive expansions of p and q. Positivity of the real ratio does not imply every coefficient is nonnegative, and we do not claim a positive factorization for every odd rational. The basis theorem does show exact signed completeness of general dyadic biases, while the previous two-rail grammar has a much thinner subgroup.

## Archive cross-links

* [Odd interval ratio and dyadic clique law](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/01-canon/theorems/THM-3423-odd-interval-ratio-complement-and-dyadic-clique-law.md): literal odd reduced ratios and dyadic coloring constrain a named relation, here a power-of-two sum gives the whole parent chart.
* [Collatz complement ladders](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/05-knowledge/results/collatz_complement_ladders_20261007c.md): unlike an assumed Collatz common descendant, every decreasing complement endpoint here is certified arithmetically. These are distinct dynamical systems.
* [k-nacci simplex bridge](https://github.com/eliottcassidy2000/math/blob/18cdc2583777d4153e4bc4c30273d6707f131b3e/04-computation/knacci_simplex_bridge.py): Jacobsthal recurrence and binomial nesting appear again as the exact extreme and the full level distribution, respectively.
* [Peer absolute feedback-one half-chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798241871846749) and [fixed interior factorization](https://app.slack.com/archives/C0CR5PHT4LR/p1798241989774769) use divisors to recover physically realizable words; here every integer receipt has its whole parent bank recovered, but it does not realize arbitrary Hamilton counts.

Open next test: characterize positive dyadic factorizations of general odd rational ratios, including noninteger intermediate products, and obtain a uniform asymptotic bound for L sharper than the finite additive improvement. None of this proves Collatz or the Chan–Pak conjecture.
