# Actual binary prime wheel: dyadic saturated block spans alternate

Extends [the two-endpoint dyadic saturation fence](https://github.com/eliottcassidy2000/each-problem/commit/1a611b70117c757e6b10e9336ead244a9d6c7d35) from a single window to a concatenation of named windows. Let p_0,...,p_N be actual consecutive primes >5, with all gaps exactly a or b, a<b even, b≡−a≠0 mod5. Fix a dyadic block length t=2^k>=4 and partition any segment of the tape into complete successive t-gap blocks, with any fixed start offset. Denote R=b-a and μ=(a+b)/2.

For each block j define its literal span deviation Δ_j=(p_(start+(j+1)t)-p_(start+jt))−tμ and binary mark z_j=D^(t−1)(block)/R ∈{0,1}. Then:
1. Δ_j ∈{−R,0,+R}, with z_j=1 iff Δ_j!=0.
2. The nonzero Δ_j alternate in sign chronologically, including across any number of zero blocks.
3. For every contiguous run of whole blocks, |ΣΔ_j|≤R, and its total span is exactly (#blocks)tμ iff an even number of those blocks are saturated.
4. The parent mark on a doubled dyadic block is XOR of its two child marks; the parent literal span deviation is the SUM of their signed deviations. In particular opposite saturated children give a zero parent and exactly centered span, not two independent defects.

Proof. Define the global imbalance s_i=#a−#b in the first i gaps. The mod-five forbidden zero residue confines the unit-step walk s_i to one run of four consecutive integers containing 0. At block boundaries separated by even t, the imbalance has a fixed parity. Among those four integers exactly two share that parity and differ by 2. Write the named coarse state v_j∈{0,1} for the lower/higher one. Then s_(end)-s_(start)=2(v_(j+1)-v_j); multiplying by (a-b)/2 yields Δ_j=−R(v_(j+1)-v_j), proving claims 1–3 once z_j is identified. All t Lucas binomial entries are odd, so the normalized apex is the parity of the number of b gaps in that block. Since t is divisible by 4, this number is (t−2(v_(j+1)-v_j))/2, odd exactly when v switches. For the doubled block the same telescoping argument applies at its endpoints, yielding claim 4. The dyadic mark tree therefore has a physical signed boundary potential, not merely parity entropy.

The exact result holds for any actual tape in this literal two-gap, opposite-class carrier, regardless of whether every block is near-saturated. It also holds for mod-five-admissible model tapes, so it does not establish the existence of an arbitrary such actual-prime tape or rule out all dangerous leading-one windows.

A coarse count alone would permit all nonzero deviations to share a sign; the named walk and true prime-residue condition forbid it. This is a conditional deterministic structure behind the requested Rule90/Young-diagram crossing analogy. The main unresolved step remains connecting general actual prime gaps to a controlled carrier.
