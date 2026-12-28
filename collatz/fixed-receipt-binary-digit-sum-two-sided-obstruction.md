# Every nontrivial finite Collatz receipt permits both digit-sum drifts

**Scope.** An elementary infinite-family obstruction to a uniform source-digit argument, not an obstruction to Collatz itself. Conversation passage 66 motivates an identity between terminal carries and accelerated odd-step valuation. The archive's distinction between literal digits and orbit itineraries is essential.

Let C be the shortcut Collatz map, E(x)=x/2 for even x and O(x)=(3x+1)/2 for odd x. Prescribe any finite parity word of length L with m>=1 odd steps. It specifies one residue r modulo 2^L, by sequential lifting: at each stage the previously fixed prefix maps r+2^j t to 3^m t plus a constant, so the next bit selects exactly one parity of t. Consequently on this cylinder

    x = r+2^L t,   C^L(x) = a t+b,    a=3^m,

where 0<=r<2^L and b is the endpoint of r under the specified word (allow 0 as an auxiliary state). Here b>=0.

**Theorem.** For every such word, binary digit sum change s_2(C^L(x))-s_2(x) is unbounded above and below, even within any compatible extra fixed congruence on x. In fact both signs have explicit families with absolute change growing linearly in log x.

Choose an odd q>=3 with B=2^q and B-1>a. Since q is odd, gcd(a,B-1)=1. Set R_j=(B^j-1)/(B-1), and use t=vR_j. For 0<v<B-1, its binary weight is j s_2(v). If av=w+h(B-1), 0<w<B-1, then

    a t+b = wR_j + h B^j + (b-h).

The fixed correction b-h changes only a bounded number of low binary digits: the repeated q-bit block w contains both zero and one, so a bounded addition/borrow cannot propagate through arbitrarily many complete blocks. The high correction hB^j likewise costs O(1). Hence

    s_2(C^L(x))-s_2(x) = j(s_2(w)-s_2(v))+O(1).

The positive family v=1 has w=a, weight at least two. The negative family has v=a^{-1} mod (B-1), w=1. Its v cannot be a power of two: if v=2^k, 0<=k<q, then a is the representative of 2^{-k} modulo 2^q-1, which itself is a power of two; contradiction. Thus s_2(v)>=2. For an extra fixed compatible congruence, the induced t lies in a residue class mod some fixed D. Add the unique correction in [0,D-1] to t=vR_j to meet it; both input and output change by a bounded amount and each repeated block has zero and one. The same leading coefficient survives. Since log_2 x=qj+O(1), both slopes are nonzero.

Example: for the word O, L=1, a=3, q=3, B=8. Choose v=1 (w=3), or v=5 (w=1). Repetition of 001 or 101 gives digit-change slopes +1/3 and -1/3 per binary input digit.

For the accelerated positive odd map u'= (3u+1)/2^k, the exact identity k=1+s_2(3u)-s_2(u') holds (adding 1 flushes k terminal ones). Fixed words can have increasingly long physical input digits without changing any prescribed k's: use the equivalent shortcut receipt including the next parity bit to ensure the exact valuations. The theorem therefore rules out a bounded-prefix strategy that attempts to infer the sign of the endpoint digit drift from the receipt alone. It does NOT rule out a digit potential using the full current integer and its subsequent orbit.

## Replay

Enumerated every residue 0<=r<2^L for L=1..8 (excluding the unique all-even receipt at each length), chose the least odd q>=3 with 2^q-1>a, and j=12. Both repeated-block examples reproduced the exact original parity word and affine endpoint, with 1,004 exact integer checks. The smallest positive change was +7 and the largest negative change -12. Pseudocode:

    for L in 1..8:
      for r in 0..2^L-1:
        b,m,w = shortcut_receipt(r,L)
        if m==0: continue
        a = 3^m
        choose q as above
        R = ((2^q)^12-1)/(2^q-1)
        for v in [1, inverse_mod(a,2^q-1)]:
          t=v*R
          x=r+2^L*t
          y,mm,ww=shortcut_receipt(x,L)
          assert (y,mm,ww)==(a*t+b,m,w)
          assert sign(popcount(y)-popcount(x)) == (+1 if v==1 else -1)

## Structural references
- [Golden radix and reversible carry](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/golden_digit_carry_20261003.md): the literal positional digits are not the orbit itinerary.
- [Joint home-address compiler](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/04-computation/experiments/joint_home_address_20261004.py): retain the actual affine carry and division precision before applying congruence guards.
- [Wild angular fixed-digit gap](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/weil_scalar_angular_fourier_wild_fixed_digit_gap.md): fixed digits after a coarse projection are weaker than the actual lifted arithmetic.
- [Positive mixed-degree entropy gap](https://github.com/eliottcassidy2000/each-problem/commit/8bba8eef407465df88b5718b5a1f53919bebaa2e): a physical small pivot is stronger than a sparse-word count. The present theorem concerns a different observer and supplies no new delay coefficient.

Next test: whether physical small-height arrival forces a *joint* digit-sum drift constraint, rather than a parity-cylinder constraint alone.
