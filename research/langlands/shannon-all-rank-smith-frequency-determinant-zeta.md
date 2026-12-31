# All-rank and arbitrary Smith-conductor determinant trace formula

This completes the [full-rank formula](https://github.com/eliottcassidy2000/each-problem/commit/d6d1246b970e4da6adcf3fec0369a88ff2a13f96) and Ramanujan's [rank-k shell extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798713701181229). Same notation, Q=1/q, t=q^(-s), ℓ=n−k. For B=diag(I_k,0) the entire first-clock sum collapses:
    I_(n,k)(1,s)=(-1)^k q^(-n(n+1)/2+ℓ(ℓ+1)/2)
                   · (1−t) ∏_(j=1)^ℓ(1−Q^j)/∏_(j=k)^n(1−t Q^j).
At k=0 cancel 1−t to recover J_n; at k=n this is the full-rank result. This is a rational identity for every complex t in the convergence domain. At t=1 with k>=1 the integral is zero, as expected.

Proof: define f_a=t^a J_a(s) and S_a=∑_j(-1)^j q^binom(j,2)[a j]_q f_(a−j)=(-1)^a q^binom(a,2)(1−t)/(1−tQ^a), already proved. Ramanujan's rank Fourier sum, by first summing maps with image in a subspace of ker B and applying subspace-lattice Möbius inversion, gives after interchanging two FINITE sums
    q^(n²) I_(n,k)(1,s)=∑_(i=0)^ℓ q^(ni)[ℓ i]_q S_(n−i).
Insert S_(n−i) and use ni+binom(n−i,2)=binom(n,2)+binom(i,2)+i. For |t|<1 expand 1/(1−tQ^(n−i)):
    q^(n²) I = (-1)^n q^binom(n,2)(1−t)
          · ∑_(h>=0) t^h Q^(nh)∏_(j=0)^(ℓ−1)(1−q^(h+1+j)).
Factor each term of the product as −q^(h+1+j)(1−Q^(h+1+j)). The product becomes (-1)^ℓ q^(ℓh+ℓ(ℓ+1)/2)(Q;Q)_(h+ℓ)/(Q;Q)_h. The remaining sum is precisely the previous finite-q generating identity with parameter tQ^k. Its value is (Q;Q)_ℓ/∏_(j=0)^ℓ(1−tQ^(k+j)). This proves the formula; continuity gives endpoints of convergence.

Now allow a general matrix frequency C over the local field in ψ(tr CX), and write its Smith diagonal π^(-r_i) (zero diagonal allowed), with r_i integral and no restriction on signs. Unimodular changes of variables reduce to that diagonal. Let k=# positive r_i and D=Σ_(r_i>1)(r_i−1). For any maximum r_max>=2 average left transformations I+π^(r_max−1)U. Orthogonality forces exactly the columns with r_i=r_max to be divisible by π, since all lower-conductor entries vanish from that residue pairing. Rescale those columns and only those, earning q^(-(n+s)) per column, and decrement their r_i. Iterating gives the **exact Smith frequency formula**
    ∫_(M_n(O)) ψ(tr CX)|det X|^s dX
       = q^(-D(n+s)) I_(n,k)(1,s).
Conductor-zero or integral entries have trivial character. Thus the whole Smith spectrum enters through two named scalars, positive rank k and total excess D, rather than an arbitrary grounded subspace. This is only the trivial representation coefficient on the integral matrix ball; it does not verify the GLn source's global zeta or cover theory.

Source [pinned Godement–Jacquet definitions](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L15461-L15660). Archive lenses: [prime determinant tariff](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871).
