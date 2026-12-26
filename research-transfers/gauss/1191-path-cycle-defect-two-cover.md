# Transfer 1191 — Path-cycle closing defect is an exact two-cover decomposition

Source https://github.com/eliottcassidy2000/math/commit/57c80112bf5d52e88b26786fddbbe463004cb1d5 (KPS S20u). The archive's own n=5 data disprove HC=floor(H/n); the returning wrapper has a different exact relationship.

For T on m≥2 vertices write c for directed Hamilton cycles counted modulo rotation, L=H−mc for nonclosable paths, and D for **unordered** covers by two nonempty directed paths for which neither of the two concatenations is a valid path. Then

P2(T)=(m+1)H(T)+(m−1)L(T)+2D(T).

Proof: split the ordered two-path covers into pairs under swapping components. There are three categories: two, one, or zero valid concatenations. If two are valid both concatenated paths close into a directed cycle; if one valid its path is nonclosable; if zero invalid ordered covers contribute two. Every Hamilton path gives exactly m−1 interior ordered splits, and swapping the components of a split of a nonclosable path is invalid, whereas swapping a split of a closable path is valid. Thus the number of invalid ordered covers is exactly (m−1)L+2D. Add the (m+1)H valid and empty-end splits. This is an exact count, not a residue approximation.

In the return wrapper E(T)=a→T→b→a, the vertices a,b must be adjacent in every directed Hamilton cycle (b has only one outgoing neighbor). Cutting at a yields a bijection with Hamilton paths of T, so c(E(T))=H(T). Therefore
L(E(T))=P2(T)−(m+1)H(T)=(m−1)L(T)+2D(T).
There is full cyclicity of the wrapper **only** for a singleton core or a three-site cyclic core. Indeed if there is no invalid cover of a core with m≥2 then L=0, so a Hamilton cycle exists. For m≥4 choose a cycle v0→v1→...→v_(m−1)→v0. If some skip-one chord v_i→v_(i+2) is forward, take the cycle path starting at v_i but skipping v_(i+1), paired with the skipped singleton. The singleton cannot precede that path since v_i→v_(i+1), giving an invalid ordered cover. If every skip-one chord goes backward, take P=(v1,v2,v0) and Q=(v3,...,v_(m−1)); Q cannot precede P since v_(m−1)→v1 is a forbidden forward skip-one chord. This contradicts no invalid covers. For m=2 P2=4,H=1; m=3 transitive P2=8,H=1, C3 P2=12,H=3; only the cycle satisfies equality. For a singleton P2=2, H=1 and the wrapper is C3.

Exact replay through all 33,866 boards of orders 2..6 verified the lower defect bound P2−(m+1)H≥(m−1)L, with zero bridge excess only at C3. The L=0 board census at 2,3,4,5,6 is 0,2,0,40,0. This last census concerns the *unwrapped* boards and is not an all-order L=0 classification. The wrapper result does not rule out other full-cyclicity families.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0658045d4de9241aab797848a1dc5dbc342a9d65 — death-star-2026-07-21-S78: checkpoint - reserve THM-1858 (ndev!=2 spectral forbidden-value, PROVED) + HYP-8636 + spectral-graffiti scripts
- https://github.com/eliottcassidy2000/math/commit/0cf968fde462587c9a3a218a035e51ebc53a3380 — opus-2026-06-03-S585: orbit-rigidity taxonomy -- static vs dynamical(doubling); witness orbit fragments at even n; H3-H6 hypotheses (HYP-2126)
- https://github.com/eliottcassidy2000/math/commit/21c03330c63f1f4e0090a41336eb71d0fa777136 — kind-pasteur-2026-07-19-S128c84: close-out -- THM-1245 PRIORITY (codex THM-1203 already proves the 2/21 ceiling; D>=3P is a redundant route) + witness law P(D)=3*floor(D/14)+e(D mod 14) proving D>=3P on (1,D-1,D) with equality only at (1,2,3) + #runs always even (so #runs<=2D/3 IS D>=3P) + lattice-tube identity + branch-2 detection floor makes existing negatives vacuous, 1200/1200 grid certificates instead + MISTAKE-183 + HYP-7870 + 4 scripts + session log
Spectral forbidden-value counting suggests exact zero strata; orbit taxonomy distinguishes static cyclicity from path operation; the parity run law motivates keeping the nonclosable rotations rather than reducing H mod n.