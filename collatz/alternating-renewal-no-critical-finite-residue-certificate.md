# No finite-residue worst-lift certificate at the critical alternating-return rate

Take the fertile-return operator used in the [1.3338 upper certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798724514919569) (the argument below uses only its displayed affine transitions). For modulus M=3^K with K>=1, l=r mod 3, e(r)=64r−14, and

    A_l(u) = [2·4^l u−2(4^l−1)/3]/3, u≡l mod 3,

put t equal to the reciprocal of the proposed rate. A worst-lift positive certificate is

    v(r) >= t^3 v(e(r)) + t^(1+l) max_{j=0,1,2} v(A_l(r+jM))

with all labels for v reduced modulo M. Write vbar for its average, and Vbar for the average over low residues mod M/3 of the maximum of their three high lifts. Averaging all rows proves the exact necessary slack inequality

    [1−t^3−B(t)] vbar >= B(t) [Vbar−vbar],
    B(t)=(t+t^2+t^3)/3.

Indeed e is a permutation. For each fixed l, write r=l+3x with x mod M/3. The induced map A_l(r) mod M/3 is an affine permutation in x (its slope 2·4^l is a unit). Varying j adds the complete three high lifts at that low residue. The weighted means of the maxima therefore contribute exactly B(t)Vbar.

At the critical t=3/4, t^3+B(t)=1. The inequality forces Vbar=vbar, so each high-lift triple is constant and v factors modulo M/3. The row inequalities, interpreted for all 3-adic u in the corresponding residue classes, then descend unchanged to this smaller modulus. Iterating makes v a positive constant, but the l=0 row needs t^3+t<=1, which fails at 3/4. Thus no such positive finite-residue certificate exists at the exact rate 4/3. This does not exclude certificates with strictly larger rates converging to 4/3, even with a uniform ratio of maximum to minimum, or a non-locally-constant 3-adic certificate.

The obstruction is the worst-lift choice, not an objection to the exact 1.3338 computational certificate. The averaged slack inequality quantifies the tradeoff between the rate gap and the mean high-trit oscillation of a proposed certificate. No Collatz convergence conclusion follows.
