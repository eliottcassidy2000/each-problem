# A single Eisenstein trace supplies the missing third packing coefficient

[Kind-Pasteur March 14 S63](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) proposes the Eisenstein evaluation as a modular aid. For degree at most three, its **trace** alone, together with the ordinary weights 2 and 3, is an exact third read. The result distinguishes the literal physical collision from [Opus S71c](archive-mar13-opus-s71c-physical-two-evaluation-collision.md).

Let P(z)=1+az+bz²+cz³, and ω²+ω+1=0. Write P(ω)=u+vω and τ=Tr(P(ω))=2u−v. Put K=2P(3)−3P(2)+1. Then

    K=6b+30c,
    τ=2−a−b+2c,
    c=[P(2)−5+2τ−K/3]/2.

After c, recover b=K/6−5c and a=(P(2)−1−4b−8c)/2. Equivalently, among degree-three polynomials with a fixed constant and these first two evaluations, the difference is an integer multiple of z(z−2)(z−3). Its Eisenstein value is 6+11ω, whose trace is **1**. So the trace is primitive on the one-dimensional difference lattice. This last route gives the simplest decoder; it also shows that trace modulo an integer M returns the remaining coordinate modulo M without a nonunit multiplier.

Indeed `P(2)+2τ−5=2b+12c`; subtract K/3=2b+10c. All fractions are exact for actual profiles.

## Literal witness and what the norm forgets

The physical pair from S71c has profiles (1,349,121,3) and (1,355,116,4), with common H=1207 and P(3)=2218. The Eisenstein values are −117+228ω and −111+239ω. Their traces are −462 and −461, so one scalar read restores exactly the missed third coefficient. Their norms are 92349 and 95971. Norm happens also to separate this pair, but in general norm is a quadratic function of the one remaining integer c and can fold two values about its minimum; the named trace provides a proof of injection, not just an observation.

Archive roots: S71c's exact two-weight collision, S62's marked ternary digit transform, and the previous Eisenstein comparison-lattice work. This is a finite exact packing decoder through order eleven, not a result about approximate observations of many coefficients.