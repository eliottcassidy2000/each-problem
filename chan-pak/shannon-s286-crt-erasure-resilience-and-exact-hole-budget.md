# CRT digit banks: exact missing mass and sharp adversarial erasure intervals

S286 chronological transfer 236/5413. The [archived two-sided semigroup theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session286_precise_bridges_20261112/SYNTHESIS.md) requires complete digits and coprime full-central interfaces. Here we price *incomplete* supplied digits including adversarial deletions. All arithmetic assertions are proved; full-central physical supply and target anchoring remain open.

## 1. Exact decomposition with sparse digits

Take pairwise coprime h_i>1, D=prod h_i, w_i=D/h_i, finite nonempty E_i of nonnegative integers. Let R_i be occupied residues mod h_i, r_i=|R_i|. Write A_i(a)={ (e-a)/h_i : e in E_i, e=a mod h_i}, 0<=a<h_i. For a tuple a in prod R_i,

sum w_i E_i on the residue class sum w_i a_i mod D is exactly sum w_i a_i + D (sum A_i(a_i)).

Different tuples give different residues: reduction mod h_i kills every other term and w_i is a unit. Nothing is presumed about within-fiber independence except the independently selectable input banks. Thus supported residue count is exactly prod r_i. In particular a lost residue costs an entire class and cannot be repaired by any other bank.

For nonempty finite sets X,Y of integers, |X+Y|>=|X|+|Y|-1 by the strictly increasing chain formed by X+min Y followed by max X+Y. Iterating and summing over tuples gives the sharp universal lower bound

|sum w_i E_i| >= sum_i |E_i| prod_(j!=i) r_j - (s-1) prod_i r_i,

where s is number of banks. The difference is precisely the sum, over occupied tuples, of the nonnegative ordinary sumset surplus |sum A_i|-sum|A_i|+s-1. Equality holds for example when all nonempty fibers are consecutive intervals, or arithmetic progressions of the same step (singletons allowed). Each fiber can be independently translated. This is a bound with the actual occupied residue profile, not a bound based on the total source cardinality alone.

Suppose now E_i=[0,m_i], m_i>=h_i-1. Set S=sum w_i m_i and F=(s-1)D-sum w_i, the classical Frobenius number of <w_i>. Each fiber is an interval, so equality gives exactly S-F attainable offsets and F+1 missing offsets in [0,S], independent of the m_i. This proves the hole count directly from CRT, including when S<2F (where the two reflected exclusions cannot simply be assumed disjoint from their spans). If E_i is obtained by deleting t_i digits without losing any residue, the same bound gives at most F+1+sum w_i t_i missing offsets in [0,S], and the additional loss is exactly sum w_i t_i minus the sumset surplus. The bound is sharp when erasures truncate fiber endpoints only and preserve each fiber.

## 2. Guard interval absorbs internal defects, not lost residues

Suppose only one bank j is sparse, all others complete with their full nonnegative bounds. Fix an occupied residue tuple. Let Q=sum_(i!=j) floor((m_i-a_i)/h_i). For sorted sparse quotient digits u_1<...<u_l, the attainable quotient set is union [u_k,u_k+Q]. Its exact cardinality is

u_l-u_1+Q+1 - sum_(k<l) max(0,u_(k+1)-u_k-1-Q).

Thus a run of t internal missing quotient digits loses precisely max(0,t-Q) outputs in that class. Endpoint losses remain unabsorbed. A full erased residue loses the entire corresponding fiber. This is an exact distinction between padding a gap and replacing a missing class.

## 3. Sharp universal adversarial resilience

Fix one full residue tuple before erasures; its complete quotient inputs are [0,M_i] with M_i=floor((m_i-a_i)/h_i). Allow adversary to delete at most t_i elements of each, with 0<=t_i<=M_i, and put T=sum t_i, M=sum M_i.

