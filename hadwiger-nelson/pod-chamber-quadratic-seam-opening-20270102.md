# Section 31 Pods: the quantitative XOR seam

Read the complete pinned [pods.tex](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/build/sections/pods.tex) from start to EOF: six-cycle sign period, partner chambers, confinement and foot, shape intersections and wheel isolation, Neighbor Test and recurrence. This is source reading plus a separate planar geometry calculation, not a SAT replay, nor a new proof of the manuscript's coloring assertions.

## Quantitative cap threshold and two-sided opening

Let x be the origin and ears e,f have fixed distances a,b in (0,1) from x. Let their angular separation be theta in [0,pi]. Write alpha=acos(a/2), beta=acos(b/2). On the unit circle about x, the open ear caps have half-widths alpha,beta (both in (pi/3,pi/2)). The strict type-I chamber is outside the root disk and inside both ear disks; a strict type-II chamber is inside the root disk and outside both ear disks. The source's radial descriptions give:

* Type I exists exactly when theta < alpha+beta; in that event it is connected.
* For theta > alpha+beta, type I is absent and type II has two components. For theta <= alpha+beta, type II has one component (at equality the touching direction itself is excluded). Each component is the radial interval over a connected arc of directions, hence is contractible. This includes theta=0 and possible cap containment.
* At theta=alpha+beta, let s=alpha+beta-theta. For s>0 sufficiently small, the newborn type-I component has area
  A_I = K s^2 + O_{a,b}(s^3),
  and for s<0 sufficiently small, the newborn *small* type-II component has area
  A_II,small = K s^2 + O_{a,b}(|s|^3),
  where K = L_a L_b / [2(L_a+L_b)] and
  L_d = d sqrt(1-d^2/4)/(1-d^2/2).

Proof. The ear radius along a ray at angle u to its centerline is
R_d(u)=d cos u + sqrt(1-d^2 sin^2 u).
It equals 1 at u=acos(d/2) and its outgoing derivative there is -L_d, by implicit differentiation of R^2-2dR cos u+d^2-1=0. Place the first cap centered at 0 and the second at theta. When theta=alpha+beta-s with small positive s, their overlap interval is [alpha-s,alpha]. Parameterize by v=alpha-u (0<=v<=s). The type-I squared radial thickness divided by 2 is
(min(R_a(u),R_b(u-theta))^2-1)/2
=min(L_a v,L_b(s-v))+O_{a,b}(s^2),
uniformly. Integrate the triangular tent. Its peak is L_a L_b s/(L_a+L_b), and its area is K s^2. For negative s the small complement gap is [alpha, alpha+|s|]. Its type-II radial thickness is (1-max(R_a,R_b)^2)/2 and the same argument reverses both signs, giving exactly the same coefficient. The other complement arc has positive length at the transition because alpha+beta<pi.

The threshold is geometric, not a claim about actual legal HN pods. In particular, pairwise ear distances <1 may hold on both sides for sufficiently small a,b (take a=b<1/2). Thus no abstract minimum area follows from the three root/ear distances being strictly below 1. A uniform nondegeneracy result would need control of the marked angular slack (and ear lengths); topology alone cannot supply it.

Relation to prior work: [signed half-step tents](https://github.com/eliottcassidy2000/each-problem/commit/19a86ef16742152ccf8a1e6b8fd80dd4a1d2e2ab) and [two-axis neighborhood erosion](https://github.com/eliottcassidy2000/each-problem/commit/4363294fdd996df998dffa248acb255c0306ca47) both measure a literal overlap before contracting it. [Wheels section transfer](https://github.com/eliottcassidy2000/each-problem/commit/c971911e842463dd9bda14cf36ff0ffc46cfd5c4) provides the complementary global angle budget.
