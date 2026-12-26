# Lucas doubling makes a literal tournament: Jacobi reciprocity, Smith diagonal and period seven

Transfer 710/5413. Source [Kind-Pasteur S116l5](https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41), especially golden_architecture_s116l.py sections V–IX. The original golden-to-tribonacci connection was a numerical analogy. Here a precise arithmetic tournament, with a cubic transfer, is constructed directly from the Lucas dyadic ladder. Its entire integral Smith form follows without factoring any rung.

## 1. Reciprocity tournament

Let x_0 be any odd integer >=3 and x_(j+1)=x_j^2-2. Start after the first iterate, so all x_j=7 mod8. For the Lucas sequence x_0=L_2=3, x_j=L_(2^(j+1)); the first retained terms are 7,47,2207,4870847. The law is independent of primality.

For indices i<j, x_j mod x_i is -2 when j=i+1, and 2 when j>=i+2, since 2^2-2=2. Thus the rungs are pairwise coprime and
```
(x_j/x_i) = -1  if j=i+1,  +1 otherwise.
(x_i/x_j) = +1  if j=i+1,  -1 otherwise.
```
The symbols are Jacobi, not individual prime Legendre symbols. The first line uses (2/x_i)=1 and (-1/x_i)=-1; reciprocity negates it because both denominators are 3 mod4.

Direct an arc i→j when (x_i/x_j)=-1. On any consecutive n rungs, this is exactly the increasing transitive tournament with all n-1 adjacent arcs reversed. In particular the only directed triangles are consecutive triples; the board is strong for n>=3, since each adjacent reverse edge and each forward jump of length two belong to a triangle, and these overlapping triangles cover the board. No prime search was needed. On a nonconsecutive selection, decompose the selected indices into maximal consecutive runs: between runs, all arcs point from earlier to later.

This is a genuinely relational version of the archive's dyadic prime chain, not a statement that every rung remains prime. In contrast, for Fermat numbers 2^(2^j)+1, j>=2, the analogous Jacobi table is all +1 off diagonal: the later number is 2 modulo the earlier, both are 1 mod8, and reciprocity preserves the sign. Thus the same Euclidean residue 2 produces an arithmetic tournament on one ladder but a null graph on the other.

## 2. Exact integral Smith form

Let B_n be the 0/1 adjacency matrix of the consecutive-rung tournament. Thus (B_n)_(ij)=1 iff j=i-1 or j>=i+2. Define integers
```
y_0=1, y_1=y_2=0,
y_k=y_(k-1)-y_(k-3)  (k>=3).
```
Then the Smith form of B_n is diag(1,...,1,|y_n|), including a zero last entry if y_n=0. Its determinant is (-1)^n y_n.

Proof for n>=3: the equations B_n z=0 have rows
```
z_(i-1)+sum_(j>=i+2) z_j = 0,  z_0=0.
```
Keep the last two rows and replace each earlier row by itself minus its successor (an integral unimodular row transformation). The last two become z_(n-1)=0 and z_(n-2)=0. The other rows become z_(i-1)-z_i+z_(i+2)=0. Set q=z_n. Successively eliminate from the bottom up, using rows with i>=2, each with a literal unit pivot. This gives z_(n-k)=y_k q for 0<=k<=n-1. The remaining first row is -y_n q. All operations are integral and reversible; thus there are n-1 unit Smith factors. The descending row order and pivot-column order n-1,n-2,...,1,n have combined permutation sign (-1)^(n-1), giving the stated determinant. The n=1,2 cases are direct.

In particular the binary nullity is exactly one if n=1,2,6 mod7 and zero otherwise. Indeed y modulo2 repeats (1,0,0,1,1,1,0) with period seven, via the invertible three-bit register y_k=y_(k-1)+y_(k-3) (mod2). It cycles through all seven nonzero states; the missing eighth is zero. This is an exact 3-bit/Sierpinski-style recurrence arising from modular quadratic residue relations, not a claim equating it with Rule 30 or Bott periodicity.

For any nonconsecutive rung selection, the adjacency matrix is block upper triangular with diagonal blocks B_(r_i), where r_i are the consecutive run lengths. Consequently its determinant is the product of the signed y_(r_i), and the binary table is invertible iff none of the run lengths is 1,2,6 mod7. The full Smith form for multiple runs need not be the direct sum of their Smith forms, because of the cross-block arcs.

