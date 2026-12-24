# Codex July 16 S21 extension: block order is a prefix-sensitive tournament

Archive pass 131, candidate 3842. Source: [THM-933](https://github.com/eliottcassidy2000/math/blob/444d973236074a9ca44879f567fb2a388061ed39/01-canon/theorems/THM-933-sharp-local-density-block-gluing.md), sections 1, 4, 8. This extends its certified lower bound, not the full lonely runner conjecture.

## 1. Exact swap law and optimal compiler

For a block i write d_i for its density floor, q_i for the oscillation of its centered safe primitive, and M_i for its speed sum. The THM-933 BG lower bound has order-independent product of d_i minus debt

D(order) = sum_r q_r (sum_{j<r} M_j) product_{s>r} d_s.

Consider adjacent A,B with prefix complexity P and suffix density product T. Every debt outside these two positions is unchanged after the swap: earlier debts contain both density factors, later debts contain both complexities. Consequently

D(...A B...) - D(...B A...) = T [q_B M_A - q_A M_B + P(q_B(1-d_A)-q_A(1-d_B))].

If q_i>0, define the affine line L_i(P)=M_i/q_i+P(1-d_i)/q_i. The sign of the difference for T>0 is precisely the sign of L_A(P)-L_B(P). Thus the standalone tournament of section 8 is a line-order at P=0, not a universal optimal ordering for the full product-debt expression. At any fixed prefix there are no directed triangles (except arbitrary tie-breaking), but the orientation can change as P changes. This is the missing marked coordinate. If the intercept and slope order agree weakly, that order is globally optimal by repeated adjacent exchanges. In particular increasing physical scale is optimal for dilations of one fixed template (q scales inversely and M linearly). Zero q or zero suffix product is handled directly by the undivided swap formula.

For arbitrary heterogeneous blocks retain the prefix *set*, not a guessed order. With D(empty)=0 the optimal debt is
D(S)=min_{j in S}(d_j D(S\{j}) + q_j sum_{i in S\{j}} M_i).
Proof: condition on the final block, then its nonnegative d_j multiplies the entire previous debt and its own cost is order-independent. Store the minimizing j and backtrack. Precomputed subset sums give O(m 2^m) arithmetic operations and O(2^m) states. For BG-K the same DP works with a certified prefix-set component count K(S\{j}) in place of the speed sum; the simple adjacent formula is specific to BG. No independence assumption is added.

## 2. Actual positive-certificate counterfamily

Use radius 1/14. Let A={1}, B={b}, C={c,2c}. Their exact certificates (d,q,M) are

A: (6/7,6/49,1);
B: (6/7,6/(49b),b);
C: (11/14,11/(98c),3c).

For {1,2}, on denominator 28 the safe intervals are [2,13] and [15,26] in grid coordinates (endpoints have measure zero). The centered primitive numerator over 28² rises by 66 on each safe interval, falls by 44 over the middle danger gap and 88 over the wraparound gap; thus oscillation 88/784=11/98. Dilate by c.

Take b=360,c=199. K=36c²-11b²=36. Standalone B precedes C since K>0. But after A (P=1) the difference D(ABC)-D(ACB) is
(11b-18c-7K)/(686bc)=9/(49bc)>0.
A has smaller intercept and slope than both B,C, so repeatedly moving A left never increases debt. The optimum is ACB, not the standalone Hamiltonian order ABC. The six exact debt fractions in lexicographic order ABC,ACB,BAC,BCA,CAB,CBA are
1670009/8190840, 417497/2047710, 4756037/136514, 8010486/68257, 646853/10290, 402537/3430.
The two best actual certified lower bounds are 3058231/8190840 and 764563/2047710, strictly positive. The improvement is small but exact.

The failure occurs infinitely often. Apply the Pell unit 10+3 sqrt(11) to x=6c, y=b, preserving x²-11y²=36:
(b,c) -> (18c+10b, 10c+11b/2).
Even b and integral c persist. Moreover 11b'-18c'=18c+11b strictly increases over 11b-18c. Thus every rung starting at (360,199) reverses the middle edge after the seed. All have 1<b/c<2 and four distinct speeds. Both bounds stay positive: product=198/343, ABC debt=(11/14)(6/(49b))+(11/(98c))(1+b)<0.226, and ACB is better. The seed is not an arbitrary artificial certificate; these are actual speed sets.

Exact rational replay: evaluate the recurrence D <- d_j D+q_j P; P <- P+M_j for all six orders. Forty consecutive Pell rungs preserve K=36, strict reversal, and the ACB minimum. This finite replay corroborates the all-rung algebraic proof.

## 3. Dictionary and next target

Three older archive directions supply the marked state: S17's two-coordinate wall remainder keeps multiplier and depth separately; S19's shared CRT separator retains the common residue before optimizing incompatible local choices; the S49 signed rematching counterexample distinguishes separate primitive budgets from their simultaneous realization. The prefix set is likewise a compatibility state, not just pairwise debt. Peer S236's AP denominator deck emphasizes shared ownership of mixed constraints: here the shared owner is prefix complexity, not a count of pair wins. The Pell branch gives a particularly clean arithmetic family of context-induced flips. Next target: exploit set-component bounds or exact prefix component counts to prune the exponential DP without losing the certificate. No claim on general LRC(14).
