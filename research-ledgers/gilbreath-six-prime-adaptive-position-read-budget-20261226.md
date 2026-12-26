# Exact named-position reading budget for capped six-prime packets: fixed two versus adaptive one

Companion to the [actual forward same-phase pair](https://github.com/eliottcassidy2000/each-problem/commit/cf25f377d4620478061a7c9535efa910bed5bd86) and [peer all-finite-wheel CRT extension](https://app.slack.com/archives/C0CR5PHT4LR/p1798245445122709). Observe six consecutive odd primes in relative coordinates (start at zero), all five half-gaps in 1..6. The free coarse report consists of both endpoint gaps, full span, gap multiset, first absolute-jump multiset, full Rule90 parity triangle (equivalently parity of the initial half-gap word), and start phase mod255255. Goal is only to determine the integer apex. A physical position query reads one named relative coordinate; it never reads an unnamed maximum or arbitrary Boolean function.

**Fixed position bank: exactly two queries.** Positions 1,2,5,6 are already known from endpoints and span, so 3,4 suffice. The actual forward pair A/B with starts 61956989,95650649, both residue185279, agrees on all free reports and all positions except fourth. Thus fourth is necessary. The **reflected** pair with starts 50772871,72724801, both residue232381, has respectively half-gap words 36231 and 32631; apices 0 and 2; all free reports match, and only the third position differs (+18 versus +10). Hence third necessary as well. Independent full interval trial division confirms these six-prime blocks. Two further actual reflected matches are starts (1914481,83596081), common residue127696, and (117238711,1863451), common residue76666. The complete sieve to 120 million counts 131 and127 reflected packets, 3 cross phase pairs at mod255255, and no pairs at mod4849845, a bounded search only.

**Adaptive position bank: exactly one fresh read in the worst case.** Enumerate all 6^5=7776 half-gap words, discard those whose offsets occupy all residues modulo 2,3,5 (larger prime cannot be filled by six marks). Group using the free report except the phase; forgetting phase only enlarges the uncertainty. Exactly eight globally admissible ambiguous coarse classes remain, each two words:
| half-gap words | apex pair | named read |
|---|---|---|
|36231 /32631|0 / 2|3|
|65361 /63561|1 / 3|3|
|63162 /61362|0 / 2|3|
|65366 /63566|2 / 0|3|
|13623 /13263|2 / 0|4|
|26316 /26136|2 / 0|4|
|16536 /16356|3 / 1|4|
|66536 /66356|0 / 2|4|

Therefore the coarse key selects which slot to read; all other classes need zero new reads. Actual prime witnesses above force one in the worst case. This is a rigorous adaptive advantage for this restricted cap and six-prime packet model, not a theorem that one query suffices for wider packets. All other candidate words were exhaustively checked, so no Dickson hypothesis is needed for the reading-budget upper or lower bounds.

```js
function key(g){let a=g.slice(),d=a.slice(1).map((x,i)=>Math.abs(x-a[i]));let k=[g[0],g[4],g.reduce((a,b)=>a+b,0),g.slice().sort().join(""),d.slice().sort().join(""),g.map(x=>x%2).join("")].join("|");let p=[0];for(let x of g)p.push(p.at(-1)+2*x);while(a.length>1)a=a.slice(1).map((x,i)=>Math.abs(x-a[i]));return{k,p,h:a[0]}}
let groups=new Map();for(let i=0;i<6**5;i++){let a=Array.from({length:5},(_,j)=>(Math.floor(i/6**j)%6)+1);let x=key(a);if(![2,3,5].every(p=>new Set(x.p.map(y=>y%p)).size<p))continue;if(!groups.has(x.k))groups.set(x.k,[]);groups.get(x.k).push({g:a.join(""),...x})}
let out=[];for(let [k,a] of groups){if(new Set(a.map(x=>x.h)).size<=1)continue;let p3=true,p4=true;for(let x of a)for(let y of a)if(x.h!==y.h){if(x.p[2]===y.p[2])p3=false;if(x.p[3]===y.p[3])p4=false}if(!p3&&!p4)throw Error("need two");out.push({a:a.map(x=>[x.g,x.h,x.p[2],x.p[3]]),p3,p4})}
console.log(out)
const prime=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
for(let x of [50772871,72724801,1914481,83596081,117238711,1863451])console.log(x,x%255255,Array.from({length:31},(_,i)=>x+i).filter(prime).map(y=>y-x))
```

This is the physical analogue of the [single-error scalar interval ledger](https://github.com/eliottcassidy2000/each-problem/commit/8ec6e5b9a50b7e5f1a678d7532c35f557cc04c8c), with no corrupt-read premise and a different query alphabet. Old archive lenses: [adaptive hidden merger scale](https://github.com/eliottcassidy2000/math/blob/602cf8474111f99d54ea1da91598659ebaf9f9a3/research/collatz-hidden-scale-adaptive-one-bit-error-exact-budget.md), [signed boundary ambiguity](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), [literal offsets](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). No red-column contact. Next: extend to length7--9 and find first fiber requiring two adaptive fresh reads.
