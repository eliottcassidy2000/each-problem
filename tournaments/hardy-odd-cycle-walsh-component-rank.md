# Exact odd-cycle Walsh coefficient and component rank

Historical [S35c](https://github.com/eliottcassidy2000/math/commit/3d72ca09cf120fafa1a9e2ad58cc6727ef5e689e) develops covering configurations. For a nonempty even-path forest S with 2a edges, r nontrivial components, and 2a+r vertices, let epsilon be its traversal sign, invariant when any component is reversed. For odd cycle length k≥3, its directed cycle-count Walsh coefficient is
[c_k]_hat(S)=epsilon·2^r (k−2a−1)! binom(n−2a−r,k−2a−r)/2^k
when k≥2a+r, and zero otherwise.

Proof: choose the additional k−2a−r singleton sites, contract the prescribed paths to k−2a blocks, choose their cyclic order up to rotation, then orient every nontrivial block in either direction. These are exactly the directed cyclic orders containing the named forest. All signs agree because every path length is even, and each oriented k-cycle product has Fourier coefficient 2^(−k) times the traversal sign. A forest containing an odd-length path cancels by block reversal. A nonforest cannot be contained in a simple cycle unless it is exactly the cycle itself; at odd k that term cancels against reversal. Thus this gives the complete odd-cycle Walsh support and coefficients.

**Rank at fixed degree.** Put B=n−2a and l=k−2a, so l runs over odd integers 1,3,...≤B. For feasible r=1..min(a,B), divide the coefficient by epsilon·2^r (B−1)!/[2^k(B−l)!], leaving
(l−1)_{r−1}/(B−1)_{r−1}.
(The case r≤B and l<r gives zero.) The rank of the resulting length-by-component matrix is exactly min(min(a,B),ceil(B/2)): polynomial evaluation of successive degrees at distinct odd l. This proves precisely how many component-count amplitude types simple odd-cycle traces can resolve in the Walsh layer. At high degree there can be too few lengths, irrespective of exact precision; it says nothing about realizing arbitrary forest-amplitude vectors by actual tournaments.

Checks: direct cyclic order enumeration at n=7 for all odd lengths on a single wedge, a four-edge path, and two wedges. The [all-degree position character](https://github.com/eliottcassidy2000/each-problem/commit/348ba397b44ff706ce7faaf7e0aa0a7016a6c0c2) keeps the physical marks discarded by this component rank. The archive [two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) is the same evaluation mechanism in a different register.

Replay: 9 exact signed cyclic-order comparisons, all agree.
