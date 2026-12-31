# A large-modulus collision bound across the whole consecutive-prime difference triangle

Fix 0<c<η<1. Set W=log X, w=log W and m=⌊c w/log w⌋, all logs natural. Sample i uniformly from the prime indices with X≤p_i and p_{i+m}≤2X. Above the m successive half-gaps x_j=(p_{i+j}−p_{i+j−1})/2 form the triangle

    T[a,a]=x_a,   T[a,b]=|T[a,b−1]−T[a+1,b]|,   1≤a≤b≤m.

**Theorem.** With probability 1−o(1), simultaneously:

1. All m(m+1)/2 entries exceed W^(1−η) and are mutually separated by more than W^(1−η).
2. For **every integer modulus d≥W^η**, at most one entry is 0 modulo d, and no residue class contains three entries.

Thus among actual prime-difference rows 1 through m on this window (before halving), for every odd prime ≥W^η there cannot even be two divisible cells anywhere in the triangle. For full gaps use threshold 2W^η for arbitrary moduli, reducing by gcd(d,2). These are moving interior windows at almost all starting indices; no assertion about a fixed small modulus, the prime-2 edge, or exceptional windows. Two congruent entries cannot in general be excluded for all large moduli: take their own difference if large enough.

The change from the [conditional rank bound](https://github.com/eliottcassidy2000/each-problem/commit/68208d5e9983e10c77db04bb31ff1243fec55f95) is to avoid recording the full chamber. A row comparison incident to a selected endpoint costs one sign. Even the nonpeelable three-interval configuration costs just two endpoints.

## Physical multiplicities

Write T=⌈m W log w⌉. The number of eligible indices is asymptotic to X/W by the prime number theorem. Summing the half-spans charges each prime gap at most m times, so the probability Σ x_j>T is O(1/log w).

For every fixed positive integer vector with sum ≤T, its probability is at most

    W^(−m+c+o(1)).

Here is the precision in the sieve needed for the constant c. Write k=m+1, take the k distinct cumulative full offsets including 0, and use the [square-weight argument, §1](https://github.com/eliottcassidy2000/each-problem/commit/68208d5e9983e10c77db04bb31ff1243fec55f95) with Z=X^(1/10), y=Z^(1/(4k)), sieving only at w³<p≤y. In place of k at prime p use the actual number ν_p≤k of distinct offsets modulo p. The CRT main density on a squarefree product d is g(d)=∏(ν_p/p); its count error is ≤O(∏ν_p). Put h(d)=∏ν_p/(p−ν_p), G=Σ_{d≤Z} h(d), on these products. As in the cited proof the Selberg square gives survivor count ≤X/G+O(Z⁴): choose Σ_{d|a} λ_a g(a)=μ(d)h(d)/G on d≤Z and zero beyond. Inversion gives λ₁=1 and |λ_d|≤1 since h(d)/g(d)=Σ_{s|d}h(s). The quadratic main term is 1/G by expanding 1/g(gcd(a,b)); the error uses ∏_{p|lcm(a,b)}ν_p≤ab.

The full Euler product measure proportional to h has mean log d at most k(log y+O(1)) by Mertens, hence G captures at least half its mass for large X. Each collision at p costs at most one per colliding offset pair. Each nonzero difference ≤2T has at most log(2T)/log(w³) prime factors above w³. Thus

    Σ_{w³<p≤y} (k−ν_p)/p ≤ binom(k,2) log(2T)/(w³ log(w³)) = o(1).
    log G ≥ k(log log y − log log(w³) − O(1)) − o(1)
          ≥ k log W − (c+o(1))w.

Here k log k=(c+o(1))w and k log log(w³)=o(w). This is why starting just above the full span instead would waste a further power. Divide the sieve count by the eligible population; the error is negligible uniformly.

## Two endpoints suffice

For r=1 or 2 reserved coordinates, the other positive inputs can be specified in at most binom(T,m−r)≤W^(m−r+o(1)) ways by the simplex bound. Also T=W^(1+o(1)). With just one endpoint of an interval free, its cell is piecewise affine with slope ±1, at most 2^m sign descriptions, since only the chain from that endpoint is affected. For two distinct intervals there is an endpoint of one outside the other. Consequently smallness of one value or closeness of two values to within W^(1−η) leaves ≤2^m(2 W^(1−η)+2) choices of one input. This costs W^(c−η+o(1)) in probability after the multiplicity estimate, even after taking all pairs.

For a fixed d≤T, two distinct cells simultaneously zero modulo d impose two unit-pivot conditions: first leave out an exclusive endpoint of one, then solve the other at one of its endpoints, then solve the first. This leaves at most 2^(2m)(1+T/d)² joint choices per background.

For three distinct cells required congruent, if an extreme of their union occurs only once, similarly first equate the other two using an exclusive endpoint, then restore the unique extreme. Otherwise the intervals must be [a,b],[a,j],[k,b] with j<b and a<k. Freeze everything except x_a,x_b. Only the two boundary chains can vary. On each of at most 2^(2m) sign descriptions, the gradients of the three cells have the form

    (s,t), (u,0), (0,v),       s,t,u,v ∈ {−1,1}.

The two equality rows have determinant (s−u)(t−v)−st, of absolute value 1 or 3. An entry is a unit, so even modulo a multiple of three there are at most three residue pairs by elimination. This covers ties as well: either compatible sign suffices. Consequently the same joint count bound holds with an extra factor of three.

Summing over **all** d from ⌈W^η⌉ to T costs at most O(T² W^(−η)) before the sign factor. Multiplying by the number of backgrounds, the probability per vector and O(m⁶) cell choices gives W^(c−η+o(1)) in total. Moduli above T are harmless by part 1. Together with the span exception this proves both claims.

Finite shape check at m=13: of 121485 unordered cell triples, 119119 have an exclusive extreme and 2366 use the determinant case. Reproduce by enumerating triples of integer intervals in [1,13] and testing whether the minimum left and maximum right each occur at least twice. No randomness or conjecture about prime tuples is used in the proof.
