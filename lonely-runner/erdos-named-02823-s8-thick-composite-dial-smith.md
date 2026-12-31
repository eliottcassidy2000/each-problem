# Transfer 541 (logical 2823): thick composite dials have a sharp Smith jump

Source [kind-pasteur S8](https://github.com/eliottcassidy2000/math/commit/f506f055d050c623b8bfaa939c2e8870f8b01470), actual [LRCSevenTranslate.lean](https://github.com/eliottcassidy2000/math/blob/f506f055d050c623b8bfaa939c2e8870f8b01470/04-computation/lean/TournamentH7/TournamentH7/LRCSevenTranslate.lean). The source proves the half-open radius 1/14 dial lemma plus exact uniqueness when 7 does not divide P. [Gauss's composite-dial bank](https://github.com/eliottcassidy2000/each-problem/commit/90608c44da498e3ba082ba4cb2021d53d78a8ae3) extends the thin case including composite multiplicities; [the multi-dial relative clock](https://github.com/eliottcassidy2000/each-problem/commit/cbd427702ec8055f7fe2d42c678e42e8e4399d1b) preserves named joint labels. Here a thick comb gives a new exact integral rank and torsion classification, not merely a marginal length statement.

Let m,P≥1, 1≤k≤m. The comb C has phase-width k/m, i.e. half-open condition Px−ψ∈Z+[-k/(2m),k/(2m)). For the named translation j/m, membership is exactly
```
(N-Pj) mod m ∈ {0,...,k-1},  N=floor(m(Px-ψ)+k/2).
```
Indeed the unrounded quantity for the translated cell has had the integer Pj subtracted, so its floor incurs exactly that subtraction. Let B be the m×m integer matrix of these 0/1 reads (row N mod m, column j mod m). Put d=gcd(P,m), M=m/d, k=ad+b, 0≤b<d. Then row N has exactly d*(a+1[N mod d<b]) ones. It has uniform pointwise multiplicity k iff b=0. This is exact at endpoints because the floor matches the half-open convention.

## Smith theorem

The nonzero Smith factors of B are:
* if b>0: M copies of 1;
* if b=0, let g=gcd(M,a): M−g copies of 1, followed by a/g. The rank is M−g+1. All remaining entries of the full m×m diagonal are zero.

**Proof.** Since P/d is a unit modulo M, permuting columns replaces Pj mod m by d*j' where j' runs over Z/M, each repeated d times. Subtract duplicate columns unimodularly, leaving m×M. Write N=d q+r, 0≤r<d. The remaining entry is 1 iff (q−j') mod M belongs to an initial interval of length a+1 for r<b or a for r≥b. Thus each row block at fixed r is a circulant consecutive-window matrix.

If b>0, both window lengths occur. The difference between an aligned row of width a+1 and width a is exactly a coordinate vector (shift q makes every coordinate appear). Thus the row lattice is all Z^M, proving the first case over Z, and consequently over every field. This includes a=0, where the shorter row is zero. If b=0, all blocks repeat the same width-a circulant. Let e_j denote the coordinate generators. Consecutive row differences are e_j−e_{j+a}; their quotient identifies precisely the g residue classes modulo g and has no torsion. Any remaining row of width a imposes exactly (a/g)*(e_0+...+e_{g-1})=0, since each residue class occurs a/g times. All other rows differ from this one by the previously named differences. The quotient is therefore Z^{g−1} ⊕ Z/(a/g), giving the asserted Smith diagonal including unit factors. Duplicate columns on the original full board add only free null coordinates.

For any field of characteristic ℓ, rank=M in the first case; in the second it is M−g+1 except that a/g vanishes modulo ℓ when ℓ divides it, lowering rank by one. Hence even one unit of physical width beyond a multiple of d can erase all of the previous torsion and rank loss, not merely change total coverage. Example m=2000,P=80: d=80,M=25. At k=80*5=400, g=5 and rank21; at k=401 rank25 integrally. At k=80*4=320, rank25 over Q but a/g=4 so rank24 mod2; k=321 restores every unit.

Exact finite independent replay: 90,000 row multiplicities and 24,500 field ranks across m≤24, P≤m, k≤m and primes 2,3,5,7,11. Reproducible pseudocode: build B[N,j]=((N−P*j)%m+m)%m<k; compare row sums to the formula; compute Gaussian rank mod ℓ and verify M if b>0 else M−g+1[ℓ∤a/g]. This is a diagnostic complement to the integral proof, not its premise.

Archive lenses: [the literal divisor board projection](https://github.com/eliottcassidy2000/math/commit/bcbdbf95fe64e6974093414dfa7971f7b714932e) distinguishes row image from aggregate mass, [the rank/cycle Euler quotient](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b) keeps the quotient lattice, and [the fixed-seam arithmetic residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) motivates measuring the remainder b before compressing. The actual link to Gauss's dial result is exact; this thick bank acts on actual named translates. It gives neither the unrestricted LRC nor independence of different-frequency dials.