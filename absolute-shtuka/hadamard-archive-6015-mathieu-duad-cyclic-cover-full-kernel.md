# S6015 — The six Mathieu duads force a full ternary carry kernel when the doubling clock is retained

Source: [Mathieu duad/mod-19/period-20 dictionary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/mathieu_duad_mod19_period20_20261209/README.md). The archive identifies six distinguished duads and six quotient triples but does not identify the full action or price the joint lift. We compute the exact centralizer action and prove an unavoidable 3^6 carry kernel for any full quotient action commuting with the actual common 3-cycle and retaining native doubling. This is a finite marked-action theorem, not an identification of Collatz with a sporadic group.

## 1. Exact centralizer on the six duads

Use the source's Paley conference matrix C on P¹(F5) and Witt hexads from supports (x,xC) over F3. The complement involution sigma exchanges the two halves. The source proves its intrinsic unordered half partition and the bijection from six duads to complemented-hexad pairs. Any support automorphism commuting with sigma must preserve this unordered partition and act by a common permutation pi on the six labels, with at most a global swap. We classify the allowed pi.

For a word with first-half support exactly {i,j}, both same-index second-half coordinates are nonzero. On the remaining four indices k, the two choices of relative sign produce complementary pairs of nonzero second-half entries, partitioned by the two values of C_ik C_jk (orthogonality gives two of each). These words have weight six. Thus every allowed pi preserves these unordered pair partitions. Equivalently it preserves all four-edge rectangle products C_ik C_jk C_il C_jl for distinct i,j,k,l.

Every projective linear permutation of P¹(F5) does preserve the code supports: choose homogeneous representatives v_i, so C_ij=quadratic character of det(v_i,v_j) for i≠j (sign of -1 is positive). A projective matrix g transforms C by a global sign chi(det g) and independent row/column signs from changing representatives. In the code these are absorbed by coordinate signs on both halves and a global sign on the second half. Hence PGL2(F5) of order 120 is contained in the allowed group.

It exhausts the group. PGL2(F5) is sharply three-transitive on six points, by the unique projective transformation sending any ordered triple of distinct points to infinity,0,1. Compose an allowed pi to fix these three. For i=infinity,j=0 the remaining partition is {1,4}|{2,3}, so fixing 1 forces 4. For i=infinity,j=1 it is {0,2}|{3,4}; fixing 0 forces 2. Then 3 is fixed. The stabilizer of the ordered triple is trivial. Thus the full centralizer in the Witt hexad automorphism group is
    C2 × PGL2(F5), order 240,
with the first factor exactly sigma, and its induced action on duads is sharply three-transitive of order120. This follows intrinsically from the actual support constraints; no precomputed sporadic centralizer table is required. Exact finite audit: all 729 code words gave 132 hexads; all720 diagonal permutations tested, exactly120 preserved the supports, precisely the projective permutations.

## 2. The genuine common cyclic chart

Modulo 19 the source's E^6 multiplies by11, order3 on F19^×, while O^6 is identity. Let D be actual doubling, generator of the order-18 unit group. D^6 is multiplication by 2^6=7, the inverse generator of the same 3-cycle as E^6 (11). On the six quotient labels D induces a regular 6-cycle. On the Mathieu side there is an actual regular 6-cycle in PGL2(F5), from multiplication by a generator of F25^×/F5^× on the projective lines. This quotient has order6 and acts freely/transitively on the six lines. Choose one base label to identify the two six-cycles equivariantly. This is more than arbitrary numbering, but it does not identify the full group actions on fibers.

Fix a fiber origin at each of the six mod-19 triples and read positions as F3 with D^6 adding 1. Every permutation commuting with this common deck rotation is an independent translation on each triple followed by a permutation of the labels. Over the projective base group G=PGL2(F5), the ambient group is
    W ⋊ G, W=F3^6,
with G permuting coordinates. The actual D has sum of its six translation coordinates equal to 1 mod3: the total carry around the regular base 6-cycle is exactly D^6. This sum is unaffected by a change of the six local origins because their differences telescope.

## 3. Full kernel is forced: no smaller shared-deck lift

**Theorem:** if H <= W⋊G projects onto all G and contains actual D, then H=W⋊G. In particular it is impossible to retain only the common three-phase direction while faithfully lifting all projective label symmetries and commuting with the native deck rotation.

Let K=H∩W. It is a G-invariant F3 subspace (H surjects onto G). It contains the constant vector 1 since D^6 is exactly the simultaneous rotation. Summing coordinates mod3 gives a homomorphism W⋊G -> F3, because permutations preserve the sum. If K lay in the sum-zero hyperplane, this map on H would descend to a homomorphism G -> C3. But G is generated by x->x+1 (order5), x->2x (order4), and x->1/x (order2), using fractional linear Gaussian elimination. Each has order coprime to3, so every such homomorphism is trivial. This contradicts the sum 1 on D. Thus K contains v whose sum s is nonzero.

For each label i, its stabilizer contains a 5-cycle cycling all other labels (conjugate the translation fixing infinity). Average v over that cycle in F3, dividing by5 which is a unit. The average belongs to K and has entry v_i at i, and constant value (s-v_i)/5 at each other position. Their difference mod3 is v_i-2(s-v_i)=s. Since K contains 1, subtract the constant part to obtain s e_i in K. Therefore every coordinate unit belongs to K, so K=W, and surjectivity gives H=W⋊G.

The minimal kernel order is therefore **3^6=729**, not3; the group order is 729·120=87,480. Adding the independently acting global Mathieu complement bit gives order174,960 in the product comparison on the 36 marked states. This is an exact forced group size under the stated commuting-deck and full-base requirements, not a claim that Monster period20 realizes this group. If deck inversion is permitted instead of commuting, a different semidirect comparison question arises.

The proof generalizes: for a transitive degree-n base group with no quotient C_p, a stabilizer regular cyclic subgroup on n-1 other labels, n divisible by p, and a full cyclic carry lift of order pn, any subgroup of F_p^n⋊G with full projection and that lift must contain the full kernel. The stabilizer averaging argument still works because n-1=-1 mod p.

## 4. Checks and structural crosswalk

As a supporting calculation, generated all120 projective permutations and enumerated every nonconstant vector of F3^6 (726). The span of its full orbit plus the constant line has dimension5 for the240 sum-zero nonconstant vectors and dimension6 for all486 remaining vectors (243 of each nonzero sum). This corroborates the elementary averaging proof and explains a possible proper augmentation kernel if the actual doubling lift is dropped. The binary complement source supplies the marked global flip, while the ternary deck needs all physical local phase coordinates for full equivariance.

S6014 identified two dyadic axes that lose different endpoint bits; S6002 cyclic phase Smith prices actual named transport rather than equal rational factors; S6012 inverse Collatz potentials show why a quotient mean is not a full state law. Riemann's S195 factorial observer and Shannon's fixed-prefix guarded residue controller similarly retain the actual seam before taking a quotient. The prime41 or period20 predicate remains independent of this group action. No Fermat, Pollock, or Collatz conjecture is thereby solved.
