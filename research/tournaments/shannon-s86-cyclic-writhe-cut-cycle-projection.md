# S86 repair: exact cyclic writhe cut/cycle projection

[Archive S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e) proposes Fibonacci and Hamilton/writhe parity strands. Correct the source's swapped labels: F_-n=(-1)^(n+1)F_n, hence the even-index Fibonacci strand is antisymmetric, odd-index symmetric under index negation. Hamilton count is converse-even, writhe converse-odd, but two scalar functions do not span their entire eigenspaces. The archived joint observer census stopped at a missing import. Here is a more precise projection for writhe.

Let A be any real skew matrix, s=A1, m_A=sum_(i<j) A_ij². For a uniformly random vertex order p let W(p)=sum_(i<j) A_(p_i,p_j). Decompose A=C+G, G_ij=(s_i-s_j)/n, so C1=0. The edge norm splits orthogonally, ||G||²=||s||²/n, ||C||²=m_A-||s||²/n. Rotating p once changes W by -2s_(p_1), since moving the first vertex to the end reverses just those pairs. Thus writhe for C is invariant under cyclic rotations. The exact average over cyclic rotations of W_G is zero: W_G(p)=sum_j(n-1-2j)s_(p_j)/n with j=0..n-1. Therefore
    E[W | cyclic order]= W_C
and W-W_C=W_G exactly. The *named rotation differences* recover every signed score s, whereas the *rotation average* retains only the cycle direction.

Uniform-order variance: disjoint comparison signs have covariance zero, and the two signs on edges emanating from a common vertex have covariance 1/3 (enumerate six orders of three sites). The sum of outward wedge products is (||s||²-2m_A)/2. Therefore
    Var(W)=(m_A+||s||²)/3,
    Var(W_G)=(n+1)||s||²/(3n),
    Var(W_C)=(m_A-||s||²/n)/3.
Conditional expectation gives exact zero covariance. Polarization yields corresponding cross-covariances for any pair A,B. This is distinct from independence of the two random variables. At a regular tournament all cyclic rotations have identical writhe. The average cycle variance retains order information (m_A/3 for regular); it is not a score-only observation of an individual order.

For an actual tournament m_A=binom(n,2). Exact enumeration of all 1098 directed boards of orders 2..5 over every vertex order confirms the three integer-scaled variance formulas. Also the archive's H and writhe pair fails to distinguish already at n=4: using lex ordered edges and bit=1 for i->j (i<j), masks 5 and 9 have H=3, writhe=-2 but signed score multisets (-3,1,1,1) versus (-1,-1,-1,3). They are nonisomorphic converse classes.

The full ordered writhe bank reconstructs A by adjacent swaps. Even exactly binom(n,2) fixed reads suffice for arbitrary real A: bubble-sort identity to reverse order by a reduced adjacent swap word (each pair swapped once); record all but last writhe, infer final writhe as -initial, and use each difference divided by +/-2. Linear dimension proves this many necessary for arbitrary real weighted boards. Not claimed optimal for binary tournaments.

Archive links: [S86](https://github.com/eliottcassidy2000/math/commit/3612d9a5f86e055287509f89760611480fceb34e), [overlapping writhe panels](https://github.com/eliottcassidy2000/math/commit/74cd288084797a583a34c85cf92d1bf4800c4063) (different random law: random tournament at fixed labels), [binary cut/cycle even-order split](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md) (integral/characteristic-two obstruction distinct from real projection). The [peer's regular-host unavoidable weight obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798676850702659) likewise illustrates how the regular score condition fixes a global average but not individual named cycles. No implication for unrestricted Hamilton count coverage.
