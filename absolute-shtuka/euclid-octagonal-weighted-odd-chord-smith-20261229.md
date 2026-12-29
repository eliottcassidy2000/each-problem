# Octagonal odd-chord Laplacian: all coprime integer weights and the exact dyadic split

The eight-grade model's odd separations 1 and 3 have chord-strength ratio 1+sqrt(2), and squared-strength ratio 3+2sqrt(2). Instead of identifying this with a Clifford degree or a psychological parameter, form a concrete *weighted* graph on Z/8: each pair at distance ±1 has integer weight a>0 and each at ±3 weight b>0. The two weights preserve precisely the odd-polarity cross contacts. This is a weighted K4,4, not a tournament. Here is its full integral critical group, independent of any real ratio approximation.

Let gcd(a,b)=1, s=a+b, d=a−b, D=a²+6ab+b²=s²+4ab. Write s_o and D_o for their odd parts, v=v₂(s). The seven Smith factors of the reduced Laplacian, in divisibility order, are exactly:

- Opposite parities: (1,1,1,1,s,sD,8sD).
- Both odd, v=1: (1,1,4,4,4s_o,4s_oD_o,16s_oD_o).
- Both odd, v≥2: (1,1,2,2,2^(v+1)s_o,2^(v+1)s_oD_o,2^(v+3)s_oD_o).

For arbitrary positive a,b, divide by their gcd g, apply this list and multiply all seven factors by g.

## Spectral and odd-primary proof

The Fourier Laplacian eigenvalues are 0,4s,2s twice, 2s−sqrt(2)d twice and 2s+sqrt(2)d twice. Thus the reduced determinant is

    τ=8s³D².

At odd primes, 8 is invertible and Z_p[x]/(x^8−1) splits into its four cyclotomic blocks. The x=1 block is the free constant direction; x=−1 and x²+1 blocks give three factors s up to units. On Z_p[x]/(x⁴+1), write y=x+x^(-1), y²=2, and x²−yx+1=0. This is rank two free over Z_p[y]/(y²−2), and multiplication by the Laplacian is 2s−dy. Its 2×2 matrix has determinant 4s²−2d²=2D and an odd-prime unit entry because gcd(s,d) divides 2. Hence two factors D. No odd prime divides both s and D (D=s²+4ab and gcd(a,b)=1). The odd part of the sorted seven-factor list is therefore (1,1,1,1,s_o,s_oD_o,s_oD_o). The full Laplacian's torsion cokernel equals the reduced Laplacian cokernel, by integral row/column operations eliminating the zero-sum relation; thus the cyclotomic calculation applies to the critical group.

## Exact 2-adic proof

If a,b have opposite parity the Laplacian mod 2 is the ordinary C8 Laplacian, up to relabeling by multiplication by3. Its full binary kernel has dimension2 (the cyclic two-step recurrence), so the reduced Laplacian has nullity1. Both s,D odd; v₂(τ)=3 and the only nonunit local factor is 8.

For both a,b odd, the mod-2 Laplacian has rank2, and the reduced one retains rank2. Delete vertex7 and use the principal block on vertices0,1 as two unit pivots: [[2s,−a],[−a,2s]], determinant U=4s²−a² odd. The five remaining vertices are even 2,4,6 and odd3,5. Write t=2s. Multiply the Schur complement by the odd unit U. For the evens the coupling to vertex1 is −a,−b,−b; for the odds the coupling to vertex0 is −b,−b. Let these positive labels be t_i. Same-shore diagonal entries are t(U−t_i²), off-diagonal −t t_i t_j. The 3×2 cross block (rows 2,4,6; columns3,5) is

    [a²d−4as²,        −4bs²;
     ads−4as²,        ads−4as²;
     abd−4bs²,        ads−4as²].

If v=1, then d≡0 mod4. All five-block entries are divisible by4. Mod2 after division by4, same-shore blocks are the off-diagonal all-ones matrices of sizes3 and2. The cross block has possible nonzeros only in its first column, at rows2 and6, both equal d/4 mod2. The 2×2 odd-shore block is invertible with inverse diagonal0, so eliminating it leaves the rank-two even-shore block unchanged. Total rank4. The four local factors are 4, and the last valuation follows from v₂(D)=3 (since a,b agree mod4 and s≡2 mod4), v₂(τ)=12: its valuation is4.

If v≥2, then d≡2 mod4. The five-block divided by2 has mod2 rank2 from the cross pairs (2,3),(6,3); all other entries vanish. Its unit pivot block is on2,3. Before taking that next Schur complement replace the coordinate6 by coordinate6−(b/a)coordinate2, by congruence over Z₂. This cancels its leading term abd at the contact with3. All interactions outside the pivot block are divisible by t=2s. Corrections from its inverse have valuation at least 2v₂(t)−1>v₂(t), so the remaining three-block divided by t has the same mod2 matrix as the transformed principal block on4,5,6′. Its diagonal is even, the (4,5) and (5,6′) entries are odd (a d/2 mod2), and the (4,6′) entry is0. Rank2. Hence local valuations are 1,1,v+1,v+1 and the last follows from v₂(D)=2 (a,b opposite mod4), v₂(τ)=7+3v: last v+3. Together with the first two units and odd-primary factors this proves all stated lists.

## Checks and consequences

The equal-weight case a=b=1 recovers (1,1,4,4,4,4,16) of K4,4. For (1,2) factors (1,1,1,1,3,51,408); (1,3) factors (1,1,2,2,8,56,224); (1,5) factors (1,1,4,4,12,84,336); (3,5) factors (1,1,2,2,16,496,1984). These were checked by gcds of all integral minors (Bareiss determinants) for 12 displayed coprime pairs, including (1,7),(1,9),(1,11),(1,15),(3,7),(5,11),(2,3). The number 496 in the (3,5) test is a Smith factor, not an equality to a perfect-number construction.

There is a useful prime-local contrast: the same geometric weights that amplify the remote odd interaction change the torsion through the parity of s and through the quadratic D=(a+b)²+4ab. The return phase and the cokernel are distinct; this is not a periodicity argument for Fermat primes or a proof of Pollock.

Source lenses: [Bott eight free gluing](https://github.com/eliottcassidy2000/math/blob/3d4b00da4e350f9bf495d792ea3fa64be08eba39/research/bott-eight-free-gluing-and-binary-shadow-classification.md), [Petersen integral eigenvalue gluing](https://github.com/eliottcassidy2000/math/blob/9ea739b3856ce26b7d692e49b70f27c95a31d13f/research/petersen-integral-eigenspace-gluing-and-mod-three-jordan.md), [signed unit clock overlap](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/signed-unit-clock-physical-even-path-overlap-holonomy.md). Hardy's recent [primitive-vector dyadic period](https://github.com/eliottcassidy2000/each-problem/commit/12c9a884fe6bcaa1559d1491bd36fb7944e41b86) gives a useful contrast: normalizing first return retains a rank-one unit clock, whereas the octagonal grounded Laplacian has multi-dimensional dyadic carries.
