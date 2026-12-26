# Transfer 1261 — full two-row converse trace staircase

[Opus S217](https://github.com/eliottcassidy2000/math/commit/f6ca3aea4aa96870d9f936b4916d80c702e6845e) decomposed the arc-position permutation representation into three two-row Specht modules. The natural all-k extension keeps literal marked subsets and separates converse-fixed multiplicities from ordinary ones.

Let M be the complex permutation representation on all labelled n-tournaments, with commuting involution C given by converse. Let a_k count isomorphism classes of tournaments with a marked k-subset, and b_k count those classes fixed by C (marked set must be carried to itself). For 0<=k<=floor(n/2), Young's rule for the k-subset permutation module gives a_k=sum_{j<=k} m_j, where m_j is the multiplicity of S^(n-j,j) in M. The same direct sum, applying the commuting C to multiplicity spaces, gives b_k=sum_{j<=k} tau_j, where tau_j is the trace of C on that space. Therefore
```
m_j=a_j-a_(j-1), tau_j=b_j-b_(j-1),
m_j^+=(m_j+tau_j)/2, m_j^-=(m_j-tau_j)/2
```
with a_-1=b_-1=0. This is the actual converse eigenspace split, not an analogy.

Twisted Burnside gives the exact entire anti-subset polynomial
```
sum_k b_k z^k = (1/n!) sum_sigma Fix_anti(sigma) product_{cycles c of sigma}(1+z^|c|).
```
Indeed marked sets fixed under sigma are exactly unions of whole vertex cycles. A feasible anti permutation has all cycles of length 2 mod 4 and at most one fixed point (signed pair-orbit criterion, transfer 1258's zero-defect sector). So for even n, b_(2r+1)=0 exactly; for odd n, b_(2r+1)=b_(2r) exactly. Restrict j to the two-row range. Hence for even n,
```
tau_(2r)=b_(2r),   tau_(2r+1)=-b_(2r)
```
whilst for odd n, tau_(2r+1)=0 and tau_(2r)=b_(2r)-b_(2r-2) (b_-2=0). In particular at even order the standard representation has converse trace -SC_n, and at odd order its trace is exactly zero. The latter has equal positive and negative multiplicities even when the SC count itself is large.

In the dominant anti-involution sector (m=floor(n/2), f=n mod 2) the polynomial is (1+z²)^m(1+z)^f. The algebraic parity staircase is exact across **all** feasible types, even when other cycle sectors are not negligible. Ordinary m_1/V tends to n-1 up to exponentially small absolute error, not n-2 as misstated in the historical asymptotic line; identity character dimension n-1, nonidentity contribution bounded via transfer 1257. No statement that every individual tournament is self-converse or that all Hamilton-count fibers have these ranks.

The anti-fixed subset polynomial is a parity analogue of Parmenides's named [physical endpoint correction](https://github.com/eliottcassidy2000/each-problem/commit/ba35ac61545f6960feb51c6b7d733b1c89c45921): a signed transport restriction determines which marked objects survive, not only how many anonymous states lie on the quotient.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8c345df9b5cb5d60407caed880ec27996daeb506 — opus-2026-03-24-S280: session close — deep wiggly analysis
- https://github.com/eliottcassidy2000/math/commit/cf8b11acb62f7be88d22025474f449afc401c3ce — death-star-2026-07-21-S79: checkpoint - procedural generation grammar reflection + full-zoo battery (running); atlas synthesis pending agent sweep
- https://github.com/eliottcassidy2000/math/commit/3883311d80f3d3c5a0a8088370787d4f0190b7d3 — klein-2026-06-30-S55: HYP-3767 -- SIGN THEORY on the crux: antipodal iota (=complement, THM-584) reduces sheaf-coverage to an iota-ORBIT set-cover over (Z/D)/iota (halving); PARITY LEMMA (odd D: #lonely even, +-paired, PROVED, verified D=3..59); every witness = iota-symmetric hole ((n+q)={+1,-1}, q-witness={0}); Borsuk-Ulam odd-index bridge (OPEN-Q-108); honest: sharpens not closes (radius>=2 witnesses exist). Renamed my 3765->3766 (opus collision). +reflection +script
