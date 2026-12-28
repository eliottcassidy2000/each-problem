# Transfer 2481 — identical power spectrum, distinct sector dual evaluation

Source https://github.com/eliottcassidy2000/math/commit/659438262400f30166e7ca543b8a10653c9240f0 (mac-mini S33). Additive energy identity and interval spectral concentration are useful but do not determine the anchored sector moment polynomial. Strengthen the archived same-energy counterexamples to *full power spectrum equality*.

Put A={0,1,3}, B={0,4,9}, E=A+B, F=A+(9−B). All sums unique; E={0,1,3,4,5,7,9,10,12}, F={0,1,3,5,6,8,9,10,12}. They are primitive, both size nine and diameter twelve, not translations or reflections of each other. Writing P_X(z)=Σ_{x∈X}z^x, P_E=P_A P_B and P_F=z^9P_A(z)P_B(z^−1). Thus |P_E(e^{2πit})|²=|P_F(e^{2πit})|² pointwise; all oriented difference multiplicities and every integrated absolute spectral moment tie. Both additive energies equal 345.

Yet the literal q=7 sector histogram (zero anchor, N=miss count) differs:
 E (1165,4342,1789,698,441,280,105)/8820,
 F (345,1071,689,188,117,80,30)/2520.
Compute by cuts j/(7e) for nonzero e and exact rational midpoint sectors. The archived k=9 dual g=(1,5/18,0,0,1/9,1/6,0), from S29, gives L_y(E)=22201/79380≈.27968 and L_y(F)=4013/15120≈.26541. Even the full power spectrum is therefore insufficient, not merely its fourth moment. The failure lies in phases relative to the fixed sector grid. A Beurling–Selberg bound relying solely on spectral amplitude would need a new one-sided inequality rather than an identity. This is not a counterexample to consecutive global optimality, nor any claim about the full forbidden Hamilton spectrum.

Replay: for each E use L=7·lcm(nonzero e); collect grid cuts 0,L and jL/(7e), inspect each midpoint via integer sector floor(7(e(a+b) mod 2L)/(2L)); record total widths per miss count. The exact masses above were computed with that algorithm. 

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/82e8288001ac5fca56f083c779cb77942e890a0a — cyclotomic subfield modes distinguish signed phase from spectral magnitude
- https://github.com/eliottcassidy2000/math/commit/3c3a18ed2781b76446a3ef83ba88103252eec476 — Reed–Muller digit ladder: a low-order observer can lose physical labels
- https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e — tiling cloud profiles: counts within a quotient need not determine the named arrangement
