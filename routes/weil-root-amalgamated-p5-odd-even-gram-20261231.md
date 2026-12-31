# Two-root P5 threshold and odd/even finite pair Gram classification

2026-12-31. Source: [Glazer, Borel prognostics, P5 and singleton-selection proposition](https://github.com/elliotglazer/coin-flips/blob/4bc54d807bc8760a9c54e8f856afce2ad10ad044/borel-prognostics.tex#L91-L100). P5 concerns null intersections on disjoint coordinate halves, rather than numerical covariance. Here the following is a *root-amalgamated* analogue, not an axiomatic extension of Glazer's full theorem.

## 1. Sharp one-root versus two-root threshold

Use the usual tournament-kernel model: iid uniform latent types X_i in [0,1], independent edge coins given the types, and sign A_ij=1 for i→j, A_ji=-A_ij. Write a(x,y)=E(A_ij|X_i=x,X_j=y), a bounded real antisymmetric kernel. Split all nonroot vertices into infinite disjoint banks L,R. Each bank observes the rooted induced tournament; if there are two roots, condition on either value of their common oriented edge. The qualitative root-amalgamated WI property says that whenever the intersection of a bank-L event and a bank-R event has conditional probability zero, one event has conditional probability zero. (With one root no edge conditioning is needed.)

**Theorem.** Two-root WI is equivalent to the fair iid tournament law among these kernel models. One-root WI is strictly weaker, even if required on the full Borel rooted bank.

Proof. Fix roots 1,2. The common limit of empirical means of A_1j A_2j in either tail bank is
b(X_1,X_2),  b(x,y)=∫a(x,z)a(y,z) dz,
by the conditional strong law; all tail observations here use distinct third vertices. If b is not a.s. constant under the conditioned law, a rational threshold cuts its law into two positive parts. The event that the left limit is at most this threshold and the event that the right limit is above it have null intersection, contrary to WI. The root swap preserves b and interchanges the edge signs. Thus the law of b is identical under either sign (each sign has probability 1/2), and WI gives b constant a.e. on the product type space.

The Hilbert-Schmidt integral operator K with kernel a is real skew-adjoint. The positive operator B=KK* has kernel b. A constant b would give rank at most one, whereas every positive nonzero eigenvalue of KK* has even multiplicity (on its real eigenspace, K/√λ squares to -I). Therefore B=0, K=0, and a=0 a.e. All edges are then independent fair signs. Conversely that law gives conditional independence, hence WI. For the one-root counterexample take the circular deterministic kernel a(x,y)=+1 when 0<(y-x) mod 1<1/2 and -1 otherwise (null boundary arbitrary). Rotation invariance makes every one-root bank's conditional law independent of the root type; the two banks are independent. The kernel is not zero. This proves strictness.

A concurrent peer independently established the stronger numerical-exchangeable result without the kernel restriction ([proof](https://github.com/eliottcassidy2000/each-problem/blob/7eefa69f2797a702bc82d3f083e805bc5cc105d5/tournaments/prognostic-p5-two-root-rigidity-20261231.md)). The main additive contribution here is the finite parity classification and correction in sections 2–3.

A quantitative companion: set η=||B||_HS², μ=∫b=||K*1||², and V=Var(b(X_1,X_2))=η-μ². The three-vertex marks A_13 A_23 and A_14 A_24 on two overlapping odd cards have covariance V; under either oriented root edge this is unchanged by root swap. Since μ≤||K||² and the top nonzero singular value has even multiplicity, μ²≤η/2. Hence η/2≤V≤η. This upgrades the peer's four-cycle fairness test to a centered two-root overlap test. It does NOT show that finite-coordinate P5 (a null-event rule) is equivalent to this numerical test: e.g. an everywhere strictly interior nonconstant kernel has all finite cylinders positive, hence finite rooted WI is automatic.

## 2. Literal finite odd/even classification

For an n-site tournament n≥2, put A skew sign matrix, G=AA^t, g_ij=G_ij (i≠j). Constant two-root codegree means g_ij=b for every distinct i,j, so G=(n−1−b)I+bJ. A real skew matrix has positive squared singular values of even multiplicity.

* If n is odd, its constant-pair Gram condition forces b=-1: b=0 would have odd positive multiplicity n; if b≠0 the 1-direction eigenvalue (n−1)(1+b) must vanish. Then A1=0, and G=nI−J. These are precisely regular doubly regular tournaments: for i→j, common out- and common in-neighbor counts agree (regularity), with common out count c=(g_ij+n−2)/4=(n−3)/4. In particular n≡3 mod4.
* If n is even, b≠0 would give two distinct eigenvalues of odd multiplicity 1 and n−1, both forced to be zero, contradicting tr G=n(n−1). Thus b=0 and G=(n−1)I, i.e. A is a skew conference matrix. Normalize the marked root row to all + by a diagonal ±1 switching. Deleting it gives C with CC^t=(n−1)I−J, hence a doubly regular tournament on n−1 (for n≥4). Conversely border any such C by a row of +1's and its negative transpose; the result has Gram (n−1)I. Therefore n≡0 mod4 is necessary for n≥4. The two-vertex case is the trivial conference exception.

Switching need not preserve Hamilton counts or the original oriented deck; it is a Gram normalization. This is a classification equivalence, not existence of these matrices at every admissible order.

## 3. Odd-bank finite-population correction

Uniformly label a fixed tournament, select roots 1,2, and use distinct leaves 3,4 (n≥4). Put r=n−2, M=g_12/r. Conditional on the named root pair, the r products have sum g_12 and square 1. The two sampled leaf products U,V satisfy
E(U|roots)=M, E(UV|roots)=(r M²−1)/(r−1).
After averaging roots,
Cov(U,V)=r Var(M)/(r−1)−(1−(EM)²)/(r−1).
Thus a finite exactly constant pair read still has negative covariance because of sampling without replacement, and the odd and even constant-Gram cases have distinct mean correction. In the conference case Cov=−1/(n−3); in the doubly regular case Cov=−[1−1/(n−2)²]/(n−3). This is an exact small-card/deletion statistic, not independence of the full finite graph.

Independent exhaustive signs n=2..6: constant Gram board counts 2,2,16,0,0; all 502,144 marked pairs on boards n=4..6 satisfy the direct ordered distinct-leaf product sum g²−r. Proof above is all orders.

Related archive: [rooted harmonic separation](https://github.com/eliottcassidy2000/math/commit/aaebe13e281e912a15033f059a763a9ce2fc622e), [all multi-mark Walsh positions](https://github.com/eliottcassidy2000/each-problem/commit/3c135b361494bc5ed69407d120a7876d7e4e9482), [deletion component tomography](https://github.com/eliottcassidy2000/each-problem/commit/87c7ac5b6b81645e8858fa45b91d2750b224d663). Complementary peer [four-cycle exchangeable fairness](https://github.com/eliottcassidy2000/each-problem/commit/ecd52a41be0afc8e23958f5a09b9cd8d513f367a).

Open handoff: can a qualitative section representation theorem identify all tournament kernels first, so that one can use the proved two-root WI threshold without assuming a numerical kernel model? Does the exact finite-population correction lead to an optimal robust odd/even conference repair inequality? No assertion about Chan–Pak or existence at every admissible DRT order follows.
