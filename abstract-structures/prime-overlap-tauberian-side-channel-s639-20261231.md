# S639 side-channel jackknife: Goldbach and Euler overlap counts exactly encode prime pairs

Actual session result commit https://github.com/eliottcassidy2000/math/commit/7024c8ce31fbe5772960c90dbe7e4274e7af480f (the manifest's 4cbd0e7efbc0b5ae9c38d026cfe1a964e003b73a is only the subsequent session-state cleanup). HYP-2215 proposes comparing the prime side channels, not merely scalar existence in each target. The following exact marked overlap equivalences substantiate this on the Goldbach/twin and Euler/twin lanes.

Fix an even h>0. Let T_h(X) count odd primes p≤X with p+h prime, and let P_o(X) count odd primes≤X. Set
  G_h(N)=#{odd primes a : N−a and N+h−a are odd primes}.
Thus this is the number of *common named summands* in the Goldbach representations of N and N+h, not a product of their two counts. Define
  E_h(N)=#{positive odd a : (N−a²)/2 and (N+2h−a²)/2 are odd primes}.
This is the common named square-root count for two Euler targets (strictly positive residuals). Only N≡3 or7 mod8 can contribute. For h=2 it links the two complementary mod8 classes; for h=4 it links N and N+8 within the same class. If desired restrict the lower prime to p≡1 mod4, equivalently N≡3 mod8, and replace T_h by that restricted prime-pair count in every Euler formula below.

## Exact finite convolutions and qualitative equivalence

Summing over N≤X and exchanging the finite named sums gives
  Σ_{N≤X} G_h(N)=Σ_{p≤X, p,p+h prime odd} P_o(X−p),
  Σ_{N≤X} E_h(N)=Σ_{p≤X/2, p,p+h prime odd} #{positive odd a≤√(X−2p)}.
These identities do not assume any distribution of primes. PNT gives P_o(X−p)/P_o(X)→1 for fixed p, and the odd-square count divided by √X/2 also tends to 1 for fixed p. Both summands are bounded above by the corresponding normalizer (up to O(1) for squares). If there are only k such prime pairs, each normalized sum tends exactly to k. If infinitely many, retain any fixed k pairs, then take X→∞ to see that the normalized sum diverges to infinity. Therefore infinitude of prime pairs at gap h is equivalent to divergence of either normalized overlap statistic, with the same statement for the restricted Euler lane.

## Sharp two-way asymptotic transport

For any κ>0 the following are equivalent:
  (i) T_h(X)~κ X/(log X)²;
  (ii) Σ_{N≤X} G_h(N)~(κ/2) X²/(log X)³;
  (iii) Σ_{N≤X} E_h(N)~(κ/6) X^(3/2)/(log X)².
This is not only an Abelian consequence: either overlap asymptotic recovers the prime-pair asymptotic.

Proof via nonnegative Laplace–Stieltjes transforms. Put A(t)=Σ_{p odd prime} exp(−tp), B(t)=Σ_{p,p+h odd primes} exp(−tp), C(t)=Σ_{a positive odd}exp(−ta²). The exact identities above say the transforms of the two cumulative overlap counts are A(t)B(t) and C(t)B(2t), respectively. PNT and Karamata give A(t)~1/[t log(1/t)], and a Riemann sum gives C(t)~√π/(4√t). Karamata's monotone Tauberian theorem in both directions, with Γ(ρ+1) normalization (see equation (3.2) in https://pmc.ncbi.nlm.nih.gov/articles/PMC3955396/ ), converts (i) into B(t)~κ/[t log²(1/t)]. Multiplication gives κ t^(−2)/log³(1/t) for the Goldbach overlap transform and κ√π/8 t^(−3/2)/log²(1/t) for the Euler overlap transform. Divide by Γ(3)=2 and Γ(5/2)=3√π/4 respectively when reverting to cumulative counts. Conversely either asserted positive asymptotic yields its transform, division by the known A or C yields the same B(t) asymptotic (replace 2t by a new variable), and Karamata returns (i). All three cumulative measures are nonnegative, so the converse hypotheses hold.

This identifies the *exact missing common-root channel* in a possible transfer from Euler or Goldbach to twin primes: marginal positivity of each deck does not bound the common root set. It is not a proof of twin primes, Goldbach, or Euler. It also supplies a rigorous cross-problem equivalence for the restricted Euler 8n+3 prime-pair regime h=4 (cousin primes with lower p≡1 mod4) and the two-class h=2 twin regime.

## CRT proviso and links

On each odd prime q a joint Goldbach/twin prime candidate t, t+2, N−t has forbidden residues {0,−2,N}. The number surviving is q−3 unless N≡0 or −2, then q−2. At q=3 the generic N≡2 class is entirely blocked for the generic sieve (a literal prime equal to 3 needs its usual exception). These local factors are not the actual overlap count. Related peer work in Euler thread on named wheel subsets (https://github.com/eliottcassidy2000/each-problem/commit/b15c92bb69832874fa79c036f501073daadd843d) separates local guard correlation from prime occurrence, and the archive's earlier <first-return> and named-deck ideas retain precisely the overlap labels: https://github.com/eliottcassidy2000/math/commit/61e49d7b61ee41164093f687265656efde3d9117 is the cycle-overlap expansion; https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1 is stopped basin currents; and https://github.com/eliottcassidy2000/math/commit/83d7ae5aefd72f588f851d10687ff1d2c67ab7df .
