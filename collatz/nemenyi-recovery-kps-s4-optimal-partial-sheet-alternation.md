# KPS Oct25 S4 extension: optimal partial alternation of the two odd sheets

Source session: [Two sheets modulo odd m / root-27 rank / untouchables](https://github.com/eliottcassidy2000/math/blob/97f0fde6f26d7ad732442b78593b598eb5484df4/05-knowledge/results/sheets_root27_rank_untouchables_20261025.md), recovered interleaved stable ID kind-pasteur:2026-10-25:S4 (canonical index5051). The source proves full shift alternation iff −1 belongs to <2> mod m. We extend it to an exact optimum and full-period mean even when that condition fails.

For odd m≥3, define sheet tables E_k^+(m): x→(3x+1)2^(-k), E_k^−(m): x→(3x−1)2^(-k), always labelled by halving count k (not a deterministic actual Syracuse step from a residue alone).

Factor m=prod p^e. Let o(p^e)=ord_(p^e)(2), s_p=v2(o(p^e)). Reduction from units mod p^e to mod p has p-group kernel, so s_p=v2(ord_p(2)), independent of e. Group prime powers into M_s=prod_(s_p=s) p^e (empty product1). For a local prime power, a halving shift with 2^t=−1 exists exactly if s_p>0, and the precise shifts satisfy t≡o(p^e)/2 mod o(p^e). The unique order-two unit in an odd prime-power ring is −1 (factor y²−1 and use coprimality at odd p). CRT compatibility across different prime powers holds exactly when all selected s_p are the SAME positive value: t must have v2(t)=s_p−1; conversely half their lcm satisfies every congruence. There is one compatible shift class modulo their lcm. Thus full alternation iff all prime factors have equal positive s_p, not merely individual even orders. This gives the source's mod15 failure systematically.

## Exact partial equality on sources
Compare y=(3x+1)2^(−k) to the minus sheet at source −x and exponent k+t. They are equal iff (2^t+1)(3x+1)≡0 modm. Let D_t=gcd(m,2^t+1). The number of matching source residues is
A_t = D_t if 3 does not divide m/D_t, and 0 otherwise.
Indeed solve 3x≡−1 mod m/D_t. Every residue has odd representatives as m odd, so this is a count of actual modular source labels, not an illegitimate parity conditioning.

Every prime occurring in D_t belongs to one class s=v2(t)+1 (or no primes for t=0). Consequently the exact maximum over shifts is
max_t A_t = max(1, max_{s>=1} M_s) if 3∤m;
max_t A_t = M_1 if 3|m.
The first case includes the unavoidable single solution x with 3x+1=0, even when no nontrivial sheet match exists. The second case needs the whole 3-power to enter D_t; this forces s=1 because ord_(3^e)(2)=2·3^(e−1). The optimum is attained by t=half the lcm of the orders in the chosen class (if all classes absent choose t=0). This makes the loss at m=15 quantitative: three of fifteen source labels can be aligned, not five, because otherwise the affine numerator veto modulo3 destroys the entire row. At 35 five of 35 can align; 7 itself one of seven; 105 only three of105.

The source's repeated comparison of {3,5} and {2,7} thus has a strict local matching metric. Mixed positive valuation classes cannot cancel one another, and the 3-primary affine veto is separate from the multiplicative clock.

## Exact full-period average
Let L=ord_m(2), choose t uniformly mod L. Let B=3^v3(m), with B=1 when 3∤m. Using D_t=sum_{d|D_t} phi(d), we obtain
(1/L)sum_t A_t = sum_{d|m} phi(d) eta(lcm(d,B)),
where eta(1)=1, eta(q)=1/ord_q(2) if all prime factors of q have equal positive 2-order valuation, and zero otherwise. Proof: A_t=D_t·1[B|D_t], and the condition lcm(d,B)|2^t+1 has one shift modulo its order if compatible. This formula is a full-period average: it cannot assert that the optimum occurs at the actual halving count on a fixed orbit.

Checks: all 14,693 shift residues over every odd 3<=m<=401 verified against direct equality on all m source residues; exact maxima agreed with the factor-class formula. Replay pseudocode factor m, compute ord by repeated multiplication by2, classify valuations; for t=0..ord_m(2)−1 count the x with ((2^t+1)(3x+1)) modm=0 and compare D_t and the maximum.

Archive connections: [signed odd-table carry boundary](https://github.com/eliottcassidy2000/each-problem/commit/548cc129dfd7411475ffcd78380cc030dcba8d20), [absolute-shtuka mixed prime-power augmentation](https://github.com/eliottcassidy2000/each-problem/commit/8b5e6560d8787b191777fb8289a6d75ea9bc2460), [dyadic diamond prime-power lift](https://github.com/eliottcassidy2000/each-problem/commit/4895572bc0512fd670ed13d4a353750f30595067). Exact cross-prime incompatibility is a genuine obstruction to a common phase rather than evidence for or against absolute shtuka. No Collatz convergence, root-27 halting or new untouchability theorem.
