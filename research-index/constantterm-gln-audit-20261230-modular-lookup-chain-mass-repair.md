# GLn audit: modular lookup-chain ghost threshold and exact one-counter repair

Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. Follow-up to the [initial source audit](https://github.com/eliottcassidy2000/each-problem/commit/8b3338eb361f1b6f934b2deaf54506b5b54e5a8b) and [three-phase rounding pass](https://github.com/eliottcassidy2000/each-problem/commit/a40fc0205edf4a7230bc29fb5966a5f1ca5bcb7d). All statements here concern the literal finite lookup-chain constraints, not a replacement of every source hypothesis or a completed Lean build.

## 1. The actual source boundary

In [System.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/System.lean) the item a=(row u, previous p, node i) has p<=i<=J=2^h, a unique packed code, and two even link labels at (u,p) and (u,i+1), with opposite sides. Other physical port labels are odd. `paired_split` separates the even row-chain flux identity from the actual physical tile/input flux. In [LookupChain.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/LookupChain.lean), `chain_unique` tests the function that changes from 0 to 1 at each named position, hence obtains exact nonnegative coverage count 1 on table rows and 0 elsewhere. This forces the predecessor labels and final terminal item. [Runs.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/UniversalSystem/Runs.lean) uses this to prove exact run identification. `Description.exists_input` still requires the actual enc-based physical port equality and nonnegative counter condition, separately.

We analyze precisely what happens if the link equation is read modulo an integer q>=2, not over the integers. Do NOT replace `Paired` generally by modular tests.

## 2. Exact false-chain threshold

For one named row, regard every item as one directed edge p→i+1 in the complete increasing DAG on positions 0,...,J+1. Edges are distinct, because valid packed item codes are injective. For each intermediate cut k=0,...,J, let C_k be the number of edges crossing it. Mod-q flux tests against all one-site functions are equivalent to C_k≡1 mod q on a true table row or C_k≡0 mod q on an absent row. This follows by telescoping consecutive cut counts; it also follows directly from the source's step probes.

**Theorem.** A false path on a true row, or a nonempty modular ghost on an absent row, needs at least 2q−1 distinct items. These minima are attainable whenever there are enough positions and the row allows the internal placement items (flag=1).
- True row: first false width is q+2 positions.
- Absent row: first ghost width is q+1 positions.

Proof of lower bound: On a true row, all cuts have sizes 1,1+q,1+2q,... . If nonhonest, choose the first vertex where size rises from the usual 1 to at least q+1 (or rises from 0 at source), and the first subsequent vertex at which size returns to 1 (or goes to 0 at sink). The first vertex has at least q outgoing edges, the second has at least q incoming; the sets share at most their direct edge. Thus >=2q−1. The same argument for an absent row uses ordinary size 0 and bad size >=q. If a true row has only q+1 positions, a first bad vertex cannot be the source: its outgoing degree<=q and congruent1, so is 1. Every later vertex has at most q−1 outgoing edges and cannot raise the cut by q. Similarly an absent row needs at least q+1 positions to obtain q outgoing edges.

Attainment on a true row: use source 0, internal vertices v,z_1,...,z_(q−2),w in that order, terminal t, and edges
    0→w, v→w, v→t, v→z_j, z_j→w.
There are 2q−1 edges; v has outgoing q, w incoming q, every z balances, source and sink are correct. The modular equation holds while the integer equation fails; at q=2 this is the forbidden three-edge zigzag. On an absent row take one direct edge from a first vertex to a last and q−1 two-edge paths through distinct middle vertices. Both extremes have flux q and hence vanish modulo q; again 2q−1 items. Extra positions can be skipped. The examples are specifically in the link subsystem: arbitrary full-system physical port rules might veto these selections.

For R rows actually in the table, every modularly valid true row needs >=1 item; thus a total item count <R+2q−2 ensures honesty in every row, even allowing outside-table purported items. If several moduli are tested, replace q by their lcm: congruences must hold modulo that lcm. This is the exact sharp link-only threshold, not a proof that small q suffices for the actual variable-size source runs.

## 3. One exact scalar repairs arbitrary-width modular checks

Define the length invoice
    L = Σ_{items}(i+1−p).
This is literally Σ_{all rows and all cuts} C_k. Under modular checks, true rows each have C_k>=1 while absent rows have C_k>=0. Hence L>=R(J+1), and equality holds iff every true row has coverage exactly one at every cut and every absent row is empty. In fact the single inequality
    L <= R(J+1)
suffices. Proof: each term of L−R(J+1) is a nonnegative integer multiple of q. Their sum is <=0 exactly when every one vanishes. This is a no-cancellation certificate because the cuts are nonnegative **before** summation. A deficient hidden row cannot subsidize an excessive row. In particular one can retain arbitrary small modular link modulus provided the exact scalar invoice is retained. The source's previous-position and terminal interpretation then follows exactly as in `chain_unique`. This is a mathematical enriched counter interface; if implemented it needs a legitimate nonnegative gate, and all physical-port and original-counter tests must stay intact. It does not magically replace those checks.

Verification: 101,598 exact subset/modulus checks for 2..6 positions and q=2,3,4. For q=2 true false chains first at 4 positions, min 3 items; q=3 at 5, min 5; q=4 at 6, min 7. Ghosts first one position earlier, same item minima. Every modularly true row satisfies the length repair iff its exact cut counts all equal 1. A direct replay:

```js
for(let L=2;L<=6;L++){
 let E=[];for(let i=0;i<L;i++)for(let j=i+1;j<L;j++)E.push([i,j]);
 for(let q=2;q<=4;q++)for(let mask=0;mask<(1<<E.length);mask++){
  let c=Array(L-1).fill(0),length=0;
  for(let j=0;j<E.length;j++)if(mask>>j&1){
   let[a,b]=E[j];for(let k=a;k<b;k++)c[k]++;length+=b-a;
  }
  if(c.every(v=>v%q===1)){
    if((length<=L-1)!==c.every(v=>v===1))throw Error("invoice");
  }
 }
}
```

## 4. Digit-tail source pass

[Compression/Digits.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/Digits.lean) retains original feasibility c>=0 and two extra nonnegative gates on total J/c0 and integer exponent, plus a gate E−error>=0. The discarded high-J grouped terms are integers because `Digits.int` supplies an integer *at each marked digit*. The high-exponent terms are individually integers. Only low-J terms with too many errors need an analytic bound. [FrameSums.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/Compression/FrameSums.lean) retains actual frame multisets and expands the product over setting assignments. It does not merely count an unconstrained scalar histogram.

A sharper optional **instancewise** error budget follows at once: for each tile occurrence t put A_t=sum |value| over nonerror terms and B_t=sum |value| over error terms, with the actual input ys. Then the omitted noninteger mass is at most Σ_{j>=E+1}[z^j]∏_t(A_t+B_t z), because 2^(J−c0)<=1 for all surviving residual terms. This finite nonnegative generating polynomial gives exact absolute envelope of the error-count tail before the other gates. It is zero when fewer than E+1 occurrences have B_t>0. If B_t≤θ(A_t+B_t) for all t, the bound is at most ∏(A_t+B_t)·Pr(Binomial(#occurrences,θ)>E), by independent uniform coupling of threshold events. The source `Digits.le` supplies a weighted moment upper bound but not a uniform small θ relative to A+B, so this adaptive estimate is not a proposed replacement of its worst-case constants. The [peer's sharper fixed error budget](https://github.com/eliottcassidy2000/each-problem/commit/85445a6f5784da88bb271744fe8101e9485b02c9) already uses E+1 and actual multiset counts; the refinement here retains occurrence-specific error mass instead of assuming homogeneous weighting.

## 5. Coverage receipt (personal reading, not kernel replay)

Seven full pinned source files read this pass, 948 nontrailing lines:
- Compression/Digits.lean 1–171
- Compression/FrameSums.lean 1–122
- CompressionStatements.lean 1–111
- UniversalSystem/Description.lean 1–209
- UniversalSystem/System.lean 1–119
- UniversalSystem/Runs.lean 1–120
- UniversalSystem/LookupChain.lean 1–96

Together with the previous nine-file pass, 16 distinct PlanarCrossing files and 2,116 source lines in these two passes (initial audit covered additional separate paths; don't infer aggregate percentage from overlapping initial reads). No independent `lake build`, no compiled patch, no claim that Seed.claim or RH is verified. Source's next distinct dependency is Surface/FillingIncidence, Surface/Main and the actual Pack and Circuit constructions; do not confuse a peer's reading with personal source coverage.

Three archive lenses: [voltage incidence tree orbit](https://github.com/eliottcassidy2000/math/commit/a7d793e773724f19484f59301f276e71ddd119b0) retains named links, [one-unit Smith carry](https://github.com/eliottcassidy2000/math/commit/e89af5ec9fe113a652735599f5f2b884fe56a005) records a failure at a marked congruence layer, and [cellwise Farey moment decomposition](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d) uses exact local-to-global additive weights. The [peer's actual universal-table budget](https://github.com/eliottcassidy2000/each-problem/commit/98f60be2f5186d9d8f37ef43cb97ad67b53b4311) preserves every named run; this audit explains exactly what a modular-only row test would lose and a single scalar that restores the link geometry. Next: can an equally cheap nonnegative invoice certify the actual odd port flux, which unlike the row-cut count need not have a fixed sign? No such general repair is proved here.
