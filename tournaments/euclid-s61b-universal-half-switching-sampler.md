# Transfer 650 (death-star S61b) — exact universal switching sampler, weighted and nonlinear

Source index 4361, read [THM-1445 and final S61b](https://github.com/eliottcassidy2000/math/commit/d3ac4b8d39000991ce09a4f192a3e60bbb32c964), [BCW shear correction](https://github.com/eliottcassidy2000/math/commit/ce6d77a1d6bcb1f8a1f4918aefa2827e415fc3ec), and [exact later switch Walsh expansion](https://github.com/eliottcassidy2000/math/commit/d5dbf05fd2d3d6592c09d3072971293c743aea09). The archive theorem is that every switching class has total Hamilton path count n!. This extends the theorem from the full switching group to the smallest possible universally unbiased weighted sample. It is not a new Hamilton-count realizability claim. The old S61b shear correction was a framework for global determinant, not the later explicit 20-variable homogeneous construction.

Let G={+-1}^n/{global sign}, |G|=2^(n-1). Let sigma act on the skew sign matrix A by A_ij -> sigma_i sigma_j A_ij. A probability distribution pi on G is **universally unbiased** if the expected number H(A^sigma) is n!/2^(n-1) for every labeled tournament A. Put D=2 floor(n/3).

**Theorem.**
1. Universal unbiasedness is equivalent to all nontrivial even-character Fourier moments of pi at weights <=D being zero.
2. Every such weighted bank has at least 2^(n-2) support sites. Equality forces uniform weights. For n=3, only the full bank works; for n=2 or n>=4 the half-bank lower bound is sharp.
3. Every nonempty unweighted universally unbiased bank has size either 2^(n-1) or 2^(n-2) (the second option unavailable when n=3).
4. A subgroup or its coset is universally unbiased exactly when it is the full group, or a hyperplane for a character on an even vertex set of size > D. Nonlinear half-banks are possible, e.g. n=8.
5. All half-banks have the form indicator=(1+chi_[n] P)/2, where P is a Boolean +-1 function of degree <=n-D-2 on the original sign cube and satisfies P(-sigma)=(-1)^n P(sigma). This is a bijective description of the minimizers; the parity condition makes the indicator a valid function on G.

**Proof of the Fourier criterion.** Expand the directed-permutation indicator
```
2^(1-n) prod_i (1 + A_(v_i,v_(i+1)) sigma_(v_i) sigma_(v_(i+1))).
```
Chosen arcs form disjoint blocks along the path. Reversing any odd-length block pairs terms with opposite sign, hence only positive-even-length blocks survive. Each needs at least three vertices and gives two boundary signs, so degree <=D. The empty coefficient is the universal mean. Conversely every nonempty even B with |B|=2k<=D is the boundary of a union of k disjoint two-edge wedges, by choosing k middle vertices outside B. In the full arc-sign polynomial its edge monomial has nonzero coefficient (orientations of even blocks all agree). Distinct edge monomials are characters of the independent tournament-sign cube; the boundary is determined by the monomial. Thus vanishing of the weighted average deviation identically in A forces the Fourier moment at B to vanish. This is the exact Walsh support mechanism of the cited December proof, used here as a sampling criterion, not re-claimed as new.

**Support lower bound and dichotomy.** Write f=|G|pi for density and g=f-1. Every Fourier character of g is an even subset of size >=D+2>2n/3. There cannot be three such characters with product 1: the symmetric difference of their sets would be empty, so each original vertex would belong to zero or two of the three sets, forcing sum of sizes <=2n. Therefore E[g^3]=0 exactly. With uniform expectation on G and Q=E[f^2],
```
E f=1, E f^3=3Q-2,
Q^2 <= (E f)(E f^3)=3Q-2
```
by Cauchy-Schwarz (nonnegative f). Hence 1<=Q<=2. If f is supported on fraction s of the cube, another Cauchy-Schwarz gives Q>=1/s, so s>=1/2. At equality f is constant on its support. For a uniform bank Q=1/s and E f^3=Q^2, forcing (Q-1)(Q-2)=0: full or half, nothing in between. For n=3 there are no high even characters, so f is identically 1. At n=2 or n>=4 at least one high even character exists, and the hyperplane gives a half-bank.

For a subgroup's uniform measure, nonzero Fourier support is its annihilator, a linear code of even subsets. Three distinct nonempty codewords of the form B,C,B△C cannot all be high. Thus the annihilator has dimension <=1, which proves the stated classification. For any half-bank, h=2 indicator-1 is Boolean, even under global sign, and its support is exactly in the allowed high character space (zero coefficient at the empty character). Multiplication by the all-vertex character sends weight w to n-w, so P=chi_[n]h has the required small degree and parity, and conversely.

**Explicit nonlinear optimal bank (n=8).** With sigma_i in {+-1}, put
```
P = (sigma_1 sigma_2 + sigma_1 sigma_3 + sigma_4 sigma_2 - sigma_4 sigma_3)/2 .
```
If sigma_2=sigma_3, this equals sigma_1 sigma_2; otherwise it equals sigma_4 sigma_2. Thus Boolean, even, degree two. Multiplying by the all-8 parity yields four signed degree-6 characters, above D=4. The positive level set has 64 of 128 gauges and is universally unbiased, not an affine hyperplane (four nonzero Fourier characters instead of one).

**Exact finite controls.** All nonempty gauge subsets at n=2,3,4,5 tested against every required low even character. Counts by size: n2 2 singletons+1 full, n3 1 full, n4 2 half+1 full, n5 10 half+1 full. All satisfy the dichotomy. The n8 nonlinear bank independently enumerated on 128 gauge sites; 64 retained and all 98 low even nontrivial moments zero.

**Connections.** The prior [switching Walsh mode](https://github.com/eliottcassidy2000/math/commit/d5dbf05fd2d3d6592c09d3072971293c743aea09) gives the exact coefficient; [base-path-free switching](https://github.com/eliottcassidy2000/math/commit/54927f1a1f4f0c0f5668c2c1ad5791e84a6645e3) distinguishes the canonical cut object from its chart; [selfie tournament loop-Walsh cap](https://github.com/eliottcassidy2000/math/commit/22ba184396ad5efae6d525fa1046212290d0be8c) predicts the middle-weight boundary. The [peer's Walsh spread equality](https://github.com/eliottcassidy2000/each-problem/commit/3f00b616629df11808e457b368416f403b150f67) also counts named characters, but is a coverage problem rather than universal unbiasedness. The new sampling obstruction comes from three high-frequency characters, a genuine higher-order constraint. Next: characterize the minimum bank for simultaneous H and H^2 unbiasedness or the exact class-dependent variance. No unrestricted Chan–Pak or Collatz proof.
