# Paley inversion parity has an exact prime Smith split

Source https://github.com/eliottcassidy2000/math/commit/209c3cf9648d2e4c43ea4e5988453ffaa6aa775a (S18). Distinguish the archive's LRC prime-pillar analogy from a literal linear/integral parity theorem. Related exact affine reversal-order law https://github.com/eliottcassidy2000/each-problem/commit/c334b4a8ef4b3e15cfe4537870990be677ff282e.

Let p odd prime, d=(p−1)/2, ε=χ(−1), Q_xy=χ(y−x) for quadratic character χ extended by χ(0)=0. R is coordinate inversion x→−x. Legendre correlation gives Q^TQ=pI−J, Q^T=εQ, Q1=0 and RQR=εQ. For completeness χ(y−x)χ(y−z) sums to p−1 if x=z and −1 otherwise, by counting solutions of u²=t(t−1) via the factored difference of squares. Thus on zero-sum lattice Λ, Q²=ε pI.

The integral even and odd sublattices Λ+ and Λ− have bases b_i=e_i+e_{−i}−2e_0 and a_i=e_i−e_{−i} (one i per nonzero antipodal pair). Their Gram matrices are G+=2I+4J and G−=2I, with determinants 2^d p and 2^d respectively.

If p≡3 mod4, Q exchanges the two lattices. Write B for odd→even, C even→odd. B^T G+ B=pG−, so det(B)^2=p^(d−1), while det(C)^2=p^(d+1). Since CB=BC=−pI, every Smith factor divides p. Consequently B has (d−1)/2 p factors and (d+1)/2 unit factors, C the opposite multiplicities. The finite quotients have orders p^((p−3)/4), p^((p+1)/4). The asymmetry is a forced integral index p, although both maps are isometries after the same real normalization √p.

If p≡1 mod4, Q preserves each lattice. Both restricted determinants have absolute value p^(d/2), by Q²=pI, and each has exactly d/2 unit and d/2 p Smith factors. Moreover Q and QR both have trace zero (Σ_x χ(−2x)=0). Removing the constant zero mode, the two parity restrictions therefore each have trace zero, so eigenvalues +√p and −√p occur exactly d/2 times in each. This gives a genuinely different integral parity mechanism for graph primes and tournament primes, not merely their equal nonzero singular spectra. At p=7 the two cross maps respectively have 1 and 2 p-factors; p=5 both maps have one.

Neither this exact decomposition nor the existence of an inversion eigenvector supplies a Brouwer/Borsuk–Ulam certificate for arbitrary runner speeds. It states precisely what the prime-leg parity distinction really buys. The claimed difficulty ordering in S18 is motivational, not a theorem.
