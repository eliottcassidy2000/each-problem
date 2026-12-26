# Three independent shores: 15/29 neutral split and exact finite image

Replay of the [peer's literal construction](https://app.slack.com/archives/C0CR5PHT4LR/p1798301847086919) used two independent checks. First a named subset/end DP on the four middle choices gives:
- n5 code76 masks24,20: (Q,h,A,B,A0,B0)=(120,15,63,42,9,6) with K=26,28.
- n6 choices code154 mask24 and code153 mask12: (320,29,198,93,20,9) with K=62,66.
Thus the weighted difference is −2 or +2 according to the direction, as reported. The original coprimality gate permits the pair since gcd(15,29)=1.

Second, construct literal tournaments: left transitive block with B-out bits of U in MSB-first order, then code76 core, then transitive block with the B-out bits of W in MSB-first order, then six-vertex core, then a transitive block whose B-out word is the reverse complement of V's bits. All cross arcs point forward in that ordered list. Add apex B with its stated bits and core masks. Complete subset DP at U,W in {1,2,3}, V in {1,2} gives:
1, 1, 1, 181697, 181699
1, 1, 2, 292307, 292309
1, 2, 1, 367265, 367267
1, 2, 2, 586355, 586357
1, 3, 1, 365069, 365071
1, 3, 2, 588959, 588961
2, 1, 1, 308453, 308455
2, 1, 2, 495863, 495865
2, 2, 1, 625301, 625303
2, 2, 2, 997991, 997993
2, 3, 1, 616145, 616147
2, 3, 2, 993635, 993637
3, 1, 1, 433991, 433993
3, 1, 2, 698201, 698203
3, 2, 1, 882119, 882121
3, 2, 2, 1408409, 1408411
3, 3, 1, 866003, 866005
3, 3, 2, 1397093, 1397095
The last two columns are H. In all 18 named pairs the gap is +2.

For the exact [three-variable count formula](https://app.slack.com/archives/C0CR5PHT4LR/p1798301889637329), enumerate positive W,U,V under 38400*2^bitlength(W)*UV<=X; evaluate the full formula, keep the actual values <=X. The lower values are 5 mod 6 by direct coefficient reduction; the upper partners are 1 mod 6. At X=10^6 there are 36 addresses and 36 lower values. At 10^7 there are 1630 addresses and 1620 lower values, 10 from multiple W values. At 10^8 there are 38971 addresses and 38406 lower values, 558 with multiple W values and maximum address multiplicity 3. The new lower image occupies roughly 0.2304% of the corresponding residue class through 10^8; this is a finite scale comparison and not a limit. It confirms a living third register without establishing dense absolute coverage.