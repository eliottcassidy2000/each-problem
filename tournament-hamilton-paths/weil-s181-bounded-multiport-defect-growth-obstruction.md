# S181 — bounded multiport defect cannot rescue a fixed transitive-module bank

Source: [S181 multiport synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/synthesis/NOTE.md), [transport](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session181_multiport_defect_20261104/transport/PROOF.md). The actual multiport +4 construction has defect3690; the prior fixed-template obstruction was explicitly restricted to single-in-port suffixes. Here extend it to **arbitrary multiports with subexponentially bounded defect**, not to unrestricted multiport families.

For suffix B and physical port set W, the source formula for a transitive prefix of length s>=1 is

    H_s=h−J_W+2^s F_W,  defect=J_W,
    J_W=sum_(u,v∈W) K_B(u,v),

where K_B(u,v) counts ordered two-path covers with first path ending at u, second starting at v. Its diagonal terms vanish. From [S176 positive pair capacity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session176_tournament_information_20261104/circuits/PROOF.md), every unordered pair has K(u,v)+K(v,u)>=2. Thus J_W>=|W|(|W|−1): zero defect forces a singleton for nonempty W.

Assume B is an inflation of nontrivial strong quotient Q by transitive positive-size modules. Let u<v be two port positions in the same module, distance d=v−u in the local linear order.

**Marked spread lemma.** J_W>=2^(d−1). To see it, pick any Hamilton path of Q, and split it at the marked module. Put its preceding modules, each traversed in order, before the left path inside the marked module; put its succeeding modules after the right path. In the marked module, choose two ordered increasing paths with first ending v and second starting u. All vertices strictly before u go to the first, all strictly after v to the second, and each of the d−1 intervening vertices can independently choose either path. Thus at least 2^(d−1) distinct ordered spanning covers of B contribute to K_B(v,u), as uniform quotient arcs guarantee compatibility. Both paths are nonempty even when the quotient path has an empty end segment. No approximation of actual port order is used.

Consequently with J_W<=D, D>=1, all ports within each module lie in an interval of span <=1+floor(log_2 D). A transitive module of length r_i has at most 1+r_i*2^(1+floor(log_2 D)) <=1+2D r_i possible local selections: choose empty or its minimum port, followed by an arbitrary subset of the next allowed positions. This overcounts cross-module constraints, which is safe for an upper bound.

## Growing-branch consequence

Let a bank consist of M strong quotient types, each of order at most K, with arbitrary transitive module lengths, arbitrary nonempty port sets satisfying J_W<=D, arbitrary physical marks and prefix lengths. If represented H_s<=X, the inherited inequality H_s>=h+(2^s−1)F_W implies h<=X and s<=floor(log_2(X+1)). Here F_W>=1 and J_W<=F_W. By [Busch's strong tournament size bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3), suffix order <=S=floor(1+3 log_5 X). A quotient of order k has at most binom(S,k) positive module-size vectors and at most (1+2DS)^k port sets. Even if one ignores all physical guard obligations and allows switching between these suffixes, the number of numerical counts is at most

    M max_(3<=k<=K) binom(S,k) (1+2DS)^k floor(log_2(X+1)).

For fixed M,K and D=2^o(n), X=X_n=O(3^n) on the two ternary digit branches, the logarithm of this expression is o(n); thus the bank cannot represent all 2^n depth-n values. In particular **polynomially bounded multiport defect still cannot rescue a fixed-template transitive inflation grammar**. Bounded defect need not be zero and may permit arbitrarily many named port choices as n increases; the bound counts them explicitly. For polynomial-size template menus and D polynomial in n, taking logarithms proves the necessary K=Omega(n/log n), just as in the single-port source, now for arbitrary bounded-defect multiports.

One can strengthen the final clock factor for the depth-n target set from O(n) to O(n^log_3 2) using [S180 Cantor residues](https://github.com/eliottcassidy2000/each-problem/commit/978c5da9b2a84b498c7778ffa6ef68a7940605dd), including c=h−J_W<0. Indeed if a suffix clock hits two targets, reanchor at its smallest hit s0. The new values are H0+F_W*2^s0(2^j−1), j>=0; all hits have j<=floor(log_2(span+1)), where span=3^n−1. The same 3-adic residue injection works for j starting at zero and intercept arbitrary, using that span instead of X. This yields the same obstruction even if the initial count grows with n insofar as the suffix order and defect bounds are kept. No assumption that h−J is positive is made.

The theorem leaves open the actual strongly growing suffixes with nontransitive module interiors, exponentially growing defects, or entirely different nonuniform contexts. The actual defect3690 at one named +4 endpoint is not a bound through repeated generations. Finite branch witnesses are not recursive closure. No Hamilton-spectrum or Collatz conclusion follows.
