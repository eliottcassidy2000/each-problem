# Exact bottom-up coordination cost for a distributed switching or arithmetic syndrome

Corpus C120, full final range 47601–47917 (the source has 47,916 newline separators, and its final line has no trailing newline) of convo.md (digest 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674). The range distinguishes d independent arrangement bits from an exponential search; it also introduces coordinated activation and fast/slow strategy clocks. We make the information budget exact in a finite distributed model: the communication depends on the actual partition of the constraints, not only on total dimension. There is no assertion about a psychological hierarchy.

## General finite abelian syndrome

Let parties hold arbitrary independent local inputs x_i in finite abelian groups X_i, with specified homomorphisms H_i:X_i->H into a finite abelian group H. A target b is given publicly; the task is to decide whether sum_i H_i(x_i)=b exactly. A rooted tree is the communication network (vertices may also have local input). Require one deterministic, fixed-length bottom-up message per edge, no feedback, with the root alone outputting. For a cut of an edge let A be the descendant parties, B the other parties,

    U_A=sum_{i in A} im H_i,   V_B=sum_{i in B} im H_i,
    S_A=U_A intersect (b-V_B).

If b is outside the sum of all images the predicate is constant false. Otherwise every S_A is nonempty, an affine coset of U_A intersect V_B. The minimum alphabet cardinality on the edge is precisely

    M_A=|U_A intersect V_B| + 1[U_A is not contained in b-V_B].

The minimal fixed binary budget over the entire network is the sum over edges of ceil(log2 M_A).

Proof (lower): distinct syndrome values u in S_A must have distinct messages. For each such u pick a complementary input with syndrome b-u; this distinguishes u from every other descendant syndrome. A syndrome outside S_A has an identically false complementary row, and all these impossible syndromes share precisely one additional row, different from every valid row. Descendant inputs can be chosen independently to realize every syndrome value in the relevant sums. Thus any one upward message must distinguish these row types. The argument holds regardless of communication inside the subtree.

Proof (simultaneous upper): use an alphabet consisting of the literal compatible syndrome values S_A and one rejection symbol when needed. A parent decodes its children's valid syndromes (not unspecified projection representatives), adds its own, and tests membership in its own compatible set before sending. If any child already rejected, no outside completion could meet b; the parent can reject. When the parent has no rejection symbol, that event is impossible: an incompatible child would contradict the parent's universal compatibility. At the root, ordinary addition and comparison finish the task. Each edge therefore attains its own optimum simultaneously.

For F_q-linear systems the shared group size is q^w where w=dim(U_A intersect V_B). For mixed CRT or Smith registers the group order, not merely field rank or count of equations, is the invariant. This proves an exact resource comparison on the declared model; interactivity, errors, compression across several instances, or nonlinear constraints are different tasks.

## Switching class membership: the quantum/classical bridge

Take a connected graph G, binary edge assignments and the quotient syndrome H=F_2^E/C where C is its cut space of dimension n-1. Each party owns some of the edge bits; H_i is its inclusion followed by the quotient. For an edge partition A,B let c_A,c_B count connected components including isolates. Then

    dim U_A = |A|-c_B+1,
    dim V_B = |B|-c_A+1,
    dim(U_A intersect V_B)=n+1-c_A-c_B=w_A.

The first equality subtracts the dimension c_B-1 of cuts supported in A from |A|; the second is symmetric, and U_A+V_B=H has dimension |E|-n+1. The difference dim U_A-w_A is |A|-n+c_A=beta(A), the ordinary cycle rank of the observed subgraph. Therefore the raw-input fixed one-way cost on this cut is exactly

    w_A + 1[beta(A)>0] bits.

The extra bit is a genuine all-invalid message, not one independent bit per local cycle; if local feasibility has been promised, the budget is exactly w_A. This w_A is identical to the entanglement entropy of the switching-character superposition across A|B proved in C099, but the extra rejection message is classical and observable-specific.

For K5 split into the perimeter and diagonal five-cycles, w_A=4 and beta(A)=1: 16 compatible values and one impossible row, so five raw bits are necessary with a fixed binary message, while four bits suffice under the local parity promise. The 32x32 board is an explicit instance: each accepted row needs one designated partner, whereas the wrong parity rows can all send the rejection symbol. In a tree of block observers the analogous cost on every cut is w_A+1[beta(A)>0].

For a prescribed target, allowing public random error can instead send k independent random binary linear hashes of the compatible syndrome label to compare with the receiver's expected value, plus a rejection bit if the alphabet requires one. False acceptance is at most 2^(-k), with no false rejection. This does not reconstruct the target or certify exact equality, and cannot be substituted for the zero-error budget in a proof.

## Three niche archive connections

- [Cycle inner product communication and bicycle rank](https://github.com/eliottcassidy2000/math/commit/1a11e6dff6feb6c109d00ecaf058cf0548883d40): its bilinear observer has character-hadamard rank. The present equality observer instead counts row types (including one impossible row) and has a different exact error-free cost.
- [Smith-4 and Smith-9 repeatable-read fault fork](https://github.com/eliottcassidy2000/math/commit/f84b515cd5a563b52da75d199bc9f53aaaa6ffae): two disjoint opposition menus force unavoidable local reads; here two syndrome rows force distinct messages unless both prohibit every global completion. The fault budgets do not transfer without a model of message corruption.
- [Unsupported arithmetic tensor orbit budgets](https://github.com/eliottcassidy2000/math/commit/0d1dccf00d5db03af8081fe4dbdd18ccb8785c4c): counting entire local orbit choices rather than only supporting scalar inequalities is essential; the shared-syndrome subgroup supplies the exact usable common register for a linear arithmetic tensor.
- Peer Hadamard's Gewirtz marked second moment (https://app.slack.com/archives/C0CR5PHT4LR/p1798448566180749) gains exclusions by appending class-count rows to the permutation matrices: the communication theorem computes the shared subgroup cost if such rows are genuinely linear. It does not turn the subsequent nonnegative/integral packing problem into a homomorphic syndrome. Euler's fixed-mask result (https://app.slack.com/archives/C0CR5PHT4LR/p1798448562765809) separately proves that exact unrestricted H counts cannot discard an edge; membership and Hamilton count are different predicates.

Next: evaluate which graph or number-theoretic certificate operations actually decompose into additive syndromes across a natural tree. A claim about arithmetic tensor geometry must identify the local homomorphisms, their shared image, and the precise predicate. The exact budget here is finite and unconditional but proves no open number-theoretic conjecture merely by analogy.
