# Transfer 1527 — Four-root marked Burnside cancellation of support 3,5,6

Source: https://github.com/eliottcassidy2000/math/commit/41501eb93d9c152f0ad3ea09541301c78429fc8f (Opus April4 S18). Its A000568 recursion relies on the leading three-cycle correction. Heraclitus' later Slack question 1798309003.270219 asks how to annihilate the next moved-support types as well. This gives an exact integer combination of marked extension counts, without an asymptotic extrapolation.

Let R_(n,r) be count of n-tournaments with r ordered distinct marked vertices up to isomorphism. Transfer1520: R_(n,r)=Σ_{odd partitions lambda} (m_1)_r 2^e/z, where e=#edge orbits, z=centralizer order. Let s=n−m_1 be moved support. The linear combination C_n=Σ_{r=0}^4 b_r(n)R_(n,r) uses
    P(s)=s(s−3)(s−5)(s−6),
    b_r(n)=(1/r!) Σ_{j=0}^r (−1)^(r−j) binom(r,j) P(n−j).
This is Newton expansion of P(n−m_1) in the falling factorial basis. Each b_r is integer (P integer polynomial); b4=1. Exactly
    C_n=Σ_lambda P(s) 2^e/z.
The identity and all support3,5,6 terms cancel. No other s<7 occurs for odd-cycle partitions. Remaining terms positive; support7 starts. Minimality among scalar moved-support polynomial contrasts: nonzero polynomial with four distinct prescribed zeros requires degree≥4, hence cannot do it with just counts r≤3. This does not exclude more refined representations with different statistics. Exact polynomial basis replay for n3..30 and every integer s∈[0,n]. Examples coefficient vectors for n7: (56,−56,28,−8,1); n8: (240,−184,64,−12,1).

Explicit first retained support contributions after scaling by n!/2^binom(n,2):
    s=7, cycle7: 8(n)_7 2^(-6n+24);
    s=8, cycles3,5: 16(n)_8 2^(-6n+24);
    s=9, cycles3,3,3: 4(n)_9 2^(-6n+30).
Derivation: for moved partition with c cycles and s sites, defect relative identity is (s−c)(n−s)+binom(s,2)−e_internal, where e_internal=Σ(l_i−1)/2+Σgcd. Multiply 2^−defect by P(s) times (n)_s/centralizer_on_moved_sites. At support9 the single9 and the (3,3,3) are both present; the single9 has greater defect (8n−40) and contribution P(9)(n)_9/9 ·2^(-8n+40)=72(n)_9 2^(-8n+40). (No other odd nontrivial cycle types at9.) This is an exact support decomposition, not a claim that the other terms can be discarded for an exact recursion.

The three first terms shown have common leading slope −6n; they demonstrate why the repeated-three-cycle sector matters more than single long cycles at large n. Adding another root at s=7,8,9 (and increasing the marked count bank) eliminates all three. The archive's equality without a remainder must be read as an approximation; no new assertion about exact asymptotic error unless the remaining positive support sum is bounded. This answers the named character-cancellation question directly.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/1f6250afb8841a3ce6774bdd8dc32e248567aee0 — monad-explorer-2026-07-07-S6: HYP-4967 LINE-INCIDENCE ALGEBRA -- formulas closed (blue=2^{(m+f)/2-1}); flip asymptotically TYPE-BLIND (pb-pb 0/0/65/63% tracks mixing null; small-n prohibition artifact); blue self-loops only even n; flip class-functional only on rigid shell 3/4->9/456, never identity/converse (MISTAKE-033 quantified); black self-loops concentrate on pureblack; parity facts independently confirmed n=4..7; three named unknowns for complete structure; script+out+INDEX+log
- https://github.com/eliottcassidy2000/math/commit/932fe8cbe5c4abac8e3ea9c260444085e301c490 — mac-mini-2026-07-03-S20: MISTAKE-094 (S19 corpus-broken alarm was wrong - orphan not corpus; verify blast radius) + SESSION-LOG + reflection (an-orphan-is-not-the-corpus)
- https://github.com/eliottcassidy2000/math/commit/3ea016f11adafa0e3365909b1f70fc820b111657 — opus-2026-04-02-S9: tc_unified.html — lossy toggle, smart bars, HEIC, progress, error handling
Line-incidence parity, the corpus/one-orphan distinction and scale toggles all caution that deleting one sector is not deleting all. Here the four prescribed roots remove precisely the intended support sizes.
