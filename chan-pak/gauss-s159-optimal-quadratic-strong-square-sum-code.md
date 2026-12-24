# S159: an optimal quadratic-size strong square-sum code

Source: [S159](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S159.md). The eight notes cover positive path-cover transfer, square-sum heaps, automatic banks, odd-cycle interpolation, parity codes, interval transfer, Lagrange skeletons and determinant gas. We extend the strong square-sum encoding in heaps/NOTE.md from quartic in digit length to quadratic, with an information-theoretic optimality bound for the entire multiplicative interval-chain grammar. S165 later gets quadratic size with unconstrained guard returns, explicitly losing square-sum reversal geometry; here both constraints hold simultaneously.

## Two-step triangular return

Write T_n=n(n+1)/2. Start at u=T_n, and select any positive odd p. The next two square roots are n+(p+1)/2 and n+p+(p+1)/2. Define successive endpoints via v=q²−u. The first endpoint is
T_(n+p)−(p²−1)/4,
and the second is exactly T_(n+2p). Both are strictly increasing. Indeed
q²−T_n−T_(n+p)=(1−p²)/4.
The two successive gaps are
d1=p n+(p+1)²/4,
d2=p n+(7p²+2p−1)/4.
So the two attachment exponents (interior lengths d_i−1) are:
p=1: n,n+1;
p=5: 5n+8,5n+45.
The p5 downward excursion off the triangular line is exactly 6, paid back on the next step. This makes the square-sum anchor independent of the bit, rather than letting every bit cause extra expansion.

## Literal equal-size binary compiler

Start with the triangle on [1,3] with 3→1 as only backward edge. Extend along triangular labels T_i, i=2,...,12, reversing T_(i+1)→T_i for i=2,...,11. This is a fixed 78-vertex strong core with count C=3∏_(i=2)^11(1+2^i)=175839325399521444375. Every reversed edge joins labels summing to a square.

At bit j=0,1,... let n=12+12j. Choose the order of two two-step returns:
bit0: p=1 then p=5;
bit1: p=5 then p=1.
Both end at T_(n+12), and use exactly four backward edges. For either choice, add successive intervals with all forward arcs except the extreme reversed edge linking the new right endpoint to the old endpoint. The S158 contiguous-attachment lemma applies: the previous endpoint has exactly one backward outgoing edge, and deleting it leaves no Hamilton path ending at that backward target, because a new top-range interior vertex cannot be followed by an old vertex. This holds initially on the triangle and is maintained after every extension; all gaps exceed one. Each interval contributes a factor 1+2^k, k=d−1. Each new directed cycle shares the previous endpoint with the strong core. Thus the entire graph is strong, not a concatenation of SCCs.

Explicit exponent sets per block:
```
bit0: n, n+1, 5n+18, 5n+55
bit1: 5n+8, 5n+45, n+10, n+11
```
The low-slope exponents have residues 0,1,10,11 modulo12; the high-slope exponents have residues 8,9,6,7 (in some order). Within the first class, consecutive blocks have disjoint twelve-slot banks. Within the second, the offsets 8,18,45,55 are distinct modulo60, so no cross-block collision. Core exponents 2..11 do not overlap any data exponents. All data exponents are therefore globally distinct, *even though their chronological order is not increasing*.

For a word w of length m the exact count is C times the product of its four factors per bit. From H/C, repeatedly calculate v2(product−1), divide by that factor and repeat. Distinct exponents ensure this recovers the full set regardless of order. The exponents 0 or 10 modulo12 in each low-slope block identify the actual bit and the number of blocks. The empty word has H=C. Thus every finite binary word is injectively encoded into an actual strong tournament on exactly T_(12+12m) vertices, whose backward edges all have square sum. Applying the input to the canonical Zeckendorf word gives N→H_N with O((log(N+2))²) vertices, and arbitrary binary words are also encoded. It is not an exact spectrum coverage theorem.

## Sharp asymptotic cost in this grammar

Any construction from a fixed core by the S158 shared-endpoint multiplicative interval attachment, allowing any positive gap parameters and repeated factors, has H=C∏(1+2^k_i), order core+Σ(k_i+1). Hence for order<=V, the number of distinct H is at most Σ_(s<=V) p(s), p ordinary integer partitions. This is a bound on counts, not graphs; arbitrary permutations of gap choices cannot create more scalar receipts. For t>0,
Σ_(s<=V)p(s) ≤ exp(tV) ∏_(k>=1)(1−exp(−tk))^(−1)
≤ exp(tV+π²/(6t)),
since log product = Σ_(r>=1) 1/[r(exp(tr)−1)] ≤ Σ1/(tr²). Choose t=π/sqrt(6V). Thus 2^m distinct word receipts require V≥3(log 2)² m²/(2π²). This proves a genuine Ω(m²) lower bound without assuming distinct exponents or square sums. Our literal square-sum code gives Θ(m²) uniform order, asymptotically optimal within the entire fixed-core multiplicative attachment grammar. The constant is not claimed sharp; general tournaments need not obey this bound.

## Exact dyadic prefix metric

For two equal-length distinct words let j be the first differing bit. After canceling common factors (including C), the smallest differing exponent is exactly n_j=12+12j. Every later block's factors are at greater exponent; the low lane of the other variant starts at n_j+10. Consequently v2(H_w−H_w′)=12+12j. This is true also for two distinct infinite bit streams by convergence of the 2-adic product. The infinite binary address image is a Cantor set of dimension exactly 1/12: 2^m depth-m cylinders of diameter 2^(-12-12m), and the fair Bernoulli measure proves the matching lower bound. Restricting to no-adjacent-1 Zeckendorf addresses gives dimension log2(phi)/12 using the Fibonacci-word cylinder counts and Parry measure, as in S165. All finite counts come from strong tournaments; infinite limits are not assigned graph path counts.

## Controls and related work
Exact arithmetic replay of all 2,047 words through length10: 73,736 successive gap/square/anchor checks; all full BigInt products decoded uniquely (up to 8,728 bits). At length10 the common order is T132=8778. These are formula/decoder controls, not giant-order subset enumeration. The all-size graph count follows from the published S158 attachment lemma. Three archive roots: S158 contiguous square-sum code, S165 guarded strong code and 2-adic distance, S125 Chung–Graham numeration origin32. KPS S232's fixed-packing quotient shows why a scalar multiplicative invariant forgets physical ordering; here congruence-tagged exponents restore each ordered word. The p5 triangular residual of six also gives the exact finite geometric correction connecting the square and triangular axes.