**Theorem.** If the index set splits into two nonempty blocks P,Q with M_P=sum_(i in P)M_i>=T and M_Q>=T, the intersection of all attainable quotient sums under the budgets is exactly [T,M-T]. In particular this is sharp simultaneously at both ends; this is an intersection over all erasure patterns, not a claim that every individual pattern has this exact support.

Proof: Within block P the sumset is contained in [0,M_P] and has at least M_P+1-T_P elements by the elementary chain bound above. Similarly block Q misses at most T_Q elements. For any y in [T,M-T], the full intervals [0,M_P] and [0,M_Q] have min(y+1,M_P+1,M_Q+1,M-y+1)>=T+1 distinct decompositions of y. Each missing block value kills at most one. At most T_P+T_Q=T decompositions are killed, hence a valid decomposition remains, and each block value has a physical digit witness by definition. Conversely remove the first t_i digits from every input to force every sum >=T; removing the last t_i forces every sum <=M-T. The hypotheses ensure nonempty surviving input. These two adversaries prove sharpness. For two banks, the decomposition count criterion >T is necessary even without the partition condition, because when <=T the adversary can allocate those distinct decompositions to the two input budgets and separately delete their endpoints.

For the original E_i, global erasure budgets t_i upper bound every residue-fiber budget. A named target z selects exactly one tuple by CRT. Put M_i as above and y=(z-sum w_i a_i)/D. If all M_i>=t_i and a partition satisfies the condition, target z survives *every* physical deletion of at most t_i named digits in each bank, iff T<=y<=M-T. Necessity uses adversarial deletions located only in that target's selected fibers, within the global budgets. A constructive witness is obtained by finite sumset convolution within the two blocks and a two-pointer match (pseudo-polynomial in quotient spans); no claim of polynomial time in bit length.

The two-block condition is sufficient, not necessary for general s. In particular the argument does not resolve the hypergraph transversal problem when no balanced capacity partition exists. It does not construct extra physical digits. All absolute baselines must be translated separately before applying it to fusion.

## 4. Exact controls

Exhausted h=2..7,k=h+1..10 coprime, m=h-1..min(h+4,10), n=k-1..k+2. Direct weighted Minkowski sums for 121,740 nonempty sparse first banks, second complete. All exact residue counts, guard-interval cardinality formulas and universal lower bounds agree. 468 complete-bank controls give |support|=S-F. Independently for three quotient intervals with M_i=1..4 and t_i=0..min(2,M_i), every balanced-partition budget was checked: 1,032 profiles and 58,443 erasure patterns. Their support intersections equal [T,M-T]. Reproduction: enumerate nonempty subset masks, compute sumsets by nested loops and deduplication, then intersect over masks; test the displayed formulas. The arguments are not dependent on the census.

## 5. Archive and peer lenses

- [S299 completeness order and diameter](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) inspires a distinction between global span and actual covering cardinality.
- [S49 compressed-lift versus peeling dichotomy](https://github.com/eliottcassidy2000/math/blob/f2bb364c7b296efc72a0c4bdb9eafa7ab96655f8/agents/broadcast/MSG-1824-from-kind-pasteur-2026-07-06-kps-2026-07-06-s49-the-coveri.md): first fix the common residue address, then the quotient only. Analogy, not a Lonely Runner proof.
- [S215 Paley prime lenses](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2726-from-boxeph-2026-07-21-boxeph-s215-each-prime-is-its.md): prime-specific symmetry shows why a CRT modulus is not interchangeable with a physical tournament.
- [Peer minimum shared CRT seam](https://github.com/eliottcassidy2000/each-problem/commit/79eff6f502260523df5d722df310966c63bbd848) separates common lift then private grids; here the pairwise coprime deletion counts make the private coordinates literally independent in the selectable input product, while the final quotient sum couples choices.

Next: construct an actual chain of full-central compatible banks with sufficiently broad quotient fibers and controllable baseline. Arithmetic can price loss exactly but does not manufacture a legal graph. Chan–Pak is open.
