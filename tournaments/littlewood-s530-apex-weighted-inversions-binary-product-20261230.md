# One-apex Hamilton counts: weighted inversion law, exact extremizers and binary product limit

Transfer 1816, reconciled index 1552, [Oracle S530](https://github.com/eliottcassidy2000/math/commit/2c05551773e1cd6dfa654bccf490582c2e858465). The archived source-sink flip is the first nontrivial term of an exact weighted-inversion law for every tournament with one specified transitive deletion.

## 1. Exact positional polynomial

Delete marked apex 0; order the remaining m vertices 1,...,m transitively (i->j for i<j). Let F={i:i->0}, N={i:0->i}, and f_i=1 for i in F. Let H(z) count directed Hamilton paths weighted by z^(number of vertices before 0). Then

H(z) = 1[1 in N] + z^m 1[m in F]
       + sum_{i in F, i+1 in N} z^i
       + sum_{j<i, j in N, i in F} z^j (1+z)^(i-j-1).

Proof: a Hamilton path is forced increasing in each of its two blocks separated by 0, so it corresponds to a subset S before 0. Empty/all S give the endpoint terms. Otherwise i=max S must lie in F, j=min complement in N. If i<j then all of 1,...,i are before, i+1,...,m after and j=i+1. If j<i, all <j are before 0, all >i are after, i is before and j is after. Each middle vertex between j and i is freely assigned. The mandatory before count is j, yielding the binomial factor.

At z=1 the first three terms are 1+# adjacent NF (since #NF-#FN=last f-first f). Therefore

    H=1+sum_{j<i, j in N, i in F} w(i-j),
    w(1)=2, w(d)=2^(d-1) for d>=2.

This is a weighted binary inversion law; it counts actual paths, not merely their possible supports.

## 2. Exact extremizers and sharp source-sink jump

Fix k=|F|. An adjacent FN->NF swap strictly increases H: it creates a new inversion of weight 2 and every previously existing inversion incident to either swapped entry has its distance weakly increased. The remaining inversions are unchanged. Since w is nondecreasing, strictness follows. Sorting by these swaps shows that the unique word minimizing H is F^k N^(m-k), with H=1 (apex relocated in a transitive order). The unique maximizing word is N^(m-k) F^k. For 0<k<m its value is

    2+(2^k-1)(2^(m-k)-1) = 2^m -2^k-2^(m-k)+3.

Indeed the positive-distance weight 2^(d-1) sums as a product of two geometric series, and the unique adjacent NF contributes one extra. At k=0 or m the value is 1. Across all k the maximum occurs at the balanced floor/ceiling m/2. For a single reversed arc k=1 incident to the original source, the last vertex is the unique maximizing choice, with H=1+2^(m-1)=1+2^(n-2). This is precisely the source-sink jump. The proof is stronger than that one flip, but makes no statement about arbitrary tournaments with no transitive deletion.

The board is strongly connected iff 1 in N and m in F: these conditions give the boundary Hamilton cycle 0,1,...,m,0, and without either one endpoint is source or sink. This Hamilton cycle is unique, since removing apex leaves a directed path on a transitive order. More generally if the first N is l and last F is r with l<r, the whole strong block is apex plus [l,r]; earlier and later vertices are ordered singleton SCCs. If either shore is empty or l>r the board is transitive.

## 3. Binary product limit and exact means

For m>=2, sum_{1<=j<i<=m} w(i-j)=2^m-2 (sum ordinary geometric weights, then add the m-1 adjacent extras). Hence for independent fair f_i,

    E[H]=2^(m-2)+1/2.

Uniformly among words with fixed weight k,

    E[H | k]=1+(2^m-2)k(m-k)/(m(m-1)).

Define the two oppositely read binary numbers

    U_m = sum_{j=1}^m (1-f_j)2^(-j),
    V_m = sum_{i=1}^m f_i 2^(i-m-1).

Then uniformly over all words,

    H/2^m = U_m V_m + O(m 2^(-m)).

The product expands the same 2^(i-j-1-m) coefficients as the weighted inversions, but includes i<j terms, whose total is bounded by m 2^(-m-1); i=j terms vanish. The extra adjacent contributions and constant are bounded by m2^(-m). Thus the product reads the leading Hamilton count outright, without path enumeration.

For random independent fair digits the first L bits of U_m and V_m are independent for m>=2L, because they use opposite ends of the word. Their discarded tails are <=2^(-L); hence as m->infinity the two numbers converge jointly to independent uniform [0,1] variables U,V. Consequently H/2^m converges in law to UV, with distribution function x(1-log x) on 0<x<=1, mean 1/4 and variance 1/9-1/16=7/144. Boundedness also ensures convergence of moments. For a uniform fixed-weight word k/m->p in (0,1), the finite opposite-end bits converge by sampling without replacement to independent Bernoulli(p) bits. Thus the limiting product instead uses independent biased binary expansions with respective digit parameters 1-p and p. This retains a genuine discrete-to-continuous binary encoding and does not assume an exact independent finite-m factorization.

## 4. Correct observer-gap guard

The source's marked gap is the one containing the observer, not necessarily the largest. For 5 total sites, speeds {21,22,23,79} at t=1/100 are all >1/5 away from the observer, yet its bracketing gap has width .42 while the gap between .23 and .79 is .56. If a runner coincides with observer, safety fails; skipping zero in the nearest-forward minimum (as the source scan did) may falsely declare safety (speeds {1,2,3} at t=1/2). The correct marked clearance uses minimum of all distances including zero. At the tight regular polygon, removal of observer combines its two incident gaps, making the bracketing gap width 2/n, not 1/n.

## Replay and connections

Exhaustive exact path-DP comparison of 508 apex words with m=2,...,8 agrees with the weighted-inversion formula. The proofs above are all-order.

- [Rim one-bit extension](https://github.com/eliottcassidy2000/proven-conjectures/commit/bdcef802d41a7ffebad0e1d6a43993a3f018acf3) explains the apex as the omitted perimeter generator, not a cut.
- [Named opposite blocker denominator](https://github.com/eliottcassidy2000/proven-conjectures/commit/9e61226a0c8f715a702d88895b1a6f0cd8875e86) explains why observer clearance is two-sided, not a scalar maximum gap.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871) is the named before/after partition; [parity-split resonance](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) suggests the two opposite binary reads.
- The user's binary tournament tilings and score-to-symmetry program now have an exact law where the two-sided binary observer recovers the leading Hamilton count, plus an explicit remainder. No general Chan–Pak, Hamilton extremum, or LRC solution is claimed.
