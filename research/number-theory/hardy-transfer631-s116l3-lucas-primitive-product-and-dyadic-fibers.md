# Transfer 631 — Fibonacci/Lucas mixed-product cutoff and marked dyadic fibers

Source: [kind-pasteur S116l3, 16 March 2026](https://github.com/eliottcassidy2000/math/commit/501b9006e977b28ce49436218aad46ef26ed77a3), specifically the Fibonacci/Lucas script and its output sections 3, 8, 15, 19. The source found a finite fundamental-prime smooth list and the doubling identity; here the former is made all-index and the latter gets an exact marked product read. The classical primitive divisor theorem is credited, not claimed new.

## All-index finite cutoff

Use standard F_0=0,F_1=1,L_0=2,L_1=1. For S={2,3,5,7,11}, the first positive Fibonacci indices of its primes are 3,4,5,8,10 respectively (direct recurrence). By Carmichael's primitive divisor theorem every F_n with n>12 has a prime not dividing any earlier positive Fibonacci term. A proof is [Yabuta, A simple proof of Carmichael's theorem on primitive divisors, Fibonacci Quarterly 39 (2001), 439–443](https://www.fq.math.ca/Scanned/39-5/yabuta.pdf). Hence any F_n for n>12 has a prime outside S. For n>6, the primitive prime of F_{2n}=F_n L_n is necessarily in L_n and not in S. Direct calculation of the remaining indices proves:

- Positive S-smooth Fibonacci values: 1,2,3,5,8,21,55,144, at indices 1,2,3,4,5,6,8,10,12 (1 occurs twice).
- S-smooth Lucas values: 1,2,3,4,7,11,18, at indices 0,1,2,3,4,5,6.

The archive omits 1 by its factor-list conventions; 0 is not smooth. This is an actual finite cutoff, not an extrapolation from the bank through 39.

## Exact mixed pair overlap

For positive m,n put g=gcd(m,n). The classical strong divisibility identity gcd(F_m,F_n)=F_g and doubling imply

gcd(F_m,L_n) = L_g if m/g is even, and otherwise 2 if 3|g, 1 if not.
gcd(L_m,L_n) = L_g if both m/g,n/g are odd, and otherwise 2 if 3|g, 1 if not.

For the first, a common odd prime cannot divide F_n since gcd(F_n,L_n)|2 from L_n²−5F_n²=4(−1)^n. Its shared valuation is bounded by gcd(F_m,F_{2n})=F_{gcd(m,2n)}. If m/g is odd this is F_g, hence impossible. If m/g is even it is F_{2g}=F_g L_g. Thus all common odd-prime valuations lie in L_g, and L_g really divides both terms (L_g|L_n for n/g odd by the Lucas power identity, and 2g|m). For the second, use gcd(F_{2m},F_{2n})=F_{2g} and exclude odd factors of F_g. When both quotients odd L_g divides both; otherwise one of m,n is a multiple of 2g, so its Lucas term is coprime to L_g away from 2. This last assertion follows because L_g|F_{2g}|F_m while gcd(F_m,L_m)|2.

The 2-adic bookkeeping is exact: v2(F_n)=0 if 3∤n, 1 if n≡3 mod6, v2(n)+2 if n≡0 mod6; v2(L_n)=0 if 3∤n, 2 if n≡3 mod6, 1 if n≡0 mod6. The latter follows from the recurrence modulo 8 (period 12), the former from the mod-4 bank and doubling. Taking minima proves both displayed identities.

## Arbitrary product: a named Lucas layer cannot hide in a union

For every n≥2 except 3,6, and every finite product P of positive-index Fibonacci and Lucas terms,

L_n | P iff some Fibonacci factor F_m has 2n|m OR some Lucas factor L_m has n|m with m/n odd.

Indeed 2n∉{1,2,6,12}, so Carmichael supplies a primitive prime p of F_{2n}; for n=2 this is the prime 3 directly. Such p is odd because 2 first occurs at F_3. It divides L_n. If p divides F_m, strong divisibility gives 2n|m. If it divides L_m, then 2n|2m but 2n∤m (since p cannot divide both F_m and L_m), exactly the odd-multiple condition. In either case L_n itself divides the singled-out factor. This all-length marked product statement is a deduction from the classical theorem, not a claim about the quantity of primitive divisors.

The exceptions have literal valuation budgets, with no hidden index condition: L_1=1 always; L_3=4 iff total v2(P)≥2; L_6=18 iff total v2(P)≥1 and v3(P)≥2. L_0=2 is likewise a total v2 budget. For v3(F_n)=1+v3(n) when 4|n and 0 otherwise, check the recurrence mod 9 (period 24) for the initial case 3∤n and use tripling F_{3m}=F_m(L_m²−(−1)^m). For 4|m the second factor is 5F_m²+3, of valuation one. From doubling, v3(L_n)=1+v3(n) exactly when n≡2 mod4, otherwise zero. Thus the exception thresholds are directly computable for every product.

There is a parallel Fibonacci-only product read: for n outside {1,2,6,12}, F_n divides a product of Fibonacci terms iff at least one index is a multiple of n. The exceptions 6 and 12 use total 2,3-adic valuation thresholds for 8 and 144. Do not extend this exact Fibonacci-only claim to mixed products without extra factors.

## Dyadic marked seam

Define A_j to be the odd part of L_(2^j n), n≥4. Different j have odd-coprime parts by the mixed overlap theorem; each A_j>1 by the primitive theorem or direct n=6 check. A marked subset J of the first k layers therefore has a distinct odd product ∏_{j∈J} A_j. If T_J=∏_{j∈J} L_(2^j n) and w(J)=Σ_{j∈J}v2(L_(2^j n)), then

gcd(T_J,T_K) = 2^min(w(J),w(K)) ∏_{j∈J∩K} A_j.

The odd register is a literal Boolean lattice under gcd and lcm, the even register remembers only the weighted cardinality. Every mask is recognized by the actual coprime factor blocks, not by a heuristic numerical pattern. When 3∤n, w=0; when 3|n each j≥1 costs one binary valuation, with j=0 costing two if n odd and one otherwise. This exactly separates the dyadic tower's marked information from its aggregate even seam. It does not prove Fermat-prime finiteness, the Wall–Sun–Sun conjecture, Hamiltonian restrictions or Collatz.

## Checks and bridges

Exact integer controls: 115,200 mixed-pair gcd checks (m,n from 1 to 240, two identities), 960 valuation checks, 201 smoothness tests through index100, and 76,860 two-factor mixed-product divisibility checks for targets 2..45 excluding 3,6 and 60 factor types up to index30. All pass. The all-index conclusions are theorem-based, not computational.

Three archival lenses: [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [Lucas transfer resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The linked [Cauchy four-parameter cross-node chart](https://github.com/eliottcassidy2000/each-problem/commit/8ec75784f8cc694597ba0b5a68f0243c0446ab42) also keeps the named ratios before cancellation; here primitive factors make that information recoverable exactly, with a bounded exceptional bank.
