# Transfer 591 — exact odd-primary Smith ledger of the Hamilton response convolution

Source [S110e](https://github.com/eliottcassidy2000/math/commit/08b04c0e32b924050c43dff24d8d49c8b3c6d665) correctly computes the signed path-support magnitude (n−2k)!·2^c, with the global reversal already included. The sum over shapes requires the corrected component bank. We use the individual factorials to determine a full modular linear algebra invariant.

Let m=binom(n,2) and define the integer 2^m×2^m response matrix C by C_(x,y)=H(x·y), x,y∈{±1}^m. Its columns are all the named mask-response translates of the Hamilton function. Let p be an odd prime. Over the localized PID Z_(p), C is equivalent to a diagonal matrix with:
- one entry of valuation v_p(n!) (constant support);
- for every nonempty even-path forest with e=2k edges and c components, one entry of valuation v_p((n−2k)!);
- zero entries for all other supports.
The nonzero valuation multiplicities are explicitly
N(n,k,c)=(n)_(2k+c)/(2^c c!) · binom(k−1,c−1).
This determines every odd-primary Smith factor including the free rank and the entire odd-prime power image size, not just the modular rank.

## Proof
The Walsh matrix W indexed by signs and subsets satisfies WᵀW=2^m I, a unit scalar over Z_(p). Therefore both W and its inverse are integral over this localized ring. Translation convolution diagonalizes exactly: C W = W diag(2^m Hhat(S)). The nonzero Fourier coefficients for a forest with e edges, c even components have magnitude 2^(c−n+1)(n−e)!, by contracting paths with both orientations. The constant coefficient is n!/2^(n−1). All powers of two are units at p. Multiplying each resulting diagonal entry by its unit inverse and sorting valuations gives the local Smith form. The labelled forest count follows by choosing an ordered composition of k into c positive half-lengths, ordering their vertices, and dividing by c! and 2^c. No integral claim is made at p=2, where W itself is not unimodular.

For example, modulo p^a the exact size of the image is
p^{max(0,a−v_p(n!)) + Σ_{k,c} N(n,k,c) max(0,a−v_p((n−2k)!))}.
This follows from the size of each diagonal scalar image over the finite ring; zero entries contribute exponent zero.

## Exact prime-field high-band dimensions
For odd p, the rank modulo p is the count of all Fourier supports with n−2k<p, together with the constant support only if n<p. The rank therefore comes from the top shells at fixed p and growing n, even while the real covariance is nearly all degree two. Precisely for p=3 and n≥3:
rank C mod 3 =
n!/2 for odd n,
n!(n+4)/16 for even n.
For odd n only n−2k=1 survives and there is one spanning even path. For even n only n−2k=2 survives, allowing one path with one spectator or two paths spanning every name. Their counts are n!/2 and n!(n−4)/16, respectively. This is the dimension of the linear response span, not the number of oracle queries required to identify an unknown founder.

At any fixed odd p and n→∞ along a fixed parity, let g be the largest positive integer less than p with g≡n mod2. Then
rank(C mod p) ∼ n! n^(g−1)/[2^(2g−1) g!(g−1)!].
Indeed parameterize the surviving shells by g'=n−2k<p. For fixed g', the component count c≤g' is bounded. The combinatorial factor is
N(n,k,c)= n! binom(k−1,c−1) / [(g'−c)! 2^c c!].
As n grows, the largest polynomial degree is c−1≤g−1, uniquely at g'=c=g. The leading coefficient is as displayed. At p=3 this agrees with the exact formula. The rank can be tiny compared with 2^m and yet much larger than the m bits needed to distinguish founders up to reversal.

## Connections
[Detuned peel](https://github.com/eliottcassidy2000/math/commit/b8c761c34cd2fa6d0cd88560e1a9ff1f4c20201d) separates a surviving band from its complement; [Von Staudt surprise primes](https://github.com/eliottcassidy2000/math/commit/28cdf1370da7f0bae639915856f031921e430b15) motivates retaining individual factorial valuations; [aggregated dispersal](https://github.com/eliottcassidy2000/math/commit/a896ccd7587ab1eb01e8e11ad704dfdd3ed4612f) separates global rank from physical support data. The [peer's top-path modular alias law](https://github.com/eliottcassidy2000/each-problem/commit/1024e2868a9790450f09ec1d932838e39161a542) shows that top bits already distinguish founders; this new ledger determines the entire odd-primary linear response spectrum and explicitly explains the missing low band. It does not construct a global absolute shtuka, nor determine the coupled dyadic Smith factors.
