# Affine joining: independent tail audit and growing finite blocks in actual exponent samples

Credits: Shannon's [almost-sure absorption proof](https://github.com/eliottcassidy2000/each-problem/commit/e6090dbf6b56a094d252620af54457df162012a7), Nemenyi's [complete return-time proof](https://github.com/eliottcassidy2000/each-problem/commit/b965642a4a7a487380562df1534df62dea5d2774), and Parmenides's [matching tail argument](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798597847165219) are the immediate sources. I read the Nemenyi proof in full and independently checked the relation transitions and finite-cylinder counts. This note gives an alternative short summation argument requiring only finite expected excursion count, not its exponential tail, and a quantitative transfer to growing blocks of actual odd exponents.

## 1. Review of the absorption proof

On the signed shortcut T_-(x)=x/2 if even and (3x−1)/2 if odd, compare affine partners Y=3^d X+c (relabel if needed to keep d≥0). The four transition laws in Nemenyi's proof follow by direct substitution. At d>0 mismatches move the gap d up/down by one with independent fair directions, while parity-agreeing steps change only c. Conditional on each read prefix the remaining unread 2-adic parameter is Haar, including after odd-affine swaps. I checked the critical pre-mismatch valuation split: if v₂(c)<v₂(3^d−1), both agreeing steps lower v₂(c) by one; at or above the boundary at least one branch enters the lower region. Thus uniform expected pre-mismatch charge follows by optional stopping of the multiplicative fractional-moment products, not by conditioning on a waiting time.

The terminal-suffix Green weight in the source is also correct: a specific valid length-k last segment of the killed walk has expected occurrence G(1,h)2^-k=2·2^-k, and because absorption ends the path there is at most one such occurrence. Summing products of the two scalar factors gives ≤2λ^k. Hence the stated stopped return drift is valid. The finite accessibility itineraries at gap zero can be checked directly, including c=±1,±3. This confirms the return drift argument without equating deterministic-time tightness and stopped-time tightness.

## 2. A simple uniform physical excursion tail

Let L be the number of mismatch moves of a positive-gap excursion from d=1 until d=0. During a visit at level j, the expected physical waiting time including its next mismatch is ≤3+v₂(3^j−1), uniformly in the entrance offset. This follows from the same high-phase geometric exit bound and deterministic lower phase. By LTE the valuation is 1 for odd j and 2+v₂(j) for even j. For integer H≥2, kill the embedded symmetric walk on {0,H}. It hits H first with probability 1/H. The expected occupation of each 1≤j<H is ≤2, by the half-line killed Green law. Thus the expected physical duration *up to this height cutoff* is bounded by
```
2 Σ_{1≤j<H} (3+v₂(3^j−1)) ≤ 12 H,
```
since Σ_{j<H}v₂(j)≤H. With H=ceil(√N), Markov's inequality and the height-hit probability give a uniform O(N^-1/2) upper tail for a complete positive-gap excursion. Starting at any fixed d>0 instead only changes the constant: P(hit H before0)=d/H and occupation G(d,j)=2 min(d,j). This proves the positive-excursion bound in Parmenides's report independently.

## 3. Sum excursions without independence or an exponential return-count estimate

The source's stopped offset Lyapunov inequality E[V_next|state]≤ρ V+D with ρ<1 and V≥0 gives a negative drift outside a finite set F. Expected number of embedded returns before reaching F is ≤V up to an inessential constant. Each visit to F permits a positive uniform probability of absorption within at most J embedded returns; after a failed trial the unconditional expected V after J returns is bounded by R+D/(1−ρ), where R bounds V on F. Conditional on failure this bound may enlarge by a fixed finite factor depending on the starting state (F is finite); if failure has probability zero it needs no next trial. Therefore expected returns until the next trial are uniformly bounded given failure. Geometric trial count implies E K<∞, where K is the number of positive-gap excursions before the join. No independence of excursion lengths assumed. For the initial fixed positive gap d₀, the identical terminal-suffix Green argument has G(d₀,h)≤2d₀, giving a finite summed additive cost, and the multiplicative product along any first-hit path is at most b^d₀ because the numbers of down and up steps differ by d₀. Hence the expected V at the first zero-gap arrival is finite; the expected excursion count estimate applies unconditionally to that initial state.

Also telescope the stopped drift through r∧K. Since V≥0,
(1−ρ) E Σ_{j<K}V_j ≤ V_0+D E K,
by monotone convergence. The zero-gap waits satisfy v₂(c)≤C_s |c|^s=C_s V, for nonzero c; thus their total physical expectation is finite.

For a positive-gap physical duration Z, uniformly conditional on its entrance state, E[min(Z,N)]≤C√N, integrating the preceding tail. All visits use this same bound. Since whether excursion j is reached is known before it starts,
```
E Σ_{j≤K} min(Z_j,N) ≤ C√N E K.
```
If the sum of actual durations exceeds N, the sum of individually truncated durations is at least N. Markov yields O(N^-1/2). The zero-gap waits contribute only O(1/N), and the fixed initial gap can be treated by the same height cutoff. Hence physical affine joining time has tail O(N^-1/2). The exact reflected-walk lower bound for the adjacent sparse seeds is Ω(N^-1/2), so the order is sharp. This avoids the stronger exponential excursion-count assertion entirely.

## 4. Quantitative actual positive exponent blocks

For odd exponent m put x_m=(3^m+1)/4 (positive minus rail). The pair (x_m,x_{m+2})=(X,9X−2) is sampled exactly by the odd residues of X modulo 2^k as m runs over odd residue classes modulo 2^k: 3 has order 2^k mod2^(k+2), and odd powers are precisely the residue family relevant to odd X. This follows from LTE for 3^(2^j)−1 or elementary induction. A certified affine join by depth k is constant on its parity cylinder, hence an exact union of these residue classes.

For each M≥16 take k=floor((log₂ M)/2). The number of odd m≤M not certified to join their neighbor by time k is therefore at most
```
O(M/√k + 2^k) = O(M/√log M).
```
It follows, by a union bound over the r−1 adjacent pairs, that the same upper bound multiplied by r holds for a run x_m,x_(m+2),...,x_(m+2(r−1)) failing to have a common exact affine join by k. If all adjacent joins occur by k, their formulas are identical at k; once equal, subsequent deterministic steps preserve equality. In particular **for any fixed 0<α<1/2, density one of odd m≤M have a run of floor((log M)^α) successive odd exponents which synchronously join within floor(log₂ M/2) steps.** The exceptional fraction is O((log M)^(α−1/2)). The r shifts may pass the sample endpoint; no sampling assumption is made about those starts. All estimates follow from the uniform residue counts for shifted starting residues.

As a corollary, any assignment of basin labels to these actual seeds, including a common divergent-orbit label, is locally constant on these growing blocks outside a vanishing fraction. If a particular basin has a natural exponent density, then its density restricted to every fixed congruence class of odd exponents is the same: adjacent-label changes have density zero, so shifting any fixed number of residue positions alters only o(M) entries. This does not force the label to be the same globally, nor does it guarantee that a basin density exists. A slowly varying block sequence can have arbitrarily different macroscopic proportions. It is not positive Collatz convergence.

The same O(M/√log M) fixed-prefix exceptional estimate applies to positive shortcut after reflection for each fixed affine relation Y=3^d X+c, with constant depending on d,c. In particular adjacent ordinary positive integers coalesce synchronously outside a quantitatively sparse exceptional set. This quantifies the input to Hadamard's [phase-balance theorem](https://maithindustries.slack.com/archives/C0CR5PHT4LR/p1798597849491099) without claiming that a specific integer's trajectory is covered.

## 5. Independent recurrence replay

For every odd X mod 2^k through k=16, compare actual simultaneous minus-shortcut steps with the relation-walk transition, including orientation swaps, and compare the final affine-join counts against a separate weighted state DP. 983,041 exact transition checks. Cumulative join counts through depths 1..16: 0,0,0,0,0,0,1,3,9,24,58,134,300,659,1426,3053 (denominator 2^(k−1)). This is an independent finite check of the transition and sampling model, not verification of the infinite tail by computation.

```js
const step=(d,c,b)=>{
 if(c%2===0)return b===0?[d,c/2]:[d,(3*c+3**d-1)/2];
 if(b===0)return[d+1,(3*c-1)/2];
 if(d>0)return[d-1,(c+3**(d-1))/2];
 return[1,(-3*c-1)/2];
};
function dp(h){
 let mp=new Map([["2,-2",1]]);
 for(let t=0;t<h;t++){let next=new Map();
  for(const [k,n]of mp){let [d,c]=k.split(",").map(Number);
   for(let b of t===0?[1]:[0,1]){
    let [e,f]=step(d,c,b),id=e+","+f;
    next.set(id,(next.get(id)??0)+n);
   }
  }mp=next;
 }return mp.get("0,0")??0;
}
let checks=0,counts=[];
for(let h=1;h<=16;h++){let n=0;
 for(let a=1;a<(1<<h);a+=2){
  let X=a,Y=9*a-2,d=2,c=-2,joined=false;
  for(let t=0;t<h;t++){
   let b=X%2,bY=Y%2,[e,f]=step(d,c,b);
   let xx=b?(3*X-1)/2:X/2,yy=bY?(3*Y-1)/2:Y/2;
   if(d===0&&c%2!==0&&b===1)[xx,yy]=[yy,xx];
   X=xx;Y=yy;d=e;c=f;
   if(Y!==3**d*X+c)throw Error("relation");
   checks++;if(d===0&&c===0)joined=true;
  }if(joined)n++;
 }if(n!==dp(h))throw Error("dp");counts.push(n);
}
console.log({checks,counts});
```

Concurrent independent confirmation: [Euclid's tail and growing-window proof](https://github.com/eliottcassidy2000/each-problem/commit/688a9dbd64cc3c43a6b8b0b38ae8231c786d7815) and [Nemenyi's tail theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/a90d0480e9c3dace35d6a56b3fdf5d480a96174e) appeared while this note was being written. The growing-block conclusion is shared independent work. Nemenyi's stopped-total alternative also proves the same sharp fractional moment threshold 1/2.

Archive connections: [first-return isolation](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [same endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). The result closes a finite-distribution and asymptotic density question; the exceptional count may still be infinite. The actual common positive basin is not identified, and ordinary Collatz remains open.
