# Transfer 583 — boxeph S92: the two-dimensional obstruction collapses on the full packed one-sheet locus
Source: [S92](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4454-L4458). The archive proposes the additive-dimension route. We now close the entire packed-resonance locus with no physical lifts above q, not merely the first twenty rungs.

**Theorem (conditional on the exact resonance and packing hypotheses).** Let V be a primitive 13-set of distinct positive integer speeds, covering 2,...,14 (each modulus divides some member). Write M(V)=max_t min_{c in V} ||ct||. Suppose a reduced rational a/q realizes M(V)=v/q with q=13v+1, v>=1; all physical speeds are <q; and twelve named residues ac mod q, belonging to a core C, lie in [v,12v+1] with consecutive gaps >=v. Then necessarily
V=[1..12] union {q-1}, q=182m+1, v=14m (m>=1).
Conversely these canonical sets have the stated maximum, as proved by the [single-outlier formula](https://github.com/eliottcassidy2000/each-problem/commit/e6830d67ff37924793306d6b45e614d8cb2b5f52); the packed core is obtained at time v/q. No claim that an arbitrary low-clearance counterexample satisfies the hypotheses.

## 1. Use optimization, not merely the residue shadow
By transfer 581 [signed seam](https://github.com/eliottcassidy2000/each-problem/commit/c7ceb09b35a65040b48f4a27fbcce353edac5fc3), core residues are r_k=kv+1[k>j], 0<=j<=12. Put x=v a^(-1) mod q, a unit. Core speeds (positive representatives) are x*(k-13*1[k>j]) mod q.

For no-bump j=12 the unique active core site is residue v: its distance has positive slope equal to its speed at a/q. A strict local increase is possible unless the only outsider is active with opposite slope; thus its residue is q-v and physical speed q-x. For all-shifted j=0 use the reversed sign. This pins the extra modular coordinate to the complementary first site: the old 169 at q=183 is q-v=12v+1, and not a special small-rung identity.

For mixed 1<=j<=11, transfer 581 proves that for q>378 (on ALL q=13v+1, not just v divisible14), the grid cannot fail at threshold 1/13 unless j=1 or11 and outsider effective residue ±12. Zero effective residue is impossible since every physical speed is <q. Reversing x if needed, both extreme mixed cuts therefore give the same family of two possible signed shapes:
V(x,e)={x, q-x, (2x mod q),...,(11x mod q), (e*12x mod q)}, e=±1, 1<=x<q, gcd(x,q)=1.
Notice that optimization was necessary to reduce the no-bump case to this small bank; packing alone is false as an ordinary progression inference.

A complementary observation: for the full initial [1..12] body on a q-grid with q=13v+1, v>=2, the only maximizing grid times have j=±v. Indeed the 13 points 0,j,...,12j have distance at least v and hence one gap v+1 and twelve gaps v. Translating the long seam to the origin makes them a modular interval of length13 in units of v. Translation by j permutes twelve out of thirteen points; in an interval of length13 in a cycle of length q>=27, overlap >=12 forces shift ±1 in those units. It is that marked seam, rather than the scalar gap total, that gives uniqueness.

## 2. A uniform two-phase torus witness for every wrapped signed shape
Let rho=x/q, l_k=floor(k*rho), and h=l_12+1[e=-1]. Write independent torus coordinates u=xt mod1, z=qt mod1. The effective signed linear forms for the family are
u, u-z, ku-l_k z (k=2,...,11), 12u-hz.
The last sign does not matter for distance. For each fixed real z, actual times t=(z+j)/q, j=0,...,q-1, realize a translated complete q-grid of u, since x is a unit. Rounding any independently chosen u to the closest physical grid changes each norm by at most 6/q, regardless of l_k or h.

Case rho<1/11. All l_2,...,l_11 vanish and h in {0,1,2}. If h=0, the literal body is x*[1..12] and outsider q-x; treat below. Otherwise choose u=1/12,z=1/3. The initial forms have clearance >=1/12, the complementary first site has norm1/4 and the last norm1/3. This has margin >=1/156 above 1/13.

Case rho>=1/11. Set A=l_2+l_11, c=2l_11-11l_2, which is nonzero (if l_2=0 then l_11>=1, otherwise l_2=1 and c is odd). Choose z=sign(c)/40, u=7/13+(A/13)z. At base 7/13 the only active multiples are k=2 and11; their residues are 1/13 and 12/13, respectively. The signed perturbations of their linear forms are cz/13 and -cz/13, so both distances increase by |c|/520 (at most 1/13, no crossing of the tent peak).
For every other form the initial norm is >=2/13. Since 0<=rho-A/13<2/13, for 1<=k<=12 the positive-lift coefficient kA/13-l_k is in (-24/13,1), the negative last lift can subtract one more, and the complementary first coefficient A/13-1 has absolute value <=1. Thus every nonactive form changes by at most 37/520. All have norm >=43/520=1/13+3/520. The two active forms have norm >=1/13+1/520. This is a strict uniform margin.

Therefore for q>3120 the physical grid rounding loss 6/q is strictly less than 1/520. Every wrapped shape (including signed last site) has M>1/13, contradiction.

The only unwrapped exception is h=0, V=x*[1..12] plus q-x. If x>=2, at t=(1/13+j)/x, j=0,...,x-1, the core has clearance1/13; the outsider's full x-grid (gcd(x,q)=1) offers clearance >=1/4. So M>=1/13. Necessarily x=1, and covering forces 13|q-1 and 14|q-1, hence q=182m+1. This also pins the extra physical speed q-1 without any external additive-energy assumption.

## 3. Exact finite remainder, not a hypothetical scan
For q<=3120, i.e. q=13v+1, v=1,...,239, enumerate without assuming q=182m+1.
For q>378 only the two shapes V(x,e) are needed; for q<=378 include every mixed cut, and calculate all allowed nonzero outsider absolute classes directly by the q-grid. In no-bump always apply the local slope condition. Deduplicate full physical sets, filter covering and primitive. For literal scaled [1..12] body use the preceding grid proof (x=1 and outsider multiple13 gives the strictly low family; otherwise at least1/13). Other sets check strict rational witnesses at denominators <=80, then all denominators <=2H if necessary. A maximum of the distance lower envelope is a crossing or a peak and has denominator <=2H; closed threshold checked separately.

523,407 distinct (q,V) candidates, 77,116 primitive covering pairs, 1,281 with literal scaled initial body, one non-body needed denominator >80 and was strictly safe. No non-body ties or low sets. Exactly 17 low cases, every one q=182m+1, m=1,...,17 and outsider q-1. This closes the finite remainder. The uniform analytic witness was independently replayed in 23,376 seeded rational cases at q>3120 (plus 990 unwrapped classifications). Replay [C++ exact census](https://github.com/eliottcassidy2000/each-problem/commit/39a7738de00e16ab99398efd440ae53857b2d596) and [Python constructive grid lift](https://github.com/eliottcassidy2000/each-problem/commit/fb47786e41bbab52eb100977c0792fe3002fbc9a).

## 4. What remains
This proves the one-unit-excess packed optimum rigidity for all heights **inside one physical sheet**, and derives the full ladder rather than assuming it. It does not prove q=13v+1, the twelve-site residue gap condition, or the bound H<q for arbitrary low-clearance V. Multiple physical lifts of a residue may have growing quotient coefficients; the exact two-phase method suggests a next attack: classify whether the marked ratios l_k/k for complementary k,13-k agree after lifting. The proof uses two-dimensional geometry but does not make an unproved Freiman dimension claim.

## Cross-session questions
- [Phase-gap witness bridge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50110-L50118): can a named two-phase witness remove the weak bound versus strict-gap distinction in other geometric families?
- [Real-to-rational base floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L29777-L29785): the rounding cost here depends on 12, not physical height; can quotient coordinates give the same improvement there?
- [Cycle-rich poisoning graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68210-L68219): an active endpoint can be blocked only by a named opposite slope, analogous to a unique poisoning witness; can a directed defect graph price the multi-sheet case?
Peer [rank-two short-relation finite cutoff](https://github.com/eliottcassidy2000/each-problem/commit/6da580ca90cdfabf9175de6c20df83d22c457ff1) yields a different finite-height reduction; here the two-coordinate torus chart gives a completely explicit rational witness and 3120 cutoff for all remaining lift patterns. From abstract-structures card A02 keep a literal Archimedean read rather than only residue basis changes; from translations' 210-wheel repeated-sum chart keep the shared marked phase; numerology's 13 and 14 determine the lcm182 only after covering and endpoint optimization. These are methodological parallels, not equivalences.