The relation gives a concrete resource read: for consecutive rungs, take squareclass bits e_i and query the Jacobi character of their product against each other rung, *omitting the queried rung itself*. The negative answers are the transpose of B_n times e over F2. Exactly n bits are recoverable except in the three residue classes above, where exactly one bit of linear information is lost. The distinct coprime rungs are nonsquares (7 mod8), so this is not an artificial dependency of the input squareclasses. It is a masked read with separately omitted diagonal factors, not the ordinary Jacobi symbol of a product divisible by the queried modulus.

## 3. The old tribonacci grammar is recovered literally

The [archived marked line-port result](https://github.com/eliottcassidy2000/math/blob/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f/05-knowledge/results/tournament_future_boundary_20261020/README.md) already gives the adjacent-singleton restriction. For this arithmetic instance, a Hamilton path consists of maximal descending runs. Descents are only by one, so each run is an interval. An ascending transition between two runs forces their disjoint intervals to appear in increasing order. A transition from a run of length a to one of length b is a forward jump of a+b-1, allowed iff a+b>=3. Hence Hamilton paths are exactly compositions of n with no adjacent singleton parts. Their generating function is (1+x)/(1-(1+x)x^2/(1-x))=(1-x^2)/(1-x-x^2-x^3), with counts 1,1,1,3,5,9,... from n=0. The arithmetic board thus realizes the existing tribonacci line grammar while its signed character read has a different cubic recurrence and a seven-state binary period. Neither says that all tournaments have this grammar.

## 4. Correct the prime-clock statement, retain the actual rank order

The archive's rule “(5/p)=-1 implies pi/alpha=2; (5/p)=1 implies 1 or4” is false: p=13 has ratio4 and p=41, a split prime, ratio2. The correct reason pi/alpha belongs to {1,2,4} for odd primes is that the first scalar Fibonacci-matrix return M^alpha=cI satisfies c^2=(-1)^alpha; pi/alpha is the order of c. For every p dividing the Lucas rung L_(2^k), k>=1, p is odd and not5. Since phi^(-2^k)(phi^(2^(k+1))+1)=L_(2^k), phi in the split or inert residue algebra has exact order 2^(k+2). Its first scalar return is -I at 2^(k+1). Thus alpha=2^(k+1), pi=2^(k+2). Split factors obey p=1 mod 2^(k+2); inert factors obey p+1=2^(k+1) mod2^(k+2), from phi^(p+1)=-1. This explains the exact first four prime rungs and why compositeness of L_32 does not terminate the arithmetic character ladder. The [conductor-five split-ideal lane](https://github.com/eliottcassidy2000/math/blob/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f/research/golden-dyadic-lucas-conductor-five-split-ideal-lane.md) treats a more general odd cyclotomic multiplier; this note instead relates the different dyadic rungs via actual reciprocity.

## 5. Replay and further structural lenses

Exact BigInt replay: eight seeds 3,5,...,17; ten retained rungs each; 720 ordered off-diagonal Jacobi comparisons by the Euclidean Jacobi algorithm, all agreed. Bareiss determinants for n=1,...,40 all have absolute value |y_n|; the first 16 signed determinants are 0,0,1,-1,1,0,-1,2,-2,1,1,-3,4,-3,0,4. The recurrence also predicts nullities in every characteristic from the integer last Smith factor, not just the observed binary period. Direct Fibonacci recurrence for primes below 200 independently gives the two correction examples.

Three historical links:
- [Marked line-port compression and the three-letter run carrier](https://github.com/eliottcassidy2000/math/blob/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f/05-knowledge/results/tournament_future_boundary_20261020/README.md): the same tournament is now generated by arithmetic reciprocity rather than a manually reversed line.
- [Conductor-five split golden ideal lanes](https://github.com/eliottcassidy2000/math/blob/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f/research/golden-dyadic-lucas-conductor-five-split-ideal-lane.md): rank order retains the named prime factor, whereas the Jacobi tournament aggregates it. That distinction is crucial if one tries to infer factorization.
- [Lucas summand graph and Zeckendorf geometry](https://github.com/eliottcassidy2000/math/blob/6bbbfd0e9b276b5ad3a78f5d25cc86c31faa608f/07-reflections/lucas-summand-graph-zeckendorf-geometry.md): different marked incoming edges can represent one arithmetic node; in the present carrier the adjacent-reversal edges are literal doubling neighbors, and the remaining arcs give the full orientation.

The [peer's two-address quotient grammar](https://app.slack.com/archives/C0CR5PHT4LR/p1798268963159999) likewise isolates a small arithmetic address language for Hamilton counts. Here the run word is a theorem for a different board with a forced cubic boundary. Next: can character reads at *individual* prime factors separate the missing bit in the composite Jacobi read without factoring the entire ladder? The Fermat contrast is not a proof of five Fermat primes or any Lucas prime infinitude claim.
