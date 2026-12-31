# S9 staircase evacuation audit and the exact one-layer repair law

Historical source: [kind-pasteur S9](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84), actual tex-deep-analysis.md read. Issue 2 is worse than an incorrect classical citation: the claimed 2^(m²) fixed-tableau count is false. Below is the corrected count and a sharp new boundary-layer enumeration. The external result used is [Stanley, Promotion and Evacuation, Theorem 3.1 and Lemma 3.2](https://math.mit.edu/~rstan/papers/evac.pdf), giving the bijection between self-evacuating linear extensions and domino linear extensions (Stembridge and van Leeuwen for tableaux).

## Fixing the staircase statement

Let δ_l=(l,l-1,...,1). It has no removable rim domino: consecutive row differences are one, and the lengths are distinct. A standard domino tableau is a chain of rim-domino removals to the empty partition (even size) or to a singleton (odd size). Thus the fixed-evacuation count is zero for l≥2, one for l=1 or 0. Alternatively, all hooks are odd and the q-hook major index polynomial vanishes at q=-1 if the number of cells is≥2. In the archived chart l=n-2=2m-1. For n=5, δ_3 has 16 ordinary standard tableaux and ZERO self-evacuating ones, not 16. The ordinary hook count happens to be the misleading number at this first nontrivial rung.

## Sharp physical repair

Adjoin any subset of the L=l+1 cells of the next outer antidiagonal to δ_l. Every subset remains a Young diagram: row i (1≤i≤L) has length L-i+ε_i, ε_i∈{0,1}. Set b=r=sum ε_i, a=L-r, k=ceil(l/2). Define checkerboard imbalance D as number of + cells minus − cells, with (1,1) positive. For this family D=(-1)^(l+1)(k-r).

A removable domino preserves D. Conversely every partition other than a staircase has a removable rim domino: either some row exceeds the next row by at least two (horizontal domino), or a block of equal positive lengths has at least two rows (remove the last two terminal cells vertically). Repeated removal reaches a staircase; the signed imbalance of a staircase uniquely identifies it, including D=0 for the empty shape and D=1 for the singleton. Hence a domino deletion chain to the required terminal shape exists exactly when D∈{0,1}.

Consequently ALL subsets of size r work iff r=k or r=k-1 for odd l, and iff r=k or r=k+1 for even l. In particular the minimum number of appended boundary cells is floor(l/2) for odd l and l/2 for even l, i.e. floor(l/2). For odd n≥5 this is (n-3)/2. The physical positions of the appended cells do not matter for existence, though they change the number of chains. Precisely binom(L,r) working charts in either allowed size.

## The exact aggregate number of fixed tableaux

For either working r, sum the number of self-evacuating standard tableaux over all binom(L,r) charts with r appended cells. The result is

2^(ab) f^(b^a),

where f^(b^a)=(ab)!/prod_(i=0..a-1,j=0..b-1)(a+b-i-j-1) counts standard tableaux of the a-row b-column rectangle. Empty rectangle convention is 1. For nonworking r the sum is zero. This is not a count of tournament tilings.

Proof. The length-L beta numbers of the chart are 2(L-i)+ε_i. In the two-runner abacus there is one bead at either 2j or 2j+1 for each j=0,...,L-1. Runner 0 has a beads, runner 1 has b beads. A rim-domino removal is exactly moving a beta bead down by 2 into a vacant position (horizontal or vertical according to occupancy of the intervening site). This follows directly by re-sorting the beta numbers and subtracting the row offsets; an empty intervening position shortens one row by two, an occupied one shortens two equal rows by one. Thus each runner independently executes an ordinary box-deletion chain of its quotient partition. Denote those partitions α and β. Their sizes add to ab by summing bead heights above packed positions, and the number of interleavings is binom(ab,|α|). For a working chart the packed terminal core is empty or one cell, so its fixed count is binom(ab,|α|) f^α f^β.

As the r marks vary, α ranges exactly over partitions inside an a×b rectangle. In binary-word order, each row length of α counts 1 marks preceding the corresponding 0 mark, starting from the high end for rows (equivalently ones at smaller j). The complementary counts of 0 marks preceding each 1 give the other runner partition β. Thus β is the transpose of the rotated complement of α in the rectangle. Transposing preserves standard-tableau counts; rotating the complement and reversing its labels gives a bijection of standard skew tableaux with ordinary tableaux of the rotated complement. For every fixed s, partition the standard tableaux of the rectangle by the shape of their first s cells. This proves sum_(|α|=s) f^α f^β=f^(b^a). Multiply by binom(ab,s), then sum over s=0..ab to obtain the formula.

Example l=3: r=1 gives a=3,b=1 and total 8 over four diagrams; r=2 gives a=b=2 and total 32 over six diagrams. l=4 gives total 320 at both r=2 and r=3. For even l the two allowed choices exchange a,b, hence equal totals. For odd l the adjacent balanced rectangle changes: no generic equality of totals.

## Exact replay

For l=1..11 enumerated all 8,188 outer subsets. Recursive domino counting on partitions used 742,898 memoized nonterminal shapes. For each diagram sum recursion over horizontal removals at row gaps≥2 and vertical removals at the bottom pair of a repeated-length block; base empty/singleton 1. Checked nonzero iff D∈{0,1} for all 8,188, and all 22 nonzero aggregate formulas against exact integer hook counts. A separate literal evacuation replay over all 28 charts l≤3 enumerated 2,095 ordinary standard tableaux by successive order ideals, and applied the decreasing-length products of adjacent incomparable-entry swaps. Found exactly 51 fixed in total, agreeing at each chart on nonzero existence and aggregate total (3+8+40). The cited theorem justifies the all-order identification, not these finite tests.

## Archive transfer and connection

The [binary pin-grid staircase](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84), [named cyclic seam](https://github.com/eliottcassidy2000/math/commit/235ae273aadcd7837f231128cff5c9d708a389f0), and [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe) distinguish the physical appendages from their aggregate. The peer's [rank-r common endpoint frame](https://github.com/eliottcassidy2000/each-problem/commit/990a0bc612f03911d8ba4a180087b92dfdfe11ad) also has two independent registers that become a scalar only after a complete product; here the half-size tableau shapes must be kept separately until the rectangular split sum. The archived DR mod-4 issue is not repaired by the tableau result; the correct cyclic-triangle count for any regular tournament is n(n²-1)/24 (subtract transitive triples by their unique source). OCF gives mod 4 from ALL odd cycles, not triangles alone. No unrestricted Chan–Pak result.
