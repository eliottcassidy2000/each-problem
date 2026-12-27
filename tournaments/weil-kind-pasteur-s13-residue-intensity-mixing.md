# All odd-modulus binary-tail mixing and residue-resolved parameter intensity

Transfer 405/5415, index5050, kind-pasteur:2026-11-06:S13, from [archived broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3325-from-kind-pasteur-2026-11-06-kind-pasteur-2026-11-06-s13-f.md) and [THM-4888](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4888-finite-oz-banks-mod3-law-involution-rigidity-residue-confinement.md). The archive's per-residue Poisson law and positive missing density for arbitrary finite banks are conjectures. We prove a fixed-modulus exponential *parameter* mixing law, and a quantitative residue-weighted count; neither is a distinct-value density theorem.

The physical retained-root tail function is H_s(m)=h+Rm-dQ(m)-e(m mod2), with Q(0)=0, Q(2m)=Q(m), Q(2m+1)=Q(m)+m+(m mod2). Fix a physical nontrivial seed (h,R,e,d), with R>=2d>=2. For odd M>=3 track (m mod M,Q mod M,b=m mod2). Appending a fair binary bit x gives

    (a,q,b) -> (2a+x, q+x(a+b), x).

There are 2M² states and every state has two incoming edges (one from each old parity) and two outgoing, counting multiplicity. Thus uniform is stationary.

## Exact primitivity for every odd modulus

Take L a multiple of ord_M(2), L>=3. On states of last bit zero use length-L words with only the first bit one (A), only the second bit one (B), or both first two bits one (C), remaining bits zero. They preserve last bit zero. Mod M their actions are

    A(a,q)=(a+1/2,q+a)
    B(a,q)=(a+1/4,q+2a)
    C(a,q)=(a+3/4,q+3a+2).

Chronological A then B gives (a+3/4,q+3a+1). Hence C followed by B^-1 then A^-1 increments q alone by exactly 1. The inverses are forward words: A^M=B^M=identity (the accumulated arithmetic progression vanishes modulo odd M), so powers M-1 suffice. Repeating A shifts a by the unit 1/2 to any chosen residue; pure Q shifts then adjust q independently. Thus all states with last bit zero communicate. Every other state can append0 to reach that sextor, and can be reached by appending1 to some last-bit-zero predecessor. The all-zero state has a self-loop. Consequently the finite Markov chain is irreducible and aperiodic for every odd M. In particular for constants rho_M<1,C_M<infinity, uniformly over any initial state, after k independent bits total variation from uniform is <=C_M rho_M^k. This can also be seen directly by padding paths through the all-zero state to a common length and taking the resulting positive entrywise minorization. No assertion of a mixing rate uniform in M follows.

For a uniform full binary block with any initial prefix, the H_s residue therefore tends exponentially to the mixture of the two uniform cosets h and h-e mod G, where G=gcd(R,d,M); each parity has weight 1/2. Indeed on fixed final parity b, (a,q) is asymptotically uniform and Ra-dq has image precisely G Z/M, with equal-sized fibers.

## Quantitative parameter intensity with the literal height cutoff

By the direct Q recursion, Q(m)=sum_{i: bit_i=1}(floor(m/2^(i+1))+parity(floor(m/2^(i+1)))). If m has at most ell bits, with leading zeros allowed, and Y(m)=sum bit_i*2^(-i-1), then |Q(m)-mY(m)|<=ell. Consequently H_s(m)=m(R-dY(m))+O_s(ell). For sufficiently large X, all m with H_s(m)<=X lie in a dyadic range [0,N), N=2^ell in [4X,8X): the inequality H_s(m)>=m(R-d)-O_s(log m) and R-d>=1 exclude larger m.

Let x=m/N, y=Y(m). Divide each axis into dyadic cells of width 2^-j with j=floor(ell/4), at least 1 for large ell. In every such product cell, the high j bits (fixed prefix) and low j bits (fixed suffix) are known, and the middle ell-2j bits remain free. Exactly 2^(ell-2j) parameters lie in that cell. By primitivity, the middle state is within O_M(rho_M^(ell-2j)) of uniform. Appending the fixed suffix preserves uniformity of the two residue coordinates: for each prior parity, each fixed-bit update (a,q) is an affine bijection because 2 is a unit modulo M; parity after the first fixed bit is determined. Therefore uniformly in every cell the terminal (m mod M,Q mod M) is near-uniform, with final parity b fixed by the lowest bit (the highest y bit).

The height inequality is x(R-dy)<=X/N+O_s(ell/N). Only cells touching its graph, or the parity boundary y=1/2, cause error. More explicitly, because R-dy>=R-d>0, the threshold in x is Lipschitz in y and a perturbation O_s(2^-j+ell/N) changes its area by at most O_s(2^-j+ell/N). Multiply by N. All other cells either satisfy or fail the height cut uniformly, and the summed mixing error is O_{s,M}(N rho_M^(ell-2j)). Integrate the exact limiting height condition for y in parity interval [b/2,(b+1)/2]. For every residue c mod M,

    #{m>=0 : H_s(m)<=X, H_s(m)=c mod M, m mod2=b}
    = [c=h-eb mod G] * (G/M)*(X/d)*
        log((R-db/2)/(R-d(b+1)/2)) + O_{s,M}(X^(1-delta_M)),

for some delta_M>0, e.g. min(1/8,-log_2 rho_M/2) (weakening the first exponent absorbs logarithmic rounding). This reproduces the inherited weighted parameter intensity at its exact coset support and adds a direct mixing-based decay proof. It explains why fixed modulus finite-size parameter biases decay without determining whether multiple m's yield the same count. We count m with multiplicity, not distinct scalar outputs or unlabelled classes. In particular this is not the Poisson conjecture or a proof that a finite bank has missing density.

## Exact finite mixing controls

Enumerate the Markov adjacency powers over integer word counts (no sampling). At 24 bits the least entry over all initial and terminal states is, for M=3,5,7,9,21 respectively, 871424,333632,87422,86653,8204. Thus each row distribution admits uniform minorization 2M²*min/2^24 and the remaining contraction factors are respectively at most .065064,.005700,.489346,.163283,.568706. All entries are integers <=2^24; rows are exact. This is a concrete, conservative parameter-mixing rate at owner-relevant small moduli, not a graph census.

Archive lenses: S201 digital-net high/low split, S200 punctured dyadic matching parity, S195 canonical returning state. Peer [eleven-prime stable-image steering](https://github.com/eliottcassidy2000/each-problem/commit/a26a3d5f3dd24de3ba2ecd9d15d1521e9a2904de) likewise distinguishes algebraic coordinate action from scalar coverage; here the two independent affine generators provide a literal primitive stochastic residue automaton. The original S13 conjecture on residue-resolved distinct image misses remains open.
