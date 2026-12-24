# Joint d,2d multiplicity transfer

Follow-up to [Transfer 332–334](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) and [missing direction](https://github.com/eliottcassidy2000/each-problem/commit/6f65e16f94eb287ce2c50e7334703f304e556a7b).

Let S choose one from every nonzero antipodal pair in an odd abelian group G of size n. Write N_d=|S∩(S+d)|, ℓ=ord(d)>1, g=n/ℓ, m=(ℓ−1)/2. The unnormalized joint generating polynomial for (N_d,N_{2d}) is C_m(u,v) P_ℓ(u,v)^((g−1)/2).

Use M(u,v)_{a,b}=u^b v^[a=b], a,b∈{0,1}. Then P_ℓ=tr M(u,v)^ℓ−tr M(−u,v)^ℓ. For m=1, C_1=2; for m≥2, C_m=2 (1,u) M(u,v)^(m−2) (v,1)^T. Both matrices have fixed size 2; use binary exponentiation for evaluations.

Proof: paired noncentral cosets x+<d> and −x+<d> are complementary reversed binary words. Together their d-overlap is the number of equality edges e_i=[x_i=x_{i+1}], and 2d-overlap is ∑[e_i=e_{i+1}]. Because ℓ is odd, the number of equality edges is odd; each legal equality word has exactly two bit lifts. The difference of traces selects odd total and includes the multiplicity two. Different coset pairs are independent. In the central coset choose bits a_1,...,a_m, force a_0=0 and a_{−i}=1−a_i. Internal equality bits e_i=[a_i=a_{i+1}], i=1..m−1, are unrestricted and each word has two lifts. The d overlap is ∑e_i. For 2d it is ∑_{i=1}^{m−2}[e_i=e_{i+1}]+1−e_{m−1}, since the two steps across the antipodal seam contribute the complement of the final equality, and the remaining crossings at zero are zero. For ℓ=3 both overlaps vanish centrally. This gives the open two-state transfer.

Checks: all cyclic odd orders 3..19, every nonzero direction, every skew set: 16388 individual evaluations checked against full multiplied histograms. At n=9,d=3 the histogram is 12uv+4u³v³. Indeed d and 2d are negatives when ℓ=3. At v=1 the previous one-direction formula follows.

New question: for d,e independent, the equality state lives on a 2D torus with plaquette XOR constraints, so the reduction to 2 states need not hold. Compare [binary cut-cycle coordinates](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [literal two-read Vandermonde](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [pair-normalized Pascal caps](https://github.com/eliottcassidy2000/math/commit/7867ec3aa498c1a68967acccda4676c941193122). No homology claim.
