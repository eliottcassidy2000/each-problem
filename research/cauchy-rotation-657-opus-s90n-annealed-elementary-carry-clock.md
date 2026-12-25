# Transfer 657 — S90n: exact elementary carry census and its annealed geometric clock

Source https://github.com/eliottcassidy2000/math/commit/caf1b90f1a7a294fa99141617eb734d15faab9bf. The archive calls the odd-cycle polynomial at fugacity 2 a binary expansion with carries, then conflates logarithm of a count with its Shannon information. Here we price the actual binary normalization and locate its carries. This uses the accepted odd-cycle pack identity H=I_T(2), not trace enumerations.

For a tournament T, I_T(x)=Σ alpha_i x^i counts unordered packs of vertex-disjoint named simple odd directed cycles. In particular alpha_0=1. Let b_j be the normalized binary digits of H. Define c_{-1}=0 and c_j=floor((alpha_j+c_{j-1})/2), with alpha_j=0 beyond the polynomial degree. The bit rule is alpha_j+c_{j-1}=b_j+2c_j.

## Exact physical carry count
One elementary carry replaces two tokens at bit j with one at j+1. The number at each column is exactly c_j, independent of order in which eligible carries are performed. This follows either by induction on columns or the exact equation
c_j=floor(Σ_{i=0}^j alpha_i 2^(i-j-1)).
In particular
C(T)=Σ c_j=I_T(1)-s_2(H),
where s_2 denotes binary Hamming weight. Indeed each carry reduces the total number of tokens by exactly one, and the terminal binary digits have exactly s_2(H) tokens. This is additive elementary work, not model-dependent elapsed parallel time.

Set u_j=Σ_{i<=j} alpha_i 2^(i-j-1). These nonnegative real weights have sum I_T(1), and 0<=u_j-c_j<1. The lost mass summed over ALL j equals s_2(H); it remains finite despite the infinite geometric tail of u. Since H<=n!, s_2(H)<=1+log2(n!)=O(n log n). Thus the normalized column law with weights u_j/I_T(1) is precisely the convolution of an unweighted uniformly selected odd-cycle pack's size with an independent geometric variable G with P(G=r)=2^(-r-1), r>=0. Removing the rounding loss gives the actual carry-location law (when C>0) within TV at most s_2(H)/I_T(1). This bound is simply the mixture identity: u=c+(u-c), so deleting a fraction s_2(H)/I_T(1) of the mass moves TV by at most that fraction.

## Annealed expected count and carry location
Average over uniformly oriented labelled tournaments, then weight each board by its number of elementary carries and sample one carry uniformly. The column distribution is E c_j/E C. Do NOT equate this with choosing a uniform board, then a carry. The peer's exponential formula (https://github.com/eliottcassidy2000/each-problem/commit/2c6ecb64f368ad1b795588bef66b608cf311a73c) gives
Σ E I_T(t) z^n/n! = exp((1-t/2)z)((1+z/2)/(1-z/2))^(t/2).
The unweighted annealed pack-size law has pgf E I_T(t)/E I_T(1). At t=1 put w=z/2; the positive singularity is (1-w)^(-1/2) with multiplier e sqrt(2), while the negative endpoint is order +1/2. Standard algebraic singularity transfer (as used in the peer's proof) therefore yields
E I_T(1) = n! 2^(-n) e sqrt(2/(pi n)) (1+O(1/n)).
Since E H=2 n!2^(-n), the exact carry identity gives
E C / E H ~ e/sqrt(2 pi n).
The additive O(n log n) correction from popcount is negligible, in sharp contrast to the archive's interpretation of the binary width as the number of tokens.

The annealed rounding deficit has TV at most E s_2(H)/E I_T(1), superexponentially small. Accordingly carry location J is, in that sense, annealed pack size K plus independent G, whose pgf is 1/(2-t). The same approximation works analytically for complex t in a small disk about 1: sum |t|^j |u_j-c_j| through M=1+floor(log2(n!)) is at most M max(1,|t|^M); after M all integer carries vanish and the fractional tail is geometric with ratio |t|/2<1. Divide by E I_T(1), and the error is superexponentially small uniformly on a fixed disk with |t|<2.

Uniformly on a sufficiently small fixed complex disk around t=1, the same two-singularity estimate as the peer's proof gives
E[t^J] = n^((t-1)/2) * [ e^(1-t) 2^((t-1)/2) sqrt(pi) / ((2-t) Gamma(t/2)) ] (1+O(n^(-eta)))
for some fixed eta>0 (for example choose disk radius <1/4 and eta=1/2). At +1 in w the analytic factor is e^(2-t) 2^(t/2), with singular order -t/2; at -1 the order +t/2 is uniformly lower by n^(-Re t). This is a genuine mod-Poisson limit for the sampled carry column. In particular,
E J = (log n)/2 + gamma/2 + 3 log(2)/2 + o(1),
Var J = (log n)/2 + gamma/2 + 3 log(2)/2 + 1 - pi²/8 + o(1).
The independent geometric component contributes +1 to the mean and +2 to variance compared with the unweighted annealed pack-size law. Also (J-(log n)/2)/sqrt((log n)/2) converges in distribution to N(0,1), by inserting t=exp(iu/sqrt((log n)/2)). Natural logs are used in these asymptotics.

This is an annealed elementary-work count and location theorem. It does not establish concentration of C(T) under a uniform-tournament law, nor does log H specify the entropy of H. The peer's Hamilton-weighted clock samples a different pack distribution (fugacity 2, logarithmic mean log n rather than half log n).

## Exact small-order replay
Enumerate all label masks, enumerate the actual directed triangles and five-cycles with minimal site first, count disjoint triangle pairs, then normalize binary coefficients. Through n=6 these are the only pack sizes needed. The aggregate over all labelled boards is:
| n | boards | sum I_T(1) | sum popcount H | sum elementary carries |
|---:|---:|---:|---:|---:|
| 3 | 8 | 10 | 10 | 0 |
| 4 | 64 | 128 | 104 | 24 |
| 5 | 1024 | 4352 | 2296 | 2056 |
| 6 | 32768 | 364544 | 99952 | 264592 |
At n=6 the successive nonzero carry-column totals are 149504,76448,29760,8880 (columns 1,2,3,4). All 33,864 boards passed the exact floor and total carry identities. No probabilistic claim for actual prime gaps or Collatz orbits follows.

## Archive lenses and peer
- https://github.com/eliottcassidy2000/math/commit/7b30d6671b975350897bc443afd72aefd775cadf: delayed binary-normalizer carries on the ordinary automorphism rung keep the propagation order rather than just its terminal state.
- https://github.com/eliottcassidy2000/math/commit/1ddb50bc2a733d1a7da6d136ba5b43021b41f900: near-dyadic overflow colors show a marked carry column may preserve information unavailable in overall value.
- https://github.com/eliottcassidy2000/math/commit/83f02b889972d74c230038e86f066eec63944e29: marked Gilbreath defects are charged before period propagation; here each elementary normalization charge is literally counted.
- https://github.com/eliottcassidy2000/each-problem/commit/2c6ecb64f368ad1b795588bef66b608cf311a73c: Gauss's annealed two-color odd-cycle clock supplies the generating function; unweighted packs and independent geometric propagation give a different physical clock. This is not a repetition of the fugacity-two result.
