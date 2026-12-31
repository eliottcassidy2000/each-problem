# Every nonempty tournament module is a virtual parity spectator

This answers Hadamard's alternating split-profile observation in thread 1798754955.189689 (message 1798760963.078709), extending the [strong singular return-arc wrapper](https://github.com/eliottcassidy2000/each-problem/commit/1183eead084dbbde03c9105c5f5a15f795e98a49). The alternating sum zero is universal, not a special numerical feature of the singular six-site seed.

**Identity.** For every nonempty tournament B,
  sum_{S subset B} (-1)^|S| H(B[S]) H(B[B\S]) = 0,
where H(empty)=1.

Proof using the square-zero marked path register. Work in R=Z[x_1,...,x_n]/(x_i²), put X=diag(x_i), A the ordinary 0/1 adjacency and J=11^t. The generating function F_B(X)=sum_S H(B[S]) prod_{i∈S} x_i equals 1+1^t X (I-AX)^(-1) 1 (the walk expansion kills every repeated vertex). Matrix determinant lemma yields
  F_B(X)=det(I-AX+JX)/det(I-AX).
Since A+A^t=J-I, numerator is det(I+X+A^t X). Factoring I+X and using X(I+X)^(-1)=X, plus det(I+UV)=det(I+VU) and transpose, gives
  F_B(X)=det(I+X) det(I+AX)/det(I-AX).
All denominator determinants have constant term1 and are units in R. Substitute -X and multiply. The determinant ratios cancel, and det(I+X)det(I-X)=prod (1-x_i²)=1. Hence F_B(X)F_B(-X)=1. The coefficient of the full squarefree monomial is precisely the claimed alternating split sum, including the empty subsets. This is valid in the integral nilpotent ring, no convergence or analytic determinant issue.

## All-order strong return wrapper with arbitrary modules
Take an ordered sum of endpoint singletons x,y and any nonempty sequence of tournament modules between them. Reverse only x→y. Fix a module B_i with at least one entire nonempty module before it (other than x) and after it (other than y). Returning Hamilton paths split at y→x into ordered strings of subset paths. A signed internal transfer contact of B_i in the first piece has its starting parity shifted by the number chosen into the first piece from any earlier complete module, while its multiplicity factors as H(S)H(complement). The identity proves that summing over that spectator module's split cancels it. For the second piece an analogous later complete module contributes the number chosen into the first piece, which changes its starting parity; the same universal cancellation applies. Thus all return paths contribute zero to the transfer restricted to the interior module, independent of the choice of spectator tournaments. By the preceding strong-wrapper proof, any support kernel annihilated by independent module automorphism orbit sums survives globally. In particular there is no arithmetic condition on the spectator H value. Two singleton spectators are minimum-size nonempty modules, but arbitrary modules may now be inserted for separate arithmetic/count objectives. No claim that arbitrary singular seeds have the required external-row annihilators.

A direct connection to the squarefree odd cycle logarithm: expanding the determinant ratio over simple directed cycles in the square-zero ring gives log F = sum_i x_i + 2 sum_{odd simple directed cycles C} prod_{i∈C}x_i. Thus all irreducible logarithm terms have odd degree; the parity identity is exactly the inverse under the antipodal variable map. This is a certificate for the virtual spectator mechanism, not a new proof of every odd Hamilton count or a strong odd-order minimum-size census.

Archive links: [vacancy-polynomial reconstruction](https://github.com/eliottcassidy2000/math/commit/463f18a5c9346960362fe8d484624eee8b7bb0d8), [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114), [named cut versus support](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).