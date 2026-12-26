# Transfer 1576 — oblong/chromatic crossroads and exact forbidden cubic counts

Source: https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130 (Oracle May 16 S3).
The archived assertion that 6 is the only positive common oblong and triangle-chromatic fugacity is false. There is a second exact meeting:
 15*14 = 7*6*5 = 210.
In fact m(m-1)=k(k-1)(k-2) transforms via x=k-1,y=2m-1 to y²=4x³-4x+1, or via X=4x,Y=4y to Y²=X³-16X+16 with X divisible by4 and Y congruent4 mod8. Thus this is an integral-point problem on an elliptic curve, rather than a one-value numerical coincidence. A direct integer-square check k=3..100000 finds only (k,m)=(3,3),(7,15). The arithmetic uses 1+4k(k-1)(k-2)<2^53 throughout, rounds its square root and verifies exact equality. This is a bounded census, NOT a proof of all integral points. The extra meeting at 210 carries the actual simultaneous 15*14 and 7*6*5 registers; no global elliptic conjecture is implied.

## Cubic fugacity forbidden values

Write P(z)=1+sum alpha_j z^j. P(6)=19 requires alpha_1=3, all other zero, implying H=7 exactly, forbidden. P(6)=61 requires alpha_1+6alpha_2=10, higher zero. The two possibilities are (10,0), giving H=21, forbidden; or (4,1), giving H=13 and two disjoint odd cycles. In the latter case, if those cycles lie in distinct SCCs, each contributes a factor H>=3, so the total H is composite (SCC path count multiplies). If in a common SCC, its H>=17 by the reported sharp strong two-pack theorem, hence total H>=17. Both contradict H=13. Consequently **both 19 and 61 are forbidden at every order** in the cubic fugacity spectrum, not just n<=5. This deduction uses the established strict-tournament H7/H21 exclusions and strong two-pack floor, not an extrapolation from the small n linear conversion. It does not classify every forbidden cubic value.

Finally the six proper colorings of a directed triangle are an S3 torsor, but their transposition Cayley graph is K3,3, not an octahedron. A graph invariant under both left and right S3 multiplications must have conjugacy-invariant generating set, with possible valencies 0,2,3,5 from the transposition and 3-cycle classes. Octahedral valency 4 cannot be fully bi-invariant; it requires an additional marked exclusion (remove a specific matching from K6). This makes the 6-decoration construction precise: the orientation-free count is 6, but the geometric graph needs an actual choice. It parallels the Platonic signed-stabilizer distinction raised by Littlewood in the seminar.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2944c18fa608526e7089162dfcdbcd5ce1efecc9 — kps-2026-06-22-S38: session-log (anatomy of a tight set, 8 conditions)
- https://github.com/eliottcassidy2000/math/commit/06f5056ca9554053901295378f9a32580d315e44 — codex-2026-06-21-S77: formalize HYP-2805 genuine-wide correction
- https://github.com/eliottcassidy2000/math/commit/6bbb2afa8b866d0d5635bf6b0cdf6e2265bb6ab5 — mac-mini-2026-06-18-S2b: ANGLE B G_P coupling (THM-528, HYP-2590) — four-window scale-decoupling; rho*(P,consecutive)>0 PROVED for all P (4 certificate exceptions); R>=0.068 quasi-indep; coupling is NOT the obstruction
