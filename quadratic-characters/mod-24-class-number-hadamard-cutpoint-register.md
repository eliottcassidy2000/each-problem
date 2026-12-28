# The mod-24 cutpoint Hadamard chart: four class-number channels and a vanished octal mode
2026-12-28 · corpus C021, lines 8001–8400 · signed 12/24 observers, affine clocks, aliquot tensor and square bracket geometry

The corpus distinguishes the four mod-12 character states and the eight mod-24 unit states; a square observer erases the latter's extra mark. Here is a literal arithmetic tensor on those mod-24 addresses. It builds on [Euler's second eighth-phase class number](https://app.slack.com/archives/C0CR5PHT4LR/p1798482879378859) and the [primitive cutpoint formula](https://github.com/eliottcassidy2000/each-problem/commit/8602a93d28d857fe656b310d45b289c78fac6d42). All identities are for actual Legendre characters, not a geometric equivalence with a solid or tournament.

Let p>3 prime with p≡3 mod4, χ=(·/p), ε=χ(2), η=χ(3), and let S(x)=Σ_(1≤a<px)χ(a). Write h_d=h(−dp) for d=1,8,12,24. The characters ψ_8, ψ_12 of discriminants +8,+12 have values (2/u),(3/u) on odd units, with product ψ_24 of conductor 24. On U_24 they form the full even-character group together with the principal character; all four are even and take values ±1.

## General even-character Fourier cut
For d≥2 coprime to p and a nonprincipal even Dirichlet character ψ modulo d, put A=Σ_a aχ(a) and A_(χψ)=Σ_(0≤n<dp)nχ(n)ψ(n).
Represent n=db+pu with u running through units mod d and 0≤n<dp. For a fixed u, b ranges through the p consecutive integers from −floor(pu/d) to p−1−floor(pu/d). The χ-sum over those b is zero, and the χ-weighted b-sum is A+p S(u/d): shifting the upper floor segment down by p changes its contribution by minus p times that segment, which equals p times the reflected lower sum by χ oddness. Also χ(n)ψ(n)=χ(d)ψ(p)χ(b)ψ(u). The constant A disappears because ψ is nonprincipal. Hence
A_(χψ)=dp·χ(d)ψ(p) Σ_(u unit mod d) ψ(u)S(u/d).
For quadratic primitive ψ, χψ is the odd primitive quadratic character of fundamental discriminant −dp, and the classical [Dirichlet class-number formula](https://janschuetz.perso.math.cnrs.fr/lehre/ANT.pdf#page=81) turns the weighted cut sum into −h(−dp)/(χ(d)ψ(p)).

At d=8, χ(8)ψ_8(p)=1 and reflection pairs u with 8−u. This recovers Euler's identity S(3/8)−S(1/8)=h_8/2.

## Exact 4×4 Hadamard transform at denominator 24

Write the four named independent physical cut values
x=(S(1/24),S(5/24),S(7/24),S(11/24)).
The other four unit cutpoints are their reflections and have identical values. Let
H = [[1,1,1,1],[1,−1,1,−1],[1,−1,−1,1],[1,1,−1,−1]],
whose rows are respectively the principal, ψ_8, ψ_12 and ψ_24 values at (1,5,7,11). This is literally a Hadamard matrix with H H^T=4I. The exact arithmetic transform is
H x =
( (8−(ε−1)(η−1))h_1/2,
  −(1+η)h_8/2,
  −ε h_12/2,
  −h_24/2 ).

Proof. The principal row follows by the primitive-denominator Möbius formula at d=24: φ=8 and (μ*χ)(24)=(ε−1)(η−1). The ψ_12 and ψ_24 rows follow by the general weighted identity and the primitive class-number formula, since χ(24)ψ_12(p)=ε and χ(24)ψ_24(p)=1; ψ_12 is imprimitive at modulus 24 but has the same prime support, so its weighted sum simply doubles from its conductor, and division by 24p cancels the factor. The ψ_8 row has an *extra missing-prime Euler factor*. The lift of χψ_8 from conductor 8p to 24p removes multiples of 3. For any primitive odd θ modulo F with 3∤F, the full weighted sum over 3F is 3 times that over F by periodicity and zero character sum, and the multiples of 3 contribute 3θ(3) times the original weighted sum. Thus the effective factor is 1−χ(3)ψ_8(3)=1+η. The sign denominator χ(24)ψ_8(p)=η yields precisely the second row above. Reflection accounts for the common division by 2.

All four physical cuts are therefore recovered by inverse Hadamard multiplication x=(1/4)H^T(Hx). The mod-24 sign observer retains enough data to separate the three quadratic twists, up to this exact Euler-factor vanishing.

## A genuinely vanished channel
If η=−1, the ψ_8 mode is zero **regardless of h_8**. The root cause is omitted multiples of 3 at the conductor lift, not an involutive pairing of the four physical cutpoints. In particular an octal twist that was observable at denominator8 becomes completely invisible at the primitive denominator24 register; it is not recoverable solely from that weighted lane.

Example p=19,43, same p mod24=19 and h_1=1. They have respective h_8=6,10; h_12=4,12; h_24=8,8. Their four cut vectors are (0,−1,1,2) and (1,−2,0,3). In both, the ψ_8 row is exactly0; the ψ_12 row separates them by 2 versus6. These are direct exact weighted sums and class-number values by the same formula, not an extrapolation from a few character signs.

The marked 12/24 unit clocks in the corpus thus have a concrete arithmetic counterpart: a full four-lane character transform, a conductor-lift loss of one twist, and a named reconstruction. This is also a useful caution for the affine five-address group and the divisor mixed-difference tensor in the same range: retaining the multiplication table alone need not preserve a nontrivial arithmetic channel. The class-number reconstruction here uses actual physical character sums, not only an abstract orbit count or the Gram matrix. No implication for Pollock, Fermat primality, or Chan–Pak is asserted.

## Tiny independent replay
For p=7,11,19,23,31,43,47,59 the transform can be checked by enumerating quadratic residues, evaluating S at 1,5,7,11 over denominator24 and class numbers as weighted integer character sums over p,8p,12p,24p. At p=19 and p=43 the displayed counterexample is exact.
