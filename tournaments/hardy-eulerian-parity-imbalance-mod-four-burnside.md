# Eulerian parity imbalance has an exact mod-four clock and sharp Burnside asymptotics

**Scope:** unlabeled simple undirected Eulerian graphs, not Royle-even graphs or tournaments. This extends Littlewood's [S263 invariant rank theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/6bc50b061ba1b4751bae85d6b0e78bdb835116ce). Let E_n^+, E_n^- count isomorphism classes with even, odd edge count; D_n=E_n^+-E_n^-.

## Exact formula
For a partition lambda of n, write k for its length, o for its odd parts, c=sum floor(l_i/2)+sum_{i<j} gcd(l_i,l_j), z_lambda=product i^(m_i)m_i!. Put F_lambda=2^(c-k+1_{o>0}). The invariant Eulerian edge-parity functional is either zero or nonzero, so its signed sum is F_lambda or zero. The cited rank theorem says precisely that it is zero on:
* every all-even partition;
* partitions consisting of f=1 or 2 singleton parts and all other parts divisible by four.

Burnside with the invariant edge sign therefore gives
D_n=sum_{lambda of these two kinds} F_lambda/z_lambda.
The kinds are disjoint. The first occurs only at even n. The second has n congruent to f modulo four. In particular D_(4m+3)=0 **identically**, whereas D_n>0 in all other residue classes (n>=1). A direct complement involution explains the exact zero: at odd n the complement preserves even degrees, and at n=3 mod 4 the total number of possible edges is odd, so complementation swaps the two parities even after isomorphism.

## Dominant partitions and uniform tails
The asymptotics as m tends to infinity are
D_(2m) = 2^(m^2-m)/(2^m m!) [1+O(m^2 2^(-m))],
D_(4m+1) = 2^(2m^2)/(4^m m!) [1+O(m^2 2^(-2m))].
And the exceptional family with two singletons at n=4m+2 contributes, by itself,
2^(2m^2+m)/(2*4^m m!) [1+O(m^2 2^(-2m))].

Proof: write the divisible parts as L a_i, with sum a_i=m, r parts and d=m-r. For L=2,f=0 the exponent is m-r+2 sum gcd(a_i,a_j). Since gcd(a,b)<= (a+b)/2, it is <=r(m-1), whereas all a_i=1 attain m(m-1). For L=4,f=1 the exponent is 2m+4 sum gcd <=2mr, with maximum 2m^2. For L=4,f=2 the exponent is 2m+r+4 sum gcd <=(2m+1)r, with maximum 2m^2+m. Thus the relative fixed-count losses are at least powers 2^(-(m-1)d), 2^(-2md), 2^(-(2m+1)d), respectively.

The number of possible a-partitions at deficiency d is at most 2^d: subtract one from each of the r parts and discard zeros, obtaining a partition of d. At least m-2d of the a-parts equal one. Since z_base=f! L^m m!, and z_lambda>= f! L^max(m-2d,0) max(m-2d,0)!, the ratio z_base/z_lambda <= (L^2 m^2)^d. Hence summing every d>=1 is bounded by a geometric series with ratio 2 L^2 m^2 times the corresponding exponentially small fixed-count loss per d. This proves the stated relative errors. For n=4m+2 the all-even family uses M=2m+1 in the first formula; the two-singleton contribution divided by its leading term is at most O((2m+1)!/m! * 2^(-2m^2-m)), absorbed by the first error term.

The normalized imbalance is much smaller than the leading Eulerian count. In particular for n=4m+1 its leading exponent in the numerator is 2m^2, whereas the labeled Eulerian exponent is binom(4m+1,2)-(4m+1)+1=8m^2-2m; the parity difference is a rare symmetry effect, not an ordinary half-density approximation.

## Exact replay
Enumerated every integer partition through n=32 (43,819 partitions). For every partition checked the zero-functional predicate against the disjoint support classification, and separately summed the numerator of signed Burnside with exact BigInt arithmetic, verifying 2 E_n^+ - (E_n^++E_n^-)=D_n and divisibility by n!. First n=1..20:
1,1,0,1,1,4,0,19,10,360,0,25112,720,6975976,0,7030565576,703760,25473667704064,0,333377175390634880.
Replay recipe: generate partitions recursively in decreasing order; c as above; weight n!/z; accumulate total wF and even w F or w F/2 according to epsilon from S263; accumulate gap wF only on the two classified kinds; divide sums by n!.

## Structural connections
The exact zero at 3 mod 4 is an involution, not a numerical accident. The 4m+1 leading symmetry is a bank of disjoint four-cycle orbits; the even-order leading witness is a bank of antipodal pairs, not an odd-order tournament automorphism. Compare the archived [binary cut/cycle charts](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [Petersen parity gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md), and [S263's exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92). Lagrange's simultaneous free-defect/negative-event distinction in the [colored interaction](https://github.com/eliottcassidy2000/each-problem/commit/e560c5ac59544eb2ab6b9174cf3e171dfba79308) is a related rare-event mechanism: the support of a signed sum can be radically smaller than the entire carrier. Here the exact symmetry partitions, rather than an entropy heuristic, select the signed contribution.

No tournament enumeration, Chan–Pak, or general Collatz conclusion follows. The next test is to ask which labeled Eulerian classes carry the same parity-imbalance effect after imposing a marked root or an edge orbit.
