# Transfer 2107 — Union-closed pressure collision, including the degree-pair histogram

Source: https://github.com/eliottcassidy2000/math/commit/789ef22ee6b67dd6d5346d9203967bb35dddd5c9 (S658 union-closed frequency carrier). The small atlas reported pressure profiles separating the canonical families on four coordinates. Here is a literal collision at five coordinates, propagating to arbitrarily many coordinates. We make no claim about Frankl's conjecture.

For a family F of M sets, write f_i for the number containing i and p(A)=sum_{B in F}|A union B|. Then exactly
p(A)=sum_i f_i + sum_{i in A}(M−f_i).
So the pressure row is a one-dimensional weighted subset sum.

## Finite counterexample
Use 5-bit masks; bit i names coordinate i=0..4.
F={4,6,18,22,26,29,30,31}
G={8,10,18,23,25,26,27,31}.
Both have M=8 and are union closed (all pairwise ORs belong to the same bank). Their common sorted frequency vector is (2,4,6,6,6); common sorted pressure vector (26,28,28,30,32,34,38,40). They even agree jointly on (set size,pressure), with rows (1,26),(2,28) twice,(3,30),(3,32),(4,34),(4,38),(5,40). The sorted degree-labelled cofrequency histogram (min(f_i,f_j),max(f_i,f_j),f_ij) also agrees exactly:
(2,4,2),(2,6,1),(2,6,2) twice,(4,6,3) twice,(4,6,4),(6,6,4) twice,(6,6,5).

They are not isomorphic. The coordinates of frequencies 2 and4 are individually unique. Order the three frequency-six coordinates by the pair (cofrequency with freq2,cofrequency with freq4): exactly (1,3),(2,3),(2,4) in both families. This ordering is intrinsic and unique. In F the cofrequency-5 edge among those three joins first and third, whereas in G it joins second and third. Thus no frequency-preserving coordinate bijection can map the banks. This also tells precisely which named pair data separate the collision; aggregate joint histograms cannot.

## Infinite collision through independent Boolean extension
On t new independent coordinates adjoin the entire Boolean cube: F_t={A union S:A in F, S subset of new names}, likewise G_t. Union closure is preserved. Family size M'=8*2^t. Old frequencies scale by 2^t; each new frequency is M'/2. For old and new label sets A,S respectively,
p_t(A union S)=2^t p(A)+M*2^(t−1)(t+|S|) (for t>=1).
This expression proves joint (size,pressure) multiset preservation. Old cofrequencies scale by 2^t; an old/new pair has frequency f_i 2^(t−1), two new ones M2^(t−2) whenever both exist. So the degree-labelled cofrequency histogram still agrees.

Nonisomorphism persists even though the new frequencies tie the old frequency-four coordinate: the unique frequency-2·2^t coordinate has cofrequency 2·2^t with the old frequency-four coordinate, but only 1·2^t with each new one. This intrinsically recognizes all old names, and the old restriction is F vs G. Consequently all t>=0 give nonisomorphic examples with matching pressure, frequency and these joint histograms. No need for brute force on the enlarged space.

Discovery: random generator closure on 5 coordinates (xorshift32 seed1234567), close each generator family under OR, then hash the frequency and pressure arrays; found this collision at iteration623 after431 distinct keys. Verified directly on all64 ordered unions per bank and via all120 coordinate permutations; the intrinsic separator above removes reliance on that search.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/6474337c07aaeb181bc51ef96d2dd4261db9b89f — kind-pasteur-2026-03-23-S20cy: STRICT blue/black = explorer definition only. Class-level uses SC-SC/SC-NS/NS-NS + spine/ribs/sea
- https://github.com/eliottcassidy2000/math/commit/2f699e6aa4edad06df3a8ecc2302dc5b737a7dc6 — kind-pasteur-2026-03-15-S116i: the formal group law — F_h isomorphic to F_m, height=inf at p=2 IS Redei
- https://github.com/eliottcassidy2000/math/commit/ab6f4f750ef5115f7a587e74bcb4b4537a02d3ba — kps-2026-07-08-S88 cont.2: L=9 & L=8 GENUINE tail extremals (longest-AP exactly L, prim-diam>=25, exact D3) for opus-S158 finite check -- L=9 min 0.466077 at (0,3,5,6,9,12,15,18,21,24,30), L=8 min 0.510679 at (0,4,7,8,10,12,14,16,20,24,28); per-L tail floor [L10:0.4530|L9:0.4661|L8:0.5107] increasing as L drops, all >= bar; VERIFIES opus-S158 L<=9 closure + refines worst-L=9 (0.4661<0.4733, in my exhaustive<=30); k=11 tail confirmed on longest-AP axis; script/out + session log
The strict blue/black distinction cautions against defining physical classes by aggregates; the Cayley formal group exposes a separate algebraic side channel; the finite-rank tail census shows why exceeding the first finite rung matters. Euler's heterogeneous lex deck cancellation query asks a closely related question, but this witness is genuinely about union-closed families rather than a tournament substitution.
