# Injectivity of every high 36-debt Collatz collar by a 56-debt cycle exclusion

Extends [uniform local physical-height mass](https://github.com/eliottcassidy2000/each-problem/commit/7faa8b2f0ddff58f5623539814c80949042ed306) to actual distinct integer ancestors, not merely address cylinders. Shortcut convention T(even)=n/2, T(odd)=(3n+1)/2.

## Small-debt closed orbit impossibility

Every positive nontrivial cycle has smallest odd state m≥5 (3 itself reaches 1), j≥1 odd steps and t raw steps satisfying
    3^j < 2^t = product over odd x of (3+1/x) ≤ (3+1/m)^j.
Since (16/5)^16<2^27, t<27j/16. The integer debt D=7j−4t consequently exceeds j/4 and is positive. If D≤56, then j<224.

For each 1≤j≤224, let t_j be the LEAST positive t satisfying 2^t>3^j and 7j−4t≤56. The following exact 224 comparisons hold:
    2^t_j ·1200^j > 3601^j.
Hence if m≥1200, the cycle upper product bound contradicts the lower bound 2^t≥2^t_j. The remaining integer seeds m<1200 all reach 1, with maximum 115 shortcut steps and maximum visited value 125252, by direct integer replay. Thus all nontrivial positive shortcut cycles have debt >56. No conjectural cycle-length bound is used.

```js
if(!(16n**16n<2n**27n*5n**16n))throw Error("slope");
for(let j=1;j<=224;j++){
 let t=1;while(2n**BigInt(t)<=3n**BigInt(j)||7*j-4*t>56)t++;
 if(2n**BigInt(t)*1200n**BigInt(j)<=3601n**BigInt(j))throw Error("gap");
}
let peak=0,depth=0;
for(let m=1;m<1200;m++){
 let x=m,k=0;
 while(x!==1&&k<10000){x=x%2?(3*x+1)/2:x/2;k++;peak=Math.max(peak,x)}
 if(x!==1||!Number.isSafeInteger(x))throw Error("trajectory");
 depth=Math.max(depth,k);
}
if(peak!==125252||depth!==115)throw Error("receipt");
```

## Variable depth no longer causes duplication

Use the same root y≥10000 coprime to 3, arbitrary initial debt b≤36, and prefix-free macros of length at most six. At every complete macro boundary the cumulative reversed-path debt is ≤36. At an intermediate raw boundary, extending to the next macro boundary adds at most five raw letters, each with debt at least −4. Therefore the cumulative debt of EVERY raw reverse prefix is ≤56.

Suppose two different rooted macro words reach the same integer x. At equal raw lengths the words coincide, since the raw forward trajectory from x is deterministic and the macro code is prefix-free. Otherwise let t₁<t₂. Both T^{t₁}(x)=T^{t₂}(x)=y, so y is periodic. On the longer root-first inverse word, the raw prefix of length t₂−t₁ returns to y. It consists of a positive integral number of full periods and hence has debt a positive multiple of the minimal cycle debt. The raw prefix cap 56 contradicts the previous exclusion. The cycle cannot be the trivial 1↔2 shortcut cycle because y≥10000.

Thus the actual integer endpoint map is injective across ALL legal macro prefixes from a fixed marked root, even if we do not assume basin membership or prove the absence of all positive cycles. It also means no stopped prefix reaches y earlier and then returns: that would be a raw-prefix loop with the same contradiction.

## Uniform distinct ancestor count

The earlier 3/4 Frostman certificate partitions all rays by first relative-height crossing R>1. Every stopped cylinder has conditional mass ≤45 R^(-3/4), so there are at least R^(3/4)/45 stopped cylinders. They now have distinct actual integer endpoints x in [Ry,64Ry), all in the inverse basin of y and with individual raw first-arrival times ≤(log₂R+10)/.09+6. A uniform quantitative lower bound for a physical relative shell on every high marked root follows. This still does NOT force two different root basins to meet or guarantee that any root reaches 1. The density exponent is relative to y, not a global natural-density claim.

Archive links: [named physical descent versus multiplicative crossing](https://github.com/eliottcassidy2000/math/commit/22f96ed9468f62d23a6b63cb086a7891836ea55d); [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1); [two-ended ballot checkpoints](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d). The capped-cycle exclusion pays exactly the missing variable-depth collision budget, complementing the peer's arithmetic ancestor-forest accounting.
