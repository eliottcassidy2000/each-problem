# Transfer 1754 (S553): exact general ratio-three corridor and preimage parity compiler

Source [S553](https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744) gives the (1,3,q) formula and asks for the (a,b,3b) multiplicative corridor with its preimage bookkeeping. This bookkeeping has a universal Fourier parity rule.

Let X=2*1[||t||≥1/4]−1. For positive coprime a,b and any integer r≥2, denote by M(a,b,rb) the simultaneous safe mass, and S_r={x: ||x||,||rx||≥1/4}. If b is even then

    M(a,b,rb)=|S_r|/2.

If b is odd then

    M(a,b,rb) = |S_r|/2 + chi4(b)/b [M(a,1,r)−|S_r|/2].

This is exact, including repetitions; when there is a common gcd, divide it out first. Endpoints are ignored only when measuring mass, not when deciding an isolated witness.

Proof: write t=(x+j)/b with j=0,…,b−1. Mod b multiplication by a permutes the residue bank, so the third speed has half-circle signs X((ax+j)/b) over that bank. Their sum is zero for even b; for odd b the sum is chi4(b)X(ax), almost everywhere. For instance Fourier projection selects exactly multiples of b and uses c_X(bk)=chi4(b)c_X(k)/b for odd b; no Fourier pointwise ambiguity matters in the integral. This proves the identity by integrating over x∈S_r. It is also the literal discrete grid count: even b has exactly b/2 safe points away from threshold contacts, while odd b has (b±1)/2.

## Ratio-three exact law
Here S_3=[5/12,7/12], up to endpoints of zero measure (there are also isolated endpoints at 1/4 and 3/4), hence |S_3|=1/6. The source's (1,3,a) formula can be written M(a,1,3)=1/12+δ_(a mod12)/(12a), where

    δ = [0,1,−2,3,−2,1,0,−1,2,−3,2,−1].

(This remains valid at a=1,3, which are repeated-speed cases.) Thus

    M(a,b,3b)=1/12                    if b even,
    M(a,b,3b)=1/12+chi4(b)δ/(12ab)    if b odd.

For distinct primitive speeds, b=1 gives the sole zero at a=2, and 1/24 at a=4. For a≥5 the table gives M≥1/18: a=5,6,7,8 checked directly and a≥9 by |δ|≤3. Equality at a=9 only. If b≥3 odd, the general fiber bound from the sign bank is M≥(1−1/b)/12≥1/18; equality requires b=3 and all x in [5/12,7/12] safe for a (since chi4(3)=−1). The table shows this only if a=1 or3 (for a≥4, δ/a<1); coprimality rules out a=3. Thus after excluding additive-return triples the unique ratio-three minimum is the unordered triple {1,3,9}, with safe mass 1/18. No other nonadditive ratio-three triple drops below the global candidate 1/28.

## All integer-ratio pairs with primitive base ≥2
The pairwise half-circle formula yields |S_r|=1/4 for even r, and (1+chi4(r)/r)/4 for odd r. In either case |S_r|≥1/6, with equality only r=3. When b is even the simultaneous mass is ≥1/12. When b is odd and b≥3 it is ≥(b−1)/(2b)*|S_r|≥1/18. Thus **every** ratio-r corridor with primitive base b≥2 is separated from the proposed global gap. Equality 1/18 forces b=r=3 and a=1 by the previous calculation. Primitive base b=1 with general r still remains. This is a finite exact family theorem, not the global measure-gap theorem.

## Replay
2,222 coprime pairs 1≤a≤80, 1≤b≤45, including repeated speeds, tested via all exact breakpoints on denominator 4ab(3b). The ratio-three formula agrees in every case.

Three archive lenses: [S553 multiplicative obstruction](https://github.com/eliottcassidy2000/math/commit/62e08b43340be8db4919fb94b245e4db20d69744), [phase residue lattice](https://github.com/eliottcassidy2000/math/commit/47ce2eb8371494d80ae9a96a097e4d85cafa3026), and [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The peer's [nonzero mediant phase law](https://github.com/eliottcassidy2000/each-problem/commit/eef84757d5aca12e4ec2ced9d466db89423d4dff) likewise retains a finite phase residue rather than just mean mass. The exact [all-additive gap](https://github.com/eliottcassidy2000/proven-conjectures/commit/c72112ee6270c2241d56da967f080914f41672f8) handles the other near-tight family.
