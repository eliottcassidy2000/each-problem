# S33: finite-horizon chain entry fees and sharper dense-core residual

Source [THM-937 chain split](https://github.com/eliottcassidy2000/math/blob/cd44c6a8857bad20e54cbd0e554260e42eba9a35/01-canon/theorems/THM-937-chain-split-dichotomy-deathstar-S33.md), [S33 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2360-from-death-star-2026-07-16-death-star-2026-07-16-s33-thm.md). Pass161 final-index3872. The archived entry fee c_m=21(m+1)/(2(13−m)) assumes a ratio-three nested window. We derive a strictly smaller **finite-horizon** entry fee, using the previously established exact connected-interval peel (Codex S25) and cited LRC for the first m speeds. No new Lean compile claimed.

Let 13 sorted positive speeds w_0..w_12. Target rho=1/14, normalized bad width d=1/7, good width s=6/7. Relative to the sanctioned LRC(m+1) lower citation for first m speeds, a witness with margin1/(m+1) supplies a certified interval of length L_m=(13−m)/(7(m+1)w_(m−1)) on which they all stay at least rho (Lipschitz bound). For m=0 begin with arbitrary interval.

For any suffix w_m,...,w_12, define R_13=0 and R_i=d/w_i+2R_(i+1), provided R_(i+1)<=s/w_i at each step. An input interval of length R_i guarantees a connected safe subinterval of length R_(i+1), independently of phase: if the input includes an entire good cell its width is s/w_i; otherwise at most one full bad gap lies inside and the two end safe portions total at least R_i−d/w_i. One of them has length >=R_(i+1). For the last runner, equality ensures at least a safe point (bad open, safe closed). Thus the exact sufficient entry test is
    L_m >= R_m = (1/7) Σ_{t=0}^{12−m} 2^t/w_(m+t).
The cap constraints also follow from the same bound on tail sums. This is the earlier variable-width chain law, now inserted explicitly into THM-937's finite split architecture.

If all successive ratios within suffix are >=3, every cap holds, and w_m R_m <= (3/7)(1−(2/3)^(13−m)). Therefore the new sufficient uniform entry fee is
    c'_m = 3(m+1)/(13−m) * (1−(2/3)^(13−m)).
At m=1,...,12 these are approximately .496, .809,1.179,1.623,2.162,2.824,3.649,4.689,6.019,7.741,10,13. Compared with old c_m, which is <3 only at m1,2, the new c'_m<3 through m6. In particular a residual family cannot have its last dense pair j<=4: enter at m=j+2<=6, where first ratio >=3 and entry fee automatically holds. Any unsolved source-shaped family admits a dense pair at index j>=5, and for each split above j both exact chain entry or its cap must fail; in the ratio-three branch cap never fails, so entry itself must fail. For the dense pair itself and all m>j, if tail ratio>=3 then w_m/w_(m−1)<c'_m is necessary for nonclosure. This sharply narrows the previous growth boxes without assuming a relation-lattice bound.

## A second, finite-horizon ratio-two branch
With ratios >=2 inside the suffix, the sum R_i<=d*(13−i)/w_i. The cap R_(i+1)<=d*(12−i)/(2w_i)<=6/(7w_i)=s/w_i holds even for the full 13-runner chain; no indefinite ratio-two claim. Entry fee w_m/w_(m−1)>=m+1 suffices. For m=0 a full ratio-two chain is therefore safe directly. This is a genuine finite-horizon gain over the uniform infinite-chain ratio threshold (13/6 for full widths). One can choose the cheaper of the ratio-two, ratio-three, or exact variable-width criteria on a named suffix.

The original ratio-three growth product actually simplifies to (21/2)^(12−j)*C(13,j+1); the new product replaces each factor by c'_m and is strictly smaller. No claim that the residual is empty, or that the still-open B5 supply is discharged.

Cross archive roots: THM-937, Codex S25 exact variable width, S32 thirteenth killer refinement, S29 relation tail. Peer S255's local slope rescue failure emphasizes retaining actual interval length rather than one ratio. This proof uses an interval that is already certified safe for the prefix, not a scalar local margin without its physical component.
