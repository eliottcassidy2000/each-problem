# Proper right-basis subgroups: quaternion commutants and two-head orbits

Use the [Cayley–Dickson sign-code chart](https://github.com/eliottcassidy2000/each-problem/commit/ec18257f6db7e48b6fb9cc301cab8f273f807ab8): V=F₂^m, n=2^m=2h, m≥3, and G=K⋊V with signs K={f(z)+cε : z∈F₂^(m−1), ε∈F₂, sum_z f(z)=0}.

Among subgroups whose commutant is the **quaternion division algebra**, the largest possible order is 2^(h/2+m), attained explicitly. Two permuted grouped heads suffice for full G-equivariance with a nonscalar score, and two are necessary under the nonzero single-head hypotheses. This is a finite symmetry calculation, not a model performance claim.

## General commutant dimension

For L≤G let D=L∩K and let U be its image in V. A matrix entry (x,y) can survive only if d(x)=d(y) for every d∈D. This condition is U-invariant. Conjugation by L transports an eligible matrix-unit coordinate around its U-orbit with a sign. Any pointwise ordered-pair stabilizer projects trivially to V since translations act freely. It therefore acts through D, with sign +1 on an eligible entry. Every eligible orbit gives exactly one free real coordinate, including for twisted subgroups. Thus the dimension is the number of eligible ordered pairs divided by |U|.

If U=V, put Δ={a : d(x+a)=d(x) for every x and d∈D}, the joint period group. The dimension is |Δ|. For an untwisted split subgroup D⋊V the actual algebra is convolution on Δ, hence its real group algebra; twists can change the multiplication without changing the count.

## Sharp quaternion subgroup order

A division commutant requires U=V: otherwise projection onto a proper coordinate orbit is a nontrivial commutant idempotent. Quaternion dimension four forces |Δ|=4. If Δ contains the top-bit direction e, periodicity forces c=0; another direction supplies a nonzero lower period of f, giving at most h/2 free bits. If Δ does not contain e, its lower projection is a plane. For each c, f on each lower coset of this plane is determined by one value, with changes prescribed by the lifted top-bit character. This gives at most h/4+1≤h/2 dimensions. Hence |L|≤2^(h/2+m).

For equality take Δ spanned by one lower bit a and the top bit b. Write the other coordinates as w. Use all signs constant on each four-site (a,b)-fiber and arbitrary in w, giving a subcode of dimension h/2. Add pure translations on w, and use these two signed translations on every fiber:

    I e_(a,b) = (−1)^(a+b) e_(a+1,b),
    J e_(a,b) = (−1)^b e_(a,b+1).

The signs are in K; I and J square to −1 and anticommute, yielding the regular right quaternion action after identifying the four basis elements. Commuting with the independent fiber signs makes an operator block diagonal, and translations on w make the blocks identical. The blocks must commute with right quaternion multiplication, i.e. are precisely left quaternion multiplication. This attains the order bound.

## Two heads, and the index-two contrast

Let D be the index-two subcode c=0. The pure top-bit translation T_e commutes with D⋊V. Its full G-conjugacy orbit is {T_e,−T_e}: the top-bit sign changes its sign and the lower signs and translations commute. Thus the two grouped scores αI±βT_e with β≠0 are permuted by G. Giving both heads the same nonzero scalar value product makes their sum equivariant by direct substitution. The [single-head exact criterion](https://github.com/eliottcassidy2000/each-problem/commit/4522241192f625d0fdd052f77cfe72eb7c133d4e) for at least three tokens, together with the full scalar commutant, rules out a single nonscalar nonzero head under those hypotheses.

For a second index-two example impose c=ℓ(u) on the sign and translation u, where ℓ is any linear functional on V. The same D and U=V give the same dimension two. But the nonidentity signed pairing squares to (−1)^ℓ(e), by transporting the entry from (x,x+e) to (x+e,x). Thus the commutant algebra is R⊕R for ℓ(e)=0 and C for ℓ(e)=1. The count of allowed pairs does not recover the multiplication.

## Archive parallels

- [Mechanical words and parallel tiling classes](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L7292-L7298): preserve the named carriers, not just their count. Here D-equivalent coordinate pairs are the carriers.
- [Tent-power overlap kernels](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L22981-L22984): distinct correlation layers can share a scalar read. Here dimension is unchanged while the pairing square changes sign.
- [Three observer categories](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49162-L49168): a quotient can preserve one displayed quantity while forgetting the anchor of another. Here orbit count misses the twist, and algebra type detects it.
