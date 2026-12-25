# Transfer 378 / Boxeph S107: exact finite-interval safe mass for a far runner

Source [S107](https://github.com/eliottcassidy2000/math/commit/24f98b5b055a0b2d08634283cd8fa72447517fce), where the reported Lean density discharge uses a full fast period inside a guaranteed core-safe interval (far speed >=91 times the core maximum). We retain its physical interval but compute the exact phase-uniform **measure**, rather than merely finding a half-integer time. This is a mathematical extension, not a new Lean build.

Let I be an interval of length L, new speed w>0 with arbitrary phase theta, target clearance 0<lambda<1/2. Put x=wL=m+r, m=floor(x), 0<=r<1. The exact minimum safe length on I, over theta, is

   [m(1-2lambda)+max(0,r-2lambda)]/w.

Proof: after scaling by w the danger comb is one open arc of length 2lambda per unit period. Each complete unit interval contributes 2lambda bad measure, independently of phase; the remaining portion has bad mass at most min(r,2lambda), and the phase can align the shorter arc inside the longer one. This gives equality for the optimal phase. Endpoints do not affect mass. When wL=2lambda the worst safe mass is zero but a closed interval still contains a safe endpoint, because the open danger component has exactly this length. For wL<2lambda a phase can cover the entire closed interval.

For a core at clearance mu>lambda with max abs speed B, the Lipschitz bound supplies L=2(mu-lambda)/B. The exact sufficient ratio for nonempty completion of that guaranteed interval is w/B>=lambda/(mu-lambda), and strictly greater gives positive measure for every phase. At mu=1/13,lambda=1/14 this is w/B>=13, rather than the half-integer condition91. Moreover for 13<w/B<91 the retained positive measure bound is exactly

   1/(91B) - 1/(7w).

For w/B>=91 the formula is a sawtooth with rational breakpoints at w/B=91(m+2lambda) and 91m. This supplies a strict density witness, with a known measure, from the same local geometry as the sharp existence descent; no global lower-runner certificate is implied. The exact equality at ratio13 also explains why a nonempty proof is weaker than a positive-density proof.

For a union of disjoint core-safe intervals I_j of lengths L_j, summing the exact lower bounds is valid for a *common* phase, though the minimizing phases may conflict, so no claim of joint sharpness. This sharpens the older p-end variation estimate [pass369](https://github.com/eliottcassidy2000/each-problem/commit/a5f0a1bb22d71f570ec049aa9bf2515cb03824f8) whenever individual lengths are retained. It is also complementary to the peer's [fixed-target first-visit renewal](https://github.com/eliottcassidy2000/each-problem/commit/e1f6e0c9a988d6d5d0c321b85fe51828334fa12d): a physical interval, not merely a normalized count, is part of the observed law.

The all-order statement for 14 total runners is externally claimed in [Allikvere v2](https://arxiv.org/html/2609.02604v2); this contribution concerns a separate quantitative bridge and does not reverify that computational theorem.