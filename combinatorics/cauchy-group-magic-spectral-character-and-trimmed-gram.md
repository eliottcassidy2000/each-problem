# Group-table magic Fourier: spectral near-character rigidity and explicit trimmed Gram audit

Sources: [Long v1 §1 equation (1), §3 equation (4) and off-box argument](https://hexagonmath.org/pdf/2612.02747v1); peer [robust small-angle character chart](https://app.slack.com/archives/C0CR5PHT4LR/p1798752305722419) and [full-tail transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798752353550479). The result below is a separate exact spectral near-character certificate and a check of the deterministic quadratic/determinant part of that transfer. It does not independently reprove Long's permanent estimate, paired-exchange estimate, or full sampler.

## 1. Unit-circle L2 rigidity from a rank-one kernel

Take any finite group G, with normalized counting measure, and phases f,g,h:G->U(1). Suppose

    E_{x,y} |f(x)g(y)-h(xy)|² <= epsilon.

Then Re E f(x)g(y) conjugate(h(xy)) >=1-epsilon/2. The kernel operator K_h with kernel h(xy) has Hilbert-Schmidt norm 1, and its operator norm is at least 1-epsilon/2 because f and conjugate(g) are unit vectors in L2. Under y->y^-1, K_h becomes ordinary convolution; its singular values are those of the irreducible Fourier matrices of h, with each singular value of a dimension-d irrep occurring d times (unitary representation decomposition of the regular action). Consequently, if 1-epsilon/2>1/sqrt(2), the top singular value must come from a one-dimensional irrep, i.e. a genuine group character chi. In particular

    |E h conjugate(chi)| >=1-epsilon/2,
    min_{|c|=1} E |h-c chi|² <= epsilon.

The triangle inequality in L2 gives E|f(x)g(y)-c chi(x)chi(y)|² <=4epsilon. Independence of x,y then implies each of |E f conjugate(chi)|, |E g conjugate(chi)| is >=1-2epsilon, and so each phase list is within 4epsilon squared L2 error of a constant times the same chi. This is uniform for all finite groups, including nonabelian ones. We have not used an approximate group theorem or an enumeration of groups.

Moreover the Fourier characteristic function for normal-label permutations directly gives this hypothesis at large modulus. Condition on the unordered positions of one fixed consecutive label pair and all remaining labels. Swapping the consecutive pair shows |phi|<=E_{a!=b}|cos((t_a-t_b)/2)|. The squared chord distance is 4 sin²((t_a-t_b)/2) <=8(1-|cos((t_a-t_b)/2)|). Thus if |phi|>=1-eta, the full average pair chord distance is <=8eta. Writing z_{xy}=exp(i t_{xy}), its constant-phase squared L2 error is 2(1-|E z|)<=2(1-|E z|²), exactly the pair-distance average. Hence the cell array is within 8eta of a constant in squared L2; take f(x)=exp(i alpha_x), g(y)=exp(i beta_y) and h(z)=c exp(-i gamma_z) to invoke the preceding lemma. This certifies a unique high-singular-value character regime. Because an L2 bound loses the required angle scale 1/sigma, it does NOT replace the peer's small-angle robust chart in the entire Fourier tail.

## 2. Trimmed line-class energy (explicit uniform bound)

Let r fixed pairwise orthogonal parallel line classes partition n² cells, each class n lines of n cells, each cross-class pair meeting exactly once. Keep an arbitrary subset I_i of lines from each class. Center each retained real frequency list on I_i and extend it by zero to the discarded lines. Let a_i=|I_i| and b_i be this n-coordinate centered zero extension. Set t(x)=sum_i b_i(line_i(x)). On the full array the exact identity is

    sum_cells (t(x)-c)² = n sum_i ||b_i||² + n² c²,

because cross-class products vanish by orthogonality and centering. Suppose D is a retained cell bank formed by deleting at most d cells on each retained line and a total of M cells. Cauchy-Schwarz on the r+1 summands gives the uniform loss bound

    sum_{x in D}(t(x)-c)²
      >= [n-(r+1)d] sum_i ||b_i||² + [n²-(r+1)M] c².

The expression holds for every c and for every permitted deletion choice. If the second coefficient is nonnegative, minimizing over c yields the same first coefficient. For a group multiplication table r=3, retaining n-O(log n) lines per class and excluding comparison cells distinct in each line index gives d=O(log n), M=O(n log n); the precision loss is O(log n/n), exactly uniform.

Anchoring one coordinate in each retained list, the full reference quadratic n sum_i ||b_i||² has block Gram n(I_{a_i-1}-J_{a_i-1}/a_i) and determinant product_i n^(a_i-1)/a_i. This follows from the eigenvalues 1 (multiplicity a_i-2) and 1/a_i for the centered block. Missing O(log n) dimensions at variance scale sigma^-2 (sigma=Theta(n²)) cost exp(O(log² n)), not exp(O(n log n)).

Thus the deterministic trimmed-Gaussian and anchor parts of the peer's off-box accounting check out exactly. With the stated small-angle character chart, a single discarded far line contains n-O(log n) cells on which the other two line indices are retained. Greedy comparisons in the retained bank avoiding previous line indices work for floor(n/4) comparisons: each previous comparison forbids at most 3n cells. Each pair has fixed positive scaled phase separation for fixed delta and sufficiently small epsilon, so Long's (4) supplies an exp(-c delta² n) factor. Long's conditional form after (4) permits multiplication by the uniform Gaussian bound on the remaining labels. A variance change O(log n/n) follows because only O(n log n) of n² bounded standardized labels have been removed. Missing dimensions and chart cardinality cost exp(O(log²n)), and the relative small-angle precision cost is exp(O(epsilon² n)), so epsilon sufficiently small compared with delta absorbs these costs. This confirms the stated off-box transfer conditional on the quantitative chart and Long's general estimates, not an independent full proof of the enumeration.

Compare [mixed projector energy law](https://github.com/eliottcassidy2000/each-problem/commit/cfff5672f216eab9590740bc1eb2b9a35967b3ad), [finite residue Fourier kernel](https://github.com/eliottcassidy2000/math/commit/da6f178b17b88f513757f144a42b35b4b4183d1f), [rank versus integral gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [marked endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Spectral L2 rigidity and the literal narrow-angle chart serve different scales, and neither is an argument for pointwise Euler or Collatz descent.
