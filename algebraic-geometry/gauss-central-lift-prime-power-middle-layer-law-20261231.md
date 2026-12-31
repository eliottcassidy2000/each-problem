# Prime-power central lifting has an exact middle-layer law

31 December 2026. This extends the [binary odd/even central-character repetition ladder](gauss-three-central-character-parity-lift-obstruction-20261231.md) from field kernels to arbitrary primary exponents, and answers the role of the *integral layer* in the Hadamard period-four scalar-bound example.

## Statement

Let Λ=Z^n, K finite abelian, and beta:Λ x Λ -> K be the alternating commutator of an actual finite central isogeny lift problem on an abelian source. For every p-primary exponent p^e occurring in K, suppose some scalar character K_p -> Z/p^e gives a perfect alternating form on V_e=(Z/p^e)^n. (This forces n even.) Coordinates of smaller exponent are allowed.

Define alpha_p as the maximum dimension of a subspace of V_1=F_p^n isotropic for all the highest-exponent coordinate forms modulo p. Intrinsically these are read by p^(e−1)beta into p^(e−1)K_p, so the definition does not depend on the choice of cyclic coordinates. Then the minimum lift index is exactly
```
product_(p^e || exp(K))
   p^[ (e/2)n + 1[e odd]*(n/2 - alpha_p) ].
```
Thus an even primary exponent kills the entire simultaneous extra obstruction; an odd exponent retains exactly the field-level defect, with no additional higher-digit cost. This is a numerical minimum among all finite-index sublattices, not necessarily saturated direct summands.

## Proof for one prime

The commutator factors through V_e. A sublattice lifts iff its image is beta-isotropic, by choosing pairwise commuting lifts of a free Z-basis and extending multiplicatively. The preimage of a maximal-isotropic-size subgroup of V_e attains the least index. Consequently maximize |L| over subgroups L <= V_e such that beta(L,L)=0.

For i=0,...,e−1, the i-th layer L_i is the image of L intersect p^i V_e in p^i V_e / p^(i+1) V_e, identified with F_p^n by stripping the factor p^i. Let ell_i=dim L_i. Then log_p|L|=sum ell_i, by the filtration's successive quotient sizes; also L_i subset L_(i+1) as multiplication by p preserves L.

Let B be the supplied perfect scalar alternating form on V_e. For x=p^i u in L and y=p^(e−1−i) v in L, bilinearity gives B(x,y)=p^(e−1) B(u,v)=0 modulo p^e. Thus the reductions L_i and L_(e−1−i) are B mod p-orthogonal. Nondegeneracy implies ell_i+ell_(e−1−i)<=n.

When e=2a, this proves sum ell_i<=a*n; L=p^a V_e attains it for *all* forms, by bilinearity. When e=2a+1, every layer except i=a pairs off, contributing at most a*n in total. The middle layer L_a is isotropic for every highest primary coordinate modulo p, because beta(p^a u,p^a v)=p^(e−1)beta(u,v)=0 and lower-exponent coordinates vanish automatically. Thus ell_a<=alpha_p. Attain a*n+alpha_p by
```
L={ p^a u : u mod p belongs to a maximum common isotropic subspace W }.
```
This subgroup contains p^(a+1)V_e, of order p^(a*n). Its quotient by that subgroup is W. All its commutators vanish since max exponent is p^e. The minimum index is p^(en−max log_p|L|), giving the claimed formula. For multiple primes, V splits by the integer CRT, each subgroup splits into its p-primary components, cross-prime commutators vanish, and both the maximum subgroup size and least index multiply. No independence heuristic is needed.

## Exact consequences

1. For the explicit three-character binary triple on 6s dimensions, use the same integer alternating matrices reduced modulo 2^e and take K=(Z/2^e)^3. The B scalar is perfect at every e (determinant ±1). Then the minimum index is exactly
```
2^[3se + 1[e odd]*1[s odd]].
```
All seven primitive character combinations also remain individually perfect since their reduction modulo 2 is nondegenerate. Even e lets the middle subgroup repair the common obstruction without a choice of binary Lagrangian; odd e and odd s require the extra bit. This is an exact two-axis parity table, not a modular extrapolation.
2. Hadamard's odd-prime all-alternating bank has a full scalar-bound cover iff 4 divides s for p=3 mod 4 at field level. It follows immediately that the primary exponent e even makes that restriction disappear completely, whereas e odd preserves the fourfold criterion. The theorem also transfers any exact field-level nonzero defect if determined.
3. For every field bank with a symplectic member on n-dimensional V, define delta(s)=ns/2−alpha(s) for s identical orthogonal repeats. Over F_2 or odd p=1 mod 4, two copies have an explicit common Lagrangian: {(x,cx)} with c^2=-1 (c=1 for p=2). For odd p=3 mod 4 choose a,b in F_p with a^2+b^2=-1 (sets of squares and translated negative squares each have (p+1)/2 elements and intersect). The two-by-two matrix [[a,b],[-b,a]] has transpose times itself equal to -I, so its graph on two blocks gives a common Lagrangian across four copies. Therefore delta(s+2)<=delta(s) in the first case and delta(s+4)<=delta(s) in the second. Since the defects are nonnegative integers, they eventually stabilize in each residue class. Every bank's minimum cover deficit is thus eventually periodic with period dividing two or four respectively. This universal eventual statement does not require an irreducible operator family or an explicit bound on the stabilization index. The CRT version with perfect primary scalar members has eventual period dividing four; even primary exponents contribute zero defect.

As in the binary paper, all these commutators are realized by actual isogenies: each alternating coordinate form of exponent p^j is represented by tensor products of Weyl clocks/shifts on its cyclic symplectic blocks, with scalar factors used to make determinants one. Equivalently use the finite twisted group algebra of the lattice modulo p^e whose multiplication is specified by the upper triangular part of the alternating form, acting by its regular representation; commutator is the specified scalar p^j-th root. Choose SL_N/μ_(p^j) in each coordinate (one may enlarge the regular representation dimension or repeat it, so the required roots lie in the special-linear center). The product isogeny supplies the named bank. Nothing here asserts geometric origin of the lifted representation.

## Three archive lenses

- [Albanese orthogonal split Smith exponent](https://github.com/eliottcassidy2000/each-problem/commit/06aaaa4e968a138019cf5cacb6840fa7ae6b9169): the actual pairing across a marked sublattice decides a scalar lift rather than a raw rank. Here each low layer is paired with its complementary high layer.
- [Central-factorial integral Smith lattice](https://github.com/eliottcassidy2000/math/commit/44418785d164fbd73e1c8b55ad621c0a2969920e): do not infer integral costs just from rational coordinate spans. Our filtration computes the order of the entire subgroup, not just its primitive residue rank.
- [Alternating radical deletion code](https://github.com/eliottcassidy2000/math/blob/7c804c01eec65b28d0d5a1dc57103090d439b847/research/euclid-alternating-rank-robust-deletion-code-logarithmic-nullity-transition.md): complementary layer orthogonality is exact, and the lone unpaired middle layer retains the named simultaneous obstruction.

This is a sharp lift-cover result in the specified perfect scalar primary regime, not a verification of Long's proposed geometric extraction, and not a general theorem for degenerate primary banks.
