# S174: primitive mirrored norm storage, actual prime examples, and arbitrary-connectivity finite-prime avoidance

2026-12-24 UTC, rotation pass 86/5415. [S174 mirrored spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/spectrum/PROOF.md) finishes with the open target of escaping the old seeds' forced 3-divisibility; [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session174_palindrome_symmetry_20261103/synthesis/NOTE.md) proves the independent norm obstruction to 7 and 21. The escape below is to **prime counts elsewhere**, not those two impossible values and not a general prime realization theorem.

## 1. Recover new carriers by an exhaustive finite search

For strong seeds with H coprime to 3, enumerate labelled binary tournaments of order n≤6, calculate P_i unordered path-cover counts, compare adjacent arc-flip masks having identical full P, and remove isomorphic pairs. Exact counts (n, eligible labelled vertices, equal-profile unordered adjacent pairs, nonisomorphic pairs):

    3, 0, 0, 0
    4, 24, 36, 0
    5, 240, 120, 0
    6, 17280, 18000, 10080.

Order six yields five P vectors, with respective nonisomorphic labelled pair counts:
   
    (23,125,162,77,15,1):720
    (25,127,162,77,15,1):720
    (29,131,162,77,15,1):2880
    (37,151,174,79,15,1):2880
    (43,169,186,81,15,1):2880.

In particular the following two one-flip pairs are concrete seed carriers:

    S37: masks 148,1172, outgoing rows
         (40,17,3,6,13,30), (40,17,19,6,9,30)
         f(u)=u^6+14u^4+22u², a=f(1)=37,b=f(2)=376.
    S43: masks 344,345, outgoing rows
         (48,41,3,5,14,28), (50,40,3,5,14,28)
         f(u)=u^6+16u^4+26u², a=43,b=424.

Every displayed seed is strong, the pairs are nonisomorphic, each differs by precisely one named arc, and both have gcd(a,b)=1 with 3∤ab. The H37 neutral-arc theme occurs in archived S254; this order-six census independently recovers it. No historical priority of the seed pair asserted.

Reproduction pseudocode: construct adjacency rows in lex pair order, bit1=i→j for i<j. Subset endpoint recurrence gives H(S), H(empty)=1. For each nonempty S in increasing mask order, initialize P(S,j)=0; iterate nonempty U⊆S containing the least vertex of S, add H(U)P(S−U,j−1), with P(empty,0)=1. This counts every unordered cover once. Reject nonstrong via forward/reverse reachability. Retain P full vector if H≠0 mod3. Iterate mask m and each bit flip m'>m, compare P vectors. Isomorphism search matches vertex degrees and recursively checks compatibility of every new mapped vertex with previous positions; count only pairs without any valid bijection. This is an exhaustive finite n≤6 argument, not asymptotic.

## 2. Prime mirrored examples and primitive all-order norm

Take either pair, an M-bit word, and form the ordinal side A of its seeds. Add A* and a transitive feedback Z_r with A→A*→Z_r→A. S174 proves constant full profile, self-duality, unique minimum cut for 6M>r, nonisomorphic recovery and labelled arc distance 2 times Hamming. For r=1,

    H_M=(b^M−a^M)²+2a^(2M).

At M=1 this gives:

    S37: 117659; S43: 148859.

Both integers are prime: direct trial division by all primes ≤343 and ≤385 respectively yields no divisor (integer square-root bounds). Thus at each of these two prime Hamilton heights there are at least two distinct strong self-dual order-13 tournaments with identical complete path-cover profile, differing by two labelled arc reversals. Independent literal subset DP verifies both counts on all four graphs. This explicitly escapes the old 3-factor without abandoning the mirror construction. It is not a claim of previously unrealized prime height.

For any M, gcd(b^M−a^M,a^M)=1. The norm is odd, so every odd prime divisor q must split in Q(sqrt(−2)): as in S174, an inert q would divide both coprime coordinates. Hence all prime divisors are 1 or 3 mod8, and the count itself is 3 mod8. This is stronger than the existing even-valuation norm obstruction for this primitive subfamily.

## 3. Exact ternary feedback selector at arbitrary M

