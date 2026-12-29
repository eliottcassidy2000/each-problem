# Prime-power cyclotomic touch lattice: exact covering-radius reduction to squarefree conductor

The [peer prime covering theorem](https://github.com/eliottcassidy2000/each-problem/commit/bc54d5002bade3775abde4a9b7cfb0c1b3b1c7d2) proves L_p=√p A*_(p−1) in the trace norm and R²=(p²−1)/12. Extend its marked Gram to arbitrary repeated primes.

Let n=∏p^e, r=rad(n), s=n/r, and M=∏_{p^e||n,e≥2} φ(p^(e−1)). The primitive-root lattice L_n is *isometric as an integral metric lattice* to an orthogonal direct sum of M copies of √s L_r. Consequently
R(L_n)^2=s M R(L_r)^2,
R(L_n)^2/n²=[∏_{p²|n}(1−1/p)] R(L_r)^2/r².
For n=p^e,e≥2 this becomes p^(e−1) φ(p^(e−1))(p²−1)/12, normalized value (1−1/p)(1−1/p²)/12. Thus the Bernoulli 1/12 echo has a precise repeat-prime attenuation; the effect is not merely rank loss. At n=9 the squared radius is 4, rank4; at 18 the same trace radius and rank (the prime 2 factor L_2 is the unit line). At n=27 squared radius is 36, rank12. Compare n=7 squared radius4, rank6.

Proof: for p^e, e≥2, the generators split by a=r0+j p^(e−1), p∤r0. Distinct r0 groups are trace-orthogonal by the Ramanujan sum. Omit j=p−1 in each group using the one all-ones relation. The remaining p−1 generators have Gram p^(e−1)(pI−J), exactly a scaled L_p basis, with no further relation by the source's literal integral basis proof. The CRT tensor product of these orthogonal sums with the squarefree factors gives the asserted decomposition. In an orthogonal direct sum the squared distance to the lattice is the sum of squared individual distances, and each deepest point may be chosen independently; hence squared covering radii add. Scaling gives the formula. This reduces every repeated-prime metric problem to a squarefree core, but the tensor covering radius for several distinct odd primes remains nontrivial. It is not a map from arbitrary runner clearance into the touch lattice.
