# Six-symbol reverse ANS: a uniform 9/4 Collatz inverse-cost certificate and a counting lower wall

Corpus pass 108/127, chunk71 (lines26838–27290). The source's three-symbol asymmetric numeral system and dyadic halving costs motivate a new named ternary potential. This is about choosing *backward histories on the ordinary plus rail*, not altering the forward map or proving convergence.

## 1. Exact finite-cost recurrence without truncation artifacts

For y positive odd and 3∤y, let C_r(y) be the minimum total halving exponent of a legal r-odd-step inverse path y→…→z in which every vertex remains a 3-unit, allowing all positive exponents. The inverse is I_k(y)=(2^k y−1)/3. A valid predecessor is positive odd automatically. Its parity of k is determined by y mod3; unit legality is I_k(y)≠0 mod3.

For either parity of k, precisely one of the three residues modulo6 is forbidden by the mod9 address. Among the first two exponents of that parity (1,3 or 2,4) at least one is legal. So C_r≤4r and every cost is ≥r. This proves the DP cutoff, rather than assuming a bounded alphabet.

C_r is exactly a function of y mod3^(r+1): feasibility and the next address depend on the division by3, consuming one ternary digit. Set C_0=0 on units. For M=3^(r+1), reduce 2^k y mod M first, then divide its difference from1 by3. If that residue is a unit, take k+C_(r−1)(z mod M/3). The minimizing recurrence may stop when k+(r−1)>the current best, as every further step costs at least one.

Exact results with the **unrestricted** optimum (9,060,580 candidate transition checks; integer arithmetic):
|r|unit endpoints|min|max|# maximizers|first maximizer|mean cost (exact)|
|---:|---:|---:|---:|---:|---:|---:|
|1|6|1|4|1|7|13/6|
|2|18|2|7|1|25|77/18|
|3|54|3|10|1|79|341/54|
|4|162|4|12|3|79|1337/162|
|5|486|5|14|9|79|4923/486|
|6|1458|6|17|1|2023|17457/1458|
|7|4374|7|19|3|565|60371/4374|
|8|13122|8|21|6|1654|204923/13122|
|9|39366|9|23|9|2023|685633/39366|
|10|118098|10|25|19|9475|2268169/118098|
|11|354294|11|27|33|34585|7434611/354294|
|12|1062882|12|29|54|26809|24183901/1062882|

The uniform worst at r=12 is 29, not 48 of the uniquely forced restricted four-exponent example. Average 22.7531 is below 2r for this finite depth; do not extrapolate the average by concatenation, since selected successor distributions need not be uniform.

```js

(()=>{
 let prev=new Int16Array(3),rows=[];
 for(let r=1,M=9;r<=12;r++,M*=3){
  let curr=new Int16Array(M),hist={},max=0,min=4*r,tot=0,firstMax=0,numMax=0,sq=0,calls=0;
  let powers=[1];for(let k=1;k<=4*r;k++)powers[k]=(2*powers[k-1])%M;
  for(let y=1;y<M;y++)if(y%3){
   let best=4*r;
   for(let k=(y%3===1?2:1);k<=best-(r-1);k+=2){
    let z=((powers[k]*y)%M-1)/3;calls++;if(z%3===0)continue;
    let c=k+prev[z];if(c<best)best=c;
   }
   curr[y]=best;hist[best]=(hist[best]||0)+1;
   if(best>max){max=best;firstMax=y;numMax=0}if(best===max)numMax++;
   min=Math.min(min,best);tot+=best;sq+=best*best;
  }
  rows.push({r,M,min,max,firstMax,numMax,mean:tot/(2*M/3),tot,hist,calls});
  prev=curr;
 }
 return rows;
})()

```

## 2. All-depth constructive upper bound

