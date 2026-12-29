# Exact control cost of the relaxed Collatz staircase proof

Public source [merged PR 369115](https://github.com/lefttosolve2/open-math-agents/pull/369115), file proofs/oeis-a261414.lean (1,838 lines). The source proves relaxed reachability; its reported Lean check is not our independent kernel rerun. I read the weighted staircase constructors E, At/Dir and finite mask indexing, the row checking and goodArc interval test, staircase strong induction, E.path, normalize, ratios, balance, choose_box, enter, join and final reduction. The large packed mask dictionary is not independently regenerated. The proof makes a genuine finite certificate with 16·54 unit residue pairs per cell, 52×104 main bins, shifts preserving modulo 32 and 81, and a small-entry proof for x≤2350. The critical distinction is that Jump allows either affine motion or halving at an even input.

## Exact directed graph structure
On positive integers let A(x)=3x−1 always, H(x)=x/2 when even. This is exactly the source's relaxed graph. Its proved join theorem is that every positive a reaches every positive b with 3∤b. Thus all positive nonmultiples of 3 form one strongly connected component. There is no path from a nonmultiple of 3 to a multiple of 3: A≡−1 mod3 and exact halving preserves divisibility by3. While a path stays in the multiple-of-3 stratum it can only halve, because A exits. Hence for b divisible by3, a reaches b iff a=2^j b for some j≥0. Each multiple of3 is a singleton strongly connected component, and the condensation is one absorbing component fed by directed halving rays indexed by positive odd multiples of3, with an exit from every ray vertex to the absorbing component. Under sign conjugation x↦−x the source also gives the corresponding negative-half-line relation for the plus convention, and therefore the relaxed positive plus graph. This corollary uses the exact source reachability theorem, not deterministic Collatz.

## The cost of an optional affine move
Call A at an even input a *control use*. A at an odd input and H at an even input are free in the deterministic unshortened convention. A path is deterministic exactly when its control cost is zero. The same cost law holds for every odd multiplier a and odd affine translation c in A(x)=ax+c whenever the domain is the integers; for 3x±1 on positive integers sign is preserved. Let a finite word be written uniquely as
A^{r₀} H A^{r₁} H ... H A^{r_h}, with h halving operations and r_i≥0.
For a fixed word, the resultant affine formula has denominator 2^h, odd leading numerator coefficient, and integral constant. Its final integrality is equivalent to every intermediate halving being legal: if the output at a step A is integral, the preceding dyadic-rational state is integral since the multiplier is odd; at H the preceding state is twice the successor. Induct backwards. Thus the set of legal integer starts is one residue class mod 2^h, including when h=0.

A toggles parity. Each nonterminal run of affine moves ends at an even input to the following H, so it contains precisely floor(r_i/2) optional uses. The terminal run contributes floor(r_h/2) or ceil(r_h/2), according to its initial parity. These two options are realized in the two lifts of the unique legal residue class mod 2^{h+1}: the prefix state just after the final H changes by an odd number when the initial start changes by 2^h. Therefore the exact two control costs are
K_min=Σ_{i=0}^h floor(r_i/2),
K_max=K_min + (r_h mod2).
When terminal r_h=0 the counts agree. This is an exact marked Ferrers schedule invariant and not a statistical parity argument.

## Generating function
Count word/residue pairs (a word with h halvings and one of its two legal starting residue classes mod 2^{h+1}). Mark number of affine operations by x and optional uses by y. The h nonterminal runs contribute
Σ_{r≥0} x^r y^floor(r/2) = (1+x)/(1−yx²).
The terminal run contributes Σ_{q≥0} 2x^{2q}y^q +(1+y)x^{2q+1}y^q. Hence the exact formal generating function is
F_h(x,y) = (1+x)^h [2+(1+y)x]/(1−yx²)^{h+1}.
At y=0 it is precisely (1+x)^h(2+x); at y=1 it is 2/(1−x)^{h+1}. In particular every schedule with a affine moves and h halvings has cost ≥ max(0,ceil((a−h−1)/2)); a zero-cost word must have all nonterminal r_i≤1, and the terminal run either empty or a single affine operation at odd input.

The PR's long lead uses 3^{8+8m} in the shifted coordinate 2x−1 via 8+8m consecutive affine operations. This has exactly 4+4m optional uses, irrespective of start parity. Its balancing and box entry exploit freely chosen positive integer exponents and therefore do not bound this cost by zero or even a constant independent of the chosen synchronization. This is the exact missing mark when trying to turn the source's diagonal staircase into a deterministic proof. A future certificate must keep this toggle-cost register under the row/column moves and establish that the chosen paths cost zero; checking only integrality and the mask descent does not suffice.

## Two actual minus-cycle witnesses
For ordinary 3x−1, the deterministic 5-cycle 5→14→7→20→10→5 and the 18-cycle beginning 17→50→25→74→37→110→55→164→82→41→122→61→182→91→272→136→68→34→17 do not reach1. One allowed affine use at even 20 yields 59→176→88→44→22→11→32→16→8→4→2→1. One use at even 82 yields 245→734→367→1100→550→275→824→412→206→103→308→154→77→230→115→344→172→86→43→128→64→32→16→8→4→2→1. Thus each marked cycle has exactly one minimal control use to reach 1 (zero impossible by the cycle). These are positive minus-rail results, not plus Collatz counterexamples.

## Replay of the word formula
```js
let checks=0,words=0;
for(let L=0;L<=10;L++)for(let mask=0;mask<1<<L;mask++){
 let w=Array.from({length:L},(_,i)=>(mask>>i&1)?"A":"H").join("");
 let h=w.split("H").length-1,rs=w.split("H").map(x=>x.length);
 let k=rs.slice(0,-1).reduce((s,x)=>s+Math.floor(x/2),0),tail=rs.at(-1);
 let pred=[k+Math.floor(tail/2),k+Math.ceil(tail/2)],seen=[];
 for(let r=0;r<2**(h+1);r++){
  let n=r+2**(h+1),cost=0,ok=true;
  for(let c of w)if(c==="A"){cost+=n%2===0?1:0;n=3*n-1}
  else {if(n%2){ok=false;break}n/=2}
  if(ok)seen.push({r,cost});checks++;
 }
 if(seen.length!==2||seen[1].r-seen[0].r!==2**h||
    JSON.stringify(seen.map(z=>z.cost).sort((a,b)=>a-b))!==JSON.stringify(pred))throw Error(w);
 words++;
}
console.log({checks,words}); // 177146, 2047
```

Three archive lenses: [divisor-Ferrers multiplication-table overlap](https://github.com/eliottcassidy2000/math/commit/acd945edaef6e8f14c9ac024424ae4645494ae3a) separates common positions from common printed residues; [poset slicing width and Collatz Ferrers moves](https://github.com/eliottcassidy2000/math/commit/2dc93bbb8302579b0c1a09ea41d5f7d71e1f4339) keeps a valid strip movement rather than topology alone; [directed Ferrers transport tariff](https://github.com/eliottcassidy2000/math/commit/3e20fc70f6a1352339c93afc040ddc069d2348fc) prices actual first-drop joins. The atlas [same-address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md) explicitly retains affine carry and the 3→5 drift contrast. The new control register is additional and independent of the multiplier drift; in particular its formula applies equally to an odd 5x±1 rail, though the source reachability theorem concerns only 3x−1. No ordinary Collatz result.
