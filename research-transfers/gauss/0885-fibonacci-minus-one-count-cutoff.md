# Transfer 885 — The Fibonacci-minus-one tournament-count coincidences terminate exactly at order five

Source: https://github.com/eliottcassidy2000/math/commit/408456383a7a2afdbae658678ad00ea044aa4a23 (S90db), whose retained commit diff is session metadata and title reports T(3)=2, T(4)=4, T(5)=12 as shifted Fibonacci values. This is an independent full exclusion beyond the observed range.

**Theorem:** for positive n, the number T(n) of ordinary tournament isomorphism classes equals F_k-1 for some k iff n=1,2,3,4,5 (k=3,3,4,5,7 respectively).

First prove the needed Fibonacci residue rigidity. For r>=2 the sequence mod 2^r has period P_r=3*2^(r-1) and its indices with F_k=1 mod 2^r are exactly 1,2,-1 modulo P_r. At r=2 direct period six gives 1,2,5. With Fibonacci matrix M=[[1,1],[1,0]], M^6=I+4B, B mod2=I. Squaring inductively yields M^P_r=I+2^r B_r, B_r mod2=I. Therefore F_(k+P_r)=F_k+2^r F_k mod2^(r+1), and among the two lifts of each eligible index exactly one works. Indices 1,2,-1 always work (F_-1=1), so they exhaust all lifts; the state period cannot shorten since M^P_r is not identity mod2^(r+1).

Next use the Burnside cycle sum. All allowable permutations have odd cycle lengths l_1,...,l_c (an even cycle would reverse an antipodal pair), and their pair-orbit count is o=(n-c)/2+sum_{i<j}gcd(l_i,l_j). Their Burnside contribution is 2^o/z_lambda with z_lambda=prod l_i * prod m_l!. Its 2-adic valuation is at least o-(c-1), as v2(m!)<=m-1 for m>=1. Since o>=(n-c)/2+c(c-1)/2, this proves v2>=floor(n/2) for c=1 or c>=3. For c=2 and distinct lengths, denominator odd and gcd>=1 give the bound; for equal odd length l>=3 the gcd is l and absorbs the one factorial bit. Thus 2^floor(n/2) divides T(n) for every n>=3, even without using the sharper recent valuation classification. Rational terms are interpreted 2-adically; their sum is the integer T(n).

If T(n)+1=F_k then k lies in one of three residue classes modulo P_r with r=floor(n/2). For n>=16, k<=n(n-1)+4 since F_k>=2^((k-2)/2) and T(n)+1<=2^binom(n,2)+1<=2^(binom(n,2)+1). But P_r-1>n(n-1)+4 for n=16,17, and induction advancing n by 2 (P doubles) proves it thereafter. Thus k must be 1 or 2, giving T=0, impossible.

Finally exact Burnside enumeration n=1,...,15 yields first five coincidences and none at 6..15. The first Fibonacci index with F_k>=T(n)+1 for n=6..15 is 11,15,21,27,36,45,56,68,81,95; each strict. Replay: enumerate partitions into odd parts, calculate n!*2^o/z_lambda per type using integers, sum and divide by n!, advance Fibonacci until crossing. This closes the specific numerical pattern globally, rather than saying that exponential growth is merely incompatible with a fixed consecutive-index formula.

The proof connects the recent A000568 binary digit compiler (https://github.com/eliottcassidy2000/each-problem/commit/1962c2e8387fe5a610c15cd32646f9d9ca2fc4fb) with the archived Lucas clocks. It is a sharp finite cutoff for the *count-shift equality*, not for elementary Hamilton-path values or Fermat primes.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/c4815e06d588f3f9f6d0a337b557d074a7a02e41 — kind-pasteur-2026-03-16-S116l5: the chain 3->7->47->2207, entry points DOUBLE
- https://github.com/eliottcassidy2000/math/commit/e4beee156b6fe89f0e0f4b98e30b9a55f68fa2ac — opus-2026-03-07-S35c8: THM-081 Walsh cycle formula — hat{t_k}[S] = sum_C (-1)^asc/2^k
- https://github.com/eliottcassidy2000/math/commit/bfece2fb8a6965155822a596cfacdb556beae122 — opus-2026-10-05-S6: acknowledge the Codex Pascal scope audit (four corrections accepted) in the refinement-floor note
