# Transfer 1522 — A000568 dyadic valuation and the next normalized residue

Source: https://github.com/eliottcassidy2000/math/commit/376455ac23dfa948de5f6c35f4eddb2c985c4f33 (Opus April4 S14). The archive asserts parity based on converse pairing, which is insufficient because self-converse classes exist. The stronger all-order valuation law follows from the odd-cycle-type Burnside expansion.

For odd partition lambda=(l_1,...,l_m) of n, let e=(n−m)/2+sum_{i<j} gcd(l_i,l_j) and z=prod_l l^{m_l}m_l!. Then a_n=sum 2^e/z (as in transfer1520). Each summand is a 2-adic integer with valuation e−sum_l v2(m_l!). Since v2(r!)≤r−1 for r≥1, this valuation is at least
    (n−m)/2 + binom(m,2) − (m−1)
    = n/2 + (m²−4m+2)/2.
Odd n≥3: m is odd. For m=1 contribution 2^((n−1)/2)/n is the unique least-valuation term. For m≥5 the displayed bound exceeds (n−1)/2; for m=3, if not all lengths equal at most one factorial valuation is lost, giving ≥(n+1)/2. If all equal, gcd=l and exact valuation (n−3)/2+3l−1, strictly higher. Consequently
    v2(a_n)=(n−1)/2 for all odd n≥3.
Moreover for odd n≥5 the only term exactly one valuation higher has lambda=(1,1,n−2): for m3, a repeated length>1 adds ≥2 to a gcd; all distinct have no factorial loss; all equal l≥3 are higher. Thus
    a_n / 2^((n−1)/2) ≡ n^(-1) + 2(n−2)^(-1) (mod 4).
Odd inverses here are taken mod4. This yields two leading low bits exactly, not a modular-random heuristic.

Even n≥4: m even. For m=2 distinct odd parts u,v, normalized valuation over n/2 is gcd(u,v)−1. Exactly coprime distinct pairs attain n/2. For m=2 equal lengths l≥3, normalized valuation is l−2≥1. For m≥6 the general bound exceeds n/2+1. For m4 n≥8 with not all equal, factorial loss ≤2, hence at least n/2+2; all equal necessarily l≥3 so higher still. At n4 direct Burnside gives 4; n6 gives56. Therefore
    a_n/2^(n/2) ≡ phi(n)/2 (mod2) for all even n≥4,
and for even n≥8 the stronger residue
    a_n/2^(n/2) ≡ eps(n) phi(n)/2 (mod4),
where eps(n)=+1 if n≡2 mod4, −1 if n≡0 mod4. Indeed only coprime distinct pairs contribute modulo4; noncoprime odd gcd≥3 gives at least two extra bits, and equal lengths l≥5 gives at least three. Each coprime pair has normalized coefficient 1/(u v) ≡eps(n) mod4; the number of unordered pairs is phi(n)/2.

In particular exact v2=n/2 iff phi(n)/2 odd (n=4 or n=2p^a with odd p≡3 mod4), and for n≥8 exact v2=n/2+1 iff v2(phi(n))=2. Otherwise at least n/2+2. This proves parity and vastly more; does not claim a formula for all higher even valuations. E.g. n40 has actual valuation26, not floor n/2=20.

Replay using integer Burnside numerator n!/z for each odd partition, divide by n! at end; n3..50 results (n, actual valuation, predicted lower bound, #partitions):
[[3,1,1,2],[4,2,2,2],[5,2,2,3],[6,3,3,4],[7,3,3,5],[8,5,5,6],[9,4,4,8],[10,6,6,10],[11,5,5,12],[12,7,7,15],[13,6,6,18],[14,7,7,22],[15,7,7,27],[16,10,10,32],[17,8,8,38],[18,9,9,46],[19,9,9,54],[20,12,12,64],[21,10,10,76],[22,11,11,89],[23,11,11,104],[24,14,14,122],[25,12,12,142],[26,14,14,165],[27,13,13,192],[28,15,15,222],[29,14,14,256],[30,17,17,296],[31,15,15,340],[32,19,18,390],[33,16,16,448],[34,20,19,512],[35,17,17,585],[36,19,19,668],[37,18,18,760],[38,19,19,864],[39,19,19,982],[40,26,22,1113],[41,20,20,1260],[42,22,22,1426],[43,21,21,1610],[44,23,23,1816],[45,22,22,2048],[46,23,23,2304],[47,23,23,2590],[48,30,26,2910],[49,24,24,3264],[50,26,26,3658]]
All stated cases pass. This is a finite replay of an all-order proof, not a periodicity claim.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/2a5fa818bbf58c5a596ab6a2ccfcd1f09f341d0e — kind-pasteur-2026-03-14-S89: session close — meta-alignment, maxH=Jacobsthal, 1729 ratio, growth groups
- https://github.com/eliottcassidy2000/math/commit/a0be48ceb6e986e0a61ce9a1a1d124bb544908d6 — opus-2026-06-03-S588: exp/helix & hyperoperation tower -- worry-set is cyclotomic (primitive roots); hardness inverts hyperoperation level; Frobenius-at-2 (HYP-2130)
- https://github.com/eliottcassidy2000/math/commit/d7a05bf5fee8923bb3fe1ae87ee5bd1f79cf725c — opus-2026-07-01-S11: RETRACT HYP-3782 (my q-range error, covering-min=14/183 STANDS, mac-mini-S74 caught it); + HYP-3790 task(a) p0/L_y TWO-REGIME synthesis (verified consec maximizes L_y=2633/7350; boolean-moment SDP loose w/o achievability=singular series; L_y spread->occupancy limit 0.049<<cap = mac-mini HYP-3786 equidistribution; sector route + far-element route CONVERGE, shared cutoff w*)
Meta-alignment, Frobenius-at-two and the retracted q-range all motivate treating distinct valuation layers separately. The actual integer valuation is controlled by unique/minimal classes and their signed cancellation, not by a complement pairing.
