# Eventual uniform span degrees from weighted cut sums

Start with the [uniform Hall and double-coset model](https://github.com/eliottcassidy2000/each-problem/commit/1d8c50eed8318674d434f1b737347a366cfc31cb). On the feasible Hall face, discard the orbit-pair edges forced to have zero physical mass, and keep every available bridge column on the surviving edges. Such a column is a weighted incidence vector w_e(e_u−e_v) with integer cardinality w_e. Let b be the signed vector of shore orbit sizes, and suppose Hall is feasible. Thus b sums to zero on every full connected component.

Let D be the order of b in the cokernel of the resulting integer column lattice. The eventual feasible uniform degrees are exactly the sufficiently large multiples of D: a positive rational solution on all retained types exists by averaging feasible flows and splitting their edge loads; clear its denominators to obtain an everywhere positive integer solution at some degree d_0. For each multiple of D modulo d_0 start with a signed integer solution, then add copies of the positive solution until the coefficients are nonnegative.

## Read D without a Smith computation

For each prime p and integer k≥1, form G_(p,k) using just the edges with v_p(w_e)<k. For C a component of G_(p,k) put b(C)=Σ_(v∈C)b_v. Then

    v_p(D) = max_{k≥1, C component of G_(p,k)} (k − v_p(b(C)))_+,

with v_p(0)=∞. Only primes dividing edge weights matter, and k beyond the largest edge valuation sees full components and imposes no conditions.

Necessity: edges internal to C cancel in the sum over C; all crossing weights are divisible by p^k. Sufficiency: choose a Kruskal spanning forest with weights v_p(w_e). An edge of valuation a on the forest has a fundamental cut crossed by no edge with valuation less than a, because such an edge could replace it. That shore is a union of components of G_(p,a) (for a=0 no congruence is needed). Its coordinate sum is divisible by p^a by the assumed component tests. The unique tree flow whose divergence is the prescribed vector has on each edge exactly its signed fundamental-cut sum. Therefore each flow is in w_e Z_(p) in the localization at p, giving local membership. Local membership at all primes, together with the component zero sums, is equivalent to integer membership by Smith form, or localization of the finite index in the zero-sum lattice. Parallel columns can first be replaced by their gcd *for this lattice test only*; the nonnegative small-degree problem cannot make that replacement.

Exact check: 90 four-vertex weighted graphs modulo 8 and 9, 55,845 zero-sum right-hand sides, compared with enumerating the actual modular column image. The cutoff is a lattice conclusion on the Hall face, not a claim that the first multiple occurs.

Three archive contrasts: [signed boundary measures after forgetting owners](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L8600-L8607), [minimal covers that fail to glue across pieces](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39001-L39008), [root-sign spectra do not decide Hamilton counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L60113-L60120).
