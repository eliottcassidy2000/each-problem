# Signed one-apex responses: literal bit-reversal error and shell distribution

Recovered archive 5223, Opus Nov5 S80, [THM-4882 signed-response slope classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4882-signed-one-apex-responses-slope-and-parity-classification-session198-clock-merged-positive-count-barrier.md). The archive proves complete signed residue classes via a constant-drop clock. Here we study frequencies of actual source words, not distinct target values, and show exactly what a bit reversal remembers.

Let n odd, v=n-1, 2^k<=v<2^(k+1), k>=1. Write v's binary bits b_j with b_k=1,b_0=0. Let p= sum_(j=0..k-1) (1-b_j) 2^(-j-1). The source one-apex count g(n) equals g_old(v) in the binary recurrence g_old(2u+1)=g_old(u), g_old(2u)=g_old(u)+u+(u mod2), g_old(0)=1.

## Exact signed bit-reversal correction
Directly summing the zero-bit contributions gives

    g(n) = n p + E,
    E = 1 + sum_(zero runs [l,h]) [1-s_l(1-2^(-(h-l+1)))],
    s_l=((v mod 2^l)+1)/2^l.

Here a zero run is maximal among bits 0..k-1, and b_(h+1)=1 (possibly the leading bit). Proof: for zero b_j the increment in g is the high prefix floor(v/2^(j+1))+b_(j+1). Subtracting n·2^(-j-1) leaves b_(j+1)-((v mod 2^(j+1))+1)/2^(j+1). Over a zero run [l,h] the first term sums to 1, and the second is s_l sum_(i=1..h-l+1)2^(-i). Since 0<s_l<=1, each correction is positive and <1. Thus

    1 < E <= 1+ceil(k/2).

All odd sources in this dyadic shell give a distinct p on the uniform grid {1/2,1/2+2^-k,...,1-2^-k}. The exact marked correction is positive, so F_(a,b)(n)/n lies slightly BELOW a-bp, never above it. This is a literal arithmetic link to the signed binary reversal and cyclic drift themes, not an assertion of random primes.

## Source frequency law
Take the uniform source within the shell, 2^(k-1) words. Then F_(a,b)(n)/n converges to Uniform[a-b,a-b/2] and its distribution function differs from that limit by O(k/2^k) uniformly in thresholds (for fixed b>0); exact CDF bound follows by counting grid values lying within b(1+ceil(k/2))/2^k of a threshold, and one grid atom for rounding. In particular the fraction of positive sources at interior slope tends to 2a/b-1. For any R>=0 the number of sources per shell with |F_(a,b)(n)|<=R is O(1+R/b+k), since their p values must lie within (R/b+1+ceil(k/2))/2^k of a/b. Exact fixed-target witnesses consequently occupy only O(k) states in a shell, not a positive density. This does not determine the number of distinct signed target values or shortest witnesses in full classes.

## Independence of the odd modular register
For fixed odd M, the state (x,g,e) with x=v+1 mod M, g=g_old(v) mod M, e=v mod2 has 2M² values. Appending independent fair bits gives:
- append1: (2x,g,1)
- append0: (2x-1,g+x-1+e,0).

Each map restricted to either old parity is a permutation on (x,g). The uniform distribution is therefore stationary: every target state has exactly two incoming equiprobable transitions, one from each old parity. Irreducibility follows from [the affine group reachability proof](https://github.com/eliottcassidy2000/each-problem/commit/4ea499fc1ebb9241d4f234e5dd673d877bfdab72) for odd v (append 1 or 01) and the bijection produced by appending0 to move to even parity; every even state can append1 to return to the odd bank. There is a self-loop at e=1,x=0 under append1, hence aperiodic. Finite Markov convergence gives exponential mixing for fixed M.

Now expose the last t=floor(k/2) bits, including the last zero to select odd n. This suffix determines p to within 2^-t. The preceding random prefix has exponentially close to uniform (x,g,e) distribution and is independent of the last bits. For any fixed suffix each initial parity induces a bijection of (x,g) modulo M; uniform mixture remains uniform. Thus (n modM,g(n) modM) is asymptotically uniform and independent of the normalized signed response, with uniform CDF error O_M(theta_M^(k/2)+2^-floor(k/2)+k2^-k) for some theta_M<1. In particular every signed-response residue modulo fixed odd M has the same asymptotic positive/negative source fraction when gcd(a,b,M)=1. This does not establish uniform growing-modulus mixing, nor distinct-image density; these two losses are exactly why the all-H conjecture remains open.

## Controls
131,071 odd n<2^18 checked independently via the g(n) recurrence and bit-reversal rational grid. Observed correction minimum 1.00000762939453125, maximum 6.77777862548828125. The zero-run formula is exact for all n. Source shell excludes n=1, consistent with strong unit-source convention. Relevant physical signed drift theorem: [cyclic Rule90 Green energy](https://github.com/eliottcassidy2000/each-problem/commit/a8997b6ee8f57809794adc4d04615e4f3f082beb) concerns repeated-word drift rather than whole-shell source fractions.
