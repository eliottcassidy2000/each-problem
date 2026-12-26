# Two dyadic clocks: exact trace period, matrix period, and transient

Archive transfer 774/5413, index510, [Opus S90am](https://github.com/eliottcassidy2000/math/commit/213cb7cab8e187f5b9bc7615ec962cca1a65b21e). The archived discriminant parity and traces mod2,4,8 at x=1 are correct, but the trace clock is not the full transfer clock. The valid polynomial is

    M(x)=[[1,2x,0],[0,0,1],[1,x,0]],
    f_x(T)=T³−T²−xT−x,
    disc f_x=4x(x²−11x−1).

For every integer x, x²−11x−1 is odd, so v₂(disc)=2+v₂(x), infinity at x=0. We extend [the zero-coupling Smith transfer](https://github.com/eliottcassidy2000/each-problem/commit/33d550c7189ad8792beeedf712100f6786e800fc) to all dyadic trace periods, including the invertible side.

## The full theorem

Write a≥1 for precision modulo 2^a, and tr_n=tr(M(x)^n), n≥0. For nonzero even x set e=v₂(x).

|coupling|matrix preperiod|matrix eventual period|trace preperiod|trace eventual period|
|---|---:|---:|---:|---:|
|x odd|0|2^(a+1)|0|1 if a=1, otherwise 2^a|
|x even, nonzero|2 ceil(a/e)|2^max(a−e−1,0)|0 if a=1, otherwise 2 ceil((a−1)/e)−1|2^max(a−e−1,0)|
|x=0|2|1|0 if a=1, otherwise 1|1|

All powers are read from n=0. The matrix assertions on the even side are inherited from transfer766; the trace transient is genuinely shorter. The word “Bott” denotes only this modular period, not a topological periodicity theorem.

## Odd coupling: a single cubic 2-adic field

For odd x, put T=1+t. Then

    f_x(1+t)=t³+2t²+(1−x)t−2x

is Eisenstein at2. Hence λ=1+π with π a uniformizer in a degree-three totally ramified extension K/Q₂; its valuation v is normalized by v(π)=1,v(2)=3. Its integer ring is Z₂[π], as for an Eisenstein uniformizer, and it has the monomial basis 1,π,π². In fact **the local field is always the same** Q₂(cube_root(2)) up to isomorphism. From the equation π³/2=x−π²−((1−x)/2)π is a unit congruent1 mod π. Hensel gives a cube root u of that unit (3 is invertible), so θ=π/u satisfies θ³=2. Its field has degree3 by Eisenstein and is contained in K; therefore it equals K, with integer ring O=Z₂[θ].

The literal matrix is the multiplication-by-λ representation in an integral cyclic basis: e₁, M e₁, M² e₁ are respectively (1,0,0),(1,0,1),(1,1,1), determinant −1, for every x. Thus M^n≡I mod2^a iff λ^n−1∈2^a O.

Successive dyadic powers have exact valuations

    v(λ−1)=1,
    v(λ²−1)=2,
    v(λ^(2^k)−1)=3k−2 for k≥2.

Indeed squaring an element 1+z gives difference z(2+z), so when v(z)≠3 the new valuation is v(z)+min(v(z),3). Starting from1 gives2,4,7,10,...; the tie at3 never occurs. Multiplication of the exponent by any odd integer (positive) preserves valuation, since the remaining geometric sum is odd in the residue field. Hence matrix period2^(a+1).

For the trace period, equality at all n≥0 is equivalent to

    Tr_K/Q₂[(λ^r−1) O] ⊆ 2^a Z₂,

because 1,λ,λ² is an integral basis and λ^n is always integral. If β has valuation b≥0 it generates the ideal θ^b O. On the basis θ^b,θ^(b+1),θ^(b+2), the field trace is zero unless exponent divisible by3, in which case it is 3·2^(exponent/3). Therefore the image ideal is 2^ceil(b/3) Z₂; the condition is b≥3a−2. This is the different-exponent-two correction. Substituting the exact exponent valuations gives period1 for a=1 and 2^a thereafter. In particular at any precision a≥2 the scalar trace identifies two different matrix phases separated by half the full period, and no smaller period works. At precision1 it identifies the whole four-phase matrix cycle.

## Even coupling: diagonal losses versus the trace of the nilpotent pair

For even nonzero x, Hensel decomposition from transfer766 gives unit line λ and a rank-two block B with trace t=1−λ, determinant D=x/λ; put e=v₂(x). The characteristic identity λ²(λ−1)=x(λ+1) gives v₂(t)=e+1, since λ≡1 mod4. All trace powers split into λ^n+tr B^n.

The exact small-block trace valuation is

    v₂(tr B^n)=1+e ceil(n/2), n≥0.

To see this, let p_n=tr B^n. Its recurrence p_n=t p_(n−1)−D p_(n−2), p_0=2,p_1=t, expresses p_n as an integer polynomial homogeneous of weight n with t of weight1 and D of weight2. For n=2m its t-free term is 2(−D)^m, and every other term contains at least t², hence has strictly larger valuation than me+1. For n=2m+1 the linear term is (2m+1)t(−D)^m (by the recurrence, or differentiation at t=0); all other terms contain t³ and have strictly larger valuation than (m+1)e+1. No cancellation of the leading term is possible.

Consequently the first position from which the small-block trace vanishes modulo2^a is 0 at a=1 and 2ceil((a−1)/e)−1 otherwise. The unit line has exact period 2^max(a−e−1,0) by elementary principal-unit lifting. A hypothesized earlier trace preperiod cannot work: any eventual period must be a multiple of the unit-line period, and shifting an earlier index repeatedly by that period to the region where the small-block trace is zero would imply it was zero initially. At x=0 the small pair is exactly nilpotent with trace2 at n=0 and zero trace thereafter; the matrix has the two-step memory of transfer766. This proves the table.

For even x, the excess of the matrix transient over trace preperiod is typically one or three steps (for a≥2 it is 2[ceil(a/e)−ceil((a−1)/e)]+1). Thus a scalar can already appear stationary while a physical state still retains a nontrivial chain.

## Exact replay

For all 2^a residue parameters x, a=1..9, iterate the trace recurrence p_(n+3)=p_(n+2)+x p_(n+1)+x p_n with p₀=3,p₁=1,p₂=1+2x, retaining triples until their first repeat. All 1022 traces give exactly the listed preperiod and period (taking x=0 representative if residue zero). Separately multiply the actual 3×3 matrix through its first identity return at every odd residue, 511 matrix checks; all give 2^(a+1). Determinant zero or a nonunit on the even side prevents a global group-order interpretation. The proof, unlike the replay, applies to every precision, including negative integer couplings.

## Three archive lenses

- [Integral equianharmonic Fano simplex](https://github.com/eliottcassidy2000/math/blob/9ee7bd83f4b42ba92c96a292bc96c1a871baae91/research/shannon-integral-equianharmonic-fano-simplex-bott-first-valuations.md) shows why a literal integral structure can distinguish stages with the same real Bott label.
- [Ordinary Aut determinant period pullback](https://github.com/eliottcassidy2000/math/blob/9ee7bd83f4b42ba92c96a292bc96c1a871baae91/research/hadamard-modular-period-determinant-group-ordinary-aut-exponent-pullback.md) separates valuation of a group exponent from its proposed determinant observer; our trace dual is an explicit example.
- [S90as formal group clock](https://github.com/eliottcassidy2000/math/blob/9ee7bd83f4b42ba92c96a292bc96c1a871baae91/04-computation/formal_group_s90as.py) compares a formal multiplication series with the matrix powers. The constant boundary evaluation does not see the ramified cubic phase.
- [Peer corner holonomy](https://github.com/eliottcassidy2000/each-problem/commit/13fb2546cdd8fb6982c280a5cd63c0b0764d531b) retains the primary exponent rather than simply a rank; the trace different here plays the analogous role of a lost precision register. Not a global gluing assertion.

No physical “odd existence” conclusion or new Fermat prime/Chan–Pak theorem follows.
