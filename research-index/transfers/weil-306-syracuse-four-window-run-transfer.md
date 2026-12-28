# The four-window alphabet under Haar: exact run spectrum breaks the apparent complement symmetry

Chronological transfer 306/5415, manifest index 4951. Source: [archived session](https://github.com/eliottcassidy2000/math/commit/9e98024d03d7fe9f178d6964746299a2f2f0c579).

S12 identifies the generic descent-gauge tournament on four successive odd states with bits (D_i,D_(i+1)), D_i=1[v_i+v_(i+1)≥4], so TT4=11, STRONG=00, and vortices=01,10. Its pair probabilities 11:5:5:11 under iid geometric valuations suggest a complement symmetry. That symmetry fails already one bit later. Here is the exact all-length binary observer.

Collapse each valuation to type 1,2,≥3 with probabilities row vector p=(1/2,1/4,1/4). Let T_b(i,j)=p_j 1[the consecutive pair gives b]. Explicitly

 4T_0=[[2,1,0],[2,0,0],[0,0,0]],
 4T_1=[[0,0,1],[0,1,1],[2,1,1]].

Every binary word b_1…b_r has probability p T_(b_1)…T_(b_r) 1. This follows by summing the independent hidden valuation types once per marked vertex; overlapping tests share the middle type, unlike independent bits. The four-window process is reversible as a binary tape (iid types and symmetric pair test), and D_i's at distance ≥2 are independent. But the complete law is NOT invariant under complement: P(000)=15/64, P(111)=13/64, while P(00)=P(11)=11/32 and P(0)=P(1)=1/2. Adjacent covariance is 3/32, correlation 3/8, all longer covariances zero, so Var ΣD_i=(7r−3)/16 exactly.

All-STRONG windows of length r (r consecutive pairs of zero bits) have probability p T_0^(r+1)1; asymptotic decay base (1+√3)/4≈.683013 since the nonzero block of 4T0 has eigenvalues 1±√3. All-TT4 window runs similarly have rate largest root of t³−2t²−2t+2 divided by 4 (the positive Perron root of 4T1), approximately .621. The two gates are not dynamically equivalent despite identical first two marginals. No vortex in r consecutive overlapping 4-windows means the D word of length r+1 is all zeros or all ones. Hence its exact probability is the sum of those two transfer powers; the strong/no-two-step-drop run dominates the tail. A finite-state recurrence computes any named vortex arrangement without a new tournament census.

These are exact generic symbolic Haar probabilities and corresponding finite bit-cylinder probabilities on large physical shells, after keeping the word length within the available parity bits and avoiding the finite affine comparison exceptions. They are not measurements of an individual Collatz orbit. They also do not replace the source's credit-junction correction: concatenating a gate word is not the physical itinerary when its composition rewrites the shared valuation.
