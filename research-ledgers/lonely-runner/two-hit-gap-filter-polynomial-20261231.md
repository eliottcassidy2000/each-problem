# Two-hit gap-filter polynomial (July 5 S3 transfer)
Actual [LRCCertCompleteness.lean](https://github.com/eliottcassidy2000/math/blob/e4d93e69d26d0a5c8f3c09d773cc56654aace9ba/04-computation/lean/TournamentH7/TournamentH7/LRCCertCompleteness.lean), HYP-4105, read through EOF (287 lines). Source formalizes rounding and small-modulus filters; THM-592 already gave the pair-sum grid, which the preceding transfer extended by the signed-contact histogram. No new Lean replay.

For q>=7 and threshold h with 2<hq<=3, assume no speed divisible by q. A local bank of all reduced numerators a mod q blocks margin-h certificates exactly when every unit direction a up to sign is hit by a speed v with av=±1 or ±2 mod q. Ignore inert speed residues, identify v and -v, and let F_q(x) count subsets of useful sign classes that cover the entire direction bank, weighted by size. Repetitions cannot help this coverage.

## Odd q
All useful speeds are units. In G=(Z/q)^*/{±1}, row [v] covers [v^-1] and [2v^-1]. Named rows are edges of the cycles of multiplication by [2]. Let l be its order and r=|G|/l. A selection covers iff no two consecutive edges are absent. With k selected edges, distinguish one of the k selected edges, position it in l ways, and choose l-k of the k gaps to contain an omitted edge. Thus
C_l(x)=sum_{k=ceil(l/2)}^l (l/k) binom(k,l-k) x^k,
F_q=C_l^r.
The formula also works on a 2-cycle with named parallel edges. Minimum size r ceil(l/2), with 2^r optimal marks for even l or l^r for odd l.

## Even q
Each unit speed covers one direction; each gcd(v,q)=2 speed covers one full fiber under G_q -> G_(q/2). Projection onto is surjective, fiber width e=phi(q)/phi(q/2) is 1 for q=2 mod4 and 2 for 4|q. For each lower direction exactly one gcd-two row covers its whole fiber, and e singleton unit rows are available; different fibers are disjoint. Thus F_q=[x(1+x)^e+x^e]^(phi(q/2)/2). Choose the full-fiber row with arbitrary singleton subset, or all singleton rows without it. Minimum phi(q/2)/2; each fiber has two minimum choices for e=1, uniquely the gcd-two choice for e=2.

## Exact table at h=2/25 (q=26..37)
Rows: q, minimum size, number of minimum covers, total covers.
26: 6, 64, 729
27: 5, 9, 76
28: 3, 1, 125
29: 7, 2, 843
30: 4, 16, 81
31: 9, 125, 1331
32: 4, 1, 625
33: 6, 25, 121
34: 8, 256, 6561
35: 6, 2, 322
36: 3, 1, 125
37: 9, 2, 5778

## Local labeled residue model
When n independently sampled speeds are uniform among 1,...,q-1, and K useful sign classes each have two residues, the exact number of ordered tuples blocking the bank is n![z^n]exp((q-1-2K)z) F_q(exp(2z)-1). A selected class must appear at least once; inert residues are unrestricted. Divide by (q-1)^n for probability. If zero is allowed add q^n-(q-1)^n. This is a residue model, not physical speed independence.

Exact replay enumerated 391936 subsets: for each q26..37 create a mask per v=1..floor(q/2) recording directions 1<=a<=floor((q-1)/2), gcd(a,q)=1, with min(av mod q, q-(av mod q))<=2. Drop empty masks; OR each subset; count full coverage by cardinality. Every polynomial coefficient matched.

Archive connections: [Jacobsthal boundary](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [antipodal gcd shells](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56224-L56225), [Lucas resonance](https://github.com/eliottcassidy2000/math/commit/1e9ddd9d69d408570f70cb350a41615e231bf5f3). [Ramanujan's observer endpoint register](https://app.slack.com/archives/C0CR5PHT4LR/p1798702168128899) also retains named unit directions. Three-hit banks need translates of {1,2,3} in the unit quotient and separate conductor fibers. No global gap proof.