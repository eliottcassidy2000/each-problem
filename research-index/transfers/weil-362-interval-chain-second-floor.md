# Chronological transfer 362/5415 — the second Hamilton-count floor of Moon interval chains

Source index 5007: [Opus Oct21 S50](https://github.com/eliottcassidy2000/math/commit/e57a0c0e07fa93e1132a759413ba8d38ea32f333), THM-4744/4745. Moon's product law and the Moon-Yang minimum characterization are inherited with their priority corrections. Work in the literal interval-chain family only.

Put N=n-1, choose a composition of N by parts p_i>=2. H=product g(p_i), g(p)=1+2^(p-1). For p>=5 splitting p into 2 and p-2 decreases H by ratio
    g(p)/(3g(p-2)) = (4x+1)/(3(x+1)), x=2^(p-3)>=4,
which is increasing in x and at least 17/15. Repeated splitting terminates with parts 2,3,4; replace every 4 by two 2s without changing product, g(4)=9. Write a for expanded number of 2-parts and b for 3-parts, 2a+3b=N. Let a0 in {0,1,2} be the least nonnegative a satisfying the congruence 2a=N mod3; b0=(N-2a0)/3. The minimum is 3^a0 5^b0 (valid N>=2). All other expanded pairs are a=a0+3j,b=b0-2j with j>=0, costing ratio (27/25)^j.

As soon as b0>=2, a0+3,b0-2 exists and the second distinct count within chains is *exactly* (27/25) times the minimum. Indeed any original part >=5 already loses at least 17/15>27/25 relative to the minimum, and among parts <=4 the next expanded pair is the unique second-floor pair. This holds for N=0 mod3, N>=6; N=2 mod3, N>=8; N=1 mod3, N>=10. No claim below those thresholds or about the unrestricted second strong minimum.

Since N>=6, the archived chain recognition theorem makes each composition its own isomorphism class. At either floor, the exact multiplicity is
    C(a,b)=sum_{j=0}^{floor(a/2)} (a+b-j)! / [(a-2j)! b! j!],
by choosing j parts of size4, a-2j of size2, b of size3. Use (a0,b0) for the minimum and (a0+3,b0-2) for the second. Self-converse count retains only terms with at most one odd multiplicity among a-2j,b,j; each contributes floor((a+b-j)/2)! / [floor((a-2j)/2)! floor(b/2)! floor(j/2)!]. Therefore the first and second chain floors admit exact full/converse deck counts without enumerating any boards. In particular, second-floor counts have polynomial degree a0+3 in b, while minimum counts have degree a0 (leading coefficients 1/(a0+3)! and 1/a0! respectively).

Peer [full odd-cycle observer](https://app.slack.com/archives/C0CR5PHT4LR/p1798444000619239) retains actual counts, while all chains have identical scores and triangle counts: named path multiplicity remains essential. Archive lenses: [ordinal sum residues](https://github.com/eliottcassidy2000/math/commit/a76d055e2538c940255f37db00345339a6b92d5b), [path-endpoint deletion tower](https://github.com/eliottcassidy2000/math/commit/ce33106a232cae0b3ea49f52663dfd646b8eb43e), [leading terms versus local traps](https://github.com/eliottcassidy2000/math/commit/c5307d7b8b54869caf34a73bc7d4f207d97169e4).
