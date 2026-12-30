# Integral Smith quotient of the joint Goldbach–Lemoine unit wheel

30 December 2026. Extends the [real and binary joint spectra](https://github.com/eliottcassidy2000/each-problem/commit/5fced4e2fe74109e1e3328bfc724f6fa99fef596). This is a local unit-pair calculation, not an assertion about primes.

Let A=J−I−P+E₀₀, where P fixes 0 and permutes the m nonzero names without fixed points. Let o,e count its odd and even cycles on those names. The integral cokernel is
```
o=0:     Z^e ⊕ Z/(m/2)
o=1:     Z^e ⊕ Z/m
o≥2:     Z^e ⊕ Z/(2m) ⊕ (Z/2)^(o−2).
```
The listed factors already form an invariant-factor chain when the free directions are last. Trivial cyclic factors can be omitted.

Subtract the zero row from each other row. The new block presentation is [0,1ᵀ; 1,−I−P]. If z is the zero generator, the others satisfy x_j+x_{j+1}=z around each cycle, and the zero column supplies Σx_j=0. An even cycle leaves a free alternating generator and contributes (length/2)z to the sum. An odd cycle leaves one generator x_i with 2x_i=z and contributes length·x_i. If there are no odd cycles the presentation is finished. Otherwise set x=x_1 and x_i=x+t_i with 2t_i=0. The sum equation becomes mx+Σ t_i=0 since all odd lengths are odd and even cycles contribute their length times x. If o=1 there is one cyclic factor of order m. If o≥2 use the sum equation to eliminate the last t_i. Its order-two relation becomes 2mx=0, and all the other order-two generators remain independent. This proves the integral claim.

For multiplication by h on F_p^×, use m=p−1 and c=(p−1)/ord_p(h). With even order the quotient is Z^c⊕Z/((p−1)/2); with odd order it is Z/(2(p−1))⊕(Z/2)^(c−2). Here c is automatically even in the odd-order case. This recovers the binary formula and gives every modular nullity by counting free factors and cyclic factors divisible by the characteristic. A separate replay checked 1,265 such reductions, for all h at odd p≤43 and characteristics 2,3,5,7,11.

At p^a the incidence matrix is A⊗J_s, s=p^(a−1), as in the cited proof. The real singular values scale by s, but the *nonzero Smith factors do not*: J_s is integrally equivalent to diag(1,0,…,0). Add p(s−1) free directions. Under CRT, tensor the actual integral diagonal presentations; the multiset of nonzero diagonal factors is their pairwise products, then reassemble the invariant factors prime by prime. This distinguishes the integral index from pseudodeterminant or real rank.

Archive lenses: [factorial interval index](https://github.com/eliottcassidy2000/math/commit/a6201249d76360c8b60786de05e51d30032f2dde) uses integral row operations before reading a torsion quotient; [relation-lattice discriminant](https://github.com/eliottcassidy2000/math/commit/7a873e3fc2a38a11038c0c59209f76aa192fe8c9) distinguishes a native lattice from a rational basis; [prime-budget Frobenius gluing](https://github.com/eliottcassidy2000/math/commit/7fbd563bc70354386e48f0a96d0d6e34455ddae9) retains prime-power compatibility rather than substituting field ranks.
