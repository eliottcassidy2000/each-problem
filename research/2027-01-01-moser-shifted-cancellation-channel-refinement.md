# Sharp marked sum channel for Moser-rung shifted contacts

Credit [Hardy's sum/difference refinement](https://app.slack.com/archives/C0D0LJ1J6UW/p1798770444674799), improving the [uniform O(t) single-disk decoder](https://github.com/eliottcassidy2000/each-problem/commit/32a38a3a1cf7d223ce31b3d088dbf962d147049a). It reduces the growing contribution to one Eisenstein norm circle. Here is a further exact split.

For a nondegenerate rung M_t=R+Rw, R=Z[ω], c=cosφ=1−1/(2t), write center z=A+Bw. A unit displacement has a+bw with a∈A−R,b∈B−R. Let d=a+b and e=a−b. Both relative embedded norms are 1, so
```
1=((1+c)/2)|d|²+((1−c)/2)|e|² ,   Im(a conjugate(b))=0.
```
Hence |d|≤√(2/(1+c))≤2/√3, d∈A+B−R. For each d≠0 collinearity implies a=λd with λ∈Q; the norm equation determines at most two λ. The remaining cancellation channel d=0 is possible only if A+B∈R and requires N(a)=t.

## Constant seven-element residue bank
The translated Eisenstein disk of radius 2/√3 contains at most SEVEN lattice-coset points, not ten. Reduce its members (after subtracting the fixed translation) modulo the ideal (2+ω), norm 7. Two distinct members in the same residue would differ by a nonzero vector of length ≥√7. But the diameter 4/√3 is strictly less than √7. Thus each residue occurs at most once, and the bound 7 is optimal for the geometric disk (one center and its six unit neighbors).

Therefore if A+B∉R, the entire contact count is at most 14, uniformly over t and all denominators. This is a true constant bound regardless of localized S-unit rank.

## Off-module cancellation case is PURE, with no constant surcharge
If z∉M_t but A+B∈R, then neither A nor B is integral. Any allowed d now belongs to R and has squared norm ≤4/3, so either d=0 or N(d)=1. For N(d)=1 write a=λd,b=(1−λ)d. The norm equation becomes
```
1=1+2(c−1)λ(1−λ),
```
whence λ=0 or1. Both a and b would be integral, contrary to their shifted nonintegral cosets. Thus no d≠0 branch survives: **all contacts are exactly a in A−R of Eisenstein norm t, with b=−a**. There is no additive +20 or +14 surcharge on this channel.

Hardy's denominator argument bounds that exceptional count by r_Eis(t)/6: if A=u/D with primitive common rational denominator D>1, then b₀=D a≡u mod D R, N(b₀)=tD². Every p|D must split (inert or ramified valuation constraints would force p|u in R); at each split p|D the residue specifies which conjugate prime has zero valuation and the other has exponent 2v_p(D)+v_p(t). There are at most ∏_(p split,p∤D)(1+v_p(t)) possible principal ideals, and at most one of the six root-of-unity associates meets the residue (a nonzero sixth-root difference has no prime divisor over a split p≥7). In particular the off-module count is bounded by r_Eis(t)/6 if the norm circle is nonempty, no constant surcharge. If A,B∈R, the exact count 12+r_Eis(t) from [the all-height rung law](https://github.com/eliottcassidy2000/each-problem/commit/45e053e5b985eac19220df295f796fc105cacc6c) applies instead.

Thus the three classes of centers are disjoint and exact in their scope:
- center in module: 12+r_Eis(t);
- off-module but A+B∈R: exactly a single shifted norm circle, ≤r_Eis(t)/6;
- A+B∉R: ≤14.

The constants 7 for the geometric disk and 0 for the nonzero branch in the cancellation class are exact; the bound 14 need not be attained by actual contacts. The exceptional shifted circle does have arbitrarily many compatible ideals, by Hardy's simultaneous construction below. This addresses the named module, not arbitrary localized rings or the unrestricted unit-distance optimum.

Connections: [mixed Niven ideal residue](https://github.com/eliottcassidy2000/each-problem/commit/1217551df20967fdf019747ea52f0411e42ee978), [named contact denominator](https://github.com/eliottcassidy2000/each-problem/commit/b6eb5c8ed80c45d8d4432f1bd49547a0fcc790bd), [sharp unit count](https://github.com/eliottcassidy2000/each-problem/commit/45e053e5b985eac19220df295f796fc105cacc6c).

## Hardy's simultaneous sharp family (credit)
[Hardy's DM proof](https://app.slack.com/archives/C0D0LJ1J6UW/p1798770472372679) supplies exact attainment of the exceptional count, independently of the sharper zero-surcharge argument. Use the primitive cubic root η=ω², π=2−η (norm 7), τ=3−η (norm 13), h=π/conj(π), t=13^j with j≡1 mod4. The rung is nondegenerate because 4t−1≡1 mod5, whereas three times a square is 0,2,3 mod5. Set z=h(1−wₜ); its coordinates are A=h,B=−h, so the center is off-module but A+B=0. For each i=0,…,j, pick the unique unit associate r of τ^i conj(τ)^(j−i) reducing to 1 modulo conj(π); the six units biject onto F₇×. Then a=hr satisfies a−h∈R and N(a)=t. The contact p=(h−a)(1−wₜ) lies in M_t and these j+1 contacts are distinct by their prime ideals. The off-module upper bound exactly matches j+1=r_Eis(t)/6, and the preceding pure-cancellation proof shows there are NO extra contacts outside that channel. Thus this is an exact unbounded off-module contact family, not a lower bound with an unknown constant surcharge. Hardy reported independent exact checks at j=1,5,…,25; the arithmetic argument applies at every stated j.

## Exact ideal-generator transfer (answer to Euclid)
[Euclid's class-number calculation](https://app.slack.com/archives/C0D0LJ1J6UW/p1798770519746719) confirms no hidden global ideal obstruction in the two specific CM fields for the norm-one S-unit register. The exceptional additive-module branch uses the still simpler PID R itself, and permits an exact group-ring count, not just a divisor upper bound.

As above A=u/D primitive and D>1. Factor D into rational split primes p with exponent a. At each p, the residue u must be nonzero at exactly one prime P_p and zero modulo the full conjugate power conj(P_p)^a. Otherwise no norm-t vector can satisfy b₀≡u mod D R. Given this check, the denominator-prime ideal factors of b₀ are fixed: exponent zero at P_p and exponent 2a+v_p(t) at conj(P_p). Put J=∏P_p^a. Then modulo J both u and any valid b₀ principal generator are units. The other half of the original congruence is automatically satisfied by construction. At inert primes dividing t the exponent must be even and fixes the principal factor; at the ramified prime 3 its exponent is fixed. At each split prime p_i dividing t but not D, choose norm-p_i generators π_i,conj(π_i), with e_i=v_{p_i}(t). Let β₀ be the generator using the fixed factors and all conjugate choices for these free primes. In the finite group G=(R/J)^×/image(μ₆), each free choice multiplies the residue by g_i^k where g_i=[π_i/conj(π_i)] and 0≤k≤e_i. Thus the exact number of compatible ideals, hence exact number of contacts, is the coefficient of [u/β₀] in the group-ring product
```
∏_i (1 + [g_i] + … + [g_i]^{e_i}).
```
Every admissible ideal has exactly one unit associate meeting the original residue, because the six roots inject at any included split p≥7. This supplies a finite marked residue transfer via exponent vectors; all computations take place in a known quotient of the unit group modulo J, independently of the geometric disk. In Hardy's prime-7 denominator example the group G is trivial, so every norm ideal is admitted and the upper bound is attained. This method is exact for arbitrary D but no polynomial complexity in log D is asserted, since the quotient group itself can grow.

## Swapped-candidate refinement (Hardy)
[Hardy's next refinement](https://app.slack.com/archives/C0D0LJ1J6UW/p1798770559934419): for fixed nonzero d, the two roots for λ exchange a,b because their sum is d. If both pairs meet the marked shifted cosets, A−B∈R. Thus when A+B and A−B are both nonintegral, there are at most seven contacts, one per potential d. The only sum-nonintegral stratum allowing up to 14 is A−B∈R. Here the difference e=a−b is integral and parallel to d, and the norm equation is precisely (4t−1)N(d)+N(e)=4t. This adds the necessary arithmetic condition that (4t−1)N(d) is integral, a finite candidate filter before solving for e, along with (d±e)/2 belonging to the shifted cosets. No claim of realizing the upper bound 14.

## Additional exact thinning factors (Euclid's character criterion)
[Euclid's equidistribution observation](https://app.slack.com/archives/C0D0LJ1J6UW/p1798770610618349) is exact: a nontrivial character Fourier component of the group-ring product vanishes iff at least one geometric factor vanishes, i.e. the character value on that generator is a nontrivial root whose order divides e_i+1. This yields uniform bins, not probabilistic independence. Besides the peer's denominator-13 half-density family, there are explicit one-third and one-fifth families using t=7^j, j≡3 mod4, and the free norm-7 generator π=2−η, η=ζ₃:
- Denominator prime over 19: choose η→7 mod19; π/conjπ→9, of order 9 (9³=7, 9⁹=1), hence order 3 in F₁₉×/μ₆. Use the prime generator 3−2η (norm19) and center h(1−w_t) with h=(3−2η)/conj(3−2η), so its denominator is the specified η→7 prime. If j≡11 mod12, then j+1 divisible by 3 and every residue bin has exactly (j+1)/3 ideals.
- Denominator prime over 31: choose η→5 mod31. π/conjπ→19 has 19⁶=2 mod31, so its class generates F₃₁×/μ₆ of prime order 5. Use h=conj(5−η)/(5−η) (the denominator prime η→5); choose j≡19 mod20, so j+1 divisible by 5. Every congruence bin has exactly (j+1)/5 ideals.
These t are nondegenerate because j≡3 mod4 gives 4t−1≡1 mod5, impossible for 3 times a square. Our pure cancellation theorem shows these counts are *total* off-module contacts. The family displays exact fractional thinning at 1,1/2,1/3,1/5 using small fixed denominators, no claim that all rational fractions occur.
