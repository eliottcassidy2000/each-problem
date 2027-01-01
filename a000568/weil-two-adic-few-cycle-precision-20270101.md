# Low-bit A000568 without enumerating all odd partitions

Source [Opus S46g](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e), actual session/broadcast and [a000568_enum.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/a000568_enum.py) read. All three archived n80,n90,n100 integers match the independent [integer Burnside replay](https://github.com/eliottcassidy2000/each-problem/commit/522032facb17c5c03b50c72d8f16216041f5924b) digit for digit. S46g independently discovered direct partition enumeration; no novelty is claimed for that enumeration itself.

The original script's common denominator D=∏_{k odd≤n} k^floor(n/k) floor(n/k)! can be replaced by n!, since every cycle-type z_λ divides n!. This reduces denominator bit length from Θ(n(log n)^2) to Θ(n log n). Indeed log D=Σ_{k odd} [m_k log k+log(m_k!)], m_k=floor(n/k); since n/2≤k m_k≤n, Stirling gives log D=Σ m_k(log n+O(1))+O(Σ log(m_k+1))=(1/2)n(log n)^2+O(n log n). Here logs are natural. Exact bit sizes (n,D,n!): (80,1084,395),(100,1506,525),(150,2670,873),(200,3966,1246),(1000,33785,8530). This is a distinct denominator bound, not a claimed full exact count at larger n.

## Uniform modular partition-length cutoff

Set B_n=a(n)/2^floor(n/2). For n≥3 this is an integer. Burnside gives the rational term 2^E/z_λ for each odd partition of n, where c is its number of cycles, E=(n−c)/2+Σ_{i<j}gcd(ℓ_i,ℓ_j), and z=∏ ℓ^m m!. All factors ℓ are odd; v2(z)=Σ v2(m_ℓ!)≤c−1 for c≥1, by the multinomial coefficient and v2(c!)≤c−1. Also Σ gcd≥binom(c,2). Therefore the 2-adic valuation of each normalized term satisfies
 odd n: v2(2^E/(2^floor(n/2) z)) ≥ (c−1)(c−3)/2;
 even n: ≥ c(c−4)/2+1.
For odd n c=1 gives valuation0, c=3 and higher nonnegative. For even n c≥4 gives nonnegative; c=2 has valuation gcd(a,b)−1 if distinct, gcd(a,b)−2 if equal, nonnegative for n≥4. Thus B_n is in Z_2, and since a(n) is integral it is integral in Z.

To compute B_n mod 2^h, retain only c of parity n with the displayed lower bound <h. This costs only a bounded number c=O(√h+1) of cycles independent of n. Enumerate the c−1 sorted odd part choices and determine the last by the sum, check actual valuation, remove powers of 2 from z then invert its odd part modulo 2^h. Sum exactly. This is a polynomial-time-in-n algorithm at every fixed precision h, O(n^{O(√h+1)}) arithmetic operations, even beyond all full-partition enumeration. It does NOT compute all digits at that cost.

## Explicit first three normalized bits
For odd n≥5, let C(n) count partitions of n into THREE DISTINCT pairwise-coprime positive odd integers. Then
 B_n ≡ n + 2(n−2) + 4 C(n) (mod 8).
Proof: c≥5 has relative valuation at least 5 by the stronger bound v2(z)≤c−s2(c) (Legendre) and E−floor(n/2)≥(c−1)^2/2. For c=3, the only repeated-length contribution surviving mod8 is (1,1,n−2), giving 2/(n−2). Repeated length≥3 adds at least 2 to the gcd excess and loses at most one power of two in the denominator (all equal ≥3 adds at least6). Distinct lengths contribute modulo8 only when all pair gcds are 1, giving 4. The single n-cycle gives 1/n. All odd units are their own inverses mod8, proving the formula. In particular v2(a(n))=(n−1)/2 for odd n≥3 (n3 checked separately), and B_n≡n+2 mod4 for odd n≥5. The old cycle_forcing_proof_s24.py recorded the potential leading exponent; this supplies the exact odd valuation and new next-bit read.

For even n≥8 let C_g(n) count unordered distinct positive odd pairs a+b=n with gcd(a,b)=g. Then
 B_n ≡ Σ_{a<b, a+b=n, gcd=1} ab + 4 C_3(n) (mod 8).
Indeed c≥6 has relative valuation≥8 by Legendre. For c=4 the initial relative exponent is at least4; if multiplicity denominator has v2≤1 it vanishes mod8, while multiplicities 2+2 or 4 force repeated length≥3 for n≥8, adding at least2 to the gcd excess. For c=2 distinct, gcd1 gives (ab)^−1≡ab mod8, gcd3 gives 4, larger odd gcd vanishes; equal odd parts have relative exponent a−2≥3 for n≥8. Therefore
 B_n ≡ (n−1)φ(n)/2 (mod 4)
since all gcd1 pair products ≡n−1 mod4 and their count is φ(n)/2, while gcd3 terms vanish. This gives the exact normalized valuation whenever v2(φ(n))≤2. For example n=2p≥10 prime p: if p≡3 mod4 then v2(a(n))=n/2, and if p≡5 mod8 then v2(a(n))=n/2+1. When φ(n) has larger valuation the next bits are required, not a general exact formula inferred from the single smallest orbit count.

Replay: independent exact full partition enumeration for each n=5…65 except6, plus full prior outputs n80,90,100, compare modular compiler at h=8 and explicit formula mod8 (126 exact comparisons). Three additional direct compiler/formula comparisons n101,150,200 mod8 give B_n residues 3,4,0. Total 129 checks. No full 151-line archived b-file was retrieved; the source's n150 claim is not newly replayed here. This is an all-n few-cycle precision theorem, not an OEIS submission.
