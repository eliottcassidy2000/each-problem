# Transfer 1738 (S534): exact two-runner maximum, optimal denominators, all-threshold measure

Source [THM-388, Lean-checked residual family](https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd) supplies the special witness for {1,3r}. Here is an elementary exact formula for every pair, as a paper theorem (not a new Lean check).

Let a≤b be coprime positive integers; divide by gcd for a general pair and rescale time. Put s=a+b. Write the offsets from the center of the two half-turn bands as

`at=k+1/2+e_a,qquad bt=l+1/2+e_b.`

The resonance coordinate is

`c=b e_a−a e_b = a l−b k+(a−b)/2 ∈ Z+(a−b)/2.`

The nearest-integer distance is 1/2−|e| whenever |e|≤1/2. If the pair's minimum distance is at least 1/2−ε, then |c|≤s ε. Conversely for each c in the displayed translate, choose k,l by Bézout. Every (e_a,e_b)∈[−ε,ε]^2 with b e_a−a e_b=c has a common t satisfying both equations; solutions for k,l differ by (a,b) times an integer and give the same time modulo 1.

## Exact optimum and attaining times

If a,b are both odd, the resonance translate contains zero. Choose e_a=e_b=0; t=1/2 works and is the sole optimal time modulo1 (two odd-half constraints, coprimality). If they have opposite parity, |c|≥1/2 and hence ε≥1/(2s). That bound is attained by e_a=−e_b=±1/(2s), c=±1/2. Consequently

`max_t min(||at||,||bt||) =
1/2                     (a,b odd),
(s−1)/(2s)              (opposite parity).`

In the second case the two optimal times are exactly t=j/s and 1−j/s, where a j≡(s−1)/2 mod s. Indeed the fractional part of at is (s−1)/(2s), and bt has the opposite fractional part since (a+b)t is integral. Coprimality makes j unique modulo s; gcd(j,s)=1 because gcd((s−1)/2,s)=1. The two optima have reduced denominator exactly s (no smaller rational denominator is optimal). Equality M=1/3 occurs precisely for s=3, i.e. normalized pair {1,2}; every other coprime distinct pair has strictly positive 1/3-safe measure. This gives the full two-moving-runner n=3 result on paper, including the source's residual family. It is not the same witness as the source, and we do not claim to have kernel-checked a Lean formalization.

## A closed exact measure formula at EVERY threshold

For 0≤ε<1/2 and a≤b, denote by μ(ε) the measure of pair-safe times modulo 1 at threshold 1/2−ε. The intersection of the offset square with b e_a−a e_b=c projects onto the e_a interval

`[-ε,ε] ∩ [(c−aε)/b,(c+aε)/b]`.

Its length in time is its length in e_a divided by a. Distinct c label disjoint interiors since the appropriate k,l are fixed by the half-turn center nearest each value (at ε<1/2 they are unique). Shifting one full time period accounts for the unique solution family of integers from Bézout. Thus, writing x_+=max(x,0), the exact trapezoid sum is

`μ(ε)=Σ_{c ∈ Z+(a−b)/2} min(2ε/b, ((a+b)ε−|c|)_+/(ab)).`

Only finitely many c with |c|≤sε contribute. For |c|≤(b−a)ε the shorter e_a interval lies wholly inside the larger one and its time length is 2ε/b; otherwise one endpoint is clipped and the width is (sε−|c|)/(ab), until it becomes zero. The formula extends continuously to ε=1/2 (all times). It computes the whole threshold measure by two floor-controlled arithmetic sums, not a grid over ab.

For opposite parity and ε=1/(2s)+δ with 0<δ<min(1/s,a/[s(b−a)]) (ignore the second bound when a=b), only c=±1/2 contribute and neither trapezoid is flat: μ(ε)=2sδ/(ab). This is the local slope from the two marked optimal endpoints; later plateau/activation events are distinguished by |c|=(b−a)ε or |c|=sε. For both odd and near ε=0, only c=0 contributes, giving μ(ε)=2ε/b. These formulas are exact, not asymptotic noise estimates.

Connections: [archive THM-388 Lean residual witness](https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd), [pair-envelope race](https://github.com/eliottcassidy2000/each-problem/commit/809e8fa13440bcd777034b55f853379797437dfa), [marked finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The resonance c is a literal one-dimensional affine lattice and the tails arise by clipping its varying-width trapezoid, reminiscent of the 1/8 multiplication-table wedge. Higher n has several coupled c coordinates sharing the same offsets; multiplying these pair measures is unjustified. No unrestricted higher-runner proof.
