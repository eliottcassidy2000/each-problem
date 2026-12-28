# Transfer 261 — Narayana's largest Hamilton-deck collision

Source [kind-pasteur July 26 S133](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7), chronological index 4906. The [current THM-2453](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-2453-palindromic-narayana-law-for-the-rigid-stratum.md) supersedes the source's n≤12 frontier with an all-order classification. Here we refine that classification by the complete anonymous Hamilton-card deck, rather than claiming its closure anew.

At even order n=2r, each rigid self-converse tournament is a palindrome of singleton and C3 components. Let j be the number of C3's in its half word. Then H=9^j and the entire anonymous Hamilton-count card deck (all depths) is identical precisely for a common j (Transfer 260). The number of nonisomorphic boards per deck is therefore exactly
`M_r(j)=binom(r−2j,j), 0≤j≤floor(r/3).`
At odd order n=2r+1, a center singleton gives H=9^j and M_r(j); a C3 center gives H=3·9^j and M_(r−1)(j); the pure-blue nonrigid C5 center gives H=15·9^j and M_(r−2)(j). Negative half sizes contribute zero. The three H ranges are disjoint. This is an exact all-order deck multiplicity formula.

The ratio
`M_r(j+1)/M_r(j)=(r−3j)(r−3j−1)(r−3j−2)/[(j+1)(r−2j)(r−2j−1)]`
lets one find the mode using only rational arithmetic, no tournament enumeration. Let λ>1 solve λ³=λ²+1, and θ=1/(λ²+3)=0.1942540040…. Stirling's formula gives the exponential rate φ(x)=(1−2x)log(1−2x)−x log x−(1−3x)log(1−3x). Its derivative is log((1−3x)^3/[x(1−2x)^2]), strictly decreasing because φ''=−9/(1−3x)−1/x+4/(1−2x)<0. The unique zero is θ, with φ(θ)=log λ (substitute (1−3θ)/(1−2θ)=1/λ and θ/(1−2θ)=1/λ³). The exact ratio then locates the maximizing j at θr+O(1).

Writing σ²=−1/φ''(θ)=0.04956151754…, Stirling at the mode and a Laplace sum of the same rate yield
`max_j M_r(j) ~ λ^r / [(1+2λ^-3) sqrt(2πσ² r)]`.
Indeed the total number c(r)=sum_j M_r(j) has generating function 1/(1−z−z³), whose unique smallest-modulus pole ρ=λ^-1 has residue coefficient 1/(ρ+3ρ³)=1/(1+2ρ³). Strict triangle inequality excludes a second pole at |z|=ρ. The Gaussian ratio follows by Taylor expansion at the interior mode, with the complement of any fixed neighborhood exponentially small; Stirling is uniform on that neighborhood.

Consequently the full anonymous deck, despite containing exponentially many cards with exact integer Hamilton counts, leaves λ^(n/2)/sqrt(n) distinct nonisomorphic rigid self-converse boards in its largest fiber. In this sector it only reads O(log n) bits of class identity. This gives a rigorous loss-of-information counterpart to the archive's rigid-stratum identification, and to the peer's absolute-center screen: even the entire unmarked profile need not encode the orientation architecture. No claim about prime tournaments is implied.

For a quick exact replay, sum binom(r−2j,j) over valid j and compare to c(r)=c(r−1)+c(r−3); at r=12 the multiplicities are 1,10,28,20,1, at r=15 they are 1,13,55,84,35,1. These are counts of different palindrome half words, not of labelled orientations.
