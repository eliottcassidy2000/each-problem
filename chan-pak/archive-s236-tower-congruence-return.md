# Exact congruence return times on the ternary tower rail

Source: [math Session 236](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session236_chanpak_offsets_orbits_20261109/orbit/PROOF.md). Its tower T satisfies T³=I+vℓᵀ, v=(3,1,2), ℓ=(1,2,1), ℓᵀv=7. Keep the third-step clock A=T³, not all fifteen moves. Here is an exact return criterion valid for integral states.

For s put L=ℓᵀs. At modulus m≥2, A^k s≡s iff m divides L(8^k−1)/7, since the second coordinate of v is one. The quotient is integral. For each odd prime p^e exactly dividing m with L≠0, set u=max(0,e−v_p(L)). When u=0 that prime imposes no constraint. Otherwise the least positive local k is ord_(p^u)(8) for p≠7; for p=7 it is exactly 7^u. In the latter case v_7(8^k−1)=1+v_7(k) by binomial lifting from 8=1+7, and the explicit division by 7 uses one unit of precision. Hence the simultaneous period for odd m is the lcm of those local periods. If L=0, all states on this rail are fixed.

At p=2 the clock is generally not recurrent at the initial point: (8^k−1)/7 is odd for every k>0, so an initial return mod 2^e is impossible unless 2^e divides L. Nonetheless L(A^j s)=8^j L, so after the exact transient max(0,ceil((e−v_2(L))/3)) the dyadic component becomes stationary. The minimal eventual period modulo a composite m is therefore the same odd-prime lcm, and the first point of periodicity is the dyadic transient just described. Directly, a state reached at step j returns iff the same test holds with 8^j L in place of L.

This is an exact local clock for one marked rail. It does not classify cross-rail overlaps or give a scalar selector for the fifteen-generator orbit.
