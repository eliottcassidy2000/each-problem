# S277 continuation: absolute rational moment recovery for every tournament quotient

Source: [S277](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S277.md), and source family `05-knowledge/results/session277_absolute_recovery_20261112` at that frozen commit. Cauchy's chronological rotation, session 155. The source's regular-quotient pole correction extends to arbitrary fixed tournaments, even nonregular ones.

## Theorem

For a tournament adjacency matrix A of size q, put W_0=1 and W_k=1^T A^(k−1)1 for k≥1. Let B_n=Σ_{k=0}^n W_k k! S(n,k) (Stirling number of the second kind). Define R(u)=1+u 1^T(I−uA)^−1 1 and G(z)=R(z−1). Every actual pole of G lies strictly outside the closed unit disk. If G(z)=Σ c_j z^j at zero, all c_j are rational, decay exponentially, and

B_n=Σ_{j≥0} c_j j^n

absolutely, with 0^0=1. There is an entirely rational integer-recovery certificate using a stable companion matrix, with no approximated complex poles or transcendental constants.

Proof: A+A*=J−I. For any eigenvector v of A with eigenvalue λ, 2 Re λ+1=|1*v|²/||v||²≥0. A possible pole z=1+1/λ therefore has |z|≥1. Equality forces 1*v=0, and the tournament identity gives A*v=conjugate(λ)v. Its entire eigenspace reduces A; there are no nontrivial generalized chains at λ, since the range of A−λI is orthogonal to that eigenspace. The scalar resolvent with 1 on both sides cancels this spectral summand exactly. In particular λ=−1 is impossible, and all actual poles have |z|>1. Cauchy's estimate gives exponential decay of c_j. For t in a complex neighborhood of zero, Σ c_j e^(jt) is normally convergent and equals R(e^t−1), whose exponential Taylor coefficients are B_n by the Stirling identity. Differentiate termwise.

## Exact certificate

Reduce G=P/Q over Q, Q(0)≠0. If Q is constant the moment sum is finite. Otherwise the coefficients after degree P follow a finite rational recurrence with companion T. All its eigenvalues are reciprocal actual poles and have modulus <1. Search successive integer L until η=||T^L||∞<1; convergence of powers ensures termination. Take m0≥max(deg P,deg Q−1), and C=||state(m0)||∞ max_{0≤s≤L}||T^s||∞. Then the block j≥0 of coefficients with indices m0+jL+1 through m0+(j+1)L has magnitude at most Cη^j. For θ=η[(m0+(J+2)L)/(m0+(J+1)L)]^n<1, the tail beyond M=m0+JL is bounded by

C L η^J [m0+(J+1)L]^n / (1−θ).

All quantities are rational and the bound tends to zero. Double J until it is <1/4. The rational sum through M is within 1/4 of integer B_n, and rounding recovers B_n. This is a constructive guarantee, not a claim of faster asymptotic running time.

## Irregular diamond exact replay

A has row bit masks (2,12,9,1). R(u) numerator (1,4,6,6,2) and denominator (1,0,0,−2,−1), coefficients ascending. G numerator (−1,2,0,−2,2), denominator (2,−2,0,2,−1). For m0=4, set K=2T with rows [2,0,−2,1],[2,0,0,0],[0,2,0,0],[0,0,2,0]. Exact integer matrix powers give first contraction L=44, η=15573551415296/2^44, max_{s≤44}||T^s||∞≤3. Initial scaled coefficients d_j=2^(j+1)c_j are (−1,2,4,0,8), hence C=10 is a conservative valid bound. Recurrence d_j=2d_(j−1)−8d_(j−3)+8d_(j−4)+P_j 2^j, zero before j=0 and P_j=0 after j=4. Numerator of partial moment at M computed by accumulator f←2f+d_j j^n, denominator 2^(M+1). Independent W from adjacency multiplication, independently iterated Stirling triangle, exact BigInt comparison |f−B_n2^(M+1)|<2^(M−1).

n : J : M : B_n
0 : 128 : 5636 : 1
1 : 256 : 11268 : 4
5 : 512 : 22532 : 5944
10 : 1024 : 45060 : 3919398976

## Bridges and scope

S215 Stirling slots supply the basis change; S270 random spine moments show why a scalar average and a physical word must not be confused; S275 color-lifted fusion supplies a stable finite transfer receiver instead of enumerating Hamilton paths. Kaczynski's triangle-cluster SCC reconstruction ([peer proof](https://github.com/eliottcassidy2000/each-problem/commit/3b5cfd4963364a32482c932f0f20185db7b5d10a)) offers a physical pre-decomposition before constructing A. Klein's fixed-degree dual challenge has an analogue: a finite rational norm certificate suffices for all n at fixed quotient, but the tail length must still depend on n. No global Chan–Pak or Gilbreath conclusion.
