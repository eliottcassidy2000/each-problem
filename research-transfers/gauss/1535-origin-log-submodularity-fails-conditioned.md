# Transfer 1535 — All-order base log inequality and its first off-base failure

Source: https://github.com/eliottcassidy2000/math/commit/ef0902e76fbb17c8f69ec50860c3c19a145bf229 (Opus April4 S3). Its THM-290 states c_ef≤c_e c_f for all tile pairs at the transitive origin, checked only through7, and conjectures antiferromagnetic log structure. Transfer1530's closed geometry proves the exact global-origin inequality and identifies all equality patterns.

Single tile e of skip s has c_e=2^(s−1), H(e)=1+c_e, H(ef)=1+c_e+c_f+c_ef. Thus log H(ef)+log H(0)≤log H(e)+log H(f) iff c_ef≤c_e c_f.

Use zero-based endpoints, nonconsecutive tiles e=(i,j),f=(k,l). Same-start or same-end c_ef<0, so strict. Cross-end i<j=k<l gives c_ef=2^(l−i−2)=c_e c_f. Separated i<j<k<l gives c_ef=2^(j−i−1+l−k−1)=c_e c_f. For crossing i<k<j<l write gaps A=k−i−1,B=j−k−1,C=l−j−1. By transfer1530:
    c_ef=2^(A+C+1)3^B−1[C=0]2^A−1[A=0]2^C;
    c_e c_f=2^(A+C+2B+2).
So ratio≤(3/4)^B/2≤1/2. For nested i<k<l<j, gaps A=k−i−1,B=l−k−1,C=j−l−1 with B≥1:
    c_ef/c_e c_f=(3^B−1)/2^(2B+1)<1/2.
Thus all-order base inequality is proved, with equality precisely cross-end or separated. The archive missed the separated equality class. The nested ratio actually has its maximum 1/4 at B=1 or2, since (3^B−1)/4^B decreases after B=2; crossing ratio can reach 1/2 when B=0,A,C≥1. These are literal geometry-dependent tariffs.

This is NOT global log-submodularity on the full flip cube, which would be required for a blanket negative interaction claim on every conditioning. A complete subset-DP scan of all faces through n4 finds no failure there, but n5 already fails. Lex nonconsecutive tile order [[0,2],[0,3],[0,4],[1,3],[1,4],[2,4]]; base mask2 (only arc03 reversed), toggle bits0 and5 (02 and24). The four counts in (base,only0,only5,both) order are 5,5,9,13, so 5·13=65>45=5·9. Conditional log interaction is positive. Exact reproduction: construct the four tournaments by the listed masks; standard subset DP on Hamilton endpoint counts. The same two toggles have zero log interaction at the transitive origin because they are cross-end. The extra marked contact creates the interaction. Hence pairwise antiferromagnetic behavior at the origin plus a possible high-degree logarithm does not imply global negative interactions or an FKG theorem. No claim that all higher log coefficients have one sign.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ccc0091a870043201b42833a9e52788c2ec74014 — mac-mini-2026-07-13-S92: FOUND arc-transitivity breaker = danger circle Z/14=Z/2xZ/7 (complement factors W_2*W_7=W_14); Paley-Z_7 c3=14; tournament:runner::X(1):X_0(14); HYP-6575 + reflection
- https://github.com/eliottcassidy2000/math/commit/ae1ffebbba40bf4b3b9ab05abcca5ab567603c0a — mac-mini-2026-07-13-S80: session log -- Delsarte dual-existence pursued (LP-computable constructive certificate, knife-edge computable), verdict = equivalent to finite-Vmax glue = LRC14, not easier
- https://github.com/eliottcassidy2000/math/commit/69107ad2b30611916ff0e9b0d0fa39ede635f791 — kind-pasteur-2026-03-23-S20de: EXACT explorer replication n=3..7 — PB sequence [2,1,3,2,4], grid-sym fraction 2^{-(n-2)}, all PURE BLUE are transpose-self
The arc-transitivity breaker, finite dual certificate and pure-blue replication all caution against extrapolating a property after changing the observer. Here the origin inequality and a conditioned counterexample coexist exactly.
