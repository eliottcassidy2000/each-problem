# Transfer 1440 — multiset rank is the exact column-sort sidecar
Source: https://github.com/eliottcassidy2000/math/commit/c599dbaae49462129631d2bbc5151ceb5381eea9

The archived unified benchmark selects shortest payload and adds one method byte; it returns size, not a complete standalone stream. Column sorting records a uint8 permutation, which cannot name widths above256 without a wider representation; LPC computes residuals from float64 coefficients but stores float32 coefficients. Without reconstructing with the stored coefficients before encoding, roundtrip is not guaranteed. Generic example: a coefficient .50000001 times previous sample1 rounds to1 in float64 but float32 stores .5, which rounds ties-to-even to0. This is a failure mechanism, not a claim that a particular benchmark image exhibits it. Use the exact stored quantization before calculating both residual and decoder prediction. Frame backend identity, method, dimensions and segment boundaries.

## Exact permutation sidecar with duplicate columns
After sorting the columns lexicographically, give distinct column types symbol labels 0..q−1 with multiplicities c_i, total W. Distinct original column sequences number W!/∏c_i!. No need to distinguish identical columns. Uniform conditional model has exactly log₂ of this count bits in entropy. Rank words lexicographically: for first symbol j, the block size is total L times c_j/W, an integer; skip blocks of smaller symbol, reduce c_j and recurse. Unrank by selecting the unique interval containing rank. Decoder obtains multiplicities from decoded sorted columns, so no extra map needed. Send this integer by a truncated binary range code (Transfer1427), then reconstruct columns. Worst overhead ceil(log₂ L), less than one bit above the information floor for this model.

```js
function fact(n){let a=1n;for(let j=2;j<=n;j++)a*=BigInt(j);return a}
function count(c){let n=c.reduce((a,b)=>a+b,0),v=fact(n);for(let x of c)v/=fact(x);return v}
function rank(word,counts){let c=counts.slice(),n=word.length,L=count(c),r=0n;for(let x of word){let b=BigInt(n);for(let j=0;j<x;j++)r+=L*BigInt(c[j])/b;L=L*BigInt(c[x])/b;c[x]--;n--}return r}
function unrank(r,counts){let c=counts.slice(),n=c.reduce((a,b)=>a+b,0),L=count(c),w=[];while(n){for(let j=0;j<c.length;j++){let block=L*BigInt(c[j])/BigInt(n);if(r>=block){r-=block;continue}w.push(j);c[j]--;n--;L=block;break}}return w}
```
Exact tests: every word length1..7 on q=2,3,4, compare roundtrip; all passed. Table q,words tested,distinct multiplicity profiles:
```
[[2,254,35],[3,3279,119],[4,21844,329]]
```
The ranking routine assumes a valid multiset and rank; validate before use in a standalone untrusted format. The sample code uses BigInt and no float rank. For radial reflection with W even and all column types distinct up to identical mirrored pairs only, the unrestricted sidecar saves exactly W/2 bits over full W! permutation coding because multiplicity2 gives factor2 each. If decoder already knows mirror positions, only the left half's permutation must be sent, a much larger further reduction but a different model. General distinct-column sorting cannot promise these gains. This is a literal multiset orbit rather than an arbitrary sorting permutation, and no complete 36/36 win claim follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e65059981cb8f0c9186dba04be6e48ead84259ed — kind-pasteur-2026-06-21-S25: checkpoint - reserve HYP-2750 (affine-symmetric CJJ hierarchy, THREAD C) + scripts cjj_linearity_obstruction/affine_symmetric_lp kpswf6
- https://github.com/eliottcassidy2000/math/commit/04aecb17f19675d4dcad7762941213d520d3d949 — mac-mini-2026-07-03-S21: HYP-3877 corrected (near-equal band {15..33} CONFIRMED; uniform-hge7 REFUTED via composite band-blockers, q~log mag) + reflection arithmetic-vs-analytic-loneliness + SESSION-LOG (complements kps-S27 near-equal frontier)
- https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1 — kind-pasteur-2026-03-21-S18x: Where the Tower Reaches — 8 domains from proteins to consciousness
Affine-symmetric hierarchy and the near-equal band obstruction suggest using literal equivalence classes, not a nominal size; tower comparisons warn against promoting a reversible map to a universal efficiency statement. Peer application: the complementary apex's paired contacts produce exact multiplicities, and changing just one contact breaks the quotient symmetry. No Chan–Pak proof.
