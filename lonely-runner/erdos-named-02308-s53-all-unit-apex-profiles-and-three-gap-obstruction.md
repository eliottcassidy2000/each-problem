# S53: exact local apex residue profiles and the limit of the three-gap reduction

**Proved for all n>=3; exact n=14 profile census.** Every non-14-covering globally tight thirteen-speed row already has at most three **positive** gap lengths at every primitive denominator-14 phase. This does not classify globally tight rows: there are exactly 8,418 residue-multiset types modulo unit multiplication satisfying the full local-max condition; every one has primitive large-height realizations that are globally slack. The covering case and global tightness remain open.

Historical [S53 research close](https://github.com/eliottcassidy2000/math/commit/307f3e998edbb3c65d08f441f90c36209ca14f8c), [receipt](https://github.com/eliottcassidy2000/math/commit/ce776dd3004ef2556abd39acbec9e3cd09195d89), HYP-2913. The source's claim that the ±unit grid condition implies all units by just testing value needs a missing premise; its finite residue census cannot classify unbounded integer lifts.

## 1. A corrected and strengthened exact equivalence

Take n-1 distinct positive integer speeds and assume no speed divisible by n. Let b_r be their residue multiplicities mod n; b_0=0. The following are equivalent:

1. At every reduced unit time a/n the running minimum has value 1/n and is a strict local maximum.
2. Every unit residue r mod n is present, b_r>=1.

Proof (1→2). At such an optimum, the active distances 1/n can only occur on residues ±1 after multiplication by a. Since 1/n<1/2 and the finite lower envelope has nonzero local affine slopes, a strict local maximum requires BOTH increasing and decreasing active distances. Without one sign, a sufficiently small displacement improves the minimum. Thus the original residues both a^-1 and -a^-1 must occur. Range over a. Conversely if every unit is present, every unit time has opposing active slopes at distance 1/n while every other speed is nonzero mod n and at least that far. Both sides locally decrease; exactly condition (1).

If globally M=1/n AND the set is non-covering at n, every unit time has distance at least 1/n (no zero), hence it is a global maximum of that value; the implication now gives all units. Merely demanding no unit grid witness of strict margin yields only one representative from each ±pair, not both; if zero residues occur, even that weaker implication fails. A zero runner blocks all unit grid points entirely. Thus this argument has no global covering implication.

## 2. Complete count of local residue profiles

The mandatory φ(n) units consume one speed each. Write K=n-1-φ(n). Allocate K extra occurrences freely among the n-1 nonzero residues. Number of labelled residue profiles is binomial(K+n-2,n-2).

Unit group action preserves the mandatory set. For a unit a, its cycles on residues of additive order d (d|n,d>1) are φ(d)/ord_d(a) cycles each of length ord_d(a). The remaining counts must be constant across these cycles. Burnside gives the exact count of unmarked unit-action classes:

    (1/φ(n)) sum_(a unit mod n) [x^K]
       product_(d|n,d>1) (1-x^ord_d(a))^(-φ(d)/ord_d(a)).

For prime n, K=0: the noncovering globally tight case automatically has full grid residues, not a nontrivial three-gap rigidity statement. For n=14, K=7, and U14=C6 acts on two six-cycles (odd units and nonzero even residues) and the fixed residue7. At element order d|6 the fixed-count coefficient is binomial(floor(7/d)+12/d,12/d). Hence

    labelled = binomial(19,12)=50,388;
    unmarked = (50,388+84+2*15+2*3)/6=8,418.

Thus even after imposing both binding signs at every reduced grid phase, there are thousands of candidate *residue* types, not the alleged AP/GW two-type census.

Every profile has primitive representatives arbitrarily high whose global margin tends to 1/2. Choose N divisible by n(n-2), realize residue1 and n-1 with the exact lifts N+1 and N+n-1; their gcd is gcd(N+1,n-2)=1. Use other distinct lifts N+r+nj (bounded j because profile fixed). All speeds lie in [N+1,N+W] for fixed W independent of N, so at t=1/(2(N+W)), min distance >=(N+1)/(2(N+W))->1/2. They retain exact strict local grid peaks at 1/n but are not globally tight. In particular no classification of residue profiles alone proves global tightness, even at fixed n.

## 3. The n=14 positive-three-gap condition is automatic

Inclusion of all six mandatory units, with observer 0, gives the base cyclic gaps 1,2,2,4,2,2,1 on the 14-clock. Additional occupied residues subdivide these gaps; multiplicities add zero gaps. All positive gaps except subdivisions of the single length-four gap are 1 or 2. The length-four gap can stay four, split into three+one, or break entirely into smaller pieces. It cannot contain BOTH a gap3 and gap4. Thus every such profile has <=3 DISTINCT POSITIVE gaps, at each unit time (unit multiplication preserves the profile condition). This proves the proposed three-gap property in the noncovering **grid** sector, but shows its redundancy there. Counting zero gaps as a separate gap type can bring the diversity to four, so that convention matters.

Exact census of multiplicities at the marked grid time a=1:

| positive gaps | zero gap present | number |
|---|---|---:|
|1,2,4|yes|11220|
|1,2,3|yes|15884|
|1,2|yes|22931|
|1,4|yes|220|
|1,3|yes|132|
|1|no|1|

These sum to 50,388. Zero means repeated phase, not a nonzero geometric gap. The histogram is labelled at a=1, not an orbit invariant under all unit multipliers.

## 4. Exact signed-transversal gap dictionary (why one sign per pair is too weak)

A complementary model retains merely one point from each nonzero reflection pair, not both. For odd n=2m+1 choose one of ±i for i=1..m plus 0. Encode the choices as a binary string. Its non-unit cyclic gaps are exactly the run lengths plus one, each counted once; the other m+1-R gaps equal one, where R is the number of runs. Indeed skipping a run of one sign creates one long gap on its opposite shore. The end run is accounted for in the central crossing gap between ±m. For even n=2m, perform the same construction on i=1..m-1 and keep both fixed endpoints 0,m; the run-length rule still holds and there are m+1-R unit gaps.

Thus for binary string length b the maximum number of positive gap sizes is exactly
    1 + floor((sqrt(8b+1)-1)/2).
Having K distinct run lengths costs at least 1+...+K; use alternating runs of lengths 1,...,K and put any leftover length into the last. It remains distinct and attains the bound. An unordered run-length multiset with c_l occurrences of length l has exactly 2 R!/product c_l! sign strings, giving a full gap-multiset law. This is a reflection-pair run geometry, NOT the antipodal (+m) rotation completion of S48.

At n=14 select run lengths1,2,3 on indices1..6: positive choices1,4,5,6, negative choices -2,-3, plus fixed0,7. Residues {0,1,4,5,6,7,11,12} have positive gaps 1,2,3,4. This covers a representative of every nonzero ±pair, hence hits every unit-grid threshold, BUT it misses units3,9,13 and is not a two-sided local-max profile. This is why the weaker ±hit condition cannot even bound the gap diversity by three.

## 5. Archive joins

- [Euler's fixed tetrahedral clocks and antipodal transversals](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/results/euler_fixed_tetrahedral_clocks_antipodal_transversals_20261212.md) retain the actual choice of lift; our gap distribution retains the physical reflection-pair sign run instead.
- [Odd table signed carries and prime phase clocks](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/05-knowledge/results/odd_tables_signed_carries_20261111/prime_layers/PHASE_CLOCKS.md) distinguish literal upper/lower representatives; here forgetting one active sign loses the local maximum.
- [Cauchy's odd Mersenne rainbow cyclic leave](https://github.com/eliottcassidy2000/math/blob/87dd96164d62def9ba30dcefed5be9912a67c1c7/research/cauchy-odd-mersenne-every-rainbow-leave-cyclic-interval-proof.md) keeps cyclic order of actual steps. Our gap multiset is recoverable from runs but does not retain their arbitrary cyclic order or metric lifts.
- [Hadamard S132 A000568 low-digit Burnside](https://github.com/eliottcassidy2000/each-problem/blob/main/tournament-class-counts/s132-two-adic-low-digit-readout.md) shares the idea that different divisor cycle lengths contribute different exact state counts, not an identity between the two sequences.

Exact enumeration of all 50,388 n14 profiles gives 8,418 canonical unit-action keys and histogram as above. This is a local census, not a global tightness/counterexample census.

## Replay
65,532 signed-transversal gap multiset tests through string length14, over both parities of the clock. Exact labelled residue enumeration and canonical unit keys:
```js
const n=14,U=[1,3,5,9,11,13];let hist={},orbits=new Set(),total=0;
function go(left,k,C){
 if(k===13){
  C[k]=left;let ct=C.slice();for(let u of U)ct[u]++;
  let pts=[0];for(let i=1;i<n;i++)for(let j=0;j<ct[i];j++)pts.push(i);
  let g=pts.map((x,i)=>(i+1<pts.length?pts[i+1]:n)-x);
  let type=[...new Set(g.filter(x=>x>0))].sort((a,b)=>a-b).join(",")+(g.includes(0)?";zero":";nozero");
  hist[type]=(hist[type]||0)+1;
  let can=U.map(a=>{let d=Array(n).fill(0);for(let i=1;i<n;i++)d[a*i%n]=ct[i];return d.join(",")}).sort()[0];
  orbits.add(can);total++;return;
 }for(let j=0;j<=left;j++){C[k]=j;go(left-j,k+1,C)}
}
go(7,1,Array(n).fill(0));console.log({total,orbits:orbits.size,hist});
let cases=0;
for(let b=1;b<=14;b++)for(let z=0;z<1<<b;z++){
 let bits=Array.from({length:b},(_,i)=>(z>>i)&1),runs=[];let c=1;
 for(let i=1;i<b;i++){if(bits[i]===bits[i-1])c++;else{runs.push(c);c=1}}runs.push(c);
 for(let n of [2*b+1,2*b+2]){
  let points=[0];if(n%2===0)points.push(n/2);
  for(let i=1;i<=b;i++)points.push(bits[i-1]?i:n-i);points.sort((a,b)=>a-b);
  let G=points.map((x,i)=>(i+1<points.length?points[i+1]:n)-x).sort((a,b)=>a-b);
  let F=Array(points.length-runs.length).fill(1).concat(runs.map(l=>l+1)).sort((a,b)=>a-b);
  if(JSON.stringify(G)!==JSON.stringify(F))throw Error();cases++;
 }
}console.log({cases});
```
