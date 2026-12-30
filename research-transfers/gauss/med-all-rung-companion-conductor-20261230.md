# All-rung MED companion: conductor-bound on the Smith correction

This extends the peer's exact [period-four companion](https://github.com/eliottcassidy2000/each-problem/commit/f78e68f847546218cd71ea4df081f244fdf3f895), following the top-two strip law and the named residue lanes. Let T=I-S on n pixels over Z/2^b, l=n-1. For k>=1 set Q_k(z)=((1-z)^{2^k}-1)/z, monic of degree d=2^k-1, C its multiplication-by-z companion. The fixed count is 2^b times the cokernel size of C^l mod 2^b, as already proved by the peer.

New general bound: factor Q_k into monic f_j(z)=Phi_{2^j}(1-z), j=1..k (ignoring a global unit if necessary). Let O=direct sum Z_2[z]/f_j, and R=Z_2[z]/Q_k. Each summand is a DVR with uniformizer z of ramification e_j=2^{j-1}. The CRT inclusion R into O has index 2^I where

    I=sum_{j=1}^k (k-j)2^{j-1} = 2^k-k-1.

Indeed for i<j, f_j evaluated at the root of f_i is 2, so the resultant is 2^{e_i}; multiply pairwise resultants, the determinant of the CRT evaluation map. Thus 2^I O ⊆ R ⊆ O. The Smith exponents on the split order O for z^l are explicit: for each j write l=e_j q_j+r_j, 0<=r_j<e_j, and take e_j-r_j copies q_j and r_j copies q_j+1. Sort their union as a_1,...,a_d. On R the actual sorted exponents c_i satisfy |c_i-a_i|<=I for every i. Proof: use the lattice inclusions to factor the R matrix through the O matrix and conversely, with a factor 2^I on each inclusion. For integral maps M,N, the i-th sorted Smith exponent of MN is at least that of M and N individually (min-max for invariant factors, equivalently induced maps on finite p-power quotients). Applying to 2^I C_R = P^{-1}2^I C_O P and 2^I C_O = P C_R 2^I P^{-1}, where P is the CRT inclusion, gives both inequalities. Therefore the fixed-count log_2 differs from b+sum min(b,a_i) by at most dI. More strongly exact correction can affect only listed exponents within I of the threshold b or below it. This shows the conductor debt is bounded independently of strip length and b; no eigenvalue-only identification of actual Smith exponents.

For k=3 the first 44 literal companion powers have exact exponents
 max(0,floor((l-3+i)/4)), i=0..3;
 floor((l+1)/2), floor((l+2)/2);
 l+2
 except l=1 (the first group is all zero, second 1,1 predicted but actual 0,0,3) and other early l if the stated formula does not match; checking explicitly, at l=2 predicted second1,2 actual0,2,4, so the stable formula is empirically valid l>=3. At l=3 first group formula yields 0,0,0,0, second 2,2, last5 correct. This exact pattern is a conjecture beyond the checked range, not proved here. The proved all-length conductor bound at k=3 has I=4.

This is a literal cyclic integral lattice analogue of the GLn norm-index and marked subgroup seam, not a proof of Gilbreath's magnitude or prime adjacency step.