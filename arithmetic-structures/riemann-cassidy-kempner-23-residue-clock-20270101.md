# Cassidy–Kempner–23: an exact residue clock behind the numerical echoes

2027-01-01. Integrating the owner's requested constants and the square-sum/Chan–Pak lane. The exact constants and the finite graphs must be kept different.

## Three source reads

* [Cassidy's calibrated angle, Jacobi variance and 25th return](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/torus-cassidy-constant.md), complete file. The calibrated angle turn is 80C≈80.0388695, the finite rational-function variance turn 80C_+≈80.0388717, and the infinite projection deficit epsilon≈0.00306086045; they are different quantities. The return window has last consecutive hit 25×80=2000. For the finite variance normalization C_+=2π/(2π−r(1−r)), r a rational function of π, nonconstancy proves transcendence. The exact infinite version has separate conditional Schanuel analysis.
* [The 23 theta gate](https://github.com/eliottcassidy2000/math/blob/b48e206685681520793d4981b81e33ef6c83332d/05-knowledge/results/square_sum_23_theta_nested_f1_projective_gate_20261208.md), complete. The three paths share a 20-edge skeleton, then four optional edges form a theta with arm lengths 1,7,15. In its support the long two arms form a 22-cycle; the other cycles have lengths 8 and 16. The three legal flags are 00,10,11. Affine c(e−1)=0 has 3 points over F2, projective completion 5. This is not a degree-three Moore graph.
* [Chan–Pak crossed square contact](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/chan-pak-square-contact-23.md), complete. For its prescribed paired shell and flip congruences, the two marked square tests are 15R and 9R mod23. For every unit R precisely one is a square; both can pass mod7 or61. This is a named obstruction, not a general limit on Hamilton counts.

The classical no-9 Kempner harmonic sum is K≈22.920676619264150, while π^e≈22.4591577183610 and e^π≈23.1406926327793. They straddle the integer 23 in different ways. Newton's exponential or decimal closeness cannot identify them. Reference for the actual depleted harmonic series: [Burnol, Moments in the exact summation of the curious series of Kempner type](https://arxiv.org/abs/2402.08525). Also distinguish this series from lacunary binary Kempner numbers.

A literal first connection to 80 already holds by the digit count: there are 8·9^(L−1) positive L-digit no-9 words, so summing reciprocal bounds gives K<8 Σ_(j≥0)(9/10)^j=80. This is an upper bound, not the Cassidy angle identity. For base b with only the top digit excluded the same counting cap is b(b−2).

## Exact no-9 residue clock; all lengths

**Theorem.** Let p be an odd prime coprime to base b, q=ord_p(b), and allow consecutive digits 0,...,a−1 with 1≤a≤b and a mod p in <b>. Let C_s(r) count length-s words, leading zeros allowed, with numeric value r mod p. Then
    C_q(0)=(a^q−1)/p+1,
    C_q(r)=(a^q−1)/p for r≠0.
More generally for s=mq+t, 0≤t<q,
    C_s(r)=(a^s−a^t)/p+C_t(r).
Thus appending a full q-digit block maps every previous residue bank to itself plus an exact uniform addition. On the mean-zero subspace the *unnormalized* q-block map is identity; normalized, its contraction is a^(−q).

Proof. With ζ a primitive pth root, the additive Fourier transform at h≠0 is
    Ĉ_q(h)=Π_(j=0)^(q−1) (1−ζ^(ha b^j))/(1−ζ^(h b^j))=1,
because a permutes the orbit of the powers of b. The zero mode is a^q. Fourier inversion gives the first assertion. For the general formula each full block multiplies the nonzero modes by 1; its position is irrelevant since b^q≡1. Subtract the residual-t distribution, leaving only a zero mode a^s−a^t. The transfer on arbitrary prefix residue vectors follows because the old residue is multiplied by b^q≡1. No asymptotic argument involved.

For b=10,a=9, the prime bank (7,23,61) of the Chan–Pak contact has the actual orders (6,22,60); 9 belongs to each subgroup since all three orders equal p−1. Exact 22-digit block for p=23:
    C_22(r)=42816126181896140560 + [r=0].
The theta's 22-cycle can be identified, as an abstract cycle after marking an orientation and start, with the multiplication-by-10 orbit on the 22 units mod23. It does not preserve the square-sum graph's original integer labels, and no identification of their other chords is asserted. This gives an exact cycle-length correspondence rather than a numerical approximation to a constant.

**Quadratic-character consequence.** In one full digit block every nonzero residue occurs exactly the same number of times. At p=23 the two marked tests 15R,9R have opposite character for every unit. The number of words passing either given test is exactly 11*(9^22−1)/23; passing both is impossible on units. At p=7 or61, both marked multipliers are nonzero squares, so exactly half the unit words pass both tests. The zero residue is separate, as required in the actual shell argument.

## Harmonic weights preserve the clock asymptotically, not exactly

Let S_L be the increasing list of positive L-digit no-9 integers and K_L(r)=Σ_(n∈S_L,n≡r) 1/n. Every initial segment of S_L splits into at most 8L prefix blocks: at each digit of the lexicographic cutoff, take all smaller allowed digits and allow the remaining suffix freely. For a suffix of length s, the discrepancy in a particular residue from 1/p of its size is at most 9^(q−1) by the exact all-length formula above, regardless of the prefix shift (or multiplication by 10^s).
Consequently for every prefix the discrepancy is at most B_L=8L9^(q−1). Summation by parts against the decreasing weights 1/n gives
    |K_L(r)−(1/p)K_L| ≤ B_L/10^(L−1).
This is a genuine absolute harmonic-tail bound: the signed imbalance from lengths L≥N is bounded by 8·9^(q−1) Σ_(L≥N) L10^(1−L), whereas total mass is on the much slower (9/10)^N scale. Indeed
    8·9^(L−1)/10^L < K_L ≤ 8(9/10)^(L−1).
The asymptotic ratio of shell weight in a given residue is 1/p, with relative error O_p(L·9^(−L)), and the same holds for a fixed bank of residue classes. At 23 the character split therefore persists for harmonic-tail weights. The *entire* weighted sums are not claimed equidistributed; early words produce a bias.

This separates a uniform finite-state digit contraction (strong mixing) from an arithmetic port impossibility (exactly zero simultaneous acceptance). Neither is implied by proximity of the scalar Kempner sum to 23.

## Elementary rigorous numerical bracket

Split all no-9 integers according to their first four digits P (5832 admissible prefixes). For each P, every t-digit suffix gives a number between 10^t P and 10^t(P+1). Hence the initial length≤3 sum plus 10Σ_P 1/(P+1) is a lower bound on K, and the initial sum plus 10Σ_P 1/P is an upper bound. Exact fixed-point integer floor/ceiling evaluation with denominator 10^12 gives
    22.916575043994 < K < 22.923362346792.
Thus the 23 crossing is certified without enumerating the deep tail. Numerical display of e^π and π^e above is not used in the residue theorem.

## Conditional relation of the exponential constants to Cassidy's finite normalization

Unconditionally e^π is transcendental by Gelfond–Schneider, from i^(−2i). No unconditional claim for π^e is made. Under the full complex Schanuel conjecture one gets a stronger clean independence statement: e,π,e^π,logπ,π^e are algebraically independent.

Proof conditional on Schanuel. The inputs 1,iπ,π are Q-linearly independent, and their exponentials e,−1,e^π force trdeg(e,π,e^π)=3. Next logπ cannot be a rational linear combination of 1,iπ,π: reality kills the imaginary coefficient, and exponentiating any remaining relation after clearing denominators would give a nontrivial multiplicative algebraic relation among π,e,e^π. Thus apply Schanuel to those three and logπ, whose exponential is π, obtaining trdeg(e,π,e^π,logπ)=4. Finally e logπ cannot lie in their four-dimensional Q-span: reality again kills iπ, and the remaining relation would be a nonzero polynomial in the algebraically independent e,π,logπ. Applying Schanuel to the five inputs now gives trdeg(e,π,e^π,logπ,π^e)=5.

For the actual finite variance convention C_+=R(π) where R is nonconstant rational over Q, π is algebraic over Q(C_+). Therefore e,C_+,e^π,π^e are conditionally algebraically independent; it is impossible under that premise for the matching decimal scales alone to yield an algebraic relation. This does NOT establish an unconditional theorem for π^e, the Kempner sum, or the infinite Jacobi deficit; in particular no Schanuel deduction about K is asserted.

## Exact replay

~~~js
for(let p of [7,23,61]){
 let h=1,q=0;do{h=h*10%p;q++}while(h!==1);
 let N=Array(p).fill(0n);N[0]=1n;
 for(let j=0;j<q;j++){let M=Array(p).fill(0n);
  for(let r=0;r<p;r++)for(let d=0;d<9;d++)M[(10*r+d)%p]+=N[r];N=M}
 let v=(9n**BigInt(q)-1n)/BigInt(p);
 if(N.some((n,i)=>n!==v+(i===0?1n:0n)))throw Error("clock");
}
let P=[1,2,3,4,5,6,7,8],S=0n,Q=10n**12n,err=0n;
for(let l=1;l<4;l++){
 for(let n of P){S+=Q/BigInt(n);err++}
 P=P.flatMap(n=>Array.from({length:9},(_,i)=>10*n+i))
}
let lo=S,hi=S+err;
for(let n of P){lo+=10n*Q/BigInt(n+1);hi+=10n*(Q/BigInt(n)+1n)}
if(lo!==22916575043994n||hi!==22923362346792n)throw Error("bound")
~~~

Three further lenses: [marked 21/7 versus 24/8 square-sum edits](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/research/square-sum-marked-21-7-and-24-8-port-edits.md), [the niche constant threshold warning](https://github.com/eliottcassidy2000/math/blob/687c3017d0d196dd2b09f51bebb17da29016f407/05-knowledge/hypotheses/HYP-3492-repo-history-niche-connection-atlas.md), and [the explicit finite 80-sector Cassidy family](https://github.com/eliottcassidy2000/numerology/commit/2ef985f7251a26bfb9cef92f4219bf8210858fdd). The analogies suggest asking which incomplete digit banks yield nontrivial conductor modes rather than identity per clock, and whether a physical Chan–Pak constructor can encode the joint constrained classes without confusing modular with actual integer square contacts.
