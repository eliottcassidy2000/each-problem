# Nov4 kind-pasteur S9: exact mod-8 ambient repair and the next mod-16 return expansion

Historical source: [kind-pasteur Nov4 S9 close-out](https://github.com/eliottcassidy2000/math/commit/a3d1edcbabe4a068bcd3cac396f774c3b2034f12), [THM-4864](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/reversal_cube_mod4_anchor_20261104/PROOF.md). It proves one-child mod4 separation for common ends and singletons, and leaves mod8 separation for strong children open. We do not claim that general one-child separation. We instead resolve one specific obstruction to extending a mod8 gap through ambient uniform contexts, and continue its template [S188 coarse mod8 affine law](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session188_structural_bridges_20261104/coarse_mod8_affine/PROOF.md) to a full mod16 return expansion.

## 1. Exact ambient nonannihilation test modulo 8; one extra vertex repairs every failure

Let A,B be same-order nonempty tournaments (these may themselves be two-port augmented cores after a chosen query). Assume δH=H(A)-H(B)=4 mod8. Let K be any ambient tournament with one designated vertex v replaced by A or B, uniformly. Let c_v be the number of all simple directed cycles of K containing v (both even and odd, each directed cyclic order counted once), and let h(A) be the parity of Hamilton **cycles** of A if its order is odd, zero for even order; use zero for orders<3.

**Theorem.** The ambient Hamilton contrast is exactly
    H(K[v←A])-H(K[v←B])
      ≡ 4 [1 + c_v (h(A)-h(B))] mod8.                  (1)
In particular every even-order core separator lifts unchanged modulo8, and an odd-order one fails exactly when both the core Hamilton-cycle parity changes and the ambient cycle-through-port parity is odd. This is a necessary and sufficient criterion for whether an already established mod8 gap survives, not a construction of a two-port gap.

Proof. As in S188 the run-word expansion is Σ_j k_j q_j(A) with q_j ordered nonempty covers. All q_j for j>=4 vanish mod8 since j! is divisible by8. The universal same-order mod4 residues of q_2 and q_3 agree. The coefficient k_1=H(K) is odd; k_3 is even by the free swap of the two disjoint return segments between three visits to v (all other vertices occur once). Thus δ q_3 disappears mod8, and the resulting gap is 4+k_2 δq_2.

For q_2 count unordered nonempty two-part partitions and the ordered slot factor2. By the odd-cycle formula H(X)=1+2c_odd(X) mod4, the parity of each odd directed cyclic order contributes to q_2 mod8 exactly four times the number of partitions keeping its vertex set in one part. That number is 2^(n−ell)−1 if the cycle length ell<n, and0 if ell=n. Therefore
    q_2(A)=2(2^(n−1)−1)+4 c_proper_odd(A) mod8.
Since δH=0 mod4 implies δ c_odd=0 mod2, we get δq_2=4(h(A)-h(B)) mod8. This also shows why the even/odd distinction is essential.

Finally k_2=(H(K[v←TT2])-H(K))/2 exactly, since the transitive pair has q_1=1,q_2=2. Its parity is c_v. To see it by the odd-cycle formula, compare all odd cycles. Cycles avoiding v cancel; those using just one of the twin pair occur twice; cycles using both nonconsecutively cancel by swapping the two twins (no cyclic order with >=3 vertices can be fixed by that transposition). The consecutive twin pair in its legal direction collapses to an even cycle through v in K. Include also the original odd cycles through v. The resulting parity is all cycles through v, proving (1).

**Sharp actual failure.** On 5 vertices encode a tournament by increasing lexicographic edge bits where 1 points smaller→larger. Codes 4 and 8 give (H,F(2),q_2,hc)=(5,64,54,0) and (9,84,66,1). Their H gap is4 mod8. Substitute at a vertex of the cyclic triangle, whose c_v=1: the two resulting Hamilton counts 69 and93 are congruent modulo8. This is an actual counterexample to unconditional mod8 ambient transfer, not a conjectural obstruction.

**Uniform repair.** Append one fresh universal source to both queried cores (uniformly joining the core's exterior when substituted). Their H values remain unchanged, the core order flips, and F(r) is multiplied by r. In particular q_2'=2q_2+2H has identical residue across the pair since δq_2 and δH are both multiples4. Hence every repaired contrast lifts 4 mod8. This costs one extra vertex beyond the historical two-port queries in the odd-order failure case; it does not solve the original fixed-two-port conjecture. The actual failure shows why a universal no-padding theorem would be false.

## 2. The exact next residue layer: only two run coordinates per child, through mod16

For a coarse query uniform on every child, let r_i(k)=q_k(A_i)/H(A_i) mod16 (inverse exists), and set α_i=r_i(2), β_i=r_i(3). Let K(pattern) count directed quotient run words with the indicated repeated children, all others once and each actual port once. Write K_i=K(i2), L_i=K(i3), K_ij^{rs}=K(ir,js), K_ijk=K(i2,j2,k2), K0 all once.

**Theorem (mod16 expansion).** The normalized coarse response is

 Φ = K0 + Σ_i(α_i K_i+β_i L_i)
      + Σ_(i<j) [α_iα_j K_ij^22+β_iα_j K_ij^32+α_iβ_j K_ij^23+β_iβ_j K_ij^33]
      + Σ_(i<j<k) α_iα_jα_k K_ijk
      + Σ_(i<j<k) χ_cyc(i,j,k) [(α_i+β_i)(α_j+β_j)(α_k+β_k)-α_iα_jα_k]    mod16.   (2)

Here χ_cyc is the indicator that the three quotient children form a directed triangle. The last entire sum is independent of port masks and invariant under quotient converse for fixed child profiles, so disappears from that contrast. In particular there is **no query-dependent third-order interaction involving a three-visit register** in the mod16 layer.

Proof. q_2,q_3 are even, q_4,q_5 divisible by8, q_k≥6 divisible by16 from factorial divisibility. Four or more repeated children therefore vanish. Any visit index 4 or5 together with another repeated child vanishes; with no other repeats, its three or four internal return segments can be permuted freely, since distinct remaining names each appear just once, giving even K. Thus both indices4,5 vanish entirely. The earlier run-word swap proves L_i and every K_ij with a three-visit child is even, preserving the previous mod8 law.

It remains to analyze a pattern of exactly three repeated children, each visited 2 or3 times, with at least one (say i) visited three times. Swap i's two nonempty return segments L1,L2, preserving directed adjacency and the entire word multiplicity. Fixed words have L1=L2. Each segment has length at least2 since i→x→i is impossible. Only the other two repeated symbols j,k can occur in both segments; neither can occur twice in each because each has multiplicity at most3. Hence each fixed segment is precisely j,k (or k,j), possible iff i,j,k form a directed triangle, and the cyclic order is then unique. The word contains the consecutive seven-symbol block i,j,k,i,j,k,i, or its orientation counterpart. Contract this block to i. Any leftover j or k occurs exactly once, and all other names and ports occur once. This is a bijection with Hamilton paths of the quotient augmented tournament restricted to the remaining names, deleting j or k if its multiplicity was2. All required adjacent relations at i remain identical. Rédei oddness shows the fixed-word count is odd exactly for a directed triangle, irrespective of both ports. Pairing all nonfixed words proves K(i3,jr,ks)≡χ_cyc modulo2 for r,s∈{2,3}. Products of three repeated-child weights are divisible8, so this parity is all that is needed modulo16. Adding the surviving patterns gives (2). QED.

This supplies a genuinely next-order uniform expansion, with only two local visit coordinates rather than four. It does not yet show that any particular mod16 contrast is nonzero.

## Controls and archive synthesis

Independent exact Hamilton DP tested 5,405 named-vertex ambient cases through order5 for k_2≡c_v and the explicit two-core cancellation example. Independent run-vector DP on 300 random actual augmented quotients of sizes3..5 checked 3,600 one-repeat parity cases, 7,600 two-repeat cases, and 10,500 triple patterns with at least one three-visit: all matched. Finite controls are not the structural parity proof.

* [March S97b spectral kurtosis](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d): conditional cycle information can matter despite an uninformative bulk statistic. Here the one Hamilton-cycle parity bit is exactly what can erase an odd-order core's otherwise certified mod8 gap.
* [June S29 zero-slack witness route](https://github.com/eliottcassidy2000/math/commit/b02bd1b04e04f4ab584536d4b880530ec65821c3): a necessary bound is not sufficient after gluing. Here direct ambient parity repair replaces a false general nonannihilation premise.
* [July S318 E8 score-shell face](https://github.com/eliottcassidy2000/math/commit/48798772b327b30af893829947822d60b72b353c): preserve the actual integral reflection coordinate. Our next binary grade is an exact triangle return block, independent of port placement, not a numerical assertion about Bott periodicity.
* [Euler S328 integral seam observation lattice](https://app.slack.com/archives/C0CR5PHT4LR/p1798056673549989): a particular seam read can fail even when its underlying response lattice is known. Here one parity padding step is a real repair of the ambient read, with an explicit unpadded counterexample.
* [Atlas across-fold seam](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/cross-fold-seams/README.md): the parity-dependent seam must be retained when contracting child modules.

The central HYP-9456 one-child separation conjecture is not claimed solved. These results identify the exact ambient obstacle once a gap is found, and reduce the next residue-layer computation to a controlled budget.
