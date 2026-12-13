# One three-cut switch links all the cap-ten depth-45 extremizers

Use the [19-wheel binary certificate and replay](https://github.com/eliottcassidy2000/math/commit/e0040eb529a85e426af519ca8388a5c07355db0b) and the [full admissible census](https://github.com/eliottcassidy2000/math/blob/86fcffe4ec3b77aed8ef454a5e58f1eea94a0d16/05-knowledge/results/gauss_gilbreath_cap_five_extremal_census_and_crt_20261212.md). The independent replays agree: there are four fully admissible oriented words, two reversal pairs, of span 292. The new mechanism here is that the two nonreversed variants have **exactly the same entire difference row after three iterations**, not just the same final apex.

In the orientation with half-gap word

    5123432151545151545154545433243533432123151215

the other admissible variant moves only the marked offset 210 to 214. At the normalized gap row the neighboring heights swap (2,4) to (4,2), preserving parity and span. At the first cut there is exactly one differing cell (index 31, zero based): 2 versus 0. At the second cut there are two differences, at 30 and 31, in the pattern (0,2) versus (2,0). At the third cut the full rows coincide. This also works on the reversed pair, with reflected indices. Both clocks should therefore share one state from cut three onward; a magnitude state queried before then still needs the switched mark.

**Arithmetic selector through 47.** If we measure the starting residue instead of the difference row, the variants first separate at 31. At every prime through 47 other than 31,37,41,47 they have identical allowable starts. The differences are:
- mod 31: offset 214 adds allowed starting class 7;
- mod 37: offset 214 removes class 8;
- mod 41: offset 214 removes class 32;
- mod 47: offset 214 removes class 19.

These are starting classes for the normalized offset tuple, not residue values of the moved prime. We do not claim the same equality for larger primes. In fact the arithmetic test can distinguish tapes that **every** late integer trajectory sees as identical. This is the small exact analogue of keeping a mark at a triangular seam until its own observer has finished.

## Standalone replay of the mechanism

```js
const g=[..."5123432151545151545154545433243533432123151215"].map(Number);
const sums=a=>{let x=0;return [0,...a.map(v=>x+=2*v)]};
const a=sums(g),b=a.map(x=>x===210?214:x);
const gaps=a=>a.slice(1).map((x,i)=>(x-a[i])/2-1);
let u=gaps(a),v=gaps(b),row=[];
const step=a=>a.slice(1).map((x,i)=>Math.abs(x-a[i]));
for(let j=0;j<4;j++){row.push(u.flatMap((x,i)=>x===v[i]?[]:[i]));u=step(u);v=step(v)}
if(JSON.stringify(row)!=="[[30,31],[31],[30,31],[]]")throw Error("erasure");
const allowed=(a,p)=>[...Array(p).keys()].filter(t=>a.every(x=>(x+t)%p));
const diff=[];
for(const p of [2,3,5,7,11,13,17,19,23,29,31,37,41,43,47]){
 const x=allowed(a,p),y=allowed(b,p);
 if(!x.length||!y.length)throw Error("not admissible");
 if(String(x)!==String(y))diff.push([p,y.filter(r=>!x.includes(r)),x.filter(r=>!y.includes(r))]);
}
if(JSON.stringify(diff)!=="[[31,[7],[]],[37,[],[8]],[41,[],[32]],[47,[],[19]]]")throw Error("selector");
```

This explains the witness family and its information loss; actual occurrence as consecutive primes is still conditional, and no overall Gilbreath proof is claimed.
