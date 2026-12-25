# A physical factor-complexity lower bound for infinite positive Collatz itineraries

This strengthens the [automatic growing-word trap](https://github.com/eliottcassidy2000/each-problem/commit/767faf1bf2dcf84c95ab896ac9ae5561c2066676) to *every* candidate positive integer parity itinerary, whether automatic or not. Use shortcut T(x)=x/2 (even) or (3x+1)/2 (odd), and write x_j=T^j(x_0), e_j=x_j mod 2. Assume the orbit never repeats; it is then injective and x_j→∞ (a bounded subsequence of positive integers would repeat). Let p(L) count the distinct contiguous length-L parity words appearing anywhere on this infinite orbit, and M_N=max_{0≤j≤N} x_j.

## Information bound

The ordinary parity bijection says that a length-L word determines precisely one residue modulo 2^L. Therefore if two length-L words starting at i≠j agree, then x_i≡x_j mod 2^L. Injectivity implies |x_i−x_j|≥2^L. As the sites are positive, M_N>2^L whenever such a repeat occurs at i,j≤N.

In particular, if N+1>p(L), then M_N>2^L. Equivalently any N+1 sites contained in [1,2^L] have pairwise distinct L-bit future words. This needs no independence, distribution, or execution-time assumption.

Suppose p(L)≤CL+o(L) for finite C. For arbitrary ε>0, let L=floor(N/(C+ε)); eventually p(L)<N+1. Hence

liminf_{N→∞} log(M_N)/N ≥ log 2/C.

On the other hand x_j+1≤(3/2)^j(x_0+1), so C≥ log2/log(3/2)≈1.709511. In particular no nonrepeating ordinary positive trajectory can have Sturmian parity complexity p(L)=L+1 (or any asymptotic linear complexity coefficient less than 1.709511). This is a numerical-height obstruction, not a statement about finite parity realizability.

If the parity density θ=lim (1/N)sum_{j<N}e_j exists, then the exact affine logarithm identity gives

log(x_N/x_0)=sum_{j<N}(e_j log3−log2)+sum_{j<N:e_j=1} log(1+1/(3x_j)).

The final sum is o(N), since x_j→∞. Thus log x_N/N→θ log3−log2≥0. By taking maxima, log M_N/N has the same limit. Consequently a necessary condition for any such nonperiodic positive-integer itinerary is

θ ≥ (1+1/C) log2/log3.

In particular, a hypothetical subexponentially escaping positive orbit must have superlinear parity complexity in the strong sense p(L)/L→∞. Indeed for every fixed A>0, M_{floor(AL)}<2^L for all sufficiently large L, so p(L)≥floor(AL)+1. If subexponential growth is not assumed, the bound instead prices low-complexity escape by forced exponential height.

The finite-horizon version needs no conjecture: whenever distinct sites x_0,...,x_N lie below 2^L, their named L-step words are all different. This is a pigeonhole/communication argument using the *actual integer* as the source register, not an abstract symbolic sequence. Ordinary Collatz allows every finite word, yet these return-address constraints are obligatory on any actual infinite schedule.

Archive connections: [Zeckendorf ternary bridge](https://github.com/eliottcassidy2000/math/commit/3f7707885374c5317349ee27045e3970c3856dee), [named coverage](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6), [boundary widths and physical marks](https://github.com/eliottcassidy2000/math/commit/fc5e928aeb760dffeca6c0c0765fca5e5576f312). This neither proves nor disproves Collatz, and it does not exclude high-complexity Turing computation or every automatic itinerary.
