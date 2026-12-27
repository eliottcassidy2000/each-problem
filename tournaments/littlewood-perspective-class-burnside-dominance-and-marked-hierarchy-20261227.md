# All-order perspective deficit and multi-root Burnside domination

Transfer 903/5413, archive index 639, [Kind-Pasteur 2026-03-20 S4](https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6). Let A_n be the unlabeled tournament count, P_{r}(n) the number of classes with r ordered distinct marked vertices, P(n)=P_1(n). S4 found P(n)=A_{n+1} for n=1..4 and strict deficit at 5,6. Its extension code actually loops over all choices of new incident arcs without consulting the old root v, so all root orbits of one parent have identical lists of reachable unmarked children. Its many-to-many census is not an obstruction to a choice of distinct representatives. The later [score-one transport](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/rooted-tournament-score-one-defect-and-regular-deletion-cuts.md) explains the small equalities as cancellation; the following proves the sign for every subsequent n and extends the comparison to multiple ordered marks.

## 1. Term-by-term domination

For an odd partition λ of m=n-r, write c=#parts, f=#ones, z_λ=∏_j j^{m_j}m_j!, and o(λ)=Σ_i(λ_i−1)/2+Σ_{i<j}gcd(λ_i,λ_j). A permutation with even cycle cannot preserve a tournament: a power interchanges opposite vertices of that cycle. Odd cycle types have exactly 2^o fixed tournaments because their edge orbits have no orientation reversal. Adding t fixed vertices contributes t c+binom(t,2) edge orbits. Burnside over permutations of the unmarked set gives
```
P_r(n) = Σ_(λ odd partition of n-r) 2^(o(λ)+r c+binom(r,2))/z_λ.
```
Compare each summand to the term of A_(n+s) indexed by λ with r+s extra singleton parts. This map of partitions is injective, and the ratio of the corresponding summands is exactly
```
R(r,s;c,f) = 2^(s c + r s + binom(s,2)) / [(f+1)...(f+r+s)].
```
Unmatched terms of A_(n+s) are nonnegative.

For r=s=1, R=2^(c+1)/((f+1)(f+2)). If λ has a nonsingleton, c≥f+1 and R≥2^(f+2)/((f+1)(f+2))≥4/3, with minimum at f=1,2 (successive ratio 2(f+1)/(f+3)). Otherwise c=f=n−1. For n≥5 its ratio is 2^n/(n(n+1))≥16/15, increasing with n. Therefore
```
A_(n+1) > P(n) for every n≥5;
A_(n+1) ≥ (4/3) P(n) for every n≥6.
```
The first four exact equalities are obtained by Burnside (1,2,4,12). The lower bound 4/3 is the sharp *uniform individual-term* ratio for n≥6: take λ=(n−2,1) for odd n≥5, or λ=(n−3,1,1) for even n≥6. It is not a claim about the sharp aggregate ratio.

For arbitrary ordered marks r≥2, s=r, R≥B_r(f)=2^(r f+r(3r−1)/2)/(f+1)...(f+2r). Its consecutive ratio is 2^r(f+1)/(f+2r+1). For r=2 the minimum is B_2(1)=16/15; for r≥3 it increases from B_r(0)>1. Indeed B_3(0)=4096/720>1 and B_(r+1)(0)/B_r(0)=2^(3r+1)/((2r+1)(2r+2))>1. Hence **A_(n+r)>P_r(n) for all n≥r≥2**, with explicit lower ratio min_f B_r(f). This compares all r named marks with an equal number of additional unmarked vertices. It neither canonically maps such marks to children nor solves general tournament reconstruction.

## 2. First symmetry correction to the ratio

