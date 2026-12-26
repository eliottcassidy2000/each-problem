# S105h — From the two quartic magnitudes to a Poisson crossover

Source [S105h](https://github.com/eliottcassidy2000/math/commit/4539b91afceeb510ec5cbebbabf28f27f8cf8332) correctly revises the order-six quartic band to 360 five-vertex paths of magnitude 1/8 and 90 two-wedge forests of magnitude 1/4, with equal energy.

At order n, the two counts are 60 binom(n,5), 90 binom(n,6). Their squared-energy ratio (two wedges / one path) is n−5, so equality occurs at n=6 alone. The general degree-2r shell has c even path components; its normalized energy W_c is proportional to
`2^c binom(r−1,c−1) binom(n−2r,c)`.
This follows by counting ordered path half-length compositions and dividing by reversals and component permutations, then multiplying by squared coefficient 4^c/(n)_(2r)^2.

## Scaling law
Sample one Fourier character from the degree-2r shell proportionally to its squared coefficient. Let J=r−c (component defect). If r/√n→λ>0, then J converges in total variation to Poisson(λ²/2). In particular the probability of only two-edge paths tends to exp(−λ²/2), and the first nontrivial transition is at degree on the square-root scale, not a fixed rung.

Proof: for all sufficiently large n, 3r≤n. Write v_j=W_(r−j)/W_r for 0≤j≤r−1 and zero otherwise. Direct division gives
`v_(j+1)/v_j = (r−j−1)(r−j)/[2(j+1)(n−3r+j+1)]`.
For fixed j this implies v_j→(λ²/2)^j/j!. Uniformly in j, v_j≤C^j/j! for C fixed since r²/(2(n−3r+1)) remains bounded. Dominated convergence in ℓ¹, including with any fixed polynomial weight in j, proves the normalized Poisson law and moment convergence. If r/√n→0 the same ratio shows J→0 in probability (even if r is fixed). No asymptotic assumption about orientations beyond the uniform Walsh basis is needed.

Numerical replay for r=floor(sqrt(n)), rows (n,r,EJ,P0,P1,P2): [[100,10,0.5609258339466334,0.5512654591973017,0.3493936008996983,0.08734840022492457],[1000,31,0.4956131189239361,0.6042594214267967,0.3094500341007274,0.07404332499109813],[10000,100,0.5050892850505253,0.6019011597734515,0.30712408420560605,0.07678102105140151],[100000,316,0.5008642154556127,0.605524537311867,0.30425081746147636,0.07595212801884485]]. The limit is (1/2, exp(−1/2), exp(−1/2)/2, exp(−1/2)/8). This is a shell-energy statement; it does not bound the actual deterministic high-degree evaluation on a fixed regular tournament. The phase-dependent Collatz survivor prefactor likewise warns against identifying a scalar growth rate with the full weighted register, although these two distributions arise from different mechanisms.
