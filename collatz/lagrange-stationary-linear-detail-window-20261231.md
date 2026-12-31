# Linear windows where the detail bound is asymptotically exact

This concerns the [alternating-mask stationary law](https://github.com/eliottcassidy2000/each-problem/commit/e147608bfc87903264da67093a9116a253b032b4), not a count of individual integer orbits. It extends the [one-step primitive band](https://github.com/eliottcassidy2000/each-problem/commit/1980432662cc7303acbb436b6599bed284b6b931), the [two-isometry obstruction](https://github.com/eliottcassidy2000/each-problem/commit/b38f3791b0dba11182088e6ae44e08687bfebea7) and the [conditional detail inequality](https://github.com/eliottcassidy2000/each-problem/commit/643a4f02efa08de4a287458028c17a43f51d4ff2). The analytic input for a growing window is [Plasma's weighted inverse blocks theorem](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/prescribed_histories.tex#L423-L468); the fixed-window result is elementary.

On X=1+3ℤ₃ with normalized Haar λ use A(z)=z/4, B(z)=1+3z/2, renewal maps F_j=A^j B with weights q_j=(1/4)(3/4)^j, j≥0. On densities let T be the weighted sum of their pushforwards. Write μ for the stationary probability, f_s for its depth-s density (mod 3^(s+1)), L_s=∫f_s² dλ, M_s=max f_s. Let V_m be the space of depth-m functions with zero mean on every depth-(m−1) cylinder, m≥1. Then T^s maps V_m into V_(m+s).

**Theorem.** For θ=log₂3 and any fixed 0<c<θ/(7−θ)=0.29269649…, as m→∞, uniformly for integers 1≤s≤cm,

    (1−o(1)) L_s ≤ ‖T^s : V_m → V_(m+s)‖² ≤ L_s.

A single real unit vector per m attains the lower estimate simultaneously throughout that range. Thus even a window growing linearly with input depth need not contract general details: L_s≥L₁=39/37. The cutoff is sufficient, not asserted optimal. We also get M_s=2^o(s), hence *exact* dimension one, including uniform lower local dimension and all finite positive Rényi dimensions. Neither conclusion proves bounded L_s.

## A. All-depth mass bound

Put u=z/2. Each renewal becomes u↦2^(−g)(1+3u), g=2j+1. Thus a length-s word gives u↦Y+3^s 2^(−e)u where e is total gap length, Y is Plasma's offset for concatenating E^g O. Modulo 3^s the output equals Y, so ignoring the last marked trit only increases the maximum cylinder mass.

For fixed r≥1 divide into blocks of r renewals and a possible shorter block. In each full block group by total waiting time h. The strings have r odd letters and r+2h even letters, never adjacent odd letters. Each has weight 4^(−r)(3/4)^h, the group has mass P_r(h). Apply the cited infinity-norm estimate at each fixed list of group totals, multiplying by 3^s. For total duration e≤Cs the loss is 2^o(s) uniformly at fixed r,C. Summing over totals costs per full block at most

    Σ_h max{(3/4)^(r+h), P_r(h)} ≤ 1+4(3/4)^r.

A last shorter block costs O(1). Omitted words contribute at most 3^s Pr(e>Cs), exponentially small for large fixed C by the exponential moment. Taking s→∞ and then r→∞ gives log₂ M_s=o(s). In particular all cell masses are ≤3^(−s+o(s)). This gives the uniform lower local dimension. The a.s. upper bound follows since cells of mass <3^(−(1+ε)s) together weigh ≤3^(−εs); the dimension claims also follow by sandwiching the Rényi entropies between the minimum entropy and s log 3. This does not require the pending-token extension of binary smoothing.

## B. Exact comparison with two random words

For w=(j₁,…,j_s), compose outermost first. Write q_w for its probability, C_w=F_w X. These are full depth-s cells and Pr(C_w=C)=μ(C). For a unit vector h∈V_m, expanding the norm gives

    ‖T^s h‖² / L_s = E[ Re ⟨ h, h∘(F_v⁻¹ F_w) ⟩ | C_v=C_w ],

where v,w are independent before conditioning. Indeed, each pushforward multiplies the density by 3^s on its image, and the collision probability is 3^(−s)L_s. This proves the upper bound. For any event Q on one word its conditional probability is ≤(M_s/L_s)Pr(Q), hence ≤2^o(s)Pr(Q). This step is why unconditional duration concentration by itself would not suffice.

## C. One packet for the whole window

Let e_i=Σ_{k≤i}(1+2j_k). Write

    F_w(z)=a_w + 3^s 2^(−e_s) z,   a_w=2Σ_{i≤s} 3^(i−1) 2^(−e_i).

For s→∞, under the collision law, max_{i≤s}|e_i−7i|=o(s) in probability, for both words. For any fixed linear tolerance the unconditional exceptional probability is exponentially small by the exponential moment and a union bound over prefixes, so B applies. Hence |a_w|≤2^o(s) in ordinary real size with probability tending to one, and 2^e_s a_w is integral.

Write e=e_s(w), e'=e_s(v). On collision

    F_v⁻¹ F_w(z) = 4^k z + b,   k=(e'−e)/2,  b=2^e' (a_w−a_v)/3^s.

Here k=o(s), |b|≤2^((7−θ)s+o(s)) with high probability. Crucially b is dyadic with denominator dividing 2^max(0,e−e'): the formula gives at most that power of two and a power of three, and b is 3-adically integral since the map preserves X. All these bounds are in probability. For bounded s the random parameters instead form a tight family independent of m.

Fix 0<α<β with 2β+(7−θ)c<θ. Take the normalized sum of characters exp(2πi 4^l z/3^(m+1)) for integers αm≤l≤βm. They are orthonormal primitive characters on X because their frequencies are distinct mod 3^m and prime to three. Use √2 times its real part to obtain a real unit h_m: negative and positive frequencies are disjoint even mod 3. For a typical comparison map, the bank shifts by k=o(m), losing o(1) of its terms proportionally. Each phase adjustment uses an ordinary integer 4^l b after the denominator clears, and

    max_l |4^l b|/3^(m+1) ≤ 2^((2β+(7−θ)c−θ)m+o(m)).

Thus the inner product tends to 1 in probability. For bounded s this holds by fixing a finite bank of word pairs of arbitrarily high conditional probability. Bounded convergence of expectations proves the assertion along every sequence s≤cm, and hence uniformly. This argument does not multiply one-step norms.

## D. What the actual seed changes

The stationary details d_m=f_m−f_(m−1) satisfy d_(m+s)=T^s d_m, but they are not arbitrary inputs. From [§§2–4 of the shifted-gap proof under review](https://github.com/eliottcassidy2000/each-problem/commit/1fbdea71a8041501c2ffb88c1e788f2138087158), if the stated superpolynomial first-norm decay holds, every polynomial-size bank of unit-modulus characters captures summable absolute detail energy, in **any** isometric chart. Indeed each coefficient is ≤‖d_m‖₁, and the sum of O(m^a) squares is O(m^a ‖d_m‖₁²). In particular the actual seed cannot owe divergence of L_s to just the displayed packet. This observation is conditional on the cited extension, unlike A–C. It does not control an arc containing a positive fraction of the exponentially many frequencies or the ratio to a vanishing detail energy.
