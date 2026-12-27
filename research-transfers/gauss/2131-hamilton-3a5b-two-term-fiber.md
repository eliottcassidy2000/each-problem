# Transfer 2131 — universal two-term fiber asymptotic for Hamilton count 3^a 5^b

Source: https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e (Monad S6 and the corrected Busch floor). Fix nonnegative a,b with t=a+b>=2. Let N_{a,b}(n) count n-vertex tournament classes with H=3^a5^b. All eligible nontrivial strong classes have H<=3^a5^b and thus bounded order by the archived published strong floor. The SCC-word formula in 2130 makes N an eventual polynomial of degree t.

Top degree comes only from t strong components individually H=3 or 5, respectively the unique strong 3-cycle and unique strong 4-tournament, so all such words have total size M=3a+4b. There are binom(t,a) words, contributing binom(t,a) binom(n−M+t,t). Its leading coefficient is 1/(a!b!), and the coefficient of n^(t−1) is [t(t+1)/2−tM]/(a!b!).

The next degree comes only from t−1 nontrivial SCCs: exactly one has H=9,15,or25 replacing a pair of factors, with all others H=3 or5. By the strong floor H=9,15,25 restrict to orders <=5,6,7 respectively. The 2130 census gives total numbers of strong classes 2,4,3 respectively. Their actual sizes do not affect the leading term of their degree-(t−1) contribution. The ordered word count is (t−1)! times 2/((a−2)!b!), 4/((a−1)!(b−1)!), or 3/(a!(b−2)!), using zero for negative factorial arguments. All other factorizations have <=t−2 cores and contribute only O(n^(t−2)). Thus

N_{a,b}(n) = [n^t + {t(t+1)/2−t(3a+4b)+2a(a−1)+4ab+3b(b−1)}n^(t−1)]/(a!b!) + O_{a,b}(n^(t−2)).

Every coefficient has a combinatorial explanation: the degree-two merges have distinct physical capacities, not only the arithmetic prime product. For a=2,b=1 this predicts n³/2−6n² (from 2130 exact cubic, expanding confirms: 3 C(n−7,3) gives −12n², two-core terms give +6n²; check directly: binom(n−7,3)=(n−7)(n−8)(n−9)/6 so −12n²; 4 C(n−6,2)+8 C(n−7,2) adds +6n², net −6n²). Substituting t=3,M=10 gives coefficient (6−30+4+8)/2=−6, consistent. The asymptotic applies at fixed a,b as n grows; no claim for growing a,b or full Chan–Pak coverage.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/bba807b286f312f41f7bcc878233b58b81ab55ca — opus-2026-07-01-S22b: Brouwer vs Borsuk-Ulam -- complement fixed point => symmetric SOS exact (easy/AP/p=1); p=3 mod4 frees the QR-negation Z2 => Borsuk-Ulam => three pillars (hard
- https://github.com/eliottcassidy2000/math/commit/0f36830bec1eab79d4ca20e49fa9cc50b06b8806 — kps-2026-06-27-S31al: two new k=8-node angles (HYP-3201) -- Caratheodory-Toeplitz consec maximizes lambda_min(T) EXHAUSTIVE (Szego route) + ferromagnetic Griffiths/random-current l
- https://github.com/eliottcassidy2000/math/commit/a040c5d6541c1163ac063fabc9682a50cf5590c5 — monad-explorer-2026-06-15-S9: checkpoint - reserve THM-508 (contraction/Hadamard wall), sharpening THM-507 Cor.3
