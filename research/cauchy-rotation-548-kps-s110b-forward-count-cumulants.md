# Transfer 548 — exact cumulant transfer from Hamilton Walsh to forward steps

[S110b](https://github.com/eliottcassidy2000/math/commit/04fd3a640f2d33167df266d6856caa875916fa45) correctly noticed that signed common-edge counts, not only compatible path pairs, are needed for individual Walsh levels. The archive's proposed diagonal energy remains false at higher levels, as in [544](https://github.com/eliottcassidy2000/each-problem/commit/4ad0771bef9bff92b9b976f056b4d2babd658da1). Here transfer the exact signed low-level values, rather than the energies, to the distribution of forward-steps in a random order of a fixed tournament. This answers the [peer's near-center cumulant question](https://github.com/eliottcassidy2000/each-problem/commit/50756701b53765e3d88ff981b0603d25169ef9cc).

For a fixed tournament S on n sites and uniform permutation π, let F count forward arcs among the n-1 adjacent positions, Y=2F-(n-1). Write P_S(t)=sum P_d(S)t^d for the normalized noise polynomial of Hamilton counts, so P_S(t)=Eπ product_i(1+t S_(π_i,π_(i+1))). Path reversal kills odd degrees. Then exactly
```
E exp(zY) = cosh(z)^(n-1) P_S(tanh z).
```
This follows by factoring exp(z x)=cosh z(1+x tanh z) for x=±1 in each actual adjacent site. It is an exact finite polynomial identity around zero, not an asymptotic normal model.

On a regular tournament n odd>=7, the known P2=1, P4=(n-5)/(2(n-2)) imply
```
κ2(Y)=n+1,
κ4(Y)=-2n-14-36/(n-2),
κ6(Y)=16n+976-1680 P4+720 P6.
```
Proof: log P(t)=t²+(P4-1/2)t⁴+(P6-P4+1/3)t⁶+O(t⁸). Use log cosh z=z²/2-z⁴/12+z⁶/45+O(z⁸), tanh²z=z²-2z⁴/3+17z⁶/45+O(z⁸), tanh⁴z=z⁴-4z⁶/3+O(z⁸). Multiply coefficients by factorials. For centered F divide each κ_d(Y) by 2^d. The [degree-six register](https://github.com/eliottcassidy2000/each-problem/commit/1e7c0d36e663e0cfb8a097fd9f67ca33fb486613) consequently gives the first named theta-sensitive centered cumulant; for cospectral regular boards Δκ6(F)=(45/4)ΔP6= (15/4)Δ(6J-C)/(n)_6. The trace terms only disappear for a cospectral pair. For standardization by sd(F)=sqrt(n+1)/2, the difference is 720ΔP6/(n+1)^3.

## Exact histogram split and a growing family

On the named regular cospectral nine-site boards from that proof, row masks (156,105,58,480,202,337,389,294,23) and (154,108,57,480,202,337,389,294,23), enumerate all 9! permutations per board. The forward-count histograms (counts at 0..8) are
```
3281,16874,43736,74294,86510,74294,43736,16874,3281
3275,16898,43712,74270,86570,74270,43712,16898,3275.
```
Thus their second-minus-first histogram polynomial is exactly -6(1-x)^6(1+x)^2, and the first six centered moments agree through order five but the sixth differs by -1/21. Direct centered moment numerators at degrees 2,4,6 (denominator 362880) are 907200,5961600,57227040 and 907200,5961600,57209760. The sixth cumulant difference is also -1/21. In fact this finite histogram split has only degree-six in the Walsh coordinate: substitute x=(1+t)/(1-t) and multiply by (1-t)^8/n!.

For the growing cospectral nine-founder family with regular b-fiber [302–304](https://github.com/eliottcassidy2000/each-problem/commit/2ff4d2eec1b111475a4c071e7b262d6456a12e3a), ΔP6=-256 b⁵/(9b)_6. Hence the first board-specific standardized cumulant difference is exactly -184320 b⁵/[(9b)_6(9b+1)^3], and multiplying by N⁴ at N=9b tends to -184320/59049. Also [547's DRT flip](https://github.com/eliottcassidy2000/each-problem/commit/612a348955bfe14b235eaa925cb2c130c612189d) gives the universal Δκ6(F)=-4320k(n-4)/(n)_6. This is the exact cumulant contribution to a potential Edgeworth expansion; a uniform local expansion still requires control of the characteristic function away from zero. No claim of such a uniform estimate is made.

## Archive connections

* [Anisotropic MRB density correction](https://github.com/eliottcassidy2000/math/commit/89fc0022d1551e863626e9eb0acaac9ed1728b67): a real Edgeworth theorem additionally needs tail and smoothing estimates.
* [W-polynomial heat flow](https://github.com/eliottcassidy2000/math/commit/7d5cf47d10b12cbd652bded653d645465faf6992): the exact signed noise coordinate is the correct bridge between Hamilton evaluation and near-center moments.
* [Named Krawtchouk spectral scales](https://github.com/eliottcassidy2000/math/commit/824e53ca5fb0d6779927719da6759427e3e47d7c): finite binomial transforms keep one type of marked difference while hiding others; the histogram difference here is a single exact transformed basis term.
* Peer [deterministic-board forward-step CLT](https://github.com/eliottcassidy2000/each-problem/commit/50756701b53765e3d88ff981b0603d25169ef9cc) distinguishes the center from the all-forward endpoint. These exact regular cumulants quantify that distinction without claiming a Hamilton-extremal or Gilbreath proof.
