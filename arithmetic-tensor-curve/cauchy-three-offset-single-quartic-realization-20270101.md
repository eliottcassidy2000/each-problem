# Conditional one-quartic realization of the three-offset local spectral read

2027-01-01. This is a source-dependent extension of [OpenAI Math December 31, arithmetic tensor curve XX](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex), conditional on its stated enumeration, uniform inverse-Euler-coefficient lattice approximation and meromorphic continuation results. We do not claim an independent proof of those results. It implements the [three-offset finite-local inverse](https://github.com/eliottcassidy2000/each-problem/commit/abb19c62c36c2c997ea90530f2037b8b7fcc67bd) in the source's own signed lattice sum construction.

## Construction

Retain precisely the source's entries j and weights omega_j>0, inverse unramified Euler series U_j, and witness cutoff from its sections 3.2–3.4 ([actual TeX lines 733–890](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L733-L890)). Set

    t_0=0, t_1=1, t_2=sqrt(2), b_(j,k)=1/[4(3j-2+k)], k=0,1,2.

Replace the source's real coefficient c_m by

    c'_m = sum_j omega_j sum_(k=0)^2 m^b_(j,k)
                sum_(uv=m) u_j(u) conjugate(u_j(v)) (u/v)^(i t_k).

Each inner sum is real by interchanging u,v. The three real time frequencies are fixed algebraic constants; the source's [Logarithms and powers theorem](https://github.com/openai/math/blob/a2bbc6fd79ca59f967fa6599169d1e688ca75185/preprints/The-arithmetic-tensor-curve-December-30-2026/XX/paper.tex#L2250-L2285) admits their powers with the same power-bound hypothesis (the moduli of the phase factors are 1). The new positive denominator 4(3j-2+k) is a bounded-size integer input, so its reciprocal has exactly the same admissible range as 1/(4j). Equivalently its exponent is moment data by that theorem's reciprocal rule. No new inverse Euler coefficient computation is required.

The source's majorant m^(2N+1) for each j is multiplied by at most 3. Witness truncation, summing over the polynomially bounded tuples and increasing the fixed precision of the factors then gives a signed lattice sum of accuracy 2 for c'_m, using the precise same proof as its lemma poles:real. Apply its graph:count theorem once, with A=2, to produce one smooth quartic integral graph S' and shifted height series

    Z_(S')(D+s) = zeta(s-b) +
      sum_(j,k) omega_j U_j(s-b_(j,k)-i t_k)
                         U_j#(s-b_(j,k)+i t_k) + E(s).

Here U_j#(z)=overline(U_j(conj(z))), E holomorphic for Re(s)>-1. The source uses all positive integral points, not weighted observations. The same normal convergence proof on compact subsets of Re(s)>1/2 works: uniformly bounded shifts t_k, b_(j,k) tends uniformly to zero with j, and the tail has the same superexponentially summable witness weights. For a fixed k the arguments differ by bounded imaginary translations only. As in the source, the gamma factors have no zeros/poles in the required strip, omitted local factors do not cancel zero poles, and possible trivial-character zeros of inverses are on the real part 1, not 1/2.

All vertical labels 1/2+b_(j,k) are distinct. At line (j,k) the ordinates are y+t_k and -(y+t_k), including multiplicities. No other summand can cancel the principal parts there, by the source's normal convergence and distinct line argument. Every source pole for a given j remains at the same ordinate on the k=1 line, just with new real displacement; consequently the source's boundary accumulation argument, if valid, also gives the same natural boundary for the enlarged graph.

## What becomes local

For a requested ordinate x, the order at signed pole coordinate x+t_k gives

    F_(-t_k)(x)=m_j(x)+m_j(-2t_k-x).

Our independent three-offset theorem applies by conjugating x -> -x: centers 0,-1,-sqrt(2) are incommensurate. It recovers m_j(x) in a fixed 7-unit enlargement of the height window, using at most 7M+1 exact fold queries for M the number of support points of F_0 in the relevant interval of width 2. The source's local logarithmic count bounds this by O(log(2+|x|)) on a fixed labeled representation. In particular the ambiguity from y vs -y-2 is removed locally without Landau Fourier means, even for non-self-dual types. The original t_1=1 line is retained if one still wants the source's robust global identification of the automorphic representation itself.

This is one quartic graph, not three graph counts; labels encoded by their ordered real lines mark the three reads. It does not give a finite procedure for exact pole detection from finitely many height counts, a bound uniform in unknown conductor, or a primitive-recursive cubic decision algorithm. The original proof's non-effective witness enumeration and analytic-continuation inputs are not removed. The local theorem is unconditional for exact marked discrete divisors; the quartic realization is conditional on XX's hypotheses/results.

Related prior work: [single-line jitter sharpness](https://github.com/eliottcassidy2000/each-problem/blob/main/arithmetic-tensor-curve/cauchy-pole-line-jitter-threshold-20270101.md), [unmarked quartic universal machine shells](https://github.com/eliottcassidy2000/each-problem/blob/main/arithmetic-tensor-curve/unmarked-quartic-universal-machine-shells.md), and [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). The first prices noisy phase reads, the second separates asymptotic information from computable rates, and this construction separates a local marked inverse from the global reconstruction of its underlying parameters.
