# S6105 — sharp linear slot-probe rank for one-apex converse detection

**Proved at every order n≥2.** Fix a marked vertex v of an n-vertex tournament T. Consider the singleton-contact augmentation difference
G_T(v;m)=[q_m(T+x_{v})−q_m(T^op+x_{v})]/m.
Its real linear span over literal labelled cores and marks is the full space of polynomials of degree ≤n−2 with parity n (only degrees congruent to n mod2), of dimension floor(n/2). Consequently only floor(n/2) distinct positive slot numbers are needed at each marked singleton to test one-apex invisibility against every uniform exterior, rather than the archive's n−1. This number is sharp for fixed linear reconstruction of the actual response span. On regular odd-order cores at most (n−3)/2 slot numbers suffice, by cancellation of the highest coefficient. These are linear observation statements; no claim of nonlinear minimum on a finite set of tournament isomorphism classes.

Source [November 23 one-apex chirality criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_one_apex_chirality_20261123/README.md), using q_m ordered slots with empties and G=D_m(v)+D_(m+1)(v). [S6090 slot polynomial](https://github.com/eliottcassidy2000/each-problem/commit/288846d90a7717b018eb193bd1162b5ca92746d2).

## Half as many probes

The two augmented tournaments have N=n+1 vertices. Their slot polynomials are monic in degree N, and all exponents have parity N by the odd-cycle packing formula. Their difference has degree at most N−2, with no constant term (each nonempty tournament needs at least one occupied slot). Division by m gives exactly the stated parity-constrained polynomial space of degree ≤n−2. Evaluation at floor(n/2) arbitrary distinct positive m's is injective on it: strip the common factor m when n is odd and interpolate in m². If these tests vanish for every singleton contact, G=0 identically, so D_m+D_(m+1)=0 identically. A nonzero polynomial cannot satisfy this last relation (its leading coefficient would double); hence D_m(v)=0. The archived necessity and sufficiency criterion then applies to all uniform contexts even with an individualized apex.

For regular odd-order T, the highest possible augmented contrast comes only from the triangles containing the new apex. Their difference is outdegree(v)−indegree(v)=0; triangles entirely in the old core are unchanged by converse. Thus the highest coefficient of G vanishes, leaving the reduced dimension bound. The source's C3 case is already invisible; even n cannot be regular.

## Actual full-span witness, not merely formal polynomial interpolation

Take T=v→B with v a universal source and |B|=n−1. A distinguished path starting v is formed by prepending v to its slot in any m-slot cover of B, whereas one ending v must be singleton, leaving an (m−1)-slot cover of B. Thus D_m=q_m(B)−q_(m−1)(B), and G=q_(m+1)(B)−q_(m−1)(B).

Use r=floor(n/2) literal B boards. For j=0 take B transitive. For j=1,…,r−1 reverse only the last-to-first edge on an interval of 2j+1 vertices in a transitive B. Every directed cycle uses that edge, so a packing has at most one odd cycle. Odd cycles of length 2l+1 correspond exactly to choices of 2l−1 out of the 2j−1 interior vertices. Therefore
q_m(B_j)=m^(n−1)+2Σ_(l=1)^j binom(2j−1,2l−1)m^(n−1−2l).
These form a triangular basis of the r-dimensional space of nonconstant polynomials with parity n−1 and the indicated degrees. The centered difference p(m+1)−p(m−1) is injective on this space (only constants have zero centered difference), lowers degree by one and reverses parity. Its image is exactly the proposed full G space. This proves the optimal linear lower bound on real physical response vectors, including n=2 (only the transitive B).

## Replay

The triangular witness matrix evaluated at m=1,…,floor(n/2) was checked mod1000003 at each n=2..30; all 2,255 scalar entries and all ranks agree. The proof establishes rank over Q and over R without a finite-order assumption.

Three roots: the 21-vertex chiral Cayley pair, regular order-nine exclusion, and the exact 5-cycle coefficient detecting a second individualized apex. [Neményi's mixed-word fixed-apex Boolean degree](https://github.com/eliottcassidy2000/each-problem/commit/176b45fbc3419260ef0d1cabeee39306fd530fae) likewise benefits from a sharp polynomial support rather than a naive degree budget. This is an exact reduction of the one-apex converse observation bank, not a classification of all small balanced chiral cores or a Chan–Pak solution.
