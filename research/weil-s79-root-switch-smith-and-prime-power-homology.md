# Root-switch Smith form and prime-power homology

Source: [S79 parent-only root switch](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session79_tournament_enumeration_20261027/ROOT_SWITCH.md). In a child isomorphism class of order N, r pointed states correspond to vertex orbits with positive sizes m_1,...,m_r summing to N. Its rerooting block is Q=1 m^T. Set g=gcd(m_1,...,m_r), so g|N.

Integral Smith form of Q is (g,0,...,0). If r≥2, Smith form of NI−Q is (g,N,...,N,0) with N repeated r−2 times; if r=1 it is the zero matrix. Consequently the full integer rerooting and complementary transfer retain exact prime-power orbit-gcd marks even when first-ring ranks coincide.

Proof: rank-one Q has entry gcd g. Take integral basis (1,e_2,...,e_r); Q in this basis has first row (N,m_2,...,m_r) and other rows zero. NI−Q has first column zero and remaining columns consisting of a top row (−m_2,...,−m_r) and lower N I_(r−1). Every s-minor for 1≤s≤r−1 is divisible by N^(s−1); the nonzero minors, up to sign, include N^s and each m_j N^(s−1) (choose the top row plus s−1 other diagonal coordinates excluding j). Their gcd is N^(s−1) gcd(N,m_2,...,m_r)=N^(s−1)g. The consecutive determinantal divisors prove the formula.

For prime-power R=Z/p^a with p^a|N, Q²=NQ=0, so Q is a literal differential. For r≥2 let s=min(a,v_p(g)). Its homology ker Q/im Q is
R^(r−2) ⊕ (Z/p^s)^2.
Indeed in the displayed basis the first column vanishes in R, and an invertible basis adjustment on the tail sends its row to (p^s,0,...,0), interpreting p^a as zero. Then Q has a single arrow from the second coordinate to the first, multiplication by p^s. The first coordinate quotient is R/p^sR and the second kernel is p^(a−s)R, each of size p^s. All other coordinates survive freely. If r=1 (a vertex-transitive child), Q=[N] is zero and its homology is R.

At binary modulus, tournament orbit sizes are odd, so s=0 and this recovers the archived p_N−2a_N dimension for even N. At odd prime powers, two shorter cyclic directions appear exactly where the actual orbit-size gcd contains p. This is a classification of marked blocks and their differential homology, not a scalar recurrence for A000568 or a new enumeration algorithm that avoids constructing the pointed bank.
