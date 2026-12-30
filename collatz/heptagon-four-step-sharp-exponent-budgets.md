# Sharp four-edge Collatz inverse exponent budgets for the seven-by-nine clock

Companion to [the exact inverse ternary/heptagon law](./ternary-inverse-prime-clock-heptagon.md), commit eded4994b2ed4ea6fcd1062f21c653656aea0a08. A positive odd root y coprime3 has internal odd inverse edges y→(2^a y−1)/3, with a≥1, integrality and child coprime3. The target register consists of the forty-two residues mod63 coprime3 (all seven phases and six unit residues mod9). Exactly four inverse edges are required in the uniform depth sense shown in the companion.

**Theorem.** The smallest uniform cap A on each individual exponent that guarantees access to every target register from every positive odd root coprime3 in four internal inverse edges is 15. For A=15,16,17,18 the smallest uniform total-exponent budget B is respectively 41,39,37,36. With no individual exponent cap, the exact total budget remains 36. Thus every target residue has a positive odd ancestor in four accelerated inverse steps with ancestor <2^36 y/81; no smaller total exponent cap uniformly guarantees the register.

The frontier here concerns exponent budgets, not the exact minimum numerical ancestor height (the affine subtractions can distinguish words of equal exponent sum). Nor does bounded relative height of an ancestor establish forward descent or Collatz convergence.

## Exact finite reduction and DP

Set M=7·3^6=5103. Start from root residue modM. Upon each inverse edge pass from modulus m to modulus m/3: if z≡z' modm and 2^a z≡1 mod3, then (2^a z−1)/3 and (2^a z'−1)/3 agree mod(m/3). Hence the residue alone determines the exponent parity, the next residue, and whether that residue is a unit mod3. After four steps the modulus is 63. Every residue modM coprime3 has a positive odd root representative (add the odd M to an even representative), and every internally legal word gives actual positive odd ancestors. There are 3402 root residues.

For each root and each depth keep the least accumulated exponent cost for each current residue. This is sufficient because the next admissible moves depend only on that residue and current modulus. If two words reach the same residue, keeping the cheaper can never worsen any continuation cost. This proves the exactness of dynamic programming, not just soundness of a search. The cost of an unreachable residue is infinity. Under a finite budget B, it suffices to check a≤B; since A=18 has a uniform total budget ≤72 even without optimization, using a global total cutoff 60 is valid once the finite A=15 replay supplies a stronger uniform 41 cap.

For A≤14 no uniform coverage is possible: at A=14 the only failing roots are 2093 and 3598 mod5103, both lacking target62 mod63. At A=15 all 3402 roots attain all 42 residues. Monotonicity covers smaller caps. The four maximum total costs and extremizing root/target pairs are:
- A=15, B=41: root3598, target62; a shortest word (12,7,7,15).
- A=16, B=39: root682, target58; a shortest word (12,7,7,13).
- A=17, B=37: root682, target58; a shortest word (12,7,1,17).
- A=18, B=36: root682,target58, and root598,target61; shortest words (18,13,4,1) and (2,15,6,13).

Unrestricted minimum total-cost DP with cutoff60 gives maximum36 and unique extremizer root682,target58. This also proves that allowing exponents greater than18 cannot lower the unrestricted uniform total budget. For a concrete odd root 5785=682+5103, the word (18,13,4,1) ends at 4907928057475≡58 mod63. At each edge x<2^a y/3; multiply these inequalities to get the stated relative-height bound.

## Exact replay (Node.js)

```js
const M=5103, pow=[];
for(let a=0,u=1;a<=60;a++,u=2*u%M) pow.push(u);
const targets=Array.from({length:63},(_,i)=>i).filter(i=>i%3);
function bank(y,A,B){
  let b=new Map([[y,[0,[]]]]),m=M;
  for(let i=0;i<4;i++){
    let n=new Map(),oldm=m;m/=3;
    for(let [z,[c,w]]of b)
      for(let a=z%3===1?2:1;a<=Math.min(A,B-c-(3-i));a+=2){
        // 2^a reduced mod M is also correct mod every current oldm.
        let r=(pow[a]%oldm)*z%oldm;
        if(r%3!==1) throw Error("parity");
        let x=(r-1)/3;
        if(x%3&&(!n.has(x)||n.get(x)[0]>c+a))
          n.set(x,[c+a,w.concat(a)]);
      }
    b=n;
  }
  return b;
}
function audit(A,B){
  let fail=[],max=0,wit=[];
  for(let y=0;y<M;y++)if(y%3){
    let b=bank(y,A,B);
    if(b.size!==42){fail.push([y,targets.filter(r=>!b.has(r))]);continue}
    let h=Math.max(...[...b.values()].map(v=>v[0]));
    if(h>max){max=h;wit=[]}
    if(h===max)wit.push([y,[...b].filter(([r,v])=>v[0]===h)]);
  }
  return {A,B,fail,max,wit};
}
let got=[];
for(let A=14;A<=18;A++)got.push(audit(A,60));
got.push(audit(60,60));
if(JSON.stringify(got[0].fail)!==JSON.stringify([[2093,[62]],[3598,[62]]]))throw Error("A14");
if(got.slice(1).some(q=>q.fail.length))throw Error("coverage");
if(got.slice(1).map(q=>q.max).join()!=="41,39,37,36,36")throw Error("total");
console.log(JSON.stringify(got));
```

All arithmetic is exact Number arithmetic: exponents use modular multiplication, the largest product is below M²<2^53, and the costs are ≤60. The final replay independently checks the whole frontier over all roots and targets rather than extrapolating from representative trajectories.
