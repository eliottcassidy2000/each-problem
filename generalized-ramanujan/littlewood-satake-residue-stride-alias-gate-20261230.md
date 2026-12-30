# Sharp residue-stride observer for determinant-normalized Satake roots

A direct extension of the adjacent power-read reduction discussed for the GLn Challenge (source [Challenge.lean, 7751–7950](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L7751-L7950)). This is a theorem about finite complex multisets, applicable conditionally if the stated automorphic extension-degree trace bounds are available. It is not a proof of those bounds or Generalized Ramanujan.

## Exact stride and residue criterion

Let α_1,...,α_n be nonzero complex numbers with |prod α_i|=1, n>=2, s_j=sum α_i^j. Fix positive integer d, and an unbounded sequence of positive integers f all in one residue class r mod d. Suppose max_{0<=j<n-1}|s_(f+jd)| is subexponential in f (log^+ of the maximum divided by f tends to zero). Put D=d/gcd(d,r), with gcd(d,0)=d. Then the following condition is sufficient, and is sharp as a universal implication for arbitrary complex multisets:

    D=1 or its least prime divisor exceeds n-1.

Under that condition all |α_i|=1. If the condition fails there are determinant-normalized multisets with R=max|α|>1 whose specified reads decay exponentially on the whole given residue class.

Proof: suppose R>1, and partition the top-modulus roots by their dth powers β. There are at most n-1 top roots counting multiplicity because the product modulus is one. In a top alias group, choose representative α, and write its roots αζ_i, ζ_i^d=1, counted with multiplicities m_i. Its coefficient at base f is

    C(f)=α^f sum_i m_i ζ_i^f.

Here ζ_i^f are all Dth roots, since f=r mod d and D=d/gcd(d,r). A vanishing sum of Dth roots (with repetition) must have length at least the smallest prime divisor of D, by [Lam–Leung, On vanishing sums for roots of unity](https://arxiv.org/abs/math/9511209). When D=1 every term is 1. Since the total multiplicity in any top group is <=n-1, the condition makes the sum nonzero. In the prime case this also follows directly because a nonzero nonnegative integer polynomial of degree ≤D-1 vanishing at a primitive Dth root must be a multiple of 1+...+X^(D-1). Finite residue lists give a uniform lower bound c R^f for each top coefficient.

For j=0,...,h-1, where h<=n-1 is the number of distinct top alias groups, the read vector equals the fixed invertible Vandermonde matrix (β_g^j) times the C_g(f), plus the smaller-root error O(R_0^f), R_0<R (the finitely many shifts jd are fixed). Inverting shows one of the h reads has absolute size at least c'R^f for all sufficiently large f. This contradicts the simultaneous subexponential bound. Thus R<=1; the product modulus condition forces equality for every root.

Conversely if a prime p<=n-1 divides D, let b=v_p(gcd(d,r))<v_p(d), and choose p growing roots R ζ^j (j=0,...,p-1) with ζ primitive of order p^(b+1) and R>1. The other n-p roots all have modulus R^(-p/(n-p)) (take them positive real). The product modulus is one. For every f=r mod d, v_p(f)=b, and hence the top sum at f+jd is zero: raising ζ to that power gives primitive pth roots, and d is divisible by its original order. Every requested read therefore decays exponentially, but the top roots are not unit modulus. This proves sharpness.

## Consequences

- For unrestricted unbounded f (the residue is not fixed), a stride d with no prime divisor at most n-1 is universally safe. If d has such a divisor, choose the unbounded bad class f=1 mod d for the counterexample. In particular an arbitrarily large PRIME stride works exactly when it is >n-1; stride 1 is the ordinary adjacent bank.
- Even with an otherwise bad d, forcing f=0 mod d eliminates all alias cancellation. More generally any infinite good residue subsequence suffices; all bounds must hold on that common sequence.
- For universally safe strides gcd(d,n-1)=1. The n-1 read count is sharp for n>=3: choose n-1 growing roots R times the (n-1)st roots of unity and one root R^(-(n-1)); choose f=d mod(n-1). The n-2 stride reads avoid exponents divisible by n-1, so their top shell is exactly zero. This count sharpness refers to unrestricted starting f, not every particular fixed residue condition.
- More finely, if the actual top multiplicity is t<=n-1, the threshold and window can adapt to t (or to h after grouping). The universal bound needs no knowledge of t.

## Connections and limits

The root-of-unity aliasing step is mathematically analogous to the [modular full-support gate](https://github.com/eliottcassidy2000/proven-conjectures/commit/0ffe39dc4e14f3578244634e8c2cfad4e3b43ca6), but here positivity of multiplicities, not just support, yields a noncancellation certificate. The [marked pair-sum observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/9e61226a0c8f715a702d88895b1a6f0cd8875e86) and [separate Lucas/Mersenne return clocks](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) preserve actual residues rather than aggregate read counts. The [Lucas shifted-Fibonacci alias repair](https://github.com/eliottcassidy2000/each-problem/commit/5f9f6380146b62165baf1191c257f745be9214ad) is a complementary exact finite-ring read-repair mechanism; this theorem concerns complex power sums instead.

Independent arithmetic_bridges audit verified the prime/cyclotomic argument, finite residue uniformity, top-only Vandermonde isolation, bad prime factor counterexample and window sharpness. The composite extension uses the cited Lam–Leung theorem. The refined fixed-residue proof is given above.

The missing automorphic input is still simultaneous subexponential trace bounds on realizable extension degrees. No claim about ramified local components, global automorphic existence, or unrestricted Ramanujan follows without that input.
