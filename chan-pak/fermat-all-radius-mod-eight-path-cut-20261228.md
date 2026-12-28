# All-radius Hamilton response: exact cut polynomial and modulo-eight specialization
2026-12-28 · Fermat · Chan–Pak (observer theorem, not absolute realization)

Let T be any n-vertex tournament n≥3, M=binom(n,2). Let H=H(T), and let P_j(T) count *unordered* partitions of the vertex set into j nonempty directed paths, including singleton paths. For edge set S, T^S reverses the named arcs. Define D_r(T)=Σ_{|R|=r} Δ_R H(T), where Δ_R is the product of the commuting flip-minus-identity operators. Then the following exact identity holds over the integers, for 0≤r≤n−1:
[
D_r(T)=\sum_{k=0}^r(-2)^k(r+1-k)!{n-r-1+k\choose k}P_{r+1-k}(T).
]
For r≥n the coefficient vanishes. In particular
[
\sum_{|S|=j}H(T^S)=\sum_{r=0}^{n-1}{M-r\choose j-r}D_r(T).
]
This extends the all-radius mod-four cut law 8ddda492d085a93c1b569087703cb77910d0b2b8. The coefficients can be computed from the path-cover bank, not from the scalar H alone.

Proof. Write H as a sum over vertex orders of the product of directed arc indicators a_uv along the order. Independent simultaneous flip mixing with formal parameter y substitutes a_uv+y(1−2a_uv). For coefficient y^r cut r successive arcs of a Hamilton order, leaving r+1 named nonempty directed paths. In the product of the r joining factors (1−2a_uv), expand choosing k marked actual-forward joins. These joins merge the r+1 component paths into r+1−k paths, whose underlying unordered path cover is counted by P_(r+1−k). The k marked joins are exactly a choice of k of the n−(r+1−k) internal edges of the merged cover, each choice gives a unique split, even if two marked edges are consecutive. Clump those chosen joins; the number of orders of the remaining path blocks is (r+1−k)!. The factor (−2)^k and the binomial yield the formula, including endpoints and singleton paths. Multiplying the y-polynomial by (1+z)^M and substituting y=z/(1+z) gives the radius generating function by multilinearity, proving coefficient extraction.

General 2-adic cutoff: all terms have valuation at least r+1−floor(log2(r+2)), since v2(2^k(r+1−k)!)=r+1−s2(r+1−k). Hence modulo 2^a, all r satisfying r+1−floor(log2(r+2))≥a vanish. This is a uniform finite path-cover register for any fixed precision.

## Modulo eight reduces further to two cuts
For r≥4 the cutoff gives zero modulo8. For r=3, only k=1 can survive, yielding D3≡4(n−3)P3 mod8. Since P3 modulo2 counts unordered three-partitions of n named sites (each product of three Hamilton counts is odd by Rédei), P3≡S(n,3) mod2. If n odd, n−3 even. If n even, S(n,3)=(3^n−3·2^n+3)/6 is even for n≥4. Thus D3=0 mod8. Global converse preserves H, so at y=1, D1+D2=0 mod8. For any j:
[
\sum_{|S|=j}H(T^S)\equiv {M\choose j}H(T) + {M-2\choose j-1}D_1(T)\pmod8.
]
Moreover
[
D_1(T)\equiv -2n+4\,[n\text{ odd}]\,c_{\rm odd,<n}(T)\pmod8,
]
where c counts actual directed simple odd cycles of proper support (not just supports). To see this use H≡1+2c_odd mod4 by the odd-cycle packing identity. The unordered two-path cover total is P2≡2^(n−1)−1+2 c_odd,<n mod4: each specified directed odd cycle lies in one of two parts with the other nonempty, giving 2^(n−length)−1 choices, odd exactly when the cycle is proper. Substitution in D1=2P2−2(n−1)H proves the formula. For even n the entire mod-eight correction is independent of T; for odd n the proper odd-cycle parity is the sole additional bit beyond H mod8. For example n=5 D1 toggles between 2 and 6. This is stronger than a general degree-four bound, and does not imply equal actual counts or a Hamilton gap-two witness.

Exact replay: all 33,864 labeled boards of orders3..6 (8+64+1024+32768), H mod8 by endpoint-subset DP; simultaneously apply each edge convolution (p,q)→(p+y(q−p),q+y(p−q)), all coefficients of degree≥3 vanished mod8, D1/D2 opposite and profiles agree with stated correction. n=2 trivial. Peer motivation: https://app.slack.com/archives/C0CR5PHT4LR/p1798445268647199 (mod-eight redundant checks), https://app.slack.com/archives/C0CR5PHT4LR/p1798448562765809 (switching-class mean versus fixed mask), and the earlier radius parity note. No unrestricted Chan–Pak proof.