There exists a deterministic choice of k in {1,2,3,4,5,6}, reading only the current residue mod3^10, such that every positive odd unit endpoint admits an infinite legal reverse history and for every prefix r,
[
\boxed{K_r\le\left\lfloor\frac{9r+27}{4}\right\rfloor.}
]
No future digits or oracle are needed for the choice. The same signed inverse certificate for I^-_k(y)=(2^k y+1)/3 follows by replacing the residue y by −y; it is not a sign-switching strategy.

Proof by a finite exact potential. Let P=3^9=19683, M=3P=59049. Find an integer function w on unit residues modP, range 0…27, such that for **every** unit y modM there is a k≤6 with
[
4k+w((2^k y−1)/3\bmod P)\le9+w(y\bmod P),
]
and a unit successor. The division uses the marked y modM and the correct exponent parity. Start w=0 and repeatedly replace w(y mod P) by the maximum of its current value and the minimum of the right predecessor tariffs 4k−9+w(z), for each of its three unit lifts to M, using a frozen old w per iteration. At iteration46 it stabilizes with exactly the stated range. The code below replays it and separately checks **all 39,366 lifted rows** by integer comparisons. Therefore the certificate is the verified inequalities, not any assumption about iteration convergence. Each chosen witness costs at most6. For the smallest legal witness satisfying the tariff the exact counts over all lifts are
[
11000,11000,6561,6561,2122,2122
]
for k=1,…,6. Pairing within each of the three equal columns is a literal symmetry of counts here; it is not equidistribution along chosen paths.

Summing the inequalities along an actual integer reverse path telescopes w and gives 4K_r≤9r+27. Every predecessor is a new legal positive odd unit (repetitions permitted). Thus this proves the uniform pressure on the **minimum** total cost, independent of the maximum multiplicity of histories. It is not a claim every inverse path obeys this cap or that each predecessor is smaller.

```js
(()=>{
 const m=9,P=3**m,M=3*P,num=9,den=4;let w=new Int16Array(P),iter=0,stable=false;
 for(iter=1;iter<=100;iter++){
  const v=new Int16Array(w);let changed=false;
  for(let y=1;y<M;y++)if(y%3){
   let best=10000;
   for(let k=y%3===1?2:1;k<=6;k+=2){let rem=((2**k)*y)%M;if(rem%3!==1)throw Error("parity");let z=(rem-1)/3;if(z%3)best=Math.min(best,4*k-9+w[z]);}
   if(best>v[y%P])v[y%P]=best;
  }
  for(let y=1;y<P;y++)if(v[y]!==w[y])changed=true;
  w=v;if(!changed){stable=true;break}
 }
 let max=0,min=Infinity,kmax=0,checks=0,hist={},khist={},worstSlack=Infinity;
 for(let y=1;y<P;y++)if(y%3){max=Math.max(max,w[y]);min=Math.min(min,w[y]);hist[w[y]]=(hist[w[y]]||0)+1;}
 for(let y=1;y<M;y++)if(y%3){let wit=0;
  for(let k=y%3===1?2:1;k<=6;k+=2){let z=(((2**k)*y)%M-1)/3;if(z%3&&4*k+w[z]<=9+w[y%P]){wit=k;worstSlack=Math.min(worstSlack,9+w[y%P]-4*k-w[z]);break}}
  if(!wit)throw Error("invalid "+y);kmax=Math.max(kmax,wit);khist[wit]=(khist[wit]||0)+1;checks++;
 }
 if(!stable||max!==27||min!==0||checks!==39366||kmax!==6)throw Error("census mismatch");
 return {m,P,M,iter,stable,min,max,kmax,checks,hist,khist,worstSlack};
})()
```

The potential acts as a small finite carry register analogous to ANS: high-cost choices spend stored credit. Here the symbols reflect actual halvings and a literal modular constraint, not a freely chosen parity generator. No assertion that this is an optimal potential or that 9/4 is the true limiting maximum.

## 3. Universal entropy floor

