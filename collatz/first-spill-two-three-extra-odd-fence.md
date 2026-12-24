# First spill two: the exact three-extra-odd fence

2026-12-24. Continue the [higher-spill shortening](https://github.com/eliottcassidy2000/each-problem/commit/fa3d88b08bb5efffc5938c6f92c4f81cba2c1964) and the [prefix Pareto bank](https://github.com/eliottcassidy2000/each-problem/commit/2b1e3f2139c68f42f9a3b5873b9fbcf71513bbfa). For a positive odd seed n with first non-one valuation 2 after k>=1 ones, let y be the odd endpoint after this spill. Among positive odd seeds strictly smaller than n that flow to y in at most k+4 accelerated odd moves, existence is equivalent to
```
n=2 (mod 3)  or  n=4 (mod 9).
```
In these two cases the shortest rival needs exactly k+2 or k+3 odd moves, respectively. Every such rival in the whole budget passes through n. In the other residue classes any smaller odd rival to this named y needs at least k+5 moves. No implication is claimed for joins to different marked vertices.

## Proof

Write R_a(z)=(2^a z-1)/3 for an integral odd reverse edge; in the shifted coordinate R_a(z)+1=(2^a z+2)/3. The original reverse path starts with a=2 and then has k successive a=1, returning to n in k+1 moves. At y the least possible valuation is 2 (y=1 mod 3), and subsequently a>=1. Because the original path takes these coordinatewise least possibilities, any competing path of depth j<=k+1 is at least the original vertex at that depth. All of these vertices are >=n, including y: the forward initial ones strictly increase, and the full 1^k,2 multiplier (3/2)^k*(3/4) exceeds one, with positive affine correction.

If a competing reverse path diverges during those first k+1 moves, its first different exponent is at least two larger than the original one; legality fixes exponent parity at any common vertex. At that divergence its shifted coordinate is at least four times the original shifted coordinate minus two, because R_(a+2)(z)=4R_a(z)+1. Every remaining original step up to n is a=1. In the shifted coordinate these are exact factors 2/3; any other exponent at a positive vertex gives an output at least as large. At reverse depth k+1 the competitor therefore has shifted coordinate >=4(n+1)-2. Even three additional moves leave shifted coordinate at least (8/27)(4(n+1)-2)>n+1 for n>=3. Thus a smaller competitor with at most three extra moves must first pass through n.

It remains to classify ordinary positive odd ancestors of n within three reverse moves. At n=0 mod 3 none exist. At n=2 mod 3 the one-step R_1(n)=(2n-1)/3 is smaller. At n=1 mod 3 the first exponent is even. If it is at least 4 then even two subsequent R_1 steps leave a value greater than n, since the minimal affine composition is (64n-19)/27. With first exponent 2, the inverse vertex w=(4n-1)/3 is larger than n. For n=4 mod 9 this vertex is 2 mod 3, so R_1(w)=(8n-5)/9 is smaller. For n=7 mod 9 it is divisible by 3 and cannot extend. For n=1 mod 9 it is 1 mod 3, so the second exponent is at least 2 and even the least possible third gives (32n-23)/27>n (here n>=19). These comparisons use lower bounds only, so assuming a formally minimal next exponent when illegal cannot invalidate a strict exclusion.

## Relative density

Among odd starts the first-spill-two family with k>=1 has relative density 1/4. Each fixed k guard is dyadic; CRT gives the two displayed ternary residue families total relative proportion 4/9 within it. Thus the two first-spill tests plus this three-extra-odd read leave density (1/4)*(5/9)=5/36 of odd starts. Tails with k>=K have relative density at most 2^(-K), justifying the infinite guard union. This bounds a necessary finite-architecture minimality test, not the density of nonconvergent starts.
