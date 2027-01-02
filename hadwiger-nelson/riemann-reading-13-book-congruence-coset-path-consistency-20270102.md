# HN ordered reading 13: path consistency is exact on congruence-coset pipe banks

Personally read §16 pp89–94 of [pinned manuscript](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf), SHA256 94b692e32940f7e57da8c3af112f0c4b61b4dee55017efe703f54351376d7c75; Fig.12 p93 inspected visually. Also read actual [scoredata.rs L165–232](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/verification/scoredata.rs#L165-L232), the pair table, pc, project, trim, paths and Ray fields. No independent solver replay.

## Source coverage

The Book serialization distinguishes local frame C_s, pipe index (entire tuple), spine id (exchange and coordinates quotient), and 64-bit spent pair masks. The group is S6×{±1}, index parity encodes reflection. The square key minimizes over reached root, axis order and root stabilizer, separately standardizing each corner without losing its transported pipes. A representative retains activity flags as well as corner frames. The Queen filter is justified by §15, not by an unrestricted geometric square census.

Proposition 16.2: projection takes BOTH ordered pairs at every reached corner in all stabilizer views; trim retains every actual square by validity; pc requires B[p][e]∩B[q][e−d] nonempty. Although codes do not generally add, the source constructs a third angle with these exact codes (when both odd, reuse the same fractional phase). The code deletes the failed pair and reverse, and after every pass reprojects from the retained squares. A stable size gives coverage, not general satisfiability. Ray coverage in Lemma16.3 retains the common coordinate transport F=A_r g C_X^(-1), h=A_(1-r)^(-1) F C_Y with positive frames, chosen g in the stabilizer, and the signed gap with the axis and side offsets. Parallel job completion returns results in input order. These are source dependencies retained, not a fresh computation of the Book.

## 1. Complete local-to-global theorem for a special arithmetic table

Take n named variables x_i in Z/M. For each ordered pair i,j require

    x_j-x_i ≡ c_ij mod m_ij,  m_ij|M,

where m_ii=M,c_ii=0, m_ij=m_ji, c_ji=-c_ij modulo m_ij. Each relation is a nonempty coset of a subgroup; there may be different moduli on different pairs. The source's form of path consistency, applied to this complete abstract angle bank, says EVERY admissible ordered pair of values at i,j extends to each third vertex k. Put g=gcd(m_ik,m_kj). The Chinese remainder theorem gives the exact test:

    g divides m_ij,  c_ij ≡ c_ik+c_kj mod g.

Indeed possible x_j-x_i through k form exactly that residue class mod g; inclusion of the literal allowed difference class is equivalent to the two conditions. This is a test for every triangle direction, not merely existence of one triple.

The following follows: **path consistency is sufficient for global extension of EVERY bank of pinned values which is pairwise allowed**. It is also necessary for all single-pair extensions. Moreover there is an exact count of the extensions.

For each prime p|M and each 1<=t<=v_p(M), make a graph with edges i~_t j iff p^t|m_ij. The divisibility limb of pc makes these equivalence relations: if i~k and k~j, gcd contains p^t and so i~j. These partition trees refine as t increases. On every t-clique, the residue differences c_ij mod p^t satisfy the cocycle identity c_ij=c_ik+c_kj by the other limb. Hence choose any anchor in each clique, and all differences from it are prescribed, with no cycle obstruction.

Lift from t-1 to t. In each t-clique the already assigned residues agree with the prescribed pair differences mod p^(t-1), so there are exactly p common offsets for the new digit; after choosing one, all others are forced. If the clique contains a pinned value, that offset is uniquely determined. If several are pinned, their pair compatibility supplies exactly the same choice. Separate t-cliques have no required relation at that precision; assignments therefore multiply. CRT reconstructs the actual residues mod M. In particular if C_(p,t) is the number of t-cliques, P_(p,t) the number containing at least one pin, then

    #extensions = product_(p|M) p^[sum_t (C_(p,t)-P_(p,t))].

With a fixed root value P=1 at every level. Further fixing one allowed value at vertex j reduces the root-pinned mass by exactly m_(root,j)/M, a uniformity conclusion on the entire surviving difference fiber, not a numerical analogy. With arbitrary multiple pins the occupied-clique count is essential.

## 2. Exact translation-invariant Z/12 pipe clock

Suppose a toy Table has pipe labels Z/M and each D_d={q-p : q in B[p][d]} is one coset mod m_d independent of p, with D_0={0} and D_-d=-D_d. Write the 12 clock labels as Z/12 and apply pc. The t-cliques above are cosets of H_(p,t)={d:p^t|m_d}, a subgroup of Z/12: it contains zero and is closed under addition and negatives by pc. At each level the offsets c_d mod p^t restricted to H_(p,t) are a homomorphism, with compatible reductions on the descending groups. Conversely such descending subgroup banks with compatible homomorphisms determine a path-consistent translation-invariant coset table by CRT. Thus root-pinned phase assignments on the full 12-grid number

    product_(p|M) p^[sum_t ([Z/12:H_(p,t)]-1)].

Example M=12: H_(2,1)=2Z/12, H_(2,2)=4Z/12, H_(3,1)=3Z/12, zero homomorphisms. Root-pinned count 2^(1+3)·3²=144. This is an exact algebraic subclass of the source pc operation, with no ambiguity about singleton gap arithmetic: we are on the twelve evenly spaced directions themselves.

The important LIMIT is the actual pipe labels need not be group residues, nor be coset relations. For a three-label toy bank B[p][0]={p}, B[p][d] is the other two labels for every d!=0, every tested third extension exists, yet four distinct directions cannot all be labeled. Thus path consistency, even with exact cyclic converse and shift invariance, does not generally solve joint realizability. This is not a counterexample to the soundness of the paper's filter, which claims only preservation of actual pairs, or to the later actual full proof. The coset test is a sufficient structural condition one might try to verify after a separate justified compression of selected tables.

## Replay and connections

Enumerated all pairwise coset banks at (M,n)=(4,4),(6,3),(8,3): 122,752 candidate banks, 1,217 path-consistent, verified the exact root-pinned count by literal full assignment enumeration. Checked 7,228 allowed second pins, each with the predicted fiber count. This independently corroborates the direct proof, not a replay of the actual Book.

Three fresh archive lenses:
- [Weighted multi-chart congruence glue](https://github.com/eliottcassidy2000/math/commit/37a8f7668b06e34283e09b68bac23dcc9d3d1bde) uses maximum spanning tree overlap depth. Here pc has already closed that bottleneck relation, so digit choices live on its explicit partition tree, with an affine offset on every clique.
- [Arbitrary subgroup by congruence glue](https://github.com/eliottcassidy2000/math/commit/72a4684cf573429409ebae82c8107127fadbf0b7) preserves marked residue equality across a subgroup; the new Z12 chart similarly records subgroup and character, not just scalar cardinality.
- [All-precision dyadic selector saturation](https://github.com/eliottcassidy2000/math/commit/06789976d91621d687d1f4d22ac9bed03d1d31be) distinguishes exact finite residue reachability from physical integer realization. The cocycle compiler likewise needs a separate physical link.

[Kaczynski's finite-domain consistency barrier](https://github.com/eliottcassidy2000/each-problem/commit/7df00dc73c5d37d40ce8a66a4084cfe4c299136b) handles small arbitrary domains. This theorem permits arbitrary cardinality with a special residue geometry, while the K3 example retains his distinction in general. No actual source assumption is added to the authors' proof. Next test: identify actual stabilizer-orbit subbanks admitting a verified coset representation, or show a minimal obstruction.

Reading ledger 16/47 after verified delivery; next §17 pp94–101.