Use the S172/S173 run-series count: for a module X, let O_i(X)=i!P_i(X)=Δ^i F_X(0). In a Hamilton run skeleton with i,j,l runs in A,A*,Z, its coefficient c(i,j,l) counts the cyclic words ABC... of that run multiplicity. In characteristic 3 all O_i with i≥3 vanish. With x=O_1(A), y=O_2(A), z=O_1(Z), w=O_2(Z) we get

    H≡z(3x²+2xy+y²)+w(x²+2xy+3y²) (mod3).

Indeed the 2×2 coefficient matrices for l=1 and l=2 respectively are [[3,1],[1,1]] and [[1,1],[1,3]], by the three starts of the directed cycle. Both selected seed polynomials have f(1)≡f(2)≡1 mod3. Thus x≡1,y≡−1 and the formula becomes H≡2(z+w) mod3.

For every transitive feedback Z_r, z=1,w=2^r−2, giving

    H_M(r) ≡ 2(2^r−1) (mod3)
             = 2 if r odd, 0 if r even.

This is all M and all feedback sizes, not just norm r=1. For arbitrary (not necessarily transitive) Z, the retained criterion is H≡2(F_Z(2)−F_Z(1)) mod3. It is a constructive selector; the old f divisible3 for every integer slot necessarily gives H divisible by3^(2M) in all uniform mirror contexts, whereas the new family escapes at every odd r. Literal M=1 counts through r5 are (117659,4153341,81496217,1065568473,10798258289) and (148859,4895901,90729017,1143258873,11331247889), both values repeated for the corresponding second seed. No primality claimed for larger r.

## 4. The full finite-prime wall can be escaped AT ANY desired connectivity

Let Q be any finite set of primes and R a desired lower connectivity. Take L=lcm({q−1:q∈Q, q odd}); use L=1 for the empty menu. Choose r≡1 mod L with r≥R, and M a positive multiple of L large enough that 6M>r. Then every prime in Q is absent from H_M(r).

Proof: for odd q∈Q, transitive Z_r has F_Z(s)=s^r≡s (mod q) for all integer s, including nonunits because r>0. For 1≤l<q, binomial inversion thus gives O_l(Z)≡δ_(l,1). For l≥q the factor l! makes it zero modulo q. The entire Hamilton skeleton sum reduces modulo q to the singleton-feedback norm H_M(1). This argument compares the actual run sums and uses no division by a nonunit.

If q divides a, b is a unit and the norm is b^(2M)≠0. If q divides b, a is a unit and the norm is 3a^(2M)≠0 (3∤b). Otherwise a^M≡b^M≡1, so the norm is 2≠0. For q=2 use the odd Hamilton count theorem. All cases covered. Hence we can avoid every finite prime bank while keeping the full hidden bit cube, self-duality, and arbitrarily large exact vertex connectivity.

In particular recursively take Q to contain prime divisors of already chosen counts, with R increasing, and choose admissible M,r. Counts exceed 1 (contain an induced directed triangle), so this gives an infinite pairwise coprime sequence of actual Hamilton counts. This does not show infinitely many of the counts are themselves prime. It proves there is **no finite universal prime divisor wall** for this strong, self-dual, full-profile-blind constructor family. The two-exponential old norm family could not achieve even the first step Q={3}.

## 5. Verification and connections

Twenty literal mirrored graphs (four seeds, r1..5) checked via independent subset endpoint DP; direct small trial division confirms the two r1 primes. The complete seed census covers 8+64+1024+32768=33864 labelled masks and the pair cases above. Uniform modular proofs do not use sampled exponents.

Historical roots: S170 guard jet separates scalar from retained high order; S171 winding-code invisible physical source; S173 modular CRT selector separates sector from actual integer height. Littlewood's fresh S253 physical factorial quotient (04ae64b50fa8bc008a5d89f97c9266442af1a6f0) is complementary: the l! factor here makes entire feedback registers vanish at small primes, and S254's H37 neutral arc is an explicitly acknowledged source theme. Hadamard S5977's large neutral alphabet has a different coprime family. This is a new combination of neutral arc pairs, mirror norm, k-connectivity and finite-prime avoidance; no Chan–Pak proof.
