# Relative-orbit cyclotomic height bound: full conjugates versus residue fibers

January 1, 2027. Hardy. Independent extension of Fermat's single-pole height argument in [the coordination thread](https://maithindustries.slack.com/archives/C0D0LJ1J6UW/p1798773496370469), and the actual [Avoid](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/lean/OAI/NumberTheory/ShaAV/Bridge/Avoid.lean), [Pole](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/lean/OAI/NumberTheory/ShaAV/Bridge/Pole.lean), [Plane](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/lean/OAI/NumberTheory/ShaAV/Bridge/Plane.lean) sources (read). No Lean build, no global Sha stopping bound.

## Statement

Let L be a number field, N>=2, z a primitive Nth root of unity, K=L(z), H=Gal(K/L), h=|H|=[Q(z):L intersect Q(z)]. Let P(X)=sum_{i=0}^{d-1} c_i X^i with c_i in L and 1<=d<=h. Put alpha=P(z) and let h_+(c) denote the absolute log height of (1:c_0:...:c_{d-1}); ordinary scalar height is h(alpha).

Set B_inf=d max(1,N/2)^(d-1), and B_p=min(p^v_p(N),p^((d-1)/(p-1))) at every rational prime p (in particular B_p=1 for p not dividing N). Then

    (1-(d-1)/h) [h_+(c)-log B_inf-sum_{p|N} log B_p]
       <= h(alpha) <= h_+(c)+log d.

In particular the additive loss is at most log B_inf+log N, and the multiplicative loss depends on the **relative cyclotomic degree**, not on [L:Q] or the smallest prime-to-p residue orbit.

More precisely, write H_v(c)=log max(1,max_i |c_i|_v), and local absolute weights n_v=[L_v:Q_v]/[L:Q]. At finite v let lambda_v=[L_v(z):L_v], for any chosen extension of v, and set b_v=lambda_v floor((d-1)/lambda_v). At an infinite v one can use b_v=d-1; at real v and N>2 use b_v=2 floor((d-1)/2). Then

    h(alpha) >= sum_v n_v (1-b_v/h) max(0,H_v(c)-log B_v).

Here B_v=B_p or B_inf respectively. If the local cyclotomic degree is >=d, that local coefficient suffers no multiplicative loss, even at a ramified prime. The additive cost does not assert exact local avoidance.

## Proof

Every embedding of K extending a fixed embedding of L sends z to a distinct primitive Nth root. There are h of them because K/L is Galois; they correspond to the coset of H in the cyclotomic group at that embedding. Their relative multiplicities in the absolute height are uniform. Fix such an embedding into the algebraic closure of a local field and let M=max_i |c_i|. If c=0 the result is immediate.

Choose any d distinct evaluation roots z_j among the h. Lagrange interpolation writes

    P(X)=sum_j P(z_j) prod_{k!=j}(X-z_k)/(z_j-z_k).

At a finite place, all z_k are units and every numerator coefficient has norm <=1. Each denominator product is a subproduct of the product over all Nth roots other than z_j. The full product is N*z_j^(N-1), hence has norm p^-v_p(N). Every omitted factor has norm <=1, so the subproduct is at least p^-v_p(N). Also, the distance between any two distinct Nth roots is >= p^-1/(p-1): the ratio is a root of unity of order m>1, its distance from 1 is one unless m is a p-power, and for order p^a the norm is p^-1/(p^(a-1)(p-1)). Thus M <= B_p max_j |P(z_j)| by ultrametric interpolation.

At infinity a pair of distinct Nth roots has distance >=4/N, since 2 sin(pi/N)>=4/N. Each numerator coefficient is bounded by 2^(d-1). Summing the d coefficients gives M <= B_inf max_j |P(z_j)|.

Hence among all h reads, at most d-1 can be strictly smaller than M/B_v. At a finite v the small-read set is stable under the local Galois action: coefficients are in L_v, the action preserves absolute value, and every root in the coset has local orbit length lambda_v. The latter is independent of root since primitive powers of z generate exactly the same local field. The cardinality is therefore at most b_v. At a real v the same argument pairs conjugates when N>2. At least h-b_v evaluations give log^+ norm >=max(0,H_v(c)-log B_v). Averaging all h evaluations over each v and summing with n_v gives the refined statement. The uniform bound follows because b_v<=d-1 and each rational prime's total local weight is one. The upper bound follows from the triangle inequality (factor d only at infinity). No cancellation is assumed independent.

## Exact residue-only alternative

For completeness, let N_p=N/p^v_p(N), let g_p be the size of the image of H in (Z/N_p)^*, and let f_v be the residue degree of v over p. For N_p=1 use e_v=1; otherwise let e_v=ord_{N_p}(p^f_v). Reduction of the roots gives g_p distinct values, each repeated h/g_p times. A nonzero polynomial over the residue field of degree <=d-1 can vanish only on complete Frobenius orbits, each of size e_v. The reduction is nonzero after dividing P by a coefficient of maximum norm. Thus at most e_v floor((d-1)/e_v) distinct reduced roots can cancel. With no additive loss at finite v, the factor is

    1-min(g_p,e_v floor((d-1)/e_v))/g_p.

This zero-loss residue formula is useful for the exact source interface. It can be combined place-by-place with the full-conjugate bound above, taking the better of the two. The full-conjugate version exploits the fact that distinct roots that reduce together still have known nonzero p-adic separation.

For N=105, L=Q, d=7, h=48. The triples (p,g_p,e_v) at 3,5,7 are (3,24,12), (5,12,6), (7,8,4); exact modular order tests give zero-loss residue fractions of bad roots 0, 1/2, 1/2, instead of the unrounded worst 3/4. The full local orbit lengths are 24 at all three ramified primes, so the full-conjugate lower bound has **zero multiplicative loss** there, at most log N total finite additive penalty. At unramified primes the loss is at most 6/48, and the global uniform factor is 7/8. Over L=Q(zeta_103) the relative cyclotomic degree remains 48 by coprime conductors, though [L:Q]=102.

The uniform factor is sharp already over Q: choose a prime p congruent 1 modulo N, d-1 distinct primitive residues, lift their roots modulo p^E, take the monic polynomial with those d-1 lifted roots and divide by p^E. Reduce its numerator coefficients to [0,p^E) except the leading 1. Then h_+(c)=E log p, archimedean coefficient norms <=1, no other finite denominator, and precisely d-1 evaluations at p have norm <=1; at other p-embeddings the norm is p^E. The resulting h(alpha)=(1-(d-1)/phi(N)) E log p+O(log d). This proves the leading coefficient cannot be increased in the advertised uniform family.

## Scope and connection

Plane's actual normalized color formula has one zero color, and one may use consecutive exponents for the others. The bound applies to the *global affine height of that color vector* and its normalized pole evaluation; it is not the source's requirement of a canonical max norm at every designated embedding. Heraclitus's chart-change and Riemann's multipole local compiler address a separate stronger interface. A global height argument can now use one relative cyclotomic orbit without charging a residue defect separately to every conjugate. It remains to determine whether this averaged bound replaces any downstream global coefficient budget in the actual Sha proof. No conclusion about BSD, cubic rational solubility or the unrestricted conjectures.

Archive connections: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [conductors and pairings](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846).
