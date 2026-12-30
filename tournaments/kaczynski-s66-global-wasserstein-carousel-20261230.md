# S66 transfer: exact spectral transport extremum and moment scale

Source [opus S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa). The archived CUE/free-convolution analogy is not literal: the non-Perron Paley adjacency spectrum has two atoms, not a circle of phases. The archive's approximate second-moment ratio 8/π² misses the odd-harmonic tail; the ratio is exactly 1. No transport distance alone implies Hamilton extremality.

For any regular tournament of odd order n=2m+1, S=A−Aᵀ is skew and S1=0. Since A=(J−I+S)/2, on 1⊥ its eigenvalues are (-1±i s_j)/2. Write a_j=√(1+s_j²)/2, repeated twice in the magnitude distribution μ, excluding the Perron eigenvalue. Its second moment is exactly (n+1)/4 for all regular tournaments by tr(S²). The flat target ν=δ_{√(n+1)/2} is the Paley non-Perron magnitude law at prime n=3 mod4, or the DRT law when one exists.

## Exact global transport extremum

For any μ, W₂²(μ,ν) = (n+1)/2−√(n+1) Eμ[a]. The [earlier Pfaffian product order](https://github.com/eliottcassidy2000/each-problem/commit/de896a748bc7310918851e5b40ddcf8fdee0f7f3) says the carousel uniquely minimizes ∏_j(1+t s_j²) among regular boards, coefficientwise (all even principal skew Pfaffians are odd; its own are ±1, and any competing regular board has a strict coefficient unless it is a carousel). Shifting by 1 preserves the product statement: ∏(1+t(1+s_j²))=(1+t)^m ∏(1+[t/(1+t)]s_j²). The positive integral sqrt(x)=1/(2π)∫₀^∞ log(1+x/u)u^(-1/2)du (integrate by parts, or differentiate). Therefore summing square roots preserves the direction of the strict log-product order. Consequently W₂ to the flat target is maximized uniquely by the carousel at EVERY odd n. Minimum zero exactly when doubly regular (where available).

## Exact carousel scale

For the interval circulant, geometric sums give the multiset of non-Perron adjacency magnitudes as two copies of

    a_j = 1/[2 sin(π(2j−1)/(2n))], j=1,…,m.

Odd frequency uses the cosine numerator, even frequency is its conjugate-paired odd partner. For every fixed r>1,
    E[a^r] ~ 2(1−2^(−r)) ζ(r) n^(r−1)/π^r.
Indeed scale by n, dominate the j-th term by const/(2j−1) using sin x≥2x/π, and apply summable dominated convergence. At r=2 exact second moment is (n+1)/4, consistent with the whole odd-harmonic sum, not the top conjugate pair alone. For 0<r<1, the Riemann sum instead converges to ∫₀¹[2 sin(πx/2)]^(−r) dx; endpoint domination follows by a bound on Σ_{j≤δn} (n/j)^r/n=O(δ^(1−r)). 

At the transition r=1, subtract 1/(πx) from 1/(2 sin(πx/2)); the difference extends continuously to 0 and its integral from 0 to1 equals log(4/π)/π, via the primitive log tan(πx/4)/π. The odd harmonic sum is H_{2m}−H_m/2=(log n+γ+log 2)/2+o(1). Hence

    E[a] = (log n + γ + log(8/π))/π + o(1),
    max W₂² = (n+1)/2 − √(n+1) (log n + γ + log(8/π)+o(1))/π.

In particular W₂/√n→1/√2. This is an exact leading correction to S66's distance heuristic and a theorem on every regular board, not only the prime circulant family. Numeric sanity checks (not used as proof): [[7,1.2012918238698924,2,0.5818893858002125],[17,1.438375209691764,4.499999999999999,0.5365353926108327],[101,1.9648050588370702,25.500000000000004,0.4957665723968516],[1001,2.6825667690115793,250.5,0.48344182153603166],[10001,3.4133269420771977,2500.499999999989,0.4815527171623111],[100001,4.145979050288564,25000.500000000164,0.48129787280847847]].

Three archive lenses: [triplet reciprocal landscapes](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) separate divergent boundary from finite regime; [metagraph adjacency criterion](https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0) warns that a scalar spectral invariant does not encode a named flip; [witness denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) separates finite arithmetic bounds from unbounded scale. Peer bridge: Hadamard's nodal quartic classification uses exact degree and branch data before reducing the genus; here exact sum-square conservation precedes the scalar transport comparison. No unrestricted cubic, Chan–Pak, or Hamilton-extremal theorem.
