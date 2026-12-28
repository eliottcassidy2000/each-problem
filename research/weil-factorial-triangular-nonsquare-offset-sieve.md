# Every prime offset except two is a genuine factorial-triangular sieve

Suppose n! triangular, so 8n!+1 is a square. For p=n+k prime, Wilson gives n! = (-1)^k/((k-1)!) modulo p. Put D=(k-1)!, W_k=D(D+8(-1)^k). The condition is that W_k is a square modulo p (zero allowed), as p>D's prime factors. The rational squareclass W_k is nontrivial for every k>=1 except k=2:
- k=1,2,3,4 give -7,9,-12,84.
- k>=5, D>=24 and W_k=(D+4(-1)^k)^2-16. It lies strictly between that square and the immediately preceding square, so cannot itself be a square.

Consequently each fixed k≠2 forbids an asymptotic half of primes p=n+k by the prime number theorem in arithmetic progressions for the corresponding nonprincipal quadratic character (discard finitely many ramified primes). For a fixed K>=2, intersections of distinct offset events are O_K(X/log²X), by the dimension-two upper-bound sieve for fixed prime gaps. Hence the number of n≤X with a witness p∈(n,n+K] is asymptotic to (K-1)X/(2log X). This does not require any prime tuple conjecture.

Growing window: take K=floor(loglog X/(4 logloglog X)) for sufficiently large X. The fundamental discriminants for W_k have absolute values ≤4|W_k|≤8(K!)², hence ≤log X eventually. By Siegel–Walfisz uniformly in these conductors, summing the two character shores on X<n≤2X gives (K-1)(1+o(1))X/(2log X) individual witness events. The prime pair upper sieve for 0<|h|≤K gives O(X/log² X * product_{q|h,q>2}(q-1)/(q-2)); the product is ≤|h|≤K, and odd gaps contribute at most a bounded number. Total pair intersections O(K³X/log²X)=o(KX/log X). Thus the growing nearby prime bank excludes (1+o(1))X loglog X/(8 log X logloglog X) distinct indices in that dyadic interval. This is a sparse but unconditional exclusion, not a bound for every surviving index.

The k=2 hole is genuine: 8n!+1≡9 modulo p=n+2. No Legendre read at that offset can exclude. These local witnesses are separate from the explicit quantitative abc conditional proof.

Standard inputs: prime number theorem in progressions / Siegel–Walfisz and the classical Selberg dimension-two upper bound for prime pairs (e.g. https://web.math.princeton.edu/~gyujino/Selbergsieve.pdf, twin-prime calculation with the two forbidden residues coinciding on factors of h).
