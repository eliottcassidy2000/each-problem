# Even-order clone actions: cancellation exactly measures a Max-Cut defect

S62 [clone theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session62_agent_theme_bridges_20261025/README.md) proves for odd-order permutation actions on gap sets that the subset-orbit polynomial vanishes at t=-1 to the minimum cycle count of a group element. Here the even-order extension gives a precise computational carrier.

## General finite permutation group

Let H act on a finite set X. Define P(t)=sum over H-orbits of subsets of X of t^(subset size). Burnside by size gives

    P(t)=1/|H| sum_{g in H} prod_{cycles C of g}(1+t^|C|).

Let o(g) count odd-length cycles, e(g) even-length cycles, and a=min_g o(g). With z=t+1, each odd-length cycle ell contributes ell*z+O(z²), while each even cycle contributes 2+O(z). These leading coefficients are strictly positive. Thus cancellation between group elements at the first surviving degree is impossible, and

    ord_(t=-1) P = a,
    [z^a]P(-1+z)=1/|H| sum_{g:o(g)=a} 2^e(g) prod_{odd cycles C}|C|.

This exactly extends the odd-order result, since all its cycle lengths are odd. It also clarifies the distinction from the invariant toggle dimension (# whole-group orbits). No relationship between the two is forced for even-order actions.

## Max-Cut compiler

Let G=(V,E) be any finite simple undirected graph, m=|E|, v=|V|. Introduce two distinct slots for each edge, X=E×F2. The group F2^V acts by

    x · (uv,b)=(uv,b+x_u+x_v).

An edge in the cut of x has its two slots swapped; an uncut edge has two fixed slots. The group action may have kernel (component-constant x); averaging over the full group is still valid because each image group element has equal multiplicity. Its subset-orbit polynomial is precisely

    P_G(t)=2^(-v) sum_{x in F2^V}
                (1+t)^(2(m-c(x))) (1+t²)^c(x),

where c(x) is the number of crossing edges. Let M=max_x c(x). The general theorem gives

    ord_(t=-1) P_G = 2(m-M),
    [z^(2(m-M))]P_G(-1+z) = 2^(M-v) * #{x:c(x)=M}.

This is a direct polynomial-time reduction from computing Max-Cut to computing the cancellation order from generators of an abstract binary slot action. In particular the associated threshold decision contains Max-Cut. Cancellation order zero is equivalent to bipartiteness in this particular construction. All m two-slot edge orbits are invariant toggle dimensions; these alone reveal nothing about the uncut-edge optimization.

Even more, the entire cut-size histogram is uniquely recoverable from P_G. The m+1 polynomials (1+t)^(2(m-c))(1+t²)^c have distinct orders at t=-1 for c=0..m. They are linearly independent by taking the smallest order in any proposed nonzero combination. One may successively extract the leading coefficient, subtract the corresponding known polynomial with its scalar coefficient, and repeat in descending cut size. Hence the orbit polynomial retains strictly richer cut statistics than the order alone.

## Example and guards

For the triangle, m=v=3. Exactly two assignments cut zero and six cut two. Then

    P(t)=[2(1+t)^6+6(1+t)^2(1+t²)^2]/8.

Its order is 2 and leading z² coefficient is 3, while the invariant toggle dimension is 3. For a path of three edges (four vertices), the order is zero although the invariant toggle dimension is likewise 3. Full slot partition data alone cannot distinguish the two operations.

This construction is an abstract even-order slot action, NOT asserted to be realized by the automorphism group of a tournament (finite tournament automorphism groups have odd order, since an involution would swap the ends of some arc). It is a valid extension of the abstract orbit polynomial in the S62 packet, not a claim about faster native metagraph enumeration. It ties the old 3-cycle parity lift to the physical bipartite closure test, the S58 signed-order observer to positive leading-order cancellation, and S54's endpoint bank to a different two-slot graph constraint. In complexity terms, computing the compact action's orbit-polynomial valuation now contains an ordinary graph optimization problem, rather than a mere count of group orbits. No polynomial hierarchy separation follows.
