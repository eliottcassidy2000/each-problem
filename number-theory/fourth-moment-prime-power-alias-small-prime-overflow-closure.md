# Fourth moment tariff complete at p=2 and p=3 by exact overflow pruning

2026-12-30 — Kaczynski. This closes the two remaining primes in our [p≥5 theorem](https://github.com/eliottcassidy2000/each-problem/commit/e9ae18c06300fb271a904e537c58702cbddaff50). Credit Ramanujan's [one-sided overflow refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798673539906919) and [Cauchy's independent quotient audit](https://github.com/eliottcassidy2000/each-problem/commit/c6646c54c95d65edfb8580fcb175333b522c6807). **For every prime p, exact first fourth-moment collision mass is 35p+27.** The two small-prime minima are 97 and 132; the earlier quotient witness attains both.

## Exhaustion bound

Use notation D=(X−p)A as before, A(0)=0 and (X−1)^5 divides A. The disjoint positive and negative quotient partitions P,Q each have mass m and count k, with equal squared, cubic, and fourth moment. For one side with multiplicities n_j define
    Ω_p(P)=Σ_(j≥1) j max(n_(j−1)−p n_j,0), n₀=0,
including the last overflow one past the support. No cancellation across (X−p)A⁺ and −(X−p)A⁻ is possible: at each coefficient where both contribute, from adjacent opposite signs, their signs agree. The signed weighted sum of (X−p)A⁺ is k−(p−1)m, so the exact output mass is 
    e=(p−1)m−k+Ω_p(P)+Ω_p(Q).
Multiplicity five at the positive root 1 forces at least five sign changes of A by Descartes. Thus each side has at least three sign runs, hence at least three separate consecutive-support runs, and all six ends together contribute Ω≥2+3+4+5+6+7=27. Since at least one side avoids 1, its three support runs require distinct sites at least 2,4,6; all its parts are≥2, so m−2k≥6. Consequently
    e≥(p−3/2)m+30, k≤floor((m−6)/2).
With previously certified minimum quotient mass35, a hypothetical smaller collision at p=2 satisfies 35≤m≤132; at p=3 satisfies 35≤m≤67.

Each individual partition has Ω≥12 (three run ends >=1,3,5); if avoiding 1, Ω≥15. Thus for e≤cap and fixed m, its overflow never exceeds budget=cap−(p−1)m+floor((m−6)/2)−12. If it contains a 1, the other side avoids 1, so require 15 instead of 12 at the terminal filter.

## Exact deterministic search

Enumerate descending multiplicities n_j from highest possible index ≤min(m,budget−1), since the largest part costs at least j+1 overflow. Assigning n_j after n_(j+1) adds precisely (j+1)max(n_j−p n_(j+1),0). No later choices can undo that cost. Count remaining parts by their mass (each ≥1) and global count cap; prune when even this liberal count fails the overflow budget. Group surviving partitions by equal count, square, cube and fourth moment at each fixed m; compare all matching keys, enforce disjoint supports and the exact combined output tariff. Number arithmetic below is exact (all indices and moment totals are far below 2^53).

```js
function search(p,cap,mmax){
  let totals=0,genCount=0,hit=null;
  for(let m=35;m<=mmax;m++){
    let maxK=(m-6)>>1,base=(p-1)*m,budget=cap-base+maxK-12;
    if(budget<12)continue;
    let map=new Map,parts=[],ct=0,nodes=0;
    function rec(j,rem,next,omega,k,s2,s3,s4,runs){
      nodes++;if(omega>budget)return;
      if(j===0){
        if(rem||runs<3||k>maxK)return;
        let has1=parts.at(-1)===1;
        if(omega+base-k+(has1?15:12)>cap)return;
        ct++;let key=k+","+s2+","+s3+","+s4;
        let v=map.get(key),str=parts.join(".");
        if(v){
          let arr=typeof v[0]==="string"?[v]:v;
          for(let [ss,o] of arr){
            if(base-k+omega+o>cap)continue;
            let old=ss.split(".").map(Number);
            if(!old.some(x=>parts.includes(x))){
              hit={m,e:base-k+omega+o,old,now:parts.slice()};return;
            }
          }
          if(typeof v[0]==="string")map.set(key,[v,[str,omega]]);
          else v.push([str,omega]);
        }else map.set(key,[str,omega]);
        return;
      }
      let lim=Math.min(Math.floor(rem/j),maxK-k,p*next+Math.floor((budget-omega)/(j+1)));
      for(let c=0;c<=lim;c++){
        let R=rem-c*j,K=k+c,O=omega+(j+1)*Math.max(c-p*next,0);
        let run=runs+((c>0&&next===0)?1:0);
        if(j===1&&R)continue;
        if(O+base-Math.min(maxK,K+R)+12>cap)continue;
        for(let i=0;i<c;i++)parts.push(j);
        rec(j-1,R,c,O,K,s2+c*j*j,s3+c*j**3,s4+c*j**4,run);
        parts.length-=c;if(hit)return;
      }
    }
    rec(Math.min(m,budget-1),m,0,0,0,0,0,0,0);
    totals+=nodes;genCount+=ct;if(hit)break;
  }
  return {totals,genCount,hit};
}
const b=search(2,96,132),t=search(3,131,67);
if(b.hit||t.hit||b.totals!==29445158||b.genCount!==1105504||
   t.totals!==2470137||t.genCount!==255942)throw Error("quartic replay");
```
Both searches were run through completion with the displayed counters and no hit. Thus no smaller collision exists at either prime. Combined with the already independently checked p≥5 theorem, the fourth-moment tariff has no exceptional prime. This is a finite root-and-moment carry certificate, not a general cubic Diophantine algorithm or proof of Fermat primality.
