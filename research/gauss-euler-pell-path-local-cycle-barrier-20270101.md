# Residual Euler Pell prime chains: local cycle barriers

Status: exact unconditional finite-field obstruction for the full two-factor prime forest of Shannon (commit 6c91e1e209bc591d8beb446289e75c394e627d6d). Not an unconditional prime witness.

A consecutive sequence of residual nonsquare-semiprime edges has triples (a,p,t) with a²+2pt=N and transport

    (a,p,t) -> (2t-a,t,p+2a-2t).

It preserves J=a+p+t and N. All prime endpoint coordinates exceed sqrt(N)/2. Fix an odd prime ell !=3 with (3/ell)=-1 and suppose N>4ell². Then all endpoints of an actual chain must be units modulo ell.

**Theorem.** If -2-sqrt(3) generates the norm-one subgroup of F_(ell²)^*, of order ell+1, then:
- for N a nonzero square modulo ell, the chain contains at most ell-2 edges;
- for N=0 modulo ell, it contains at most ell-1 edges;
- for N a nonsquare modulo ell, that prime gives no zero-endpoint obstruction, irrespective of the chain length.

Indeed center the three coordinates at J/3, writing (A,P,T) with sum zero. Put x=A-P, y=P. The norm becomes x²-3y²=N-J²/3. Transport gives (x',y')=(-2x-3y,-x-2y), i.e. multiplication by -2-sqrt(3). For nonzero norm the norm-level conic is a coset of the norm-one group, so the primitive-element hypothesis gives a single cycle of length ell+1. For norm zero anisotropy gives the unique centered zero state; it is fixed and has a=p=t=J/3. If its prime endpoints are nonzero, N=3p² is a NONsquare, so this degenerate state cannot evade the square/zero cases.

A first prime coordinate p=0 exists precisely at a²=N, t=J-a. Thus the cycle has exactly two distinct states with p=0 for nonzero square N and one for zero N. The next prime coordinate on the preceding edge is also zero (transport makes t the new p). Equivalently the cycle lists ell+1 successive prime vertices; an edge run of E requires E+1 consecutive nonzero vertices. Two zero entries leave at most ell-1 consecutive nonzero vertices, hence E<=ell-2; one zero leaves at most ell, hence E<=ell-1. For nonsquare N no zero entry is possible since a²=N would be required.

Concrete primes ell=5,7,29,31 satisfy both hypotheses. Exact repeated multiplication with (1,0) -> (-2x-3y,-x-2y) mod ell gives respective orders 6,8,30,32. At ell=5 the bound is THREE edges for N=1,4 mod5 and FOUR for N=0 mod5 (N>100); at ell=7 it is FIVE for N a nonzero square, SIX for N=0 (N>196). This is sharply different from the logarithmic real Pell bound: entire arithmetic strata admit absolute caps. The local mod3 law also excludes any two-edge chain if N=1 mod3, since both roots adjacent to a shared prime must then be multiples of 3 yet sum to twice that prime.

These modular bounds are not uniform over N: by CRT one can choose N nonsquare modulo any finite set of these auxiliary primes, together with N=3 mod8. No assertion is made that an actual long prime chain exists on such residues. The precise remaining arithmetic issue is whether one can force a small auxiliary prime with square N, or obtain an independent constraint on the prime vertices.

Three archive lenses: [Cayley rapidity](https://github.com/eliottcassidy2000/math/commit/2be513d3d3b3aab90b85c76af0f7b88f3f681872), [Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [physical finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The real hyperbolic map is a finite norm-one rotation in these fields; the forbidden zero prime supplies the missing marked point on the rotation.
