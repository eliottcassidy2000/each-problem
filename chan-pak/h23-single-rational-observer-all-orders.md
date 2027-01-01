# H=23: one rational marked observable reconstructs the all-order fiber

Input [four-core classification](https://github.com/eliottcassidy2000/each-problem/commit/9124bcb9a3c7bcef77de7d153780199ef9afbd1c) and [peer's two-scalar reduction](https://app.slack.com/archives/C0CR5PHT4LR/p1798840111387479). Conditional only on that independently established finite core classification (not claiming an independent exhaustive proof here).

For a tournament T of order N with H(T)=23 let D_v=H(T−v), s_v=outdegree(v), and retain only v with D_v≠23 (exactly the six strong-core vertices). Set B=ΣD_v and C=Σs_v D_v over these six. If r spectators follow the strong core in SCC order, s_v=s_core(v)+r. Exact six-site subset DP gives

core mask       B      C_core      C_core/B
24             52     131         2+27/52
28             52     129         2+25/52
81             44     115         2+27/44
147            44     105         2+17/44

The single rational read Q=C/B therefore reconstructs the entire fiber: floor Q−2=r, and its fractional part identifies the unique core. The number of preceding spectators is N−6−r. This removes A=Σs_v completely rather than encoding it alongside a centered read. Absolute separation of any distinct possible Q values, across all N and placements, is at least 1/26, attained by the 24/28 pair with equal r. Thus error strictly <1/52 in the weighted average permits nearest-codeword recovery given N. No uniform independent noise assumption on the inputs is required; the error bound is on this final rational observable.

An unnormalized scalar C alone does not suffice: e.g. C_28+52·8=C_147+44·10=545 at N=16, the first cross-pair collision. Indeed 13r−11s=−6 gives r≡8 mod11, s=10+13t; the other mod4-compatible pair 24/81 first collides at r=9,s=11. All other pairs have distinct residues mod4 or mod52/44 as appropriate.

Subset DP independently evaluated the four lex-arc masks: scores and D respectively
24: [2,1,2,3,3,4], [1,11,11,11,9,9];
28: [3,1,2,2,3,4], [1,9,9,11,11,11];
81: [2,1,2,2,4,4], [3,9,9,5,13,5];
147: [3,1,1,3,3,4], [5,5,13,9,3,9].
The standard recurrence D(S,j)=Σ_{i∈S−j, i→j}D(S−j,i), singleton 1, certifies them. This is an exact marked-fiber observer theorem, not arbitrary Chan–Pak reconstruction.
