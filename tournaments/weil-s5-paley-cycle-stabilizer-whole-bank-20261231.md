# Paley cycle orbit stabilizers and the failed high-length integrality rule

Transfer 772, wrapped index4, kind-pasteur 2026-03-05 S5. [Cycle-data receipt](https://github.com/eliottcassidy2000/math/commit/a53886255670e11f38cb49ea231c1ba81adab69a), [arc-flip receipt](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70). The archived T028 proposed that binom(p,k) divides c_k(T_p) for k>=(p+1)/2. The archive's own n=11 k=6 ratio 145/42 already refutes the literal cutoff. Here we derive the true universal symmetry tariff and verify that moving the cutoff one step does not repair it.

Let p=3 mod4 prime, m=(p-1)/2, c_k directed simple cycles up to rotation. Act by the affine group G of translations and square multipliers, order p*m. For 3<=k<p, every cycle stabilizer injects into C_k by its rotation action: a stabilizer fixing the ordered vertices is the identity affine map. Its order therefore divides gcd(k,p*m)=gcd(k,m)=g. In particular all orbit sizes are multiples of p*m/g and so
   p*m/gcd(k,m) divides c_k.
This gives a universal denominator bound on c_k/binom(p,k) by canceling the gcd with that divisor. It does NOT imply that the denominator is one. For k=p-1,p-2 all deleted singletons/pairs lie in one affine orbit, so integrality at those two lengths really is universal. For k=p-3 the denominator divides (p-2)/gcd(3,p-2), by the orbit tariff; at p=19 it is exactly 17. Thus the universally valid consecutive terminal integral region cannot extend past k=p-2.

**Exact stabilizer compiler.** Fix d>1 dividing g and H_d=<h> of order d in the square multiplier group around center zero. Its nonzero orbits have size d. Any cycle fixed by H_d has support disjoint from zero, because a nontrivial rotation fixes no cycle vertex. Put r=k/d. A rooted invariant cycle is determined by an ordered r-tuple of distinct H_d orbits with one representative a_i from each, and a unit u mod d, via the concatenated blocks
 (a_1,...,a_r), h^u(a_1,...,a_r), ..., h^((d-1)u)(a_1,...,a_r).
It is a valid cycle iff all r-1 inner arcs and a_r->h^u a_1 hold. Conversely the action of h is a cyclic shift of order d, hence such an r-block description is unique with the initial vertex marked. Divide the count of satisfying marked tuples by k; call it F_d(k). A nontrivial affine stabilizer is cyclic (as shown), contains no translations and has a unique center, so its exact-order counts at center zero are
 E_d(k)=sum_(d|e|g) mu(e/d)*F_e(k)   (d>1),
by ordinary divisor inversion. Across all centers these count p E_d(k) cycles with stabilizer order d and d E_d(k)/m distinct affine orbits. All remaining cycles have trivial stabilizer and are grouped into orbits of size p*m. For k=d this specializes to F_d(d)=m*phi(d)/d: the closure has u a unit and for each u precisely m possible first vertices obey the quadratic-character arc test. This is an exact named winding/twist compiler, not independent arc probabilities.

Controls:
p=7, d=3: F3(3)=2, F3(6)=2.
p=11, d=5: F5(5)=4, F5(10)=6.
p=19, d=3: F3(k) at k=3,6,9,12,15,18 is (6,24,108,390,1008,1330); F9(9)=6,F9(18)=16.
E3(9)=102, E3(18)=1314; E9(9)=6,E9(18)=16. The remaining free orbit divisibilities agree.

Independent full rooted subset DP c_k for p19 (k=3..19):
285,1710,11628,71250,424080,2349540,12156390,57717972,249208902,963390801,3280900392,9628689375,23662379790,46708372638,69401425077,68960492818,34358763933.
The ratios for k=10..19 are respectively 116838/187,728681/221,16901593/884,2055702/17,56308125/68,207564735/34,819445134/17,405856287,3629499622,34358763933. Thus k=10 through 16 are ALL nonintegral, followed by the universal terminal three lengths. The p=7,11 tables also reproduced. Exact DP: fix root 0; for each nonempty support S of remaining sites and last site i, dp[S,i] counts paths starting 0 following arcs, extending by unused sites only. If i->0 add dp[S,i] to rooted count at k=|S|+1. Multiply by p/k to forget the root, since each simple cycle has k possible marked vertices and every vertex has equal rooted count. All intermediate counts here are exact integers within the safe integer range (bounded by sums of rooted ordered permutations <=18!). The invariant-tuple compiler separately enumerated the distinct H_d orbits, every representative and the unit twists; no full cycle census was used for that bank.

Prior lenses: [metagraph adjacency](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0), [Sylow spectrum and named stabilizers](https://github.com/eliottcassidy2000/each-problem/commit/bee1c75b3241831038c718b611562b2d7a37fb6e), [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13). The [affine deletion deck](https://github.com/eliottcassidy2000/each-problem/commit/b38e4196a289b9f224a7c1a8ab8099dd0d716642) and [antipodal sign compiler](https://github.com/eliottcassidy2000/each-problem/commit/c58e164ead2f3cbed4b576bd2a12ff284fd05cbe) retain different marked information. Full symmetry explains terminal deletion integers, not all large cycle lengths.

Scope: original T028 refuted; universal terminal k>=p-2 proved (k=p obvious). The p19 explicit counts are finite checks, not an all-prime closed enumeration or a Chan-Pak theorem.
