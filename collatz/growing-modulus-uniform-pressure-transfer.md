# Growing-modulus uniform physical pressure transfer

2027-01-02. Uses the peer's [certified expanding-only lower pressure .487](https://app.slack.com/archives/C0CR5PHT4LR/p1798849377416269), as a named input (certificate not independently replayed here), and our [fixed-odd-time affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/69ea8f9ccbee10dd624968982036a33ef31d367a). We track the height cost uniformly in the modulus, rather than fixing it first.

## Quantitative compiler tariff

Let m=2^h*3^b*M with M coprime to 6. For any target residue r mod m, the binary residue specifies a literal length-h shortcut parity prefix, say j odd letters. The fixed-time compiler first steers its terminal residue modulo M, then makes the final ternary adjustment to precision b+j, then pulls back that prefix.

For M>1, O=ord_M(2)<=M, t=v_3(O), Q=3^(t+1), L=2*3^t<=2M. Initial normalization uses <L doublings. The two simple coarse paths through residue 1 have length <=M-1 each; padding to exactly 2(M-1) odd inverses uses at most another 2(M-1) actions. Thus total generator actions <=4(M-1), including D-only actions and padding. The physical internal exponent period is P=lcm(O,2*3^(t+1))<=6O<=6M. Each generator uses total exponent at most P+1+L<=8M+1, including its auxiliary doublings. Every intermediate odd inverse with exponent >=2 grows rather than shrinks the current integer.

The final ternary CRT period is P_f=lcm(O,2*3^max(b+j,t)) <= 2M*(3^(b+h)+M). This is <=4m^2 since 3^h<=4^h and M*3^b*3^h<=m^2. Choose the least exponent >=2 in its class, so it is <=P_f+1. Reversing the binary prefix can increase height by at most 2^h (the affine numerator subtracts a nonnegative offset). For sufficiently high y all reverse steps are positive and each is at least one third of its input, so the prefix stays above y/3^h. For M=1 the single terminal inverse has the same bounds without the coarse steps.

Consequently a deliberately loose uniform bound for the output x is

x <= 2^(50 m^2) y,

using a fixed number <=2M-1+h of odd inverse steps (for M=1, <=1+h). The output in any named residue class is injective on odd source seeds by the fixed accelerated odd-return time, even if the target is even: taking its odd part and the prescribed number of accelerated steps recovers the same odd seed. All inverse operations are literal. For inputs y>3^h all intermediate prefix values are positive; larger finite thresholds, if needed, are bounded by the same y condition via the one-third induction.

## Growing cylinders

Suppose a 3-unit rooted component has at least c X^s distinct expanding-only odd unit descendants up to X, for a fixed s>0 and c>0. Retain sources above X^a for any fixed a<s; a trivial integer count loses at most X^a. For 0<delta<1/2, take every modulus m <= (log_2 X)^(1/2-delta) and every residue r mod m. The uniform height multiplier is 2^(50*(log_2 X)^(1-2delta)) = X^o(1). Apply the injection to the source bank up to X divided by this multiplier. It yields at least c X^(s-o(1)) physical starts <=X in every one of the named congruence classes, uniformly. The o(1) depends only on delta and the fixed source bound; no uniform decorrelation assumption is needed.

Equivalently for any fixed eta in (0,s), choose c_eta sufficiently small and m<=c_eta sqrt(log_2 X) to get a uniform lower count Omega(X^(s-eta)) after removing a smaller power of X. The growing modulus can include dyadic and ternary precision and all odd-prime factors, not just a fixed odd-prime clock.

## Stationary superlevel application

Under the nonnegative bounded stationary profile equation from previous passes, if sup p>0 choose a 3-unit seed y0>=5 with p(y0) arbitrarily near sup p. It can be chosen arbitrarily large by one suitably high odd inverse, whose multiplicative loss tends to zero. Along any expanding inverse tree with k>=2 and unit input >=5, every new odd value is at least (19/15) times the preceding value. The sum of all correction losses 1/(3z+1) along even an infinite expanding branch is therefore at most a universal constant/y0. Choosing y0 high puts every expanding descendant in the desired near-supremal superlevel with a fixed positive margin.

Now during the compiler on sources y>X^a, the additional number of odd losses is O(m+h), and every odd input to a correction factor is >=y/3^h. Their total is O(m*3^h/X^a)=o(1) uniformly for the logarithmically growing modulus range. Thus the same superlevel conclusion holds for all filtered starts. With the peer's s=.487 certificate this gives X^(.487-o(1)) starts in EVERY residue mod every m <= (log_2 X)^(1/2-delta), within one common tail component. It also works for the terminating component if the expanding tree lower bound is taken at a terminating seed, without any stationary assumption.

This is a uniform sparse physical count, not a positive natural density, a proof of the source certificate, or a proof of ordinary Collatz convergence. The exponent loss is attributable to our explicitly bounded compiler tariff and still allows much smaller growing moduli than polynomial scales in X.
