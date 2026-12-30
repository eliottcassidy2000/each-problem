# All double-determinant tournaments: unlabelled, self-converse, stabilizers, and repair orbits

30 December 2026. Extends the finite-order Cayley subfamily to every tournament with det(I+S)=2^n, using the independently checked four-fiber classification in [the joint theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/18725bd70aa436df76e15f6d4e3f432706ac641e). The finite exceptional cases agree with [the signed census](https://github.com/eliottcassidy2000/each-problem/commit/b0763242c78c24ad983965a8d06249ba3a5bae0a). Not a formula for all A000568.

## 1. Correct carrier including four distinct lengths

Use the fixed conference matrix
C=[[0,1,1,1],[-1,0,1,-1],[-1,-1,0,1],[-1,1,-1,0]].
A presentation consists of FOUR ORDERED positive lengths l_i and one sign-word of length l_i per fiber. Interpret as switched transitive blowup of C. The fibers are intrinsic by the switch-twin path criterion proved in the joint theorem. Any isomorphism induces a signed core permutation, preserving internal order; the ratio of sign words at mapped vertices is constant within a fiber, because compare each cross-fiber arc to a fixed outside vertex. Within a fiber, the constant sign cancels in the internal edge comparison, forcing the order-preserving map. The same argument gives order reversal for converse.

There are two lifts (global sign ±) of each permutation in S4, taking C to C for even permutations, and to -C for odd. This is checked by the explicit matrix below and the finite cycle-product table. In particular it is essential not to fix one sorted length vector when all four lengths are distinct: A4 has two orbits on the 24 assignments. They are exchanged by converse. For each other multiset, a transposition of equal lengths lets the A4 orbit reach every assignment.

Define the group G+ (24 lifts) and coset G- (24 lifts). If (pi,epsilon) acts positively, it transports a word to its permuted fiber multiplied by epsilon_i; negatively it also reverses the word. Over all ordered compositions the group G+ acts on presentations, and actual isomorphism classes are exactly its orbits.

Signed cycle table (cycle length, sign product; multiplicity):
positive
  identity all +:                 1
  identity all -:                 1
  3-cycle +, singleton +:          8
  3-cycle -, singleton -:          8
  two transpositions both -:       6
negative
  transposition +, singleton +,-: 12
  4-cycle -:                      12.
The table can be checked with 384 pairs of a permutation and four signs: accept positive or negative only when epsilon_i epsilon_j C[pi(i),pi(j)] = +/- C[i,j] for all i<j. It accounts for exactly 48 pairs and is a complete finite certificate. In each transposition type the two fixed singleton signs are opposite and the two lifts exchange them.

A cycle of length k on fibers of common length l has positive fixed-word count 2^l if cycle sign product +, zero otherwise. For negative action, if k even the same statement holds (reversal cancels); for k odd it is 2^ceil(l/2) if cycle product +, 2^floor(l/2) if product - and l even, zero if product - and l odd. Thus the table proves the formula below. Number of self-converse G+ orbits equals sum of fixed counts over negative coset divided by 24: if a G+ orbit is fixed by converse, each element has exactly |stabilizer| negative maps fixing it, hence contributes 24 in total; other orbits contribute zero.

## 2. Exact total census for the entire determinant stratum

Let I(n) be the number of isomorphism classes and SC(n) the number self-converse, for n>=4 in this stratum. Then

 I(n) = [2^n binom(n-1,3) + 8 sum_{1<=l<=floor((n-1)/3)} 2^(n-2l)] /24.

Indeed the identity lift fixes all word banks and ordered positive compositions. Each of eight positive 3-cycle lifts fixes only lengths (l,l,l,m) with 3l+m=n, and then fixes 2^(l+m)=2^(n-2l) words. Every other positive nonidentity lift fixes none.

The negative transposition term gives, writing the two swapped lengths a, the two fixed b,c with c having the negative palindrome sign,

 SC(n) = (1/2) sum_{a,b,c>=1; 2a+b+c=n; c even} 2^(a+ceil(b/2)+c/2).

The other negative lift simply exchanges b,c. Four-cycles fix none. If n=2m, b,c even; writing b=2B,c=2C gives a+B+C=m with all positive, and every summand equals 2^m. If n=2m+1, b=2B+1 and c=2C, a,C>=1 and B>=0, every summand equals 2^(m+1). Therefore

 SC(2m) = 2^(m-1) binom(m-1,2),
 SC(2m+1) = 2^m binom(m,2).

The number of converse-merged classes is (I+SC)/2. First values (n,I,SC):
 (4,2,0),(5,8,4),(6,32,4),(7,120,24),(8,400,24),(9,1248,96),(10,3696,96),(11,10464,320),(12,28608,320).

## 3. Formula within any unordered length multiset

Let M=prod_r m_r!, where m_r is the multiplicity of length r. Then

 I(l_1,...,l_4) = [2^n + 2 sum_{triples of equal lengths l} 2^(n-2l)]/M.
 SC(l_1,...,l_4) = [sum_{pairs of equal lengths a} 2^a (1_{c even}2^(ceil(b/2)+c/2) + 1_{b even}2^(ceil(c/2)+b/2))]/M,

where b,c are the complementary fixed lengths. This uses all 24/M ordered assignments and the same fixed-count table. For all four distinct, M=1, so I=2^n (two orientation sectors each of size 2^(n-1)) and SC=0. If there is a repeated length, M equals the size of the length-preserving positive signed group; the same formula may be computed on one sorted assignment.

Examples:
* uniform (l,l,l,l): I=[2^(4l)+8*2^(2l)]/24, SC=[l even]2^(2l-1).
* mixed (a,a,2a,4a): I=2^(8a-1), SC=2^(4a).
* (l,l,m,m), l!=m: SC=2^(l+m-1)([l even]+[m even]).
* (l,l,l,m), l!=m: I=(2^(3l+m)+2*2^(l+m))/6.
* (a,a,b,c) with a,b,c distinct: I=2^(n-1), SC as displayed (potential even fixed lengths).

## 4. Stabilizers and marked repair quotient

Every nonidentity positive element fixing a word bank is a positive 3-cycle lift. The projection to A4 is injective on the stabilizer (global - fixes no word); a subgroup of A4 with no order-two elements is trivial or C3. Sum of all nonidentity fixed counts counts each C3-stabilized bank twice. An orbit with stabilizer C3 has 24/3=8 presentations. Thus the number of C3 classes (all lengths combined) is
  (1/2) sum_{1<=l<=floor((n-1)/3)} 2^(n-2l).
For a given length multiset it is 3/(2M) times the nonidentity positive fixed-count sum 2 sum_{equal triples}2^(n-2l). In particular the only possible lengths for nonrigidity have at least three equal fibers.

Combining with the minimum-repair classification [whole interface or ordered center cut](https://github.com/eliottcassidy2000/each-problem/commit/4b463bc029dca9aaeccba31686769258cf02b40b), a rigid class has one orbit per marked minimum repair. On a C3 class the action on the marked repair set is free: a whole-interface repair names an unordered pair of core vertices, no such pair is fixed by the 3-cycle; a cut repair names its center and an unordered pair of distinct target fibers. If its center is not the fixed core vertex it moves; if center is fixed, its target pair lies in the other three vertices and moves. Therefore the number of orbits of minimum repairs under the actual source stabilizer equals the marked count divided by three on a C3 class. No claim that distinct source-stabilizer orbits necessarily give nonisomorphic target tournaments.

Uniform l yields 4l-2 orbits on a C3 board, 12l-6 on a rigid board. For unequal lengths (l,l,l,m) with C3 stabilizer, the cheapest interface graph is the triple triangle when l<m, or the three-edge star with center of size m when m<l. The marked count formula is 3l or 3m, respectively, so exactly min(l,m) repair orbits. Mixed finite-Cayley boards are rigid and have the one marked cheapest interface.

## 5. Exact audit

Enumerate the 48 core lifts by explicit 4x4 comparison. For every ordered positive composition of n for 4<=n<=40, retain only length-preserving actions and multiply the cycle fixed-word counts. 244,992 (composition,eligible action) checks agree with total formulas above. The multiset formulas with repetitions also agree with 715 fixed sorted tuples with lengths <=10; for four distinct lengths the one-sort count is exactly half the full two-sector census, as required by the orientation mark. The all-order proof is the exact Burnside expression, not the finite verification.

Scope: this is a structural extension to all double-minimum Cayley determinants, including nonfinite cases; neither all tournament counts nor Chan–Pak follows from it.
