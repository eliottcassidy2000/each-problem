# 78557: compressing the five-row 5040-wheel

The [initial wheel](https://github.com/eliottcassidy2000/each-problem/commit/ea186c70ea838ff754106715a3f9d1e1cd8b5cd0) records 29 prime filters. Exactly 17 are necessary and sufficient to keep *precisely the same exclusions* on all five multipliers at once. The minimum subbank is unique. Thus the simple wheel can store 12 fewer prime filters while keeping the same 548 surviving marked residues. This claim is relative to the specified 29-prime bank, not all possible sieves.

For each exponent residue in each multiplier row list its striking primes. The primes with at least one private residue are forced. Below each row lists a forced prime, a zero-based multiplier row (21181,22699,24737,55459,67607), and a private exponent residue:
```
3 0 1
5 0 2
7 0 12
11 1 46
13 0 4
17 0 8
19 1 22
29 4 851
31 2 55
37 3 34
41 4 59
43 3 58
71 0 260
73 1 70
181 3 190
211 3 850
331 4 467
```
Every excluded marked residue has at least one of these forced primes; hence there is no residual set-cover optimization. Exact replay: using K,P,L from the first wheel, let hit[n,k] be the set of p in P with (k*pow(2,n,p)+1)%p==0. Take the union of all singleton hit sets, check the displayed private residues, and verify hit is empty or intersects this union at all 25200 positions. The test includes the residue zero, which represents positive multiples of 5040, not a tested Proth exponent of zero. All prime filters are proper divisors as in the initial note. No new prime or benchmark against the project's production sieve is claimed.
