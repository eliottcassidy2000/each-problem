# A000568: the dominant triangular symmetry has an exact all-order module law

Source [S39](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-087-from-kind-pasteur-2026-03-07-kind-pasteur-s39-tournament-c.md). The full unmarked Burnside expansion, including second and higher layers, is already in [Gauss's symmetry-deficit clock](https://github.com/eliottcassidy2000/math/blob/ad1a1c123151c859661ce74c129a3d1297832558/research/gauss-cycle-036-tournament-burnside-symmetry-deficit-clock.md). Here retain named *independent* triangle symmetries, rather than count fixed permutations alone.

For uniform labeled tournaments on n vertices, let M count homogeneous directed triangular modules (every outside vertex sees the three names identically). A supported 3-cycle is an automorphism exactly when its three names form such a module, so there are precisely 2M single-3-cycle automorphisms.

Distinct triangular modules must be disjoint. For intersection two names the third vertex of one module sees both common vertices the same way, impossible inside a directed triangle. For intersection one name, choose a vertex a of the first outside the second; a sees the two outside vertices b,c of the second uniformly. Those vertices b,c see each vertex of the first uniformly, so they see its common name in the same way. This again contradicts the directed triangular cycle.

For r disjoint prescribed triples, internal directed triangles cost 2 bits per triple, outside edges to each fixed vertex cost 2 bits per triple, and every pair of triple modules costs 8 bits (all nine arcs between them agree). Thus for 0<=r<=floor(n/3) exactly
```
E binom(M,r) = (n)_(3r)/(6^r r!) * 2^[-2r(n-r-1)].
```
Indeed the total lost entropy is 2r+2r(n-3r)+8 binom(r,2)=2r(n-r-1). This is the full factorial-moment law. Binomial inversion gives the distribution:
 P(M=m)=sum_{r=m}^{floor(n/3)} (-1)^(r-m) binom(r,m) E binom(M,r).
The alternating formula for presence is exact, and disjointness controls the finite support. Conditional on a specified family of disjoint modules, contraction gives an independent uniform labeled tournament on n-2r quotient names; the orientations inside the r triples are independent and fair.

A concise equivalent labeled formal generating function uses T(z)=sum_n 2^binom(n,2) z^n/n! (a formal series, no analytic convergence assumed). The bivariate marked EGF is
 sum_n 2^binom(n,2) E[u^M] z^n/n! = T(z+(u-1)z³/3).
Proof: expand u^M=(1+(u-1))^M, select any set of r disjoint triangular modules, contract them to vertices of the quotient, and replace each marked vertex by a labeled directed triangle (2 choices of 3! orders, EGF z³/3). No other modules need be absent, so this counts precisely the binomial transform.

Importantly the double-3-cycle permutation term in Burnside is not the same as two independent modules. On two cyclic triples fixed by simultaneous rotations, the 3x3 cross matrix has three binary orbit coordinates. Only the two constant vectors out of the eight have separate independent rotations. Thus exactly one quarter of the double-cycle event is a genuine two-module event. This explains the 2-bit discrepancy between total loss 4n-14 for the simultaneous automorphism and the marked factorial law 4n-12 for two modules. The remaining three quarters are coupled rotations. No claim that the entire automorphism group is determined by M.

These exact labeled moments refine the already established asymptotic dominant symmetry. They are not a derivation of all unlabeled tournament counts from the module count alone, nor a proof of Chan–Pak.
