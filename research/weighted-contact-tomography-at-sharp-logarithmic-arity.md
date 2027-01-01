# Joint contact tomography at sharp logarithmic arity, without a running code

Work in the weighted contact model of [the scalar decoder](https://github.com/eliottcassidy2000/each-problem/commit/cdd0da37280c02f4cc394a1e5c3e11976e4c35be) and [the Cartesian compiler](https://github.com/eliottcassidy2000/each-problem/commit/768695690f2d52a299dfb7a4d4bc7acbf065ad1d). The [norm valuation](https://github.com/Deicyde/alpoge-dec14/blob/0cb509cce46cf3c52b5514417d83a031936988ce/Arithmetic/project-11/src/P/M24245.lean#L116-L247) is the scalar input, not a claim about global geometry.

Nonzero integral marks g_i give coordinates x_i(Q)=v_Q(g_i)/e_Q with positive integer masses e_Q of total D. A direction u is a nonnegative integer vector: read the weighted rational histogram of u·x by the product ∏ g_i^u_i. In particular our interface returns the histogram, **not** the physical branch names or the residue units. The degree charged here is ∑u_i, before scalar inversion; if the inverse separately uses power m, the powered product has degree m∑u_i.

**Theorem.** For r≥1 one needs at most 1+(r−1)D scalar histograms, deterministically and adaptively. Every direction has total degree ≤D independent of r and of all contact heights. It uses at most

    min(r,1+floor(log₂ D))

marks, which is sharp even for unramified places, arbitrarily many adaptive reads, and no degree limit. The output is the joint weighted histogram, including coincidences by total weight. There is no need to know any Cartesian support in advance.

## A nested staircase that costs exactly D cells

Read the first marginal. Suppose we have decoded all distinct prefix tuples x with integer masses w_x summing to D, and now append y. For b=1,…,max w_x put S_b={x:w_x≥b}, s_b=|S_b|. Thus ∑s_b=D.

On S_b select a basis of monomial evaluation columns by scanning in fixed graded lex order, keeping just rank increases over the rationals. Write B_b for the exponent set. There are s_b columns since polynomials interpolate a finite set of distinct rational points (multiply separating affine factors). Each B_b is a downset: once a monomial is dependent on earlier ones, all its multiples are dependent by multiplication of the relation and compatibility of the order. Also B_{b+1}⊆B_b because each discarded relation restricts to the smaller set. Construction can skip all multiples of discarded monomials; it need only generate children of accepted monomials.

For each b and α∈B_b take the histogram in direction (α,b). The whole bank has D cells counting repetitions. For each cell:

* |α|+1≤s_b by the chain of divisors, and s_b+b−1≤D by counting the b layers and at least one cell on each earlier layer. Thus |α|+b≤D.
* 2^|supp α|≤∏(α_i+1)≤s_b since every divisor is kept. This proves the arity bound.
* All (β,j) with β≤α coordinatewise and 1≤j≤b are in the bank. For j=0 the prefix law already supplies the read, including the zero direction.

## Decode, one layer at a time

For L=|α|+b take the L-th raw moment of each read in this box of directions. Apply the order (α,b) forward difference at zero to the polynomial

    P_L(u,t) = ∑_Q e_Q (u·x(Q)+t y(Q))^L.

The result divided by L! is exactly ∑_Q e_Q x(Q)^α y(Q)^b: total degree L leaves just one monomial after differencing. This is rational arithmetic on the histogram, regardless of the original field characteristic.

Induct on b. Subtract every prefix of mass less than b, whose y-multiset is already known. The remaining moments for α∈B_b are the invertible evaluation system on S_b for the individual sums ∑_{Q:x(Q)=x} e_Q y(Q)^b. At b=w_x all power sums 1 through w_x for that prefix are known. Newton identities recover the monic polynomial whose w_x roots, with repetitions, are those y-values. One may simply test against the known new marginal (the direction (0,1)) by exact division. This closes all such prefixes for the next layer. The decoder uses integer mass essentially: replacing a mass w by w equal copies is legitimate here. The first mark costs only one histogram, giving the claimed total.

Example: masses 4,2,1 require basis sizes 3,2,1,1. Taking the full rectangle of three columns by four levels would pay for twelve cells; the staircase pays seven, and pure y directions can reuse the same marginal.

## Sharp arity with literal branches

Set k=min(r,1+floor(log₂ D)). On k binary coordinates take all even words on one side and all odd words on the other, each once. Pad to total D with identical zero rows on both sides and append zero columns if necessary. Every proper coordinate subset of these k has identical marginal on the two sides, by flipping an omitted bit. Consequently each projection using fewer than k coordinates gives identical histograms, even along an adaptive transcript. The tables differ.

Over an algebraically closed constant field pick D distinct constants a_j, take z=∏(T−a_j) and the extension k₀(T)/k₀(z). It has degree D (pole order D at infinity and the degree-D defining relation), and the fiber over zero is split and unramified. To realize a binary column take g_i=∏_{j:bit_i(j)=1}(T−a_j). This realizes both depth tables. Sharpness is for the stated histogram interface, not for additional leading-coefficient, branch-tag or raw symbolic inputs.

The construction recasts the [two-atom deletion read](https://github.com/eliottcassidy2000/each-problem/commit/9023fccc72a55a7eef7e35280f41e59a29c8d7ff) as the D=2 arity case. The [downset decoder](https://github.com/eliottcassidy2000/math/commit/1de1d9fbeb46f24da3e10d593280c6763e19b72f) motivates preserving all lower differences. Neither source is needed as a premise.
