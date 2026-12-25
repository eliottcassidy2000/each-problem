# Transfer 512 — reflection-fixed odd-pack profile for any paired tournament

Source [Opus S57](https://github.com/eliottcassidy2000/math/commit/24a89e243443a360ad3c549dddf127c48e64cc15). The dihedral path orbit ledger was corrected and extended in 511. Here keep the actual fixed cycles and paired cycles separately, completing the archived cycle pairing direction. This does not assert the conditional Paley homology conjectures or rely on them.

Let T admit anti-involution s with unique fixed vertex 0 and m exchanged pairs. Its natural action on directed cycles applies s and reverses cyclic order. For J a subset of the pairs, let C(J) be the number of actual directed odd cycles using exactly one vertex from each pair of J (zero unless |J|≥3 odd). Let L(J) count directed paths v1→…→v_k→0 choosing one vertex from each pair in J, and with the twin seam s(v1)→v1 present. Set L(empty)=0. Then C(J) is even. Every *fixed* directed odd cycle uses 0 because reversal on an odd cyclic list has one fixed position. It is uniquely of the form 0→s(v_k)→…→s(v_1)→v_1→…→v_k→0, and thus counted by L(J). Every nonfixed cycle in a reflection-invariant pack is paired with its distinct reflected reverse; disjointness forces it to avoid 0 and use a transversal of its pair support. Such a pair is counted by C(J)/2. Distinct cycle orbit blocks occupy disjoint pair supports, and at most one type-L block occurs. This is the exact decomposition.

Allow b colors of cycles, and let reflection act on colors by an involution with f fixed colors. At cycle-count fugacity z, let B_b(M;z) be the paired-only polynomial on pair set M. Set B_b(empty)=1; with r the least pair in M,

B_b(M;z)=B_b(M−r;z)+(b/2)z² Σ_{r∈J⊆M} C(J)B_b(M−J;z).

The fixed-pack polynomial is exactly

B_b([m];z)+ f z Σ_{nonempty J⊆[m]} L(J)B_b([m]−J;z).

For a paired orbit one chooses any b colors for its first member and the reflected member color is forced. For a central fixed cycle the color must be fixed. The recurrence partitions by the unique block using r or its absence; it is valid for every odd-order paired tournament and every b and color involution. Twin seam matters only for L, whereas the reflected Hamilton path count from 511 does not need that seam. A pair-mask path DP with specified first and last sign computes C,L; no giant conflict graph needed. The exact replay below instead DFSes the signed transversal paths, counting each directed odd cycle at its unique least-pair root and checking the needed closing arc. Each L is rooted by its twin seam.

## Two-color case

For b=2, the color-preserving case f=2 and global color-swap f=0 give the following coefficient lists by physical cycle count, including degree zero. The table includes both original Paley and interval boards.

|n|type|color-preserving|global swap|
|---|---|---|---|
|3|interval|1,2|1,0|
|3|Paley|1,2|1,0|
|5|interval|1,6|1,0|
|7|interval|1,22,4|1,0,4|
|7|Paley|1,24,2|1,0,2|
|9|interval|1,98,12,16|1,0,12,0|
|11|interval|1,490,64,152|1,0,64,0|
|11|Paley|1,430,74,180|1,0,74,0|
|13|interval|1,3006,248,1288,80|1,0,248,0,80|
|15|interval|1,21214,1964,10800,496,672|1,0,1964,0,496,0|
|17|interval|1,172378,10644,102624,6192,8928|1,0,10644,0,6192,0|
|19|interval|1,1554418,107112,1029672,42320,140704,4928|1,0,107112,0,42320,0,4928|
|19|Paley|1,1447362,117528,1041516,44976,171504,3752|1,0,117528,0,44976,0,3752|

Even the globally swapped palette cannot make the odd pack identity equivariant under reflection: on the Paley seven-site board, the fixed Hamilton path count is 9, while preserved colors give 27 fixed packs and swapped colors give 3. At n=11 Paley the fixed path count is 185; the two natural palettes give 685 and 75. Thus neither uniform choice of involution on two colors can repair the equivariance obstruction. This is independent of the older translation fixed-count obstruction. The numbers do not preclude a nonuniform state-dependent action on packs, which would need separate definition and proof.

Archive connections: [Burnside edge theory](https://github.com/eliottcassidy2000/math/commit/c1c3e32debda39f7a8d02ef391c898d1a88c54ac) asks which action is actually being counted; [per-variable versus single-character rank](https://github.com/eliottcassidy2000/math/commit/2ab8499131572c200f785a9f5ea6aa912f2751ff) separates multiple local registers from a uniform global one; [two-regime p0/L_y occupancy](https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c) likewise warns that scalar occupancy need not encode a joint state. Euler's pair-label example (fixed Q=5, balanced outgoing signs: F=185 vs175) confirms the signed quotient from 511 really is needed; the new fixed-pack polynomial additionally needs the twin seams and named complementary pair supports. The natural-action mismatch is not a contradiction to the scalar odd-cycle Hamilton identity.
