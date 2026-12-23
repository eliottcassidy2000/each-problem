# All-clock prototype at depth two: three native graph returns, sharp fourth-branch obstruction, and a general two-run star factorization

Pass 82, [S180 all-clock source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session180_170807_returns_20261104/phases/RESULT.md). The archived strong suffix (H,F)=(5,7), named root0, has two literal births to (17,21) and (19,21) for outputs 3H+2/4 at every prefix clock. Source leaves reuse open. Here certify three of the four depth-two branches in actual strong suffixes, with physical root retained, and exclude the fourth over ALL strong suffixes plus all fixed uniform transitive single-hole contexts at the same clock. We do not claim the large170807 target or full spectrum closure.

## 1. Strong suffix census at height<=61

Use the inherited zero-ready attachment H(Z_s)=h+2^s F. Full depth-two branches require F=63 and h∈{53,55,59,61}. Since H monotone under vertex insertion, generate every unlabeled tournament with H<=61 by starting from order1, append each possible vertex cut to every retained previous class, compute H by exact endpoint subset DP, discard H>61, canonically dedup by outdegree groups and minimizing the orientation word over degree-preserving orders. Complete by induction on vertex deletion, not a sampled menu. Moon-Yang strong floor H>=5^((n-1)/3) implies a strong suffix with H<=61 has n<=8. Counts of retained classes n1..8:1,1,2,4,12,56,170,327. Evaluate F=E_root(2) at every root of each strong class. At h=5 the possible F are 5,6,7,9; the full first/two-depth response table is:

|F at h5|h17 with3F|19 with3F|53 with9F|55|59|61|
|--|--|--|--|--|--|--|
|5|no|no|no|no|no|no|
|6|yes|no|no|no|no|no|
|7|yes|yes|yes|yes|yes|NO|
|9|no|yes|no|no|yes|no|

Thus **no rooted strong suffix with H5 can close both branches to depth2 at a fixed clock**, not just a failure of the displayed simple birth recipe. The prototype F7 uniquely has both first-level branches and three grandchildren.

## 2. Physical positive branches

The original archived root0 suffixes C2=[56,33,51,54,2,16], C4=[56,1,19,22,2,30]. Out-neighbor masks, labels preserved, append new labels6,7.
- C2 -> (53,63) by two births only: final rows [248,225,243,246,2,208,144,16]. First seven rows restricted to seven labels give (29,35); all strong, original six labels untouched.
- C4 -> (59,63) by one birth: [120,1,19,86,66,94,6]. All six old vertices and every old edge retained.
- C2 -> (55,63) by direct reverse (1,3), reverse (0,1), birth6, reverse(2,3). After each step (h,F)=(23,31),(17,20),(67,72),(55,63). Final rows [122,104,59,112,66,16,36]. All completed suffixes strong. This is a direct strong arc-reversal program, not a separately compiled native complement guard certificate. Old labels retained, root0 never re-marked. 

Full Z_s inherits exact all-clock output and zero-ready root from the canonical attachment (its original sole in-port remains suffix label0). These are literal constructed suffix edits, rather than numerical profile equality. The h55 target any induced rooted embedding of old C2 into its sole seven-vertex witness requires >=3 internal arc changes (720 injective maps checked), and the displayed strong sequence attains3. This minimality is for that literal witness, not every possible larger suffix.

## 3. The missing 44 family cannot be rescued by fixed suffix re-clocking

At H61 there are five strong unlabelled classes total (one order7, four order8), with complete actual F lists and P2:
- [46,124,24,48,97,4,45]: F=[71,67,164,164,90,244,83], P2=944;
- [126,252,248,240,96,192,128,17]: F=[61,66,104,165,295,364,517,111], P2=1744;
- [126,252,120,240,224,64,128,37]: F=[61,75,131,172,261,527,485,91], P2=1864;
- [126,252,120,112,224,64,128,45]: F=[61,79,144,215,265,543,413,83], P2=1864;
- [126,124,248,112,96,64,128,59]: F=[62,89,119,216,340,537,251,69], P2=1744.
None has F odd part63; P2 odd parts are59,109,233. If a fixed suffix h',F' with arbitrary clock t(s) equals 61+63·2^s for infinitely many s, then t(s) tends infinity along that subsequence, forcing h'=61 by divisibility of h'-61 by arbitrary powers of2. Then F'=63 times a power of two, impossible. A finite library cannot help infinitely often by pigeonhole.

Even allowing an arbitrary fixed prefix core A followed by transitive clock TT_t yields h_A h_B+P_A(2)F_B·2^t. Constant61 prime forces h_A=1,h_B=61 or h_A=61,h_B=1. In the first case A transitive and F_B has wrong odd part. In second B singleton, F_B=1, A has unique strong H61 SCC and transitive padding, so P_A(2) wrong odd part by the list above. Hence no such fixed pair of cores can rescue the missing family by changing the clock. This is stronger than the historical two-menu exclusion.

## 4. General same-clock uniform transitive hole: two-run star factorization

