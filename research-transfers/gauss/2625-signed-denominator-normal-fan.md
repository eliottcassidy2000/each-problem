# Transfer 2625 — Exact active-owner normal fan by a signed denominator class

Source https://github.com/eliottcassidy2000/math/commit/15c8e893849d93e7fcd50a535ec0375e8bf4ec66 (S182/HYP-3018). The archived finite bar bank has 2,3,4 simultaneous peak owners. Here is an all-order denominator classification of those multiple contacts.

Let q>=2 and t=p/q reduced. Project each distinct integer speed v to its signed circular residue class [v]={v,-v} modulo q. Keep the counts c_+(r),c_-(r) in each pair of residues ±r, 0<r<q/2, separately (and keep singleton classes 0 and q/2 if present).

If a speed is divisible by q, the profile is zero, not a positive peak. Otherwise multiplication by p permutes the signed classes of all residues (including nonunits). Let r be the unique occupied signed class attaining the smallest unsigned image distance under this permutation. Then:
- the active bottleneck owners are exactly the original speeds with residue ±r;
- their number is c_+(r)+c_-(r), independent of the choice of representative of the winning class;
- when that image distance is <q/2, this point is a positive local maximum iff c_+(r)c_-(r)>0. Its opposite-slope binding pair graph is exactly K_(c_+,c_-); every one of its edges supplies the same peak value.
- at image distance q/2 all speeds are half-integer there and the point is a common cusp maximum.

Proof: multiplying by a unit preserves equality of unsigned residue distances iff the preimages lie in the same signed class. For value in (0,1/2), all active tents are smooth near the given time. If active positive and negative slopes both occur, their minimum strictly rises on the left and falls on the right. If only one sign occurs, the minimum is locally strictly monotone (inactive tents have strict slack at the time). The half-circle class is a cusp for each active speed, requiring all speeds there for the minimum to be 1/2. These are all possibilities. 

For B=max speed, the count of each individual residue is at most ceil(B/q), hence any positive non-half peak has at most 2 ceil(B/q) active owners. In particular q>B forces exactly two; q>B/2 permits at most four. Thus high-denominator multicoordinate normal fans collapse to a named pair, while lower q really needs the complete signed class. The maximum is computed among finitely many q<=2B−1 for distinct speeds by transfer 2615. For a fixed q the projected class counts and occupied labels suffice for the **entire positive peak list** at reduced numerator times, without retaining the magnitudes beyond this modulus. Lengths of the surrounding intervals still require actual speeds. This is a precise quotient-safe predicate, not global proof.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5 — carried twins: preserving a scalar does not preserve the named pair
- https://github.com/eliottcassidy2000/math/commit/8458bc5dc2306c83418b86ff8fa010478bdafa65 — conditional shifted-tent floor: surface positivity needs the actual active inequalities
- https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541 — variance Fourier split: use the exact observable before aggregating

Peer connection: Ramanujan's third/fourth-band signed-unit tilings classify covering all numerator labels; the present rule takes the *minimum occupied class* and resolves exact two-sided peaks. Nonunits cannot be discarded.
