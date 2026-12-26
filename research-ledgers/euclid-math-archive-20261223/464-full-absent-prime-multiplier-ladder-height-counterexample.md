# Transfer 464 — full punctured-core multiplier ladder, including every near outlier

Source [mac-mini S118 / THM-1065](https://github.com/eliottcassidy2000/math/commit/548d174d26ebf76ed8492498096b26115faa8f7c) proved the forward mod-six exclusion via the two reduced moduli 2n,2n+1 but did not establish the converse or full three-branch maximum. [Transfer463](https://github.com/eliottcassidy2000/each-problem/commit/846afb4c392a71e2e71af2e1fd0785360b408c12) proves the entire k=2 case (and credits KPS's later mod-six law). Here we close the missing lower multiplier range in [transfer455](https://github.com/eliottcassidy2000/each-problem/commit/b2e31d17cb0eed0c772d533ee753ddd366665a59), which covered w≥s times the least absent prime.

**Theorem.** For s≥3, base A_s=[1,s−1]∪{s+1}, w a positive integer outside A_s, let b be the least prime not dividing s. Then

    M(A_s ∪ {w}) = 1/s                         if s does not divide w,
                   max(1/(s+2), k/(sk+b))       if w=ks, k≥1.

The nonmultiple statement is already known: [1,s−1] caps M at 1/s, attained at t=1/s with all extra clearances ≥1/s. The complete integer-multiple statement follows:

Put L=1/(s+2). If δ>L is achievable, consecutive Farey denominators u,v of order s−1 surrounding the phase must satisfy u+v=s or s+1. In the latter case s+1 blocks by the mediant bound (s+1)*distance≤1−(s+1)δ<δ. For u+v=s the phase is at directed distance ε from mediant p/s, toward a Farey endpoint of denominator d, with ε≤(1−sδ)/(sd). If d≥2, gcd(d,s)=1 forces d≥b. If d=1, reflection gives t=1/s−ε and ε≤(1−sδ)/s. The extra speed (s+1) has shifted phase 1/s−(s+1)ε>−δ; therefore its good condition forces ε≤(1−sδ)/(s(s+1)). Since b≤s−1 (a prime divisor of s−1 is absent if s is even, and b=2 if odd), this is also bounded by (1−sδ)/(sb). In either case ks can only be good if δ≤ksε≤k(1−sδ)/b. Thus δ≤k/(sk+b). This yields the stated upper bound.

For 2k≤b the floor L is attained at t=1/(s+2), since ks≡−2k there and 0<2k≤s−1. For 2k>b take δ=k/(sk+b) and ε=δ/(ks). Choose adjacent Farey fractions a/b,c/(s−b) (coprime denominators, sum s), mediant p/s, and shift toward a/b from p/s by ε. Since pb≡∓1 mod s, the signed residue argument in transfer463 applies: after reflection make the shift positive, and for v p≡−h mod s, v≤bh, giving phase ≤1−hδ and ≥δ. The ks speed has clearance exactly δ. For s+1, relative to a/b its phase changes by ±(b−k)/(b(sk+b)); as a/b is a unit center, its clearance is at least 1/b−|b−k|/(b(sk+b)). This is ≥δ: when k≤b the inequality reduces to s+1≥b, when k≥b it reduces to k(s−1−b)+2b≥0. Thus attainment holds. QED.

Consequences:
* Tight multipliers are exactly **1≤k≤floor(b/2)**. Thus b=2 or3 gives only k=1; b=5 gives k=1,2; b=7 gives k=1,2,3. At s=30 the first missing prime is7, so three tight boards at n=31, with maximum speeds30,60,90. In particular k=3 yields **a counterexample to the proposed universal primitive tight height max≤2n** (90>62). This is a legitimate primitive board because it contains 1. The earlier height conjecture was merely empirical through small n; this analytically refutes it. More generally taking s a product of consecutive small primes and b the next prime gives unbounded max/n≈b/2 among tight sets from this family.
* s6, b5 gives k3 peak 3/23, recovering the exact n7 stability-gap witness. s12, b5 gives k3 peak3/41; n13 has tight k2, k3 non-tight. s30,b7 gives k4 peak4/127. Multipliers 2,3 and 5,7 absent-prime levels are literal arithmetic thresholds.
* At s=30,k=3 the explicit board 1..29,31,90 has M=1/32, by the theorem; not reaching n=12 or proving any general conjecture.

Exact finite replay: all 340 boards s=3..36,k=1..10 matched evaluating candidate sums a+c (including a=c) and p/(a+c), by integer cross products. In particular s30,k3 checked independently. The formula closes the near-multiplier range, not only the large-w envelope. This is an exact new restriction and an explicit counterexample to the archived height conjecture, not to Lonely Runner itself.

## Explicit refutation of any universal linear height cap

Take s equal to the primorial through the previous prime, so b is the next prime. The largest tight multiplier k=floor(b/2) grows unbounded, and the ratio max(A)/(s+1)=ks/(s+1) tends to infinity along this sequence. Primitive holds from the speed 1. For s=210, b=11, exactly k=1,..,5 attain 1/212; maximum speed1050 at n211 exceeds 3n as well as 2n. The next k=6 has maximum 6/1271. Direct pair-sum replay confirmed (s,k,M)=(30,3,1/32),(210,5,1/212),(210,6,6/1271) using exact integer cross products. This refutes the old all-n empirical height conjectures; it does not refute the separately fixed-n=12 height question or establish a proof of any general loneliness floor. The sharp count five in the b=11 branch is a local arithmetic cutoff, not a Fermat-prime theorem.
