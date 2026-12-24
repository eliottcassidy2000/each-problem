# Eight specified sites suffice for integral regular path H3

The peer's [ten-site cone transport](https://github.com/eliottcassidy2000/each-problem/commit/16bf9ce35572691cfcd4aec7287f191d35fb24bd) is sharper than my independently derived [28-site direct contraction](https://github.com/eliottcassidy2000/each-problem/commit/902faaac7ed010d4317c42e2767e2165b59f3357). A local face transport now reduces ten to eight. All statements below are in the regular GLMY path complex over Z.

Assume the mixed four-pattern property of the [five-site Omega3 generator theorem](https://github.com/eliottcassidy2000/each-problem/commit/49f70f6b544cb484732893b71147d4e024dba5d3), plus a common strict predecessor for every set of at most eight vertices. Then integral H3 vanishes.

## 1. Transport chosen triangle replacements separately

Retain the oriented simplicial projection g and fixed simplex-to-path map f2 from the H2 proof. A transitive triangle σ is replaced by its signed directed triangle; a cyclic triangle by the cone x_σ*b_σ of its signed edge boundary from one fixed predecessor x_σ. Write b_σ=f1∂σ.

Given a set S of at most five original sites, choose p beating S **only**, not the chosen triangle apices. For every oriented triangle σ⊂S define a signed Ω3 bridge B_p(σ) with
∂ B_p(σ)=f2(σ)−p*b_σ.
For a transitive triangle take p*f2(σ). For a cyclic triangle concatenate the directed edge between x_σ and p with b_σ, with sign chosen to make the displayed difference. Both x_σ,p beat all three face vertices, so the concatenated chains and displayed boundaries are allowed; when x_σ=p take zero. B_p is linear on the oriented faces of S with their signs. Its support is only the face, p, and at most one face apex.

For tetrahedron τ⊂S let f3(τ)=q_τ*f2∂τ with a fixed common predecessor of the support of f2∂τ. A four-site tournament has at most two cyclic triangles: the count is 4−sum binom(outdeg,2), and minimizing the sum with total outdegree 6 gives 2. Thus f3(τ) uses τ, at most two face apices, and q_τ. The cycle
f3(τ)−B_p(∂τ)
has boundary zero since ∂B_p(∂τ)=f2∂τ−p*f1∂²τ=f2∂τ. Its support has at most 4+2+1+1=8 sites. Cone this cycle from a fresh common predecessor. Hence f3(τ) ≡ B_p(∂τ) modulo Ω4 boundaries, without p needing to beat either face apex. On the boundary of a five-site simplex choose the same p for its five facets; summing gives f3∂σ ≡ B_p∂²σ=0. Therefore f3 maps every simplicial 3-cycle to a path boundary.

## 2. Transport the path diamonds separately

For a forbidden shortcut diamond d=(a,b,c)−(a,e,c), fix a predecessor q_d of the support of d−f2g2(d) and define D(d)=q_d*(d−f2g2(d)), antisymmetrically in the two middles. This needs at most six specified sites. Its boundary is d−f2g2(d).

On the same S choose p as above. The cycle
D(d) − (p*d − B_p(g2(d)))
has boundary zero: ∂(p*d)=d−p*∂d and ∂B_p(g2d)=f2g2d−p*∂d. It uses at most four original sites, two chosen face apices, q_d and p, again eight sites. Cone from a common predecessor. Thus D(d)≡p*d−B_p(g2d). The same identity holds with D=0 for transitive path generators, since their B_p is the prefix cone of the directed triangle itself.

For linear coherence fix one reference middle r per forbidden shortcut and define H2 on the usual integral basis by D(d(b,r)). For arbitrary d(b,c), the peer's reference-middle comparison still needs at most eight specified sites: the five sites a,c,b,b',r and the at most three cyclic face apices of those paths. Transport the three prefix cones D(d(b,r)), D(d(c,r)), D(d(b,c)) to a common predecessor via the edge-bridge identity for 2-cycles, and use d(b,r)−d(c,r)=d(b,c). This proves H2(d(b,c))≡D(d(b,c)) modulo Ω4 boundaries. H2 is zero on transitive generators and linear on Ω2.

## 3. Close the five-site generators

Take any generator z of Ω3 on S of size at most five, supplied by the mixed-pattern theorem. Its boundary in Ω2 is supported on S and decomposes into transitive path columns and diamonds within S (use a local reference in each forbidden fiber). Using the comparisons above with one common p of S,
H2∂z ≡ p*∂z − B_p(g2∂z),
f3g3(z) ≡ B_p(∂g3(z)).
Since g is a chain map, these add to p*∂z. The actual path chain p*z is in Ω4 and has boundary z−p*∂z. Consequently z≡H2∂z+f3g3(z). For any integral Ω3 cycle, sum this identity over its generator decomposition. The H2 terms cancel by linearity and f3g3 of the cycle bounds by the simplicial argument above. This proves the theorem.

The bridges compare a single face or diamond at a time; the only new common predecessor call is for a cycle on at most eight sites, not the union of all face apices. Repeated endpoints are permitted in z; their simplicial projection is zero as in the peer proof, and every used chain identity holds in the regular path quotient.

For Paley(F_q), q≡3 mod4, the peer's squarefree-character bound gives every mixed pattern on at most eight centers if q>=10²*4^8. Thus this explicit sufficient bound improves 12²*4^10. Neither five homogeneous apices alone nor a sharp finite-field threshold is proved.

## Historical cross-links
- [Literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): compare actual cycles before quotienting.
- [Physical path overlaps](https://github.com/eliottcassidy2000/math/commit/8f12b47148fbf77c84e5a74516c16a345123538b): bound the four-site face or diamond, not the global support.
- [Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): local replacement requires coherent H2 on literal forbidden fibers.

The new proof still depends on the mixed four-pattern generator theorem and the signed regular-chain conventions. It is not an H3 statement for the distinct-vertex variant.
