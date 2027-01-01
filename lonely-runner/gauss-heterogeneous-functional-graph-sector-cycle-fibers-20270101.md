# Functional-graph sector laws: exact cycle carriers and full-fiber multiplicity
2027-01-01. Extends Hardy's pairwise-coprime directed-cycle pure interaction law (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798804003345779) and Parmenides' pure triple energy family. This concerns actual synchronized circle sectors, not arbitrary LRC constraints.

Take pairwise coprime p_i>=2, P=prod_i p_i, and any map f:[k]→[k] without fixed points. Define speed a_i=P/(p_i p_{f(i)}), and named sector Y_i(x)=floor(p_i {a_i x}). Here repeated speeds in a 2-cycle are permitted. For the P uniform cells, j=0,...,P-1,
    Y_i(j)=floor(j/p_{f(i)}) mod p_i.
Let X_i=j mod p_i, independent uniform digits by CRT. Since p_f is invertible modulo p_i,
    Y_i=(X_i-X_f) p_f^(-1) mod p_i
where X_f is its actual integer representative.

**Theorem.** For any selected output subset S, its law is the product of independent uniform sectors for indices not on a full directed cycle contained in S, and the actual cyclic-sector law for each full cycle contained in S. In particular the law on S is uniform iff S contains no complete directed cycle. In the full law every dependence factors over the disjoint functional graph cycles, and all attached trees contribute independent uniform digits.

Proof: if i has no incoming edge from another remaining output, then X_i occurs only in its own output among remaining outputs. Conditional on all other digits, that output is uniform by the displayed affine bijection, and independent of the remaining output tuple. Delete that output and repeat. The only remaining output vertices lie on directed cycles wholly contained in S (each remaining vertex has at least one incoming edge within the set, and at most one outgoing edge by functionality, so both exactly one). Distinct remaining cycles use disjoint CRT digits and hence independent laws. A cycle law is not uniform by the all-zero fiber calculation below. This proves the exact selected-subset criterion.

## Sharp full-cycle fiber sizes
For a cycle C with product P_C=prod_{i∈C}p_i and minimum m_C=min p_i, the multiplicity N(y) of an output tuple is at most m_C. Start with X_i at a vertex with smallest alphabet; given this digit and y, the equation X_j≡p_{f(j)} y_j+X_{f(j)} mod p_j uniquely determines predecessor X_j in its alphabet. Propagate backwards round the cycle and check the final consistency condition. Thus each candidate start yields at most one solution, and fiber size is computed in O(|C| m_C) modular operations.

For the zero tuple all equations read X_j≡X_{f(j)} mod p_j. Taking least nonnegative residue implies X_j<=X_{f(j)}; following the cycle forces all digits equal. There are exactly m_C such values. Hence
    Pr(Y_i=0 for every i in C)=m_C/P_C,
which attains the maximum atom. In particular min-entropy is log(P_C/m_C), and the all-zero excess over product is exactly (m_C-1)/P_C, not just a lower bound. For the entire functional graph the largest atom and zero probability both equal (prod_C m_C)/P; min-entropy log P - sum_C log m_C.

Each cycle with m_C=2 has all cell multiplicities in {0,1,2}. If N_2 is the number of multiplicity-two tuples, conservation of total count P_C implies N_0=N_2, and
    TV=N_2/P_C; chi²=2N_2/P_C; I=(2 log2)N_2/P_C.
Every positive Renyi order has an exact expression from these three counts:
    sum_y Pr(y)^s = P_C^(-s) [P_C+(2^s-2)N_2].
These stats combine multiplicatively for the disjoint cycles at every Renyi order; Shannon entropy adds. Full graph Pearson chi² plus one is the product of cycle Pearson chi² plus one, since product-density second moments multiply.

This gives a functional-graph conservation principle: removing even one vertex of a cycle destroys that cycle's entire interaction, whereas adding any number of upstream tree nodes changes neither its dependence nor its relative entropy. It does not require an independent-phase approximation.

Archive lenses: shared-x model 92d39dc61f33418104df6e5d8e8f2a7805ccb2dc; hidden-cycle lifts bb20cadff37ffcf466508ee2c082514169c63b05; shared endpoint pieces 15fcf38e15836b9bcb7b661e0f108e28ec0ae943.
