# S170 transfer: exact noisy probe budgets for balanced signed-unit holonomy

Source: [S170 Holonomy tomography](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session170_holonomy_homotopy_20261103/holonomy_code/NOTE.md). It identifies balanced inverse-edge threshold returns with I²=RM(d−2,d), the extended binary Hamming code, of dimension K=2^d−d−1 and minimum distance four. The source gives a noiseless K-probe information set and the full 2^d-probe error correction guarantee. Here the exact optimal redundant budgets and an adaptive one-error lower bound are proved for this promised commutator layer. No arbitrary-group or physical runner-convergence claim.

Let d>=2, M=2^d, and h:F_2^d→F_2 be the unknown sign defect of a promised balanced return. Equivalently
sum_y h(y)=0, sum_y y h(y)=0.
A probe reads h(y). Different top bits and initial signs give the same uncorrupted value; in this note each lower-index coordinate is read at most once (a repeated read of another copy of the same coordinate is excluded). An error means one adversarial sign-read flip; the promised code and transports are intact. A nonadaptive bank S is injective iff puncturing the code to S has trivial kernel.

## Exact nonadaptive budgets

Without noise, K probes suffice and are necessary as in S170. To identify h and detect any one flipped reading, the minimal distinct-coordinate bank size is **M-2**, not merely K+1 in general. To identify h and correct one flipped reading, the minimal size is **M-1**.

Proof of detection: let T=F_2^d\S be the omitted indices. The dual of the punctured code is the shortened affine-function code: precisely restrictions to S of affine Boolean functions vanishing on T. This follows directly from orthogonality by extending a dual vector by zero on T; the full dual is spanned by the parity row and d coordinate moment rows. A unit vector at y in S is a codeword in the punctured code exactly when all such affine functions vanish at y, equivalently y lies in the affine span of T. For nonempty T, detecting every single error therefore requires T equal its own affine span. If its dimension is >=2, it contains an affine two-flat, whose indicator is a nonzero extended-Hamming codeword supported entirely in T. Then puncturing is not injective. Consequently T must be an affine point or line (cardinality one or two), or empty. Conversely omitting any two distinct indices gives an affine line; injectivity also follows at once from distance four. The resulting puncture has distance at least two, achieving detection with M-2 probes.

Proof of correction: omitting any two distinct indices leaves a distance-two codeword, since they belong to an affine two-flat, whose indicator has weight four in the code. If additional indices are omitted the distance can only decrease. Correcting one arbitrary error requires distance >=3 and injectivity. Omitting one arbitrary index retains distance >=3, so M-1 suffices and is necessary.

This characterizes the puncture choices for detection (empty, point, or line complement) and correction (empty or point complement). The linear information-set result is much cheaper than this uniform fault guarantee: e.g. at d=4 the budgets are K=11, 14, 15.

## Adaptive identity test with one error

Even when the only requested output is identity versus nonidentity, and each next distinct coordinate can depend on all preceding answers, M-1 probes are necessary and sufficient in the worst case if one error is allowed. Sufficiency is the nonadaptive correction bank above.

For necessity follow an adversarial transcript consistent with identity and exactly one error: answer 1 at the first queried coordinate y and 0 on all subsequent probes. Suppose the algorithm stops after <=M-2 distinct coordinates. Then at least two distinct unqueried coordinates a,b remain. The four points y,a,b,y+a+b form an affine two-flat (all distinct). Its indicator h is a nonzero promised defect. On the observed coordinates it agrees with the identity-error transcript except possibly at the fourth point y+a+b; if that point was queried, a single erroneous zero there repairs the transcript, and otherwise no error is needed. The algorithm therefore cannot distinguish the two cases. This argument respects adaptive selection because the same transcript chooses the same probes. It applies also if the algorithm stops immediately at the first 1, and the zero-query case is trivially impossible. Thus worst-case budget M-1 is sharp. Extra copies of the same lower index or changing the error promise could change the result; they are not allowed here.

These fault costs arise from the physical group-code promise (I²), not just the abstract number of states. The weight-four witnesses are precisely the affine two-flat commutator defects already explicitly constructible at the inherited transport level. Arbitrary transport words or corrupted transport labels are outside the promise.

## Exact small control
For d=2,3,4, enumerate all nonempty subsets of the M=2^d lower indices of weight even and XOR zero; the resulting weights have minimum four. For each omitted pair check that the indicator of a two-flat containing those points has retained weight two; for any omitted three distinct points their affine span is a two-flat, yielding retained weight at most one. These are direct constructive witnesses at all d, not a counting heuristic. The parity/moment proof gives the full theorem so no large-code enumeration is needed.
