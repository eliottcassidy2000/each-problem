# All-depth cyclic attachment alias: exact factorial filtration at every modulus

Source: [S77 parity-halved cyclic context](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session77_ternary_color_20261027/PARITY-SUPPLEMENT.md). The inherited operator on the path-cover polynomial is Lf(q)=q²f(q)+q(f(q+1)-f(q-1)); H_k=(L^k Psi)(1). The original mod12 collision extends to a complete all-depth congruence criterion.

## General sequence theorem
Let f be any integer-valued sequence on nonnegative arguments, f(0)=0. Set Lf(0)=0. For modulus M>=2, let h be the least nonnegative integer such that M divides h!. Then the following are equivalent:
1. (L^k f)(1)=0 mod M for every k>=0;
2. it holds for k=0,...,h-1;
3. (j-1)! f(j)=0 mod M for all j=1,...,h.

Proof: expand the operator as a weighted walk on evaluation indices with loops weight q², upward moves q, downward moves -q. Every walk from 1 to j must traverse upward edges 1->2,...,(j-1)->j, hence its weight is divisible by (j-1)!. It cannot reach j>k+1, and to reach j=k+1 the unique walk consists of upward moves, with coefficient k!. Walks reaching zero cannot resume because row zero vanishes, and f(0)=0. Therefore the first t probe vector is a lower unit triangular integer matrix times the first t weighted evaluations ((j-1)!f(j)). Its inverse is integer. This proves the equivalence on any finite prefix; all j>h are automatically erased modulo M by factorial divisibility. In particular the finite t by t map on independent raw evaluations has Smith factors 0!,1!,..., (t-1)!, without needing polynomial interpolation. This is not the Smith spectrum on the smaller parity-constrained polynomial coefficient lattice.

For M=p^a, the surviving j-th named read is exactly f(j) modulo p^max(0,a-v_p((j-1)!)), with v_p by Legendre's sum. The entire infinite observation sequence has precisely the information of this finite unequal-precision bank. At prime modulus p only evaluations 1,...,p survive; for an integer-coefficient polynomial vanishing at zero the last is identically zero mod p. For odd p and the S77 fixed-degree parity space, these evals have rank min(r,(p-1)/2) on the r free coefficients by factoring q^epsilon and Vandermonde at the distinct nonzero squares of F_p. This is an affine-space statement, not a claim of arbitrary actual tournament profiles realizing all residues.

The S77 difference 2(q^3-q) vanishes in the requisite mod12 bank. More generally need not require pointwise divisibility of all values by M: for arbitrary sequences, high indices are invisible even if their values differ by one. At M=12, h=4; reads are f(1) mod12, f(2) mod12, f(3) mod6, f(4) mod2. At M=8, h=4; reads mod8,8,4,4. Finite cutoff in the observation language is exact, not a global tournament stabilization.

Historical connection: S77's 3-adic Berggren height sampling is a bijection at all ternary depths but loses real height, the A2 Smith factor 3 records integral obstruction, and the distinct 123/135 cyclic attachments retain path ownership. Here factorial valuation, not just real rank, governs which depth of that count survives. No new A000568 enumeration or Collatz proof.
