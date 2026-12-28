# Transfer 2425 — minimum-mean positive even dual face

Source: https://github.com/eliottcassidy2000/math/commit/59e77f3b4dd20865ba44cf0b07fac830827b9f28 (opus S1), the pure-even Krawtchouk expression for gK8. The existing result is a physical finite cap, not a proof of full extremality. Here is an exact characterization of one natural dual face and its active physical read.

For t=0,...,6 let K_j(t)=sum_i(-1)^i C(t,i) C(6-t,j-i). Consider degree<=4 even Krawtchouk dual g=c0+c2 K2+c4 K4, c0,c2,c4>=0, with g(0)=1 and g(t)>=0. Even means g(6-t)=g(t), hence g(6)=1. The objective of this small LP is **mean over the uniform six-bit cube**, namely c0 (not mean over physical shapes).
At t=0,1,2,3 the respective rows for K2,K4 are (15,15),(5,-5),(-1,-1),(-3,3). Thus c0>=c2+c4, by g(2)>=0; and 1=c0+15(c2+c4)<=16 c0. Minimum c0=1/16. The entire minimizing face is
 c2=x, c4=1/16-x, 1/40<=x<=1/24,
by g(1)=10x-1/4>=0 and g(3)=1/4-6x>=0. Conversely these conditions suffice. The archived gK8 is the lower endpoint x=1/40, c4=3/80. The other endpoint has radial weights (1,1/6,0,0,0,1/6,1). Both are valid pointwise majorants. For a given law q, the second is strictly better iff 3q3>5(q1+q5), equivalently M2<M4. Thus the optimal read on this minimum-mean face is selected by one exact linear statistic, with no moment LP needed. This is not the entire degree-four dual cone.

Exact anchored span14 census (primitive k8..13): the other endpoint never wins or ties; gK8 strictly wins every shape in this bounded bank. Output [k,shapes,improvements,ties,maximum positive switch numerator,example,max adaptive numerator,denominator]:
```json
[
  [
    8,
    3431,
    0,
    0,
    0,
    null,
    27109368,
    75675600
  ],
  [
    9,
    3003,
    0,
    0,
    0,
    null,
    33554664,
    75675600
  ],
  [
    10,
    2002,
    0,
    0,
    0,
    null,
    39999960,
    75675600
  ],
  [
    11,
    1001,
    0,
    0,
    0,
    null,
    45650748,
    75675600
  ],
  [
    12,
    364,
    0,
    0,
    0,
    null,
    50256492,
    75675600
  ],
  [
    13,
    91,
    0,
    0,
    0,
    null,
    52791882,
    75675600
  ]
]
```
Replay: use integer wall grid L=2522520, count q_t in grid units as in 2409; compare 3*q3-5*(q1+q5) and take min of 30(q0+q6)+3q3 and 30(q0+q6)+5(q1+q5) over each shape, report maxima. For arbitrary *abstract* laws (e.g. q3=1) the alternate endpoint wins, so physical constraints matter; no proof that all physical shapes avoid that switch. Likewise the mean-minimizing face is a distinct optimization target from the actual cap, and neither endpoint by itself proves cap extremality.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6d860f66aecf99b8310321b7773c4c5a8c6c470e — mac-mini-2026-06-30-S37: HYP-3604 -- THE LEAST-EIGENVALUE CERTIFICATE = non-bipartiteness. The apex floor 4cos^2(3pi/7) = lambda_min(2I+A(C_7)); 2I+A(C_p) succ 0 <=> lambda_min(A(C_p))>-2 <=> C_p NON-BIPARTITE <=> p ODD; lambda_min=4sin^2(pi/2p). Worst eigenvector = middle Fourier mode (Fejer-Bochner SOS minorant). Uniform >=0.198 over 127 cores (THM-590), set-independent (only p), finite/Lean-able; certifies the sigma-odd/discrete/existence content (klein-S18), not measure. The certificate FORM + deepest REASON of THM-590. Resolved 3599/3600 double collision (mine->3602/3603)
- https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e — kind-pasteur-2026-03-14-S110d: N(S)!=0 IFF S is partial Ham path or disjoint path pair
- https://github.com/eliottcassidy2000/math/commit/a9cb02c7cab4539a894d083328e20717682b291c — opus-2026-03-19-S92a: Substack hook — The 98% Shortcut, before/after pseudocode and formulas, constraint=speedup
Peer connection: Weil's connected-versus-Wick Gaussian residual distinguishes a scalar degree band from its actual support features. This even-dual face likewise has a one-dimensional unresolved read; an optimizer on a symmetric ensemble need not optimize all physical geometries.