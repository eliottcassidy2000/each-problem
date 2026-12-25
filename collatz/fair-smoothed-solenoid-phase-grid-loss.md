# Smoothed Collatz prefixes: exact solenoid phase loss of an isotropic cell

This makes precise the common-phase companion proposed in the stationary-entropy discussion. It concerns the independent fair affine E/O model, not ordinary Collatz. Compare the [fixed-grid entropy estimate](https://github.com/eliottcassidy2000/each-problem/commit/1d470b0d49d529c534a1772d790776f4e068d9fd) and the [adaptive marked-count chart](https://github.com/eliottcassidy2000/each-problem/commit/52720ff07a7bdfb5bdd2176754a3bd425c1d6338).

## Exact sampling and overlaps

Let D=[0,1)×Z₃ be the fundamental cell for the diagonal integer action on R×Z₃. Draw a uniform h-bit word W, with carry C and odd count k=K(W), and an independent Haar-uniform Z in D. Put Y=(C+3ᵏZ)/2ʰ. Write the scaled output 2ʰY=N+V with integer N and V in D. Multiplication by 3 on the solenoid quotient is a Haar-preserving automorphism. Thus V is Haar and independent of W. For any phase v, define a_k(v) as the representative of −v₃ mod 3ᵏ in [0,3ᵏ). The unique seed with that phase is Z=(v+a_k(v))/3ᵏ. In particular
     
    N=C+a_k(V).

The digits of a_k extend consistently as k increases. Two words at counts k and k+j overlap at phase v exactly when C'=C−3ᵏd, where d=(a_(k+j)−a_k)/3ᵏ is the shared high-digit register, uniform on {0,…,3ʲ−1}. In the paired binary itinerary this is the same seed map X'=(X+d)/3ʲ. In particular two named word rectangles have overlap fraction 3⁻ʲ if their carry difference gives a valid d, zero otherwise. Different pairs cannot be assumed independent.

For fixed v the fibers of W↦N give the exact overlap counts. Given (N,V), W is uniform on its fiber, and a fixed k supplies at most one W, since (k,C) determines the tape. The density f_h of Y is the literal overlap count: each product rectangle has Haar area 2⁻ʰ and carries mass 2⁻ʰ. Thus the continuous relative entropy against ambient Haar volume is
     
    D_smooth = ∫ f_h log f_h = H(W|N,V) = H(K|N,V).
     
This proves the overlap reduction but does not evaluate the distribution of the fiber size.

## The exact fixed-grid missing term

Observe Q=(floor(2ᵃ Y_real), 2ʰY₃ mod 3ᑫ), where 0≤a≤h and q≥0 are integers. Reweighting the residue by the unit 2ʰ merely renames cells. For m=2^(h−a),
     
    Q=(floor(N/m), N+V₃ mod 3ᑫ).
     
Given (Q,V), N is an integer in an interval of m consecutive sites with a specified residue mod 3ᑫ. If m≤3ᑫ there is at most one, and
     
    h log 2 − H(Q) = D_smooth − I(V;Q).
     
Indeed H(Q|V)=H(N|V), and H(N|V)=h log 2−D_smooth. Without the inequality, add H(N|Q,V), which lies in [0,log ceil(m/3ᑫ)] (positive m). At grid cells of Haar area close to 2⁻ʰ, normalization from h log 2 to minus log cell area only changes a bounded constant.

The real phase is independent even of (W,Q); I(V;Q) uses only V₃ mod 3^max(h,q), since a_k uses at most h ternary digits. Thus transferring an entropy asymptotic from smoothed fibers to a matched-area fixed grid hinges on an explicit finite phase-information term, not just on controlling the mean overlap. This compares the *smoothed finite law* with its own grid; it does not yet compare that grid with the infinite stationary law.

Archive comparisons: [comb antipodes](https://github.com/eliottcassidy2000/math/commit/3a1b24f0b89da8c6ba59178a929a722f32219c4e) select one marked period representative, [score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) show why correcting an aggregate requires its missing motif, and [basis-cover common-sign bank](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) retains named constraints rather than pretending a marginal count composes. These are comparisons, not dependencies.
