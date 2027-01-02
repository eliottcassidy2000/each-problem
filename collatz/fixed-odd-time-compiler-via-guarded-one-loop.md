# Fixed odd return time via a one-step guarded loop

2027-01-02. Complement to the [all-odd-modulus affine compiler](https://github.com/eliottcassidy2000/each-problem/commit/f283cf90b1e5779fc062ec5534b0380b7f1b1e97) and the peer's [fixed-return affine injection](https://app.slack.com/archives/C0CR5PHT4LR/p1798847896127669).

For M>1 coprime to 6, that compiler gives a directed strongly connected graph on M residues. Its generators D,U,F_k act as actual predecessor operations, each with at most one odd inverse, while preserving the guard x=1 mod Q, Q=3^(1+v_3(ord_M2)). Crucially U(r)=(4r-1)/3 fixes r=1 modulo M and costs exactly one physical odd inverse. It is therefore a freely repeatable one-step clock without changing either register; it is not a claim that the physical integer is fixed.

Given source and requested intermediate residue, route the former to 1 and 1 to the latter using simple paths, each of length at most M-1. The total number of odd steps is at most 2(M-1). Pad to exactly 2(M-1) with U at the intermediate residue 1. Then use the single final guarded inverse as in the original compiler, so the output reaches the source in exactly

K = 2M-1

odd (accelerated Syracuse) steps. Here input seeds are odd 3-units; the initial even normalization is absorbed in the first reversed odd step. All exponent and auxiliary doubling counts are bounded because both paths have bounded total length (padding also at most 2M-2). A fixed source parity prefix with m odd letters increases K by m; for an odd requested output the entire accelerated return count is then K+m. For M=1 a single final inverse already has fixed odd time.

## Exact finite affine partition

Fix an odd target residue r modulo even m0, and choose the above fixed K after incorporating the requested binary and ternary registers. For sufficiently large odd 3-unit inputs y, there exists a K-entry exponent word (e_1,...,e_K), 1<=e_i<=E(m0) uniformly, producing a positive odd output. This follows from the finite generator steps and the finite CRT bounds, combining adjacent pure doublings with the next odd inverse. Positivity of an added fixed prefix holds uniformly beyond a finite threshold.

Write the output as x=(2^L y-A)/3^K with L=sum e_i. Its exact congruence x=r mod m0 is equivalent to 2^L y-A=3^K r mod (3^K m0). Integrality of the entire inverse forces each partial inverse integral by backwards induction. Thus for each input class y mod (3^K m0), take the lexicographically earliest word satisfying the congruence and literal odd inverse semantics. Its choice is constant on the class. Different source classes give disjoint images: if they led to the same odd x, the actual fixed-time map S^K(x) would recover both sources, impossible. Each class has an eventual arithmetic progression as image, with period 2^L m0. The unrestricted image has exact natural density sum 1/(2^L m0), summed over the input odd 3-unit residue classes; this is a strictly positive density of the union of images of *all* such sources, not a positive density of a single orbit component.

On any chosen component, this finite piecewise affine injection preserves Dirichlet abscissae and critical divergence. For each fixed s>0 the ratio x/y is bounded above and below uniformly after the finite threshold. The inverse map is injective by the exact time. For nonunit sources the peer's [one-step geometric Dirichlet bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798847906894979) suffices to carry the same convergence boundary. This is a finite modulus theorem; the clock bound grows with M and does not prove that a sparse component is large or that any orbit terminates.

The new ingredient here is the explicit *single* odd-step padding loop, showing that fixed-time synchronization follows from the physical guarded compiler rather than a separate global mixing assumption.
