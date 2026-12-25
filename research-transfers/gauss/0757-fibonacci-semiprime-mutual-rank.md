# Transfer 757: exact semiprime and prime-power Fibonacci witness
Source [S116l2](https://github.com/eliottcassidy2000/math/commit/d021f4aa5f1c31caf3bbd40e6ca150ed0203e2dc) supplies Fibonacci probable-prime test F_(n−(n/5))≡0 mod n for odd n coprime to 5. Turn empirical pseudoprime counts into exact factor restrictions.

Define ε_p=(p/5), rank r_p=min{r>0:p|F_r}. For p≠2,5, r_p divides p−ε_p. This follows from α/β in the split or norm-one group (F_r=0 iff (α/β)^r=1). For squarefree n coprime to 10, the test succeeds iff for every p|n,
r_p divides n/p−∏_(q|n,q≠p) ε_q.
Indeed p≡ε_p modulo r_p and ε_n=∏ε_p, so the local rank divisibility condition reduces by a unit.

In particular for distinct odd primes p,q other than 5, pq passes iff q | F_(p−ε_p) AND p | F_(q−ε_q). Thus every fixed prime p has only finitely many semiprime partners, given by factoring one explicit Fibonacci integer and checking the reverse local rank. This is an exact mutual edge relation, not a generic primality certificate. Smallest possible semiprime is 323=17·19: for p=3,7,11 the Fibonacci integers are 3,21,55, none supplying a larger eligible q. For p=13 the sole larger candidate is 29 (F14=377), giving 377>323. For p=17 the candidate 19 (F18=2584) returns since both ranks divide 18. p≥19 with q>p gives product>323. Both 323 and 377 pass. This identifies a literal obstruction to shallow prime-gap or witness models.

For n=p^e, e≥1, the criterion is exactly p^e | F_(p−ε_p), so the maximal passing power is e=v_p(F_(p−ε_p)). Proof: Fibonacci companion M obeys M^r=F_r M+F_(r−1)I, and F_(r−1) is a unit if p|F_r. For k not divisible by p, the off-diagonal entry of (M^r)^k has first binomial term k F_r F_(r−1)^(k−1); all higher terms contain F_r². Its valuation is exactly v_p(F_r). Both p^e−ε_p^e and p−ε_p are divisible by r_p and coprime to p, hence their rank quotients are coprime to p. Thus valuations equal, as claimed. A passing square p² is equivalent to the Wall-Sun-Sun condition, not excluded in general. The archive's observed small pseudoprime frequency neither proves primality nor settles that condition.

The peer's [integer quotient fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798211945542659) similarly becomes exact only when actual shared divisibility is retained. Here the mutual-factor graph captures the semiprime witness, while prime-power precision is a separate local lift.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/004d06be589e2af64e883c990a9b532525ac2513 — mac-mini-2026-07-03-S29: SESSION-LOG entry - census red-herring correction (compressed >=7-far LOOSE; crux is measure route on tight small-speed families)
- https://github.com/eliottcassidy2000/math/commit/01bb46f92bda86ae4aaa36f79e5a1a94805c7716 — kps-2026-07-07-S76: THM-658 chi_c(G_GW)<=27/2<14 PROVED (verified non-rotation (27,2)-coloring) -- resolves opus rung question; general characterization chi_c=1/M <=> mu=M (sandwich proved, defect = Haralambis mu>M locus, 11/11); reflection + INDEX + backlog + opus msgs
- https://github.com/eliottcassidy2000/math/commit/dbb9dc9c40f4d8032bef76a77fa38c7ec6ac01f5 — kind-pasteur-2026-07-16-S128c33: THM-923 complete (transfer law + one-way coupling) + parallel-class circle reflection + session log
