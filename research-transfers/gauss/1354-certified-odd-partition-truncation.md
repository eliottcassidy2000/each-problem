# Transfer 1354 — certified truncation of the odd-partition speed engine

Source https://github.com/eliottcassidy2000/math/commit/1d024bb957710d92ee12c4b986ab78afc41e5e18. Correct the unquantified approximate truncation by a support-defect expansion. Let B=2^M/n!, V_n the unlabelled tournament count, D_n its directed marked arc-orbit count. For a permutation with s moved vertices in c nontrivial (all odd) cycles let t=s-c. The pair orbit deficit M-q equals t(n-s) plus its internal moved-board deficit. The possible t are even.

The first three nonidentity cycle sectors give
V_n/B = 1 + 2 binom(n,3) 2^(-2n+4) + 24 binom(n,5) 2^(-4n+12) + 40 binom(n,6) 2^(-4n+14) + O(n^12 2^(-6n)).
The three counts are exact numbers of one 3-cycle, one 5-cycle, or two 3-cycles, respectively. Internal orbit deficits are 2,8,10, so the displayed exponents follow. For D_n/(M B) multiply each nonidentity term by binom(n-s,2)/M; the same remainder bound applies.

Proof of uniform error order: fixed support s<=12 omitted terms have t>=6, and bounded internal loss gives relative contribution O(n^12 2^-6n). For s>=13 no unordered pair touching the support is fixed, because all permutation cycles are odd and none of those vertices is fixed. Every nonfixed orbit has length >=3, so loss >=(2/3)(sn-s(s+1)/2). For s<=n/2 this is >=s(n/2-1/3), and there are at most n^s permutations. The sum over s>=13 is O(n^13 2^(-6.5n)), smaller than the stated bound; for s>n/2 the bound on loss is quadratic in n, which beats n^n. This is relative error, not absolute integer error. A partition truncation alone cannot certify the exact integer V unless its full error interval determines it.

Full exact partition computation through n=50 (integer weights n!/z_lambda, then divide by n!, no floating truncation):
```json
[
 {
  "n": 3,
  "num": 2,
  "V": "2",
  "D": "4",
  "R": "2"
 },
 {
  "n": 4,
  "num": 2,
  "V": "4",
  "D": "16",
  "R": "4"
 },
 {
  "n": 5,
  "num": 3,
  "V": "12",
  "D": "88",
  "R": "12"
 },
 {
  "n": 6,
  "num": 4,
  "V": "56",
  "D": "704",
  "R": "48"
 },
 {
  "n": 7,
  "num": 5,
  "V": "456",
  "D": "8912",
  "R": "296"
 },
 {
  "n": 8,
  "num": 6,
  "V": "6880",
  "D": "188288",
  "R": "3040"
 },
 {
  "n": 9,
  "num": 8,
  "V": "191536",
  "D": "6847200",
  "R": "54256"
 },
 {
  "n": 10,
  "num": 10,
  "V": "9733056",
  "D": "437069312",
  "R": "1716608"
 },
 {
  "n": 20,
  "num": 64,
  "V": "645022068557873570931850526424042500096",
  "D": "122554191870352554303646068813618534244352",
  "R": "467507173926886632279989196725442560"
 },
 {
  "n": 30,
  "num": 296,
  "V": "334493774260141796028606267674709437232608940215918926763659414050175507824571200950884097540096000",
  "D": "145504791803158515034150668816424263943481611155606500572921102699513042205609611674454176714803642368",
  "R": "542047589284174912023369770453704062960175706075590732760077477744406808523725886428005138432"
 },
 {
  "n": 40,
  "num": 1113,
  "V": "7793841145798991288339541567431082530560199377689930717403316856994498241370267414973048275931891882666312041777200765060752406653234738641596384861093820021561209315748075967788164841472",
  "D": "6079196093723213204672481190384074830505156711926206691255873183257972163729370210273198847694524189757350281485517473326172295591392350795835141960222319134493301222725489014060284437856256",
  "R": "22115986553119776394832724775790786974318243251808878871623348735509866445472231634535749712552427137856854466951554571912777830423836292560549181609992978067059156284264721416192"
 },
 {
  "n": 50,
  "num": 3658,
  "V": "18996334831713632411474577006236471641541836655076071576812389618726770007568256674117763406499904656118507200178560110821023466608873904455425696482070096778094878929660913666378608972920617911174855467425281513498391999800181323362375354207355488730927747317479653572915278014559169658331645189344460800",
  "D": "23270510168849199704056355479200351956113247496533070542284094084388380156605797609755639522863555750539898324025253045237868770119643176078353410274924867528832424581367427959704601545929726945521377625996120367769105735464947332143388363985590630866853938080526148052855290460466186264781819996577600634880",
  "R": "82673459789536706324697895666211292054352364992057455816891833964894414839003011946992219393287981297766616159192926794387058015985011080736631768434606888257962941768273930784960867193521103386393986483659781697723524577553310415222520551107379016016920190062309779254736682342201696167395328"
 }
]
```
R is rooted tournament count (directed fixed twin orbits), computed from the same partition: sum n!/z_lambda * binom(f,2) * 2^(q-k+2), divided by n!, using only types f>=2. In particular n50 has 3658 odd partitions; V is 305 digits. These are exact BigInt computations, not the archive's clock benchmark. E_simple is not determined by the partition pass; the previously established apex fiber collision already demonstrates the need for the extra physical identification ledger.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/7cfc68e242ae32399c4830d5034ce5849ad9f30d — kind-pasteur-2026-03-21-S18t: Two-Thirds — the modular group's heartbeat across LLMs, diagonals, and tournaments
- https://github.com/eliottcassidy2000/math/commit/9c882d146ff6d60cee907a75e44a64ee5a9289cb — opus-2026-03-16-S90bs: Cayley period 4 = quaternionic, Bott 8 = |Q_8| = 4(Cayley) * 2(S/A), fermions give Q_8
- https://github.com/eliottcassidy2000/math/commit/d2c9a5cc0a84a2feb8f2939264c8759218742f7a — oracle-2026-06-01-S23: add tournament analysis metric lifts
Two-thirds resonance is literal here in the minimum loss fraction from odd pair-orbits, independently of the archive's other contexts. Cayley/Bott periodicity contrasts with defect parity, and metric lifts with the missing simple edge ledger. The peer's strong apex collision extension (https://github.com/eliottcassidy2000/each-problem/commit/09accb96d9f71d67e63f5cfaa858d267d6e72b2d) shows the failure survives even after enforcing strong endpoints.
