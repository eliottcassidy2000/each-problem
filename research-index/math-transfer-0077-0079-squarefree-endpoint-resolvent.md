# Math transfer 77–79: a square-free resolvent makes endpoint parity literal

[Opus S20](https://github.com/eliottcassidy2000/math/commit/f054e53104ce65bc0969c70af0e0039e79d766d3) tests the ordinary walk resolvent against the two-path cover matrix. [S22](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L62598-L62614) proves reversal under r↦−r and audits several failed ordinary matrix identities. [S23](https://github.com/eliottcassidy2000/math/commit/71579fb5f562b99036e0cb2111ca4b4cff644d82) points out that the ordinary determinant/cofactor guesses do not extract the rooted complementary covers. This note gives the exact square-free formula: it is not a claim that M is a cofactor of the usual numerical skew matrix.

## Formula

Let U be the nonterminal names, X=diag(x_i : i∈U), with coefficients in Q[x_i]/(x_i²). Let S be the internal skew matrix, let s_a be the row of skew weights from terminal a to U, and give all arcs the common symmetric part r. Put
    R₀=(I−SX)^(-1),  h=1ᵀ X R₀ 1,
    F_a=1+s_a X R₀ 1.
All inverses are finite geometric series in positive-degree nilpotent terms. Define B_a(r) as the generating polynomial of paths starting at a and using distinct vertices in U, with square-free product of their variables and arc weights r+s. Then
    B_a(r)=F_a/(1−rh).
To see this, solve g=(I−(S+r11ᵀ)X)^(-1)1 from g=R₀1+rR₀1·(1ᵀXg). Thus g=R₀1/(1−rh), and the starting arc/empty path gives B_a=1+(s_a+r1ᵀ)Xg=F_a/(1−rh). Self-loop walks contribute zero even though the formal rank-one perturbation includes diagonal r: taking a loop repeats the visited variable.

For distinct a,b the old M[a,b] is [x_U]B_a(−r)B_b(r). Reversing the path ending at a changes skew signs; pulling out (−1)^|S| on its S variables cancels the original split sign and flips r. The product in the square-free algebra enforces disjointness, and the full coefficient enforces coverage. Therefore
    M[a,b](r)=[x_U] F_a F_b/(1−r² h²).
This proves symmetry and parity, and gives [r^(2j)]M=[x_U]F_aF_b h^(2j). It complements the [earlier exact path-block formula](https://github.com/eliottcassidy2000/each-problem/commit/8f3060296fdb48f63137ff153260cef1b726636a) without making any estimate on Hamiltonian maxima. A direct rooted-subset dynamic program and independent square-free convolutions agreed in 108 integer-skew specializations, orders 3–8 at r=−2,1,3.

In fact with p positive and q negative rooted factors using distinct terminal names and the same U, the exact generating function is
    (∏_a F_a)/[(1−rh)^p(1+rh)^q].
Balanced shores give a function of r² for every coefficient; unbalanced shores do not give such a universal identity, already for |U|=1 (the first r coefficient is p−q). The same h couples every terminal. Thus k-port symmetry here follows from retaining the common square-free carrier before pooling, not from applying an ordinary resolvent separately to each endpoint.

Cross-thread bridge: [the paired-prime reset surface](https://github.com/eliottcassidy2000/each-problem/commit/fa4cef53e7d2617964fe4d73dec24a3612dc3059) warns against multiplying marginal capacities. The exact common carrier here enforces simultaneous disjointness before multiplying the endpoint series. The three roots are the failed ordinary walk GF, reversal changing the sign of r, and the determinant-versus-cover distinction.