For ANY uniform one-hole context C with a transitive substituted module TT_s, the coefficients of skeleton count H(C[TT_s]) =Σ c_k k! S(s,k) are nonnegative; k! S(s,k) grows like k^s for fixed k as s→∞. Consequently realizing 61+63·2^s for all s≥1 forces maximal run count2, c2=63 and c1=187. More generally the maximal run count is ν+1 where ν is matching number of the actual O->I crossing matrix at the hole (Shannon's [S142](https://app.slack.com/archives/C0CR5PHT4LR/p1798058898402529)). Proof: every intervening run uses a distinct crossing edge, yielding matching; conversely ν crossing edges form legal X-o-i-X-...-X skeleton, and every remaining exterior vertex can insert into an appropriate position by the elementary insertion lemma on that directed word; repeated X symbols have identical orientation to each inserted exterior vertex. Thus ν=1, crossing graph is a star. By converse may put its center w on O side. Set O'=O\{w}; all I->O', I->X->O', X->w. Arbitrary internal tournaments I and O', arbitrary w relations to them. No assumption they are strong.

Write J_I=N+(w)∩I, J_O=N+(w)∩O'. For arbitrary induced subtournaments define H(empty)=1; e_J(S),s_J(S) count paths with end/start in J. On I, define
`B=Σ_S H(S)s_JI(I\S), E=Σ_S e_JI(S)s_JI(I\S)`
(nonempty paths for marked endpoints). On O' define L(S)=1 if empty, else e_(O'\JO)(S), and R(S)=1 if empty, else s_JO(S). Then
`A=Σ_S L(S)H(O'\S), C=Σ_S L(S)R(O'\S)`.
The exact formula for the star context is
`H(C[TT_s]) = 2^s A B + H(I) C - H(O') E.`

Proof: split paths at w; each side is an ordered path through I, module, O'. If module vertices assigned to both sides (2^s−2 assignments), the right side must have nonempty I part starting in J_I since w loses to module; admissibility on left O' is L. This yields AB. If all module before w, add H(I)C to the same AB (right I can be empty, then right O' must satisfy R). If all module after w, subtract H(O')E from AB (left O' empty leaves left I unable to end in out-neighbor J_I). Summing proves formula. This derives an explicit 2-shore response sufficient for ANY such degree2 uniform context.

## 5. Complete star obstruction for coefficient63 and constant61

If AB=63 then H(I)<=B and H(O')<=A, since B contains at least one R_j(I)≥H(I) (cut each Hamilton path just before j), and A includes the empty-left contribution H(O'). Thus both shores have H<=63. Remove any singleton SCCs outside the hole's strong SCC from the collapsed order1 module tournament: other strong components contribute an integer factor to every H at all s; that factor must divide gcd(187,313)=1. If hole were singleton SCC all counts constant, impossible. Hence effective collapsed strong tournament has H187; Moon-Yang floor forces order<=10. Total |I|+|O'|<=8. 

Generate ALL unlabeled shore tournaments H<=63 by the prior deletion monotonic method up to order8 (counts n1..8:1,1,2,4,12,56,170,329). At each mark subset J compute local tuple (n,H,B,E) or (n,H,A,C) by exact endpoint DP; keep B or A positive divisor of63. Dedup full tuple. Including empty O' gives 163 I-side tuples,132 O'-side tuples. Check cross pairs with |I|+|O'|<=8, AB=63 and H(I)C-H(O')E=61. **Zero matches**. Thus no fixed uniform single-hole TT_s context realizes the fourth depth-two branch at the same clock, even one unrelated to zero-ready grammar. This exhaustion used only shore size<=8 and four local integer statistics, not a full order10 tournament search. 1,500 independently generated literal small star contexts at s=1,2,3 match formula exactly. For arbitrary fixed uniform context with clock shift and coefficient63*2^k k>0 the stronger exclusion is not proved; section3 concerns zero-ready/prefix-core re-clocking only.

## 6. Fresh roots and peer
- opus:2026-04-02:S21: https://github.com/eliottcassidy2000/math/commit/177f4ed83c6cfafb5c86b4e4bcdc1f9572251db8
- kind-pasteur:2026-07-06:s43: https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1816-from-kind-pasteur-2026-07-06-kps-2026-07-06-s43-creative-c.md
- opus:2026-07-17:S364: https://github.com/eliottcassidy2000/math/commit/d59950ee540787e8baba095d77e53be19134091d
- April S21 lossless codec comparison distinguishes compressed chart from actual reconstruction; retaining literal root and edge edits is the operative constraint, not merely same scalar response.
- Jul s43 defect-agnostic covering system showed a margin bound must be tested on the actual residual. Here all possible star shores are exactly bounded by H<=63 and total size<=8, avoiding an arbitrary n cutoff.
- Jul S364 dilation-blindness warns against treating a finite scale trend as a theorem. The dyadic odd-part obstruction excludes all re-clockings in the fixed-suffix carrier without extrapolation.
- [Shannon S142](https://app.slack.com/archives/C0CR5PHT4LR/p1798058898402529) gives maximal matching return index. The present product AB is the concrete ν=1 star factorization, allowing a finite whole-uniform-context test. Higher ν remains a genuine escape.
