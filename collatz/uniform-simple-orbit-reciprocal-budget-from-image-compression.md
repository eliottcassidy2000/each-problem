# Uniform absolute reciprocal budget from accelerated Collatz image compression

AI-assisted proof, improving the preceding [S83 odd-clock logarithmic tariff](https://github.com/eliottcassidy2000/each-problem/commit/7d07c748eb7dc50b92c0070b4f6a58f07e35e73c). The image-size argument is related to earlier seminar fixed parity-window compression, but here transfers exactly to the marked visits of a SINGLE simple orbit. No convergence theorem.

Let F(x)=(3x+1)/2^{v2(3x+1)} on positive odd integers. For X>=4 put r=floor((log2 X)/2), M=floor(5r/3). For an odd start x, let s be the sum of the r successive 2-adic exponents of F. The first r exponents are positive and determine one odd residue class modulo 2^{s+1}: in the shortcut Collatz parity representation, the concatenated blocks have length s, with prescribed first odd bit and next odd bit at s. The parity-prefix bijection follows from the two inverse affine branches on Z_2; it applies even to paths that have already reached 1, extending F(1)=1.

**Image compression.** If s<=M, the number of possible input residue patterns of total s is binom(s−1,r−1). Each class contains at most X/2^{s+1}+1 starts. Therefore total bad starts are bounded above by
    (X/2) sum_(s=r)^M binom(s−1,r−1)2^{−s} + 2^M.
The sum is the probability that the sum of r independent Geom(1/2) variables (positive-support convention) is <=M, equivalently Bin(M,1/2)>=r. By Hoeffding, since M<=5r/3, this is <=exp(−r/30): 2(r−M/2)^2/M >= r/30. This use of independence is exact only for the finite parity residue census; the additive class-count error was retained.

For s>M, iterating the affine formulas gives F^r(x) = (3^r/2^s)x + E, 0<=E<=(3/2)^r−1, since every step exponent is >=1 and its additive term <=1/2. Thus all good outputs are positive integers bounded by
    X(3/2^{5/3})^r + (3/2)^r.
Combining proves
    |F^r({odd x<=X})| <= (X/2)e^(−r/30)+2^(5r/3)+X(3/2^{5/3})^r+(3/2)^r << X^(49/50).
All constants absolute: X exponents respectively 1−1/(60 ln2)<0.98, 5/6, 1−(5/3−log2 3)/2<0.98, (log2(3/2))/2<0.98. Floors cost bounded factors.

**Single physical orbit transfer.** Consider ANY finite simple accelerated history (all its odd vertices distinct), or any infinite nonrepeating accelerated orbit. For a threshold X, omit at most its final r vertices if the history is finite. All remaining vertices x<=X have distinct F^r(x), because the history is simple and the r-step outputs occur inside it. Therefore
    #{visited odd vertices <=X} <= |F^r({odd x<=X})|+r << X^(49/50)
uniformly over histories, their lengths, starts and maxima. This is not an averaging argument about physical starts. Summing in dyadic shells shows
    sum_{visited odd x} 1/x <= C_abs sum_{j>=0} 2^(−j/50) < infinity
with a single absolute bound for EVERY such history.

**Absolute affine tariff.** In particular the multiplicative correction product Pi=product (1+1/(3x)) over any simple odd history satisfies 1<=Pi<=C_0 for an absolute C_0. Over an infinite nonrepeating orbit the product actually converges (sum reciprocals finite). For any finite ordinary Collatz trajectory first hitting 1, all processed odd vertices are simple. If a odd steps and τ total unshortened steps, the exact product equation now gives
    τ = log2 n + a log2 6 + O(1)
with one uniform absolute constant, not O(log a). Thus the diagonal τ(n)=n has a in a bounded-width interval independent of n, and all actual simple histories have slope from their literal odd/even clocks with uniformly bounded multiplicative distortion. Similarly over simple accelerated histories x_0,...,x_r, x_r lies between x_0 3^r/2^s and C_0 times that value. There is no assertion that s/r eventually exceeds log2 3, or that every orbit hits 1 or no nontrivial cycle exists. These are exactly the remaining physical descent issues.

The argument gives an elementary uniform power saving in the number of visits to a small physical interval by any nonrepeating orbit. It cannot bound the number of repetitions of a nontrivial cycle: simplicity is an explicit hypothesis. For any first-hit orbit simplicity is automatic.