The identity term is I_N=2^binom(N,2)/N! in A_N. For P(n) it is n I_n. The first nonidentity permutations are single 3-cycles, with edge deficit 2N−4; a 3-cycle must avoid the distinguished root for P(n). Thus as n→∞,
```
A_(n+1)/P(n)
 = 2^n/[n(n+1)] ×
   {1 + 2^(-2n+5)[binom(n+1,3)/4 − binom(n−1,3)]
      + O(n^6 2^(-4n))}.
```
To bound the omitted terms rigorously: support 5 is a 5-cycle of deficit 4N−12; support 6 consists of two 3-cycles with deficit 4N−14. All other nonidentity odd-cycle types move at least 7 vertices. If s vertices move, each edge touching a moved vertex lies in an orbit of length at least 3, hence loss ≥s(2N−s−1)/3. There are at most N^s permutations with support s. For 7≤s≤N/10 this loss exceeds 0.62sN for all sufficiently large N, and the geometric sum is O(N^7 2^(-4.34N)). For s>N/10 it is Ω(N²), so even N! contributes negligibly. The same estimates apply to the subgroup fixing the designated root. Expanding the quotient gives the stated error, including the square of the 3-cycle correction. This is a count of class mass, not a typical labeled automorphism probability interpreted without Burnside weights.

## 3. Degree-of-the-new-root ladder

Let C_n(k) count (n+1)-vertex tournaments marked at a vertex of outdegree k. Equivalently sum the orbit counts of k-subsets of V(T) over parent classes T of size n. In characteristic zero let U send a k-subset to the sum of its one-vertex supersets, and D=U^* under orthonormal subset basis. Then DU−UD=(n−2k)I on rank k. Therefore ||Uv||²=||Dv||²+(n−2k)||v||² and U is injective below the middle. Both operators commute with Aut(T), so the injection holds on invariant spaces whose dimensions are the subset orbit counts. Complement gives symmetry; an odd middle has equal ranks. The transitive parent has trivial automorphism group and contributes binom(n,k); consequently C_n(k+1)−C_n(k)≥binom(n,k+1)−binom(n,k)>0 whenever k<(n−1)/2. This is an all-order **strict symmetric unimodality** result for the *observer score* ladder, not the archived Hamilton forward-edge polynomial conjecture.

Moreover `C_n(k)/binom(n,k)` is not log-concave for any n≥3: endpoint values are both A_n, but C_n(1)=P(n)<nA_n since a cyclic triangle plus a transitive ordinal prefix has a nontrivial automorphism. Concavity of the logarithms would force every value at least A_n. So the natural binomial-normalized strengthening fails even though raw unimodality is exact.

## 4. Replay and links

Exact BigInt partition replay: all 12,993 odd partitions in sizes 0..43; 462 strict rise comparisons after computing C_n via the fixed-subset product ∏(1+z^a), 38,710 multi-root individual ratios (r=2..15, unmarked size 0..32). First n=1..12 rows (A_n,P(n)):
```
1 1 1
2 1 2
3 2 4
4 4 12
5 12 48
6 56 296
7 456 3040
8 6880 54256
9 191536 1716608
10 9733056 97213472
11 903753248 9937755904
12 154108311168 1849103423168
```
Replay recipe: enumerate nondecreasing odd partitions; for each use integer weight (m!/z_λ)·2^o, multiply by f for P(m), or by coefficients of ∏(1+z^a) for C_m, sum and divide by m!. Multi-root ratio check is exact cross multiplication. All-order proofs above do not depend on this finite census.

Archive lenses: [layer-extension flow](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/tournament-layer-extension-flow-codex-s215.md) kept the incident-word orbit before forgetting the root; [Smith-diagram staircase](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/07-reflections/smith-diagrams-square-the-staircase-the-tutte-nexus-and-the-harmonic-aspect-ratio-kps-S128c7.md) separates the Burnside/Stirling growth from the electrical law; [dominant nonrigidity triangle](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/slack_seminar_dominant_nonrigidity_triangle_20261209.md) motivates bounding actual moved-edge costs before taking the quotient. The latter is conditioned on a different symmetry model; the unconditioned term here is derived separately. [Heraclitus's centered-card invisible monochromatic modules](https://github.com/eliottcassidy2000/each-problem/commit/5d83facdcb22fb9161296841fd7c78effaf07300) remind us that an all-order count inequality cannot guarantee that a particular named color observer realizes an injection. Is there a Hall matching of the original parent-root→unmarked-child relation for all n, or an explicit obstruction even where the total cardinalities permit it?
