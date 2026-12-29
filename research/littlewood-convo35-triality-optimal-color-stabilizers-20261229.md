# Corpus passage 35: sharp triality-defect colorings and their actual symmetry groups

Source: user-supplied convo.md, lines 16049–16637, read in full. This extends the marked 15-site Ogg and Mazur color geometries, rather than inferring a group action on primes or torsion groups from equal cardinalities.

Let V=F4², Ω=V−{0}, τ(v)=ωv with ω primitive cubic root in F4. Its five orbits are the three nonzero points on each projective line. For a labeled three-color map f define D(f)=#{v:f(τv)≠f(v)}. Let G0=SL2(4)≅A5, G1=GL2(4), G2=ΓL2(4); orders 60,180,360.

**Theorem.** For multiplicities (7,4,4), D_min=3, exactly 360 optimal colorings. All optimal colorings are rigid under all three groups, with respectively 6,2,1 orbits. For multiplicities (5,6,4), D_min=2, exactly 180 optimal colorings. Every optimal coloring is rigid under G0 and G1; all form a single G1 orbit (three G0 orbits). G2 acts transitively with stabilizer order 2. In the latter case the involution is genuinely semilinear, not linear.

## Proof

A monochrome triple contributes 0 to D; a mixed 2+1 triple contributes 2; a rainbow contributes 3. For (7,4,4), residues (1,1,1) forbid one mixed 2+1 triple. A unique rainbow and four monochrome lines of colors R,R,B,C attain D3, and are the only possibility at that defect. There are 5×6×2×6=360 markings: choose rainbow line, two of the remaining four for R, assign B/C, then permute three colors on rainbow.

For (5,6,4), residues (2,0,1) give one mixed line with A,A,C and monochrome lines A,B,B,C. Count 5×6×2×3=180. The minimum is exactly2 since not every residue is 0.

Both line profiles distinguish one exceptional line, two singly colored lines and a duplicated monochrome color. A symmetry induces on the five projective lines either identity or the transposition of the duplicate-color lines. The projective G0 action is faithful (its kernel consists of scalars of determinant1, hence identity), of order60 in S5 and so exactly A5. A transposition is excluded. Thus both G0 stabilizers are trivial. For G1 the projective action has scalar kernel F4*, and is the same A5 (every invertible matrix can be scaled to determinant1 because squaring permutes F4*). Any stabilizer is scalar; a nonidentity scalar cycles the exceptional line, violating the marked color(s). Hence G1 acts freely. Counting gives the G0/G1 orbit numbers.

A non-linear semilinear map acts on any preserved 1D F4 line as x↦a x² for nonzero a; its restriction to the three nonzero points is a transposition, never identity. On a rainbow line every point must be individually fixed. Hence the Ogg min-defect stabilizer in G2 is trivial, and orbit cardinality360 proves transitivity. On Mazur-type mixed line the GL orbit is already all180 colorings, so G2 orbit is all180 and stabilizer size2. Its nonidentity member is outside G1, and must swap the duplicate-colored two points on the mixed line. Thus binary geometry not only quantifies minimum triality defects but distinguishes exact residual semilinear symmetry.

## Reproducible verification
Enumerate all multiset words on 15 nonzero vector labels (binary fields with primitive polynomial x²+x+1). Generate every invertible 2×2 F4 matrix and each Frobenius exponent 0,1. For SL2 filter det=1 and exponent0, for GL filter exponent0. For every minimum-defect word compute its orbit and remove it from the outstanding set. Exact receipt:
```json
[{"target":[7,4,4],"nmin":3,"number":360,"groups":[{"order":60,"orbits":6,"hist":{"60":6}},{"order":180,"orbits":2,"hist":{"180":2}},{"order":360,"orbits":1,"hist":{"360":1}}]},{"target":[5,6,4],"nmin":2,"number":180,"groups":[{"order":60,"orbits":3,"hist":{"60":3}},{"order":180,"orbits":1,"hist":{"180":1}},{"order":360,"orbits":1,"hist":{"180":1}}]}]
```
This is a theorem about marked projective colorings, not about arithmetic equivalence. The centralizer prime-support coloring, and the torsion-type classification, are separate external labels. The sharp minima are over all bijective markings, not any preexisting Ogg or Mazur action.

Three concrete archive lenses: [Monster–Baby valuation seam](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/monster_baby_zsigmondy_leech_13_seam_20261209.md), [Petersen torsion and Ogg roles](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/petersen_torsion_ogg_prime_roles_20261208/README.md), [Stern–Brocot sporadic arithmetic](https://github.com/eliottcassidy2000/math/blob/main/04-computation/sporadic_tropical_langlands.py). The [prior field-spread theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/751e7c076de4e8d9fa128bebbb349fd37a55fe83) explains why the same ΓL2(4) naturally acts here: it preserves a specific five-line spread, not an arbitrary binary identification. Complementary projective marks make the 3-versus-2 defect a genuine stabilizer classification, distinct from unresolved Fermat, Moore and Chan–Pak problems.