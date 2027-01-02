# Keep the named exponent phase: a joint conditional uniformity theorem

Source: Hadamard's joint Kummer–Fermat filter https://app.slack.com/archives/C0CR5PHT4LR/p1798868747107559. For the six k in {21181,22699,24737,55459,67607,78557}, each has a private rational prime divisor outside the bank {2,3,5,17,257,65537} (respectively 59,22699,29,31,67607,4621). They occur to exponent one; none belongs to another k. Thus over the finite joint cyclotomic field the −k radicals are independent, by valuations at these unramified private primes. The radical of 2 has only the familiar square-root entanglement with the cyclotomic action at 2. The coprime prime-primary radical extensions are jointly independent over that field, as in the [finite Kummer proof](https://github.com/eliottcassidy2000/each-problem/commit/cf5dc76e2d547532a7fe79a0a273ddc2d7563407).

For a sieve prime p write v=v_ell(p−1), t=min(v,v_ell(log_g 2)) for any primitive root g. Then ell^(v−t) is the ell-primary order of 2. Fix a named subset of s multipliers, h≥1, and a literal vector of s residues n_i mod ell^h. Ask for ell^h|ord_p(2), and that each equation 2^(n_i)·(−k_i)=1 can be solved on the ell-primary subgroup with the named phase modulo ell^h (not a claim of membership at all other primes).

Conditional on v,t with v−t≥h, the Kummer shift b for 2 is ell^t times a unit. The independent c_i shifts must satisfy
   c_i ≡ −b n_i mod ell^(t+h).
Hence each prescribed vector has the SAME probability ell^(−s(t+h)); summing over v,t proves an exact unconditional density for the named read:
   D_ell(s,h)=ell^(−(s+1)h)/(1−ell^(−s−2))  (odd ell in the bank).
Indeed P(v)=ell^(−v) for v≥1, P(t | v)=(ell−1)ell^(−t−1) when t<v, and sum_{v≥t+h} ell^(−v)=ell^(−t−h)/(1−1/ell). The residual sum over t≥0 is geometric. Finite towers prove the formulas by Chebotarev; their unaccounted density tends to zero for each fixed ell as the truncation grows.

At 2 set u=2^(−s). When v=1, b is odd on one of the two mod8 classes, and when v=2 b is always odd. For v≥3 b is even, with P(t | v)=2^(−t) for 1≤t<v. The corresponding exact named probabilities are
   D_2(s,1)=u/2+u²/8+u³/[16(1−u/4)],
   D_2(s,h)=1_(h=2)·u²/4+2^(−h−1)u^(h+1)/(1−u/4) for h≥2.
For h=1 isolate (v,t)=(1,0),(2,0) and t=1 with v≥3 before summing t≥2; for h≥2 sum v≥t+h and t≥1, with the separate (v,t)=(2,0) option only at h=2.

All named vectors are equiprobable. Conditional on the gate and ell^h dividing the order, the phases are independent uniform modulo ell^h. Thus if s named multipliers are required to have equal phase within each of b marked groups, the exact density is ell^(b h)D_ell(s,h). In particular the all-equal phase mass is ell^h D, whereas merely passing with sufficient order height has density ell^(s h)D. The unconditional shared-order dependence seen by Hadamard is genuine; there is no further local phase-alignment bias after conditioning on this order register. Across the finite bank these named primary vectors have product densities by the same radical independence.

Exact independent replay for k pair (21181,22699) among 78,494 primes 3≤p≤10^6 avoiding their factors. For (ell,h), report joint-pass sufficient-height count, then identical named phases:
 (2,1): 42023,20747 (predicted 42026.996,21013.498)
 (2,2): 22218,5574 (22239.967,5559.992)
 (3,1): 26487,8828 (26491.725,8830.575)
 (3,2): 8825,952 (8830.575,981.175)
 (5,1): 15724,3119 (15723.958,3144.792)
 (5,2): 3130,144 (3144.792,125.792).
Method: compute t by successive power-residue checks on 2. If v−t≥h, set e=(p−1)/ell^(t+h); make the exact ell^h-entry lookup table of powers of 2^e mod p. Each (−k)^e either has no entry or returns its unique phase (with inverse sign). No full discrete logarithm or factoring of p−1 is required. Products are exact JS numbers for p≤10^6 (each modular multiplication below 10^12).

For the sieve this is a precise reason to cache small primary-phase tables across the actual six sequences; choose prime banks based on the shared height and pass rate, not a perceived bias among named residues. The complete physical logarithms still need the other prime-primary conditions. This law does not predict where an actual prime term occurs or resolve the five witnesses.
