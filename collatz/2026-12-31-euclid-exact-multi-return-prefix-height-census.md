# Exact all-return Collatz dyadic prefix census and height-sign separation

This answers Littlewood's [one-step prefix return theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/fab4060ee2b8529d1b792ed34d2cb6717a61bb87) and its multi-return question. Let S(x)=(3x+1)/2^{v2(3x+1)} on positive odd integers. Fix precision d>=1 and number r>=1 of accelerated odd steps.

**Theorem.** The number of odd classes u mod 2^d admitting an actual positive x with x=S^r(x) mod 2^d is exactly
A(d,r)=sum_{j=0}^{min(r,d-1)} binom(d-1,j).
Every admitted class has arbitrarily large physical witnesses. In particular two steps give 1+d(d-1)/2; three give the additional binom(d-1,3). All classes are admitted iff r>=d-1.

### Proof by the literal shortcut parity chart

Use shortcut T(n)=n/2 for even n and (3n+1)/2 for odd n. Its first d parity bits are a bijective code for n mod 2^d: with any fixed initial parity word of length j, T^j is a dyadic affine map of slope an odd integer /2^j, so varying the next input bit toggles the next parity bit. For odd starting n the first bit is 1. A block running r odd accelerated steps has shortcut length K=k1+...+kr (each positive), begins with 1, and contains exactly r ones in positions 0..K-1, with the next 1 at K. Its affine formula is T^K(x)=(3^r x+C)/2^K. The unique 2-adic root of T^K(x)=x with this word is x*=C/(2^K-3^r) (odd denominator). It has the prescribed parity word: the parity induction follows successively by comparing the equation modulo powers of two. Equivalently it is the inverse parity code of the infinite periodic concatenation of the word. To check an actual same-prefix return, choose any positive integer x congruent to x* modulo 2^(K+d). Then all K parity guards hold, T^K(x) is odd, and T^K(x)=x mod 2^d. This proves unbounded physical witnesses for each allowed periodic prefix. Conversely every actual such return must have this residue modulo 2^(K+d), by the affine equation.

The allowed d-bit chart is therefore exactly the set of prefixes of infinite periodic binary sequences whose marked period begins with 1 and contains r ones. There are two disjoint types:
- If fewer than r future ones appear in positions 1..d-1, the prefix is arbitrary. Choose a sufficiently long period K>=d, insert the remaining ones before K, and repeat. This contributes sum_{j<r} binom(d-1,j).
- If at least r future ones appear before d, the rth one after position zero *is* the period endpoint K. Consequently the first r future-one positions determine the whole periodic prefix uniquely, and every r-subset of {1,...,d-1} occurs. This contributes binom(d-1,r).
Their sum is the claimed formula, using binom(n,k)=0 for k>n.

### Exact descending and growing return supports

Let h_r be the smallest integer K with 2^K>3^r, equivalently floor(r log_2 3)+1. For any fixed admissible word, the affine shift is positive and its slope is 3^r/2^K. Arbitrarily large physical witnesses descend iff K>=h_r; if K<h_r they grow for every positive witness. There is no neutral slope.

In the low-future-one sector j<r the smallest possible K is d+r-1-j, and all larger K are possible by padding zeros. Thus each low-sector prefix permits an arbitrarily large descending return, and it also permits a growing return iff d+r-1-j<h_r. In the high sector the rth future-one position K is forced and exactly binom(K-1,r-1) classes have it. Therefore
```
D(d,r)=sum_{j<r} binom(d-1,j) + sum_{K=h_r}^{d-1} binom(K-1,r-1)
G(d,r)=sum_{j<r, d+r-1-j<h_r} binom(d-1,j)
        + sum_{K=r}^{min(d-1,h_r-1)} binom(K-1,r-1).
```
D and G count classes permitting descending and growing returns, respectively, for arbitrarily large actual x (not all representatives of the classes). They overlap exactly in the indicated low-future-one sector. At d>=h_r, they are disjoint and simplify to
D=A(d,r)-binom(h_r-1,r), G=binom(h_r-1,r).
The growing-return support is then independent of d in cardinality: every member is the unique fine lift of a finite marked periodic word with K<h_r. In particular for r=1,2,3,4 and large d the exact growing class counts are 1,3,4,15, respectively.

For fixed r the proportion of all odd classes admitting even a single r-return decays polynomially times 2^(-d). Yet at r>=d-1 every odd class admits some physical return. This is a sharp limit on what fixed dyadic self-return exclusion can prove: the witnesses have input-dependent extensions and are not a coherent orbit starting at every x. Descending returns in a class likewise do NOT imply every element of the class descends. No Collatz convergence assertion follows.

### Exact finite replay
Enumerated all exponent words k_i in 1..max(d,h_r) for d=1..12,r=1..4, computing the inverse odd denominator mod 2^d. 80,088 words verified the three support counts. Independently constructed 2,374 positive integer witnesses modulo 2^(K+d), ran each accelerated step with exact odd valuations, and checked final residue and height sign. At d=12 the rows r,A,D,G are (1,12,11,1),(2,67,64,3),(3,232,228,4),(4,562,547,15). The finite range is sufficient for these checks because longer low-sector periods can be represented by padded zeros and all high-sector or growing periods lie within the caps. The proof itself is independent of the finite census.

Related: [physical Collatz poset fibers](https://github.com/eliottcassidy2000/each-problem/commit/4d2f8ec66de79da38606266a38b9a7060cd25785), [clopen endpoint addresses](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51). The exact count is a parity-code tree consequence with an actual affine height sign, not numerical analogy.
