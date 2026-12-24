# S278 — sharp all-order termination degree of the resummed divisibility gas

Archive [S278 enumeration](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session278_signed_corrections_20261112/enumeration/PROOF.md) proves the signed elementary-symmetric correction bounds and the first failure of S_3 at order 24 after exactly resumming interactions involving cycle length 3. This note solves the asymptotic **degree of the entire residual interaction polynomial**, for every fixed odd resummation cutoff. It is not a bound on the degree sufficient for approximate rounding, which can be much smaller.

Let L>=3 be odd. Retain only defect edges between odd part lengths >=L, where neither divides the other; all smaller-length interactions are paid exactly. Let M_L(n) be the largest number of residual edges in a partition of n. All retained edges have strictly positive weights in the source gas, so M_L(n) is exactly the degree of its unsigned elementary-symmetric correction polynomial.

Define r as the unique integer >=2 with

    (r-1)(r-2) < L < r(r-1).

Existence and strictness follow from L odd. Put a_i=L+2(i-1), i=1..r, A=sum a_i, B=sum a_i^2, D=A^2/(r-1)-B. Then:

    M_L(n) <= n^2/(2D)   for EVERY n,
    M_L(n) = n^2/(2D) - O_L(1)   as n tends to infinity.

Equality occurs for infinitely many n, specifically multiples making every x_i=n(A/(r-1)-a_i)/D integral. In particular with no resummation L=3 the exact leading constant is 1/59, with multiplicities (9,5,1)n/59 at lengths (3,5,7). With just length 3 resummed L=5 it is 1/131, with multiplicities (11,7,3)n/131 at (5,7,9). Resumming also length 5 gives L=7, leading constant 3/680. There is no assumption of independence among defect edges.

**Proof.** Relax integers to nonnegative real multiplicities and charge sum_a a x_a<=n. Forget divisibility and count every pair of different lengths as a defect: P=sum_(a<b) x_a x_b, an upper envelope, not an equality in general. Work on a finite length menu including all lengths <=n and at least the first r lengths (additional lengths just enlarge the relaxation). It is compact. At a positive maximum total cost is n by homogeneity. Its support has s>=2 lengths. They must be the first s available lengths: otherwise replace a used larger length by an unused smaller length, retaining the same P and decreasing cost, then scale up to contradict maximality.

Write T=sum x_a. On the active support, Lagrange multipliers give T-x_a=lambda a. Because P>0, Euler's identity gives lambda=2P/n>0. Summing yields T=lambda A_s/(s-1). Positivity of the last multiplicity becomes (s-1)(s-2)<L, since A_s=s(L+s-1). If s<r, the derivative per unit cost of introducing the next length is T/a_(s+1)>lambda, equivalently L>s(s-1), contradicting maximality by transferring an infinitesimal cost from any used length. Hence s=r. Solving the total cost gives lambda=n/D and P=n^2/(2D), proving the upper bound.

The first r lengths are pairwise nondividing: their ratio is less than 3 because r-1<L and they are odd, so an unequal larger number cannot be a multiple. Thus this relaxed optimum is physically an incompatibility clique, not merely formal. For integral n, round each x_i downward, then make bounded signed integer adjustments in the first two components to restore cost n: gcd(L,L+2)=1, and the lost cost is at most A. For fixed L and sufficiently large n the adjusted multiplicities remain nonnegative. Let delta_i denote these O_L(1) changes. Since sum a_i delta_i=0, the linear term in P vanishes by stationarity. Only its bounded quadratic term survives, giving the O_L(1) loss. Rational x_i certify equality on a full progression. QED.

**Consequences.** Exact correction truncation S_k succeeds at every partition of n iff k>=M_L(n) (because all omitted remainders have the same sign and each sector with at least k+1 positive edges gives strict remainder). The first n at which depth k fails is therefore sqrt(2D(k+1))+O_L(1). For L=5, depth 3 first fails at 24 as the archive established; the optimum support eventually shifts from the four-part (5,5,7,7) witness to a three-species gas (5,7,9). It is the nondivisibility relation, not mere distinct lengths, that must be preserved in the original gas. The relaxation happens to be tight to bounded error because the optimized first species form an actual clique. Resumming more lengths is not free computationally; this only prices the residual maximal exact correction depth.

Finite independent control: enumerate all multisets of odd lengths >=L of total at most n (pad with ones), n=0..80. Compare literal nondividing-edge counts with the rational bound. Results (counts include repeated prefixes at different n):
```json
[{"L":3,"count":826605,"maxgap":1.7796610169491522,"at":[[20,6],[23,8],[24,9],[40,27],[59,59],[60,60],[80,108]]},{"L":5,"count":212034,"maxgap":1.938931297709921,"at":[[20,2],[23,3],[24,4],[40,11],[59,26],[60,27],[80,47]]},{"L":7,"count":79516,"maxgap":1.639705882352942,"at":[[20,1],[23,2],[24,2],[40,6],[59,15],[60,15],[80,27]]},{"L":9,"count":37104,"maxgap":1.8168604651162799,"at":[[20,1],[23,1],[24,1],[40,4],[59,9],[60,9],[80,17]]}]
```
No optimization algorithm is trusted in the proof. Roots: the Brownian min kernel in THM-4346, F=U+S divisor-board staircase, and the 3-to-5 odd versus even Moore family distinction. The twin-type budget for domination counts is a complementary combinatorial resource obstruction; our exact rational optimum prices multiplicities before summing over them.
