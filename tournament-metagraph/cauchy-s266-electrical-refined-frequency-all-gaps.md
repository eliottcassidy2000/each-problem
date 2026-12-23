# S266 continuation — exact electrical multiplicity compiler for every gap, including zero

Status: PROVED all orders from S265 exact rank-one electrical composition and S266 inherited finite-core census method; complete H15 example checked by literal strong-board census. No claim of unrestricted H spectrum. Chronological rotation 144/5413.

Source [S266 geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/geometry/PROOF.md) defines additive resistance defect only for positive singleton gaps, with limiting law. [S265 exact electrical composition](https://github.com/eliottcassidy2000/each-problem/commit/688ca20a08513760d4007494051c3142cee7d504) just proved the missing distributed rank-one boundary calculation. Here we remove the gap restriction and add a second, tree-sensitive exact marker with all four frequency channels and inverse recovery.

## 1. Physical bracket observer removes arbitrary end gaps

Given arbitrary nonempty T of order n, physically add new source s and new sink t, producing T^+=s→T→t. Its H equals H(T). Let W^+ be its weighted Hamilton-path shadow. Define two rational invariants:
`D(T)=n+1−H R_W+(s,t),   J(T)=τ(W^+)/H^(n+1)`.
For a nontrivial strong core C in T define
`B_C=L(W_C/H_C)+Cov(start_C/H_C)+Cov(end_C/H_C)`,
and
`δ(C)=|C|−1−(start_C/H_C−end_C/H_C)^T B_C^+ (start_C/H_C−end_C/H_C), j(C)=τ(B_C)`.
Both are converse-invariant; singleton has δ=0,j=1.

**Exact all-gap law:**
`D(T)=Σ_C δ(C),  J(T)=∏_C j(C)`.
Proof: every original SCC is interior in T^+, including mutually adjacent nonsingleton cores; apply S265's exact resistance formula with terminal singleton loads zero and one normalized unit per crossed boundary, plus local covariance-corrected transfer terms. If there are k nontrivial cores and g singleton original vertices, boundary count is k+g+1. The identity n+1−(k+g+1)=Σ_C (|C|−1) yields the first formula. The exact grounded tree determinant factor gives the second. No assumption of a physical articulation between consecutive cores is needed. For separated words with s,t already existing terminal singletons, adding the observers increases normalized resistance by2 and leaves both D and J intact, so this agrees with the old S266 statistic on its entire old domain.

Thus the full finite-order population, not just a density-one separated subset, has an exact pair of electrical markers. H, D and J survive every singleton padding. Same H and D need not imply same J.

## 2. Exact generating series in all four channels

Use formal marker e_(d,j), with e_(d,j)e_(d',j')=e_(d+d',jj'); neutral e_(0,1). This is the group/monoid algebra of rational additive defects and positive rational multiplicative tree factors. For each strong C mark its letter z^|C| e_(δ(C),j(C)). Fix H=h and sum over its finite ordered nontrivial core words W (finite by inherited Busch bound); let s(W),k(W) be vertex total and length. For ordinary frequencies the full marked series is
`F_h(z)=Σ_W z^s(W)e_(D(W),J(W))/(1−z)^(k(W)+1)`.
The coefficient is exactly binom(n−s+k,k) for ALL gaps including zero. If h=1 only the empty word occurs, giving 1/(1−z), the auxiliary n0 entry to be omitted in user-facing cumulative counts. Multiplying by 1/(1−z) gives cumulative coefficients. The weighted labeled channel replaces each word by weight ∏1/|Aut(C)| and multiplies coefficients by n!, not the whole series by a single factorial. Exact converse-fixed channel: inherited center/reflection formula with the marker squaring operation e_(d,j)→e_(2d,j²) on first halves:
`S_h(z)=Σ_(x²|h) F_x^(2)(z²) Qplus_(h/x²)(z)`.
Qplus_1=1+z (neutral marker); otherwise sum only self-converse strong centers with their actual marker. Converse preserves (δ,j) so every reflected half has squared marker. Merged = (F_h+S_h)/2 coefficientwise. These are exact rational/integer coefficient statements; no asymptotic identifications between channels.

The original divisor inversion remains valid verbatim in this marker algebra. Therefore the entire electrical H-fiber growth table reconstructs the strong inventory refined by (δ,j), and the automorphism-weighted channel reconstructs its rational mass. In particular all leading distributions and inverse recovery now apply without conditioning on positive gaps. The asymptotic law still concentrates on maximal component words; it is the exact finite law being improved here. None of this reconstructs internal arcs or marked chirality.

## 3. Complete H15 example: resistance-equivalent cores separate electrically

The inherited H15 census in [S266 atoms.json](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session266_fiber_radix_20261111/fibers/atoms.json) has two self-converse strong order-five classes and two converse-paired strong order-six classes. Its remaining core words are C3,C4 and C4,C3. Independent literal enumeration orders3–6 with mask bit1 for lexicographic forward arc, canonical mask minimum under all permutations, gives:

[
 {
  "n": 3,
  "h": "3",
  "mask": 2,
  "aut": 3,
  "sc": true,
  "delta": [
   "2",
   "1"
  ],
  "tree": [
   "64",
   "27"
  ]
 },
 {
  "n": 4,
  "h": "5",
  "mask": 4,
  "aut": 1,
  "sc": true,
  "delta": [
   "650",
   "219"
  ],
  "tree": [
   "11388",
   "3125"
  ]
 },
 {
  "n": 5,
  "h": "15",
  "mask": 40,
  "aut": 3,
  "sc": true,
  "delta": [
   "4",
   "1"
  ],
  "tree": [
   "525616",
   "84375"
  ]
 },
 {
  "n": 5,
  "h": "15",
  "mask": 76,
  "aut": 5,
  "sc": true,
  "delta": [
   "4",
   "1"
  ],
  "tree": [
   "20736",
   "3125"
  ]
 },
 {
  "n": 6,
  "h": "15",
  "mask": 18,
  "aut": 1,
  "sc": false,
  "delta": [
   "2433728",
   "505751"
  ],
  "tree": [
   "32368064",
   "3796875"
  ]
 },
 {
  "n": 6,
  "h": "15",
  "mask": 22,
  "aut": 1,
  "sc": false,
  "delta": [
   "2433728",
   "505751"
  ],
  "tree": [
   "32368064",
   "3796875"
  ]
 }
]

In particular both strong H15 order5 classes have δ4 (endpoint balanced) but distinct j=525616/84375 and 20736/3125. The two strong H15 order6 classes are converse-paired, with equal δ=2433728/505751 and j=32368064/3796875. The triangle/strong-four two-core words yield δ=1088/219 and j=(64/27)(11388/3125)=242944/28125.

Thus at every order n the ordinary weights at the four distinct joint markers are respectively
- (4,525616/84375): (n−4)_+;
- (4,20736/3125): (n−4)_+;
- (2433728/505751,32368064/3796875): 2(n−5)_+;
- (1088/219,242944/28125): 2 binom(n−5,2) for n≥7, else0.

The weighted labeled coefficients divide the first weight by3 and the second by5, leave the third unchanged, divide the fourth by3, then multiply each by n!. The first two entries get self-converse count1 iff n≥5 odd, else0; last two get zero. Hence all-order exact converse merged frequencies too. At large n the final marker dominates both ordinary and labeled distributions. Unlike the resistance defect alone, the joint marker separates the two order-five strong classes. It does not separate converse pairs and does not claim full inverse-shadow classification.

Literal census replay: take the BigInt det, tau, resistance and paths definitions from [S265 verified proof](https://github.com/eliottcassidy2000/each-problem/commit/688ca20a08513760d4007494051c3142cee7d504), before its final board loop, and run:

~~~js
function perms(a){if(!a.length)return [[]];return a.flatMap((x,i)=>perms(a.filter((_,j)=>j!==i)).map(p=>[x,...p]))}
let rows=[];
for(let n=3;n<=6;n++){
 let E=[],P=perms(Array.from({length:n},(_,i)=>i));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
 let reps=new Map();
 for(let mask=0;mask<2**E.length;mask++){
  let adj=Array(n).fill(0);E.forEach(([i,j],k)=>{if(mask>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i});
  let reach=adj.map((a,i)=>a|1<<i);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(reach[i]>>j&1)reach[i]|=reach[j];
  if(reach.some(a=>a!==(1<<n)-1))continue;let b=paths(adj);if(![3n,5n,15n].includes(b.H))continue;
  let canon=mask,aut=0,sc=false;
  for(let p of P){let m=0;E.forEach(([i,j],k)=>m|=((adj[p[i]]>>p[j]&1)<<k));if(m<canon)canon=m;if(m===mask)aut++;if(m===(2**E.length-1-mask))sc=true}
  if(reps.has(canon))continue;
  let h=b.H,D=b.L.map((r,i)=>r.map((l,j)=>h*l+((i===j?h*b.s[i]:0n)-b.s[i]*b.s[j])+((i===j?h*b.e[i]:0n)-b.e[i]*b.e[j])));
  let rho=add(frac(2n),resistance(D,b.s.map((s,i)=>s-b.e[i])));
  let delta=add(frac(BigInt(n+1)),frac(-rho[0],rho[1])),tree=frac(tau(D),h**BigInt(2*(n-1)));
  reps.set(canon,{n,h:String(h),mask:canon,aut,sc,delta:delta.map(String),tree:tree.map(String)});
 }
 rows.push(...reps.values());
}console.log(rows);
~~~

The finite census reaches all possible strong H15 orders by the inherited bound. The theoretical all-gap and generating-series formulas do not depend on extending that small census.

## Connections

S266's singleton-gap unipotent radix recurrence, exact automorphism-weighted center/reflection formula, and resistance-padded core defect are now a single bivariate physical receiver. Compare Kaczynski's S204 complete ancestry output and Parmenides's S205 named Petersen detector: keeping actual local state makes distribution-level conclusions exact rather than only typical. The new tree marker distinguishes already endpoint-balanced classes, just as a scalar H monoid can hide different future realization freedom. This is a dictionary for weighted electrical SCC geometry, not a solution of Chan–Pak or Collatz.
