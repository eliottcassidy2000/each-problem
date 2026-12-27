# Transfer 1759 — exact two-runner optimum and center-grid witness classification

Source https://github.com/eliottcassidy2000/math/commit/3cda80a5adae245d3229626b1b2bd6b2c63cc9dd (S534 Lean residual {1,3r}). Status: full elementary mathematical solution for two moving runners, with exact optimizing times. No new Lean build claimed; the archived Lean result remains separately machine-checked.

Reduce two positive distinct speeds by gcd to coprime a<b. Define M=max_t min(||at||,||bt||). Then
 M=1/2 if a,b both odd;
 M=(a+b−1)/(2(a+b)) if a,b have opposite parity.
For both odd, t=1/2 works; it is the unique maximizer mod1 because simultaneous half-integer phases imply 2at and 2bt are odd integers, hence 2t is integer by Bézout, and odd.

Otherwise write at=k+1/2+x, bt=l+1/2+y with x,y∈[−1/2,1/2], choosing the closest half-integer. Then bx−ay=al−bk+(a−b)/2 is a half-integer, so 1/2≤|bx−ay|≤(a+b)max(|x|,|y|). Clearance is 1/2−max(|x|,|y|), giving the upper bound. Put N=a+b odd. Choose integer j with aj≡(N−1)/2 mod N (possible by coprimality). At t=j/N the b phase is complementary, so both distances attain that upper bound. Reflect t→1−t for the other maximizer. These are the only two optimizing times mod1: equality requires x,y opposite signed with absolute value 1/(2N), so their sum is zero and (a+b)t is integer, with exactly those two residues.

The archive's alternative center-grid construction can also be quantified: on t=(2j+1)/(2b), the b runner is at distance1/2 and the first phases are evenly spaced in the parity class of a modulo2b. Indeed the multiplicative map of j modulo b is a bijection. The maximum clearance restricted to this grid is 1/2 if both are odd, and 1/2−1/(2b) otherwise (nearest parity-compatible phase residue to b). For b≥3 this is at least1/3, except that b=3 opposite-parity gives equality not a strict witness; the direct optimal formula is stronger. b=2 gives a=1 and the direct formula M=1/3. All primitive two-runner pairs satisfy M≥1/3 with equality exactly {1,2}, by N≥3 and the displayed classification. Scaling restores the original speeds and divides witness times by the gcd.

Exact modular witness replay for coprime 1≤a≤60,a<b≤64, 1,254 pairs. Every opposite-parity pair's target residue inverted and complementary b phase checked, and both odd handled at 1/2. This handles all remaining denominator-sieve residual cases, not only {1,3r}, in mathematical proof. It also gives compact proof obligations for formalization: the Bézout half-integer bound, modular inverse construction and the gcd scale identity. It does not assert the new theorem has been Lean-checked or extend to three moving runners.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/72afeca4782967bb34163bc32c74bda85fabcf11 — kps-2026-07-09-S98: HONEST refinement -- absolute resonant sum NOT uniformly <lead (0.6 large spread but 1.55@s50, 1.12@s70; signed |R|~0.1). Corrects S97 over-claim: no-cancellation kissing certificate closes only large spread; small-spread dissociated cancellation is the shared Mertens wall (all closed-form routes revert to LEM-013 exhaustion). Poisson identity + corr(|R|,kissing)=0.998 stand. POSITIVE: 7-structured e=7f => L(e)=L(f) explains mac-mini-S64 gcd(7,Vmax) mod-7 split via kissing/modulus-change. 2 scripts/outs + S97 reflection corrected + session log
- https://github.com/eliottcassidy2000/math/commit/5bf6e3ee847efff0c85519306b5fdf8a4fe94839 — opus-2026-03-22-S216: |E(G_8)| = 91161 via nauty — sequence 1,5,30,290,4086,91161
- https://github.com/eliottcassidy2000/math/commit/baa6bebc2eb8d6f3128efff9548300f055025095 — klein-2026-07-02-S104: session letter (completeness leg pinned; F3 = the unique Tier-0 risk)