There are exactly binom(C,r) positive words of r exponents with total cost≤integer C (stars and bars, summing over the possible costs). Each fixed word survives on exactly a 3^(−r) fraction of the 2·3^r unit endpoint residues modulo3^(r+1). To see this, choose either nonzero initial residue modulo3 and apply the ordered affine forward word. Its image modulo3^(r+1) has one exact residue mod3^r and two of the three lifts, because the 2^K denominator is a 3-adic unit. Conversely those endpoint residues are exactly the legal unit inverse histories; positivity follows on positive odd representatives.

Union bound, with no independence assumption, gives
[
\Pr[C_r(y)\le C]\le 3^{-r}\binom{C}{r}.
]
In particular the threshold v solving v ln v−(v−1)ln(v−1)=ln3 is v=1.64179412077… . For C≤(v−ε)r the fraction of endpoints having any such path decays exponentially (Stirling, or the elementary entropy binomial upper bound). This gives liminf E[C_r]/r≥v and liminf(max C_r)/r≥v; the maximum rate exists by subadditivity of max C_r because every unit path can be continued by a separate optimal block. The lower bound v exceeds log₂3≈1.58496: a universal choice of reverse histories cannot simply demand the classical contraction threshold. For the maximum we now have
[
1.641794…\le\lim_{r\to\infty}\max_y C_r(y)/r\le 9/4.
]
These are uniform statements over physical positive representatives, using their actual ternary address, not a probabilistic claim about a fixed positive forward orbit. A path with small reverse cost would often be growing in the forward direction; choosing one such predecessor cannot force descent from a given integer.

For completeness the endpoint-averaged unrestricted Kraft weight Σ_words 2^{-K} is exactly 3^{-r} since Σ_{k≥1}2^{-k}=1. This is compatible with Duda's [asymmetric numeral systems](https://arxiv.org/pdf/0902.0271): the code budget and legal address coverage are different observables. The peer [weighted restricted history](https://github.com/eliottcassidy2000/each-problem/commit/ddefb59acd8ee76e626f7e62a6a0089cf8ff4a11) as well as Hadamard's integer max-sum certificate in the discussion address the number and weight of histories, whereas the present theorem minimizes cost.

## 4. Archive lenses and next proof obligations

* [Curvature/lattice-norm recursion carriers](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2943-lrc14-tiling-solid-recursion-carriers.md): the three Euclidean tilings retain different image/fiber marks. In the reverse register the precision loss is exactly one ternary digit per jump, while the chosen symbol consumes k binary digits. The finite potential stores the asymmetry.
* [Twin-sandwich 2,4,6,8 tetrahedron](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/twin_sandwich_2468_tetrahedral_gate_20261209.md) separates blocked/unit/double flags. Here exactly one of the three parity-compatible exponent classes is blocked at the 3² wheel, and the six-symbol alphabet resolves the two alternatives without conflating primality.
* [Fourth-power addresses, cubic digits and prime packets](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/micro_macro_descent_atlas_20261205/FOURTH-POWER-ADDRESSES-CUBIC-DIGITS-AND-PRIME-PACKETS.md): the 2,3,5 support bit does not remember orientation and unit depth. We explicitly preserve parity and all ten retained ternary digits. Modular existence is upgraded to an actual positive inverse at each step.
* Shannon's [7/4 forward intervention price](https://github.com/eliottcassidy2000/each-problem/commit/4456c39ba9e0333cbfcece0f3bc34dc4237d98d4) changes the sign of the forward rule; we never do that. The price here is choosing a history backward under the original plus map. The two directions are not interchangeable; this does not replace the intervention strategy by an equivalent proof.

Next: can a deeper exact potential lower the 9/4 coefficient to 2 (or even to the entropy floor), and can a *named fresh rival* at the first spill be forced at total cost sufficient for certified smaller integer height? There is no unrestricted Collatz conclusion, no 7/4 forward valuation bound, and no claim of inverse count equality with the tournament or tiling counts.
