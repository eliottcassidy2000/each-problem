# HN §11 parity: exact Möbius ladder and first mixed-parity shell
2027-01-01. Complete personal reading §11 pp57–64, extracted lines 2886–3268, hash-verified [PDF](https://github.com/openai/math/blob/main/preprints/The-chromatic-number-of-the-Euclidean-plane-is-seven-December-9-2026/paper.pdf); visually inspected actual Figure 7 p60, and final computation-count row. No SAT replay.

Source docket: blocker persistence at shared colors via open arc; multiplicity-four matching and nonempty existence test; fivefold failure allows only path or triangle+edge blocker supergraphs. Lemma 11.3 forces ≥2 missing-color F letters in each six-word, constrains opposite-F D positions; Case X compares maximal pattern interval to its shifted version, with a third inserted phase when sampled position differs; negative SAT excludes both opposite occurrences. Case U: 2/3 appearances with no adjacent/opposite positions imply parity. Isolated flips have firm parity on both sides; perfect flip set permits a relatively open piece on which word banks, rim palettes, interface graphs, blocker graphs are constant and mate flips exist. Lex normalization sorts marked columns. Fixed anchor and moving phase test use support, storm, mate recurrence, bridge and zoom goals; monadic slots preserve common fixed data but not physical equality of all auxiliary witnesses. Exact source table [2,0,3,8,0] is a reported result, not rerun.

## Generalized cyclic mark constraint
For m≥2 let G_m on 2m sites be the cycle with its antipodal chords (Möbius ladder). A subset of F marks is legal iff independent in G_m. This is the actual *combinatorial* missing-color mask constraint from the source at m=3, not a general physical higher-color theorem.

**Theorem.** For odd m≥3, every legal mark set of size m or m−1 lies entirely in one parity class. There are exactly two size-m sets and 2m size-(m−1) sets. At m−2, exactly m(m−3) sets use both parities. Thus m=3 is exceptional (every nonempty legal set is one parity), and starting at m=5 there is a sharp mixed-parity shell only two marks below full occupancy.

Proof/counting. Group antipodal pairs {i,i+m}, i=0,…,m−1, into columns with states 0 (empty), A (first site), B (opposite site). In neighboring columns forbid AA and BB; at the cyclic seam swap A,B. Mark one selection with weight t. The exact independence polynomial is
    I_m(t)=tr(M(t)^m P),
    M=[[1,t,t],[1,0,t],[1,t,0]],
where P exchanges A and B. M commutes with P; on the antisymmetric line M has eigenvalue −t and P=−1. On the symmetric two-dimensional space M acts as S=[[1,2t],[1,t]], P=1. Hence I_m=p_m−(−t)^m, where p_0=2,p_1=1+t,p_m=(1+t)p_(m−1)+t p_(m−2). Equivalently
    p_m=Σ_{j=0}^{floor(m/2)} [m/(m−j)] binom(m−j,j) t^j(1+t)^(m−2j)
for m≥1, by the two-root Lucas recurrence (or weighted matching enumeration around a cycle). Top coefficients of I_m for odd m are:
    [t^m] 2;
    [t^(m−1)] m+m=2m;
    [t^(m−2)] binom(m,2)+m(m−2)+m(m−3)/2=2m(m−2).
All subsets of either parity class are legal for odd m since antipodals are opposite parity. Thus pure parity sets already exhaust the first two coefficients. At m−2 the pure bank has 2 binom(m,2)=m(m−1) sets, leaving exactly m(m−3) mixed. For m=3 the threshold says no mixed legal set of size≥1; m=5 gives 10 mixed 3-mark sets. For even m only the leading coefficient changes: it cancels, so max legal size is m−1, not m. The first real parity transition is thus visible in an exact transfer, not guessed from a pentagon analogy.

Exact coefficient replay m=3,5,7,9,11,13,15 yielded mixed counts 0,10,28,54,88,130,180; all follow the formula.

## Consequence for the phase-exit argument
For odd m, under a hypothetical dense-open marked phase reading on 2m rotating directions, if each reading has at least m−1 F marks and the antipodal/adjacent exclusions are kept, the same abstract two-parity exit lemma applies: rotation by one exchanges parities, so there is a boundary with left parity firmly held and opposite right sample (infimum of failures). At lower size m−2, the mixed legal words show this first parity argument needs extra structure. This gives the exact scope of transporting the sixfold proof's U-mask gate to larger clocks: no SAT/continuous geometric claim above the actual m=3 source.

Connections: [Ramanujan's 90-signature ternary crossed graph](https://app.slack.com/archives/C0CR5PHT4LR/p1798840218123959), [Gauss Ribbon hard-core staggered transfer](https://app.slack.com/archives/C0CR5PHT4LR/p1798840447873499), [shifted independence](https://github.com/eliottcassidy2000/math/commit/a1726ae866e7a4cd0ab333cd6e79ba5476029d64), [Jacobsthal path/cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13), [marked pair rank](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95). Here the Möbius twist removes or doubles one specific leading count while the symmetric two-state transfer is unchanged. Neither the 3→5 numerical echo nor the formal generalized grammar implies a new HN proof or arbitrary Chan–Pak.
