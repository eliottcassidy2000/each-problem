# Collatz mismatch area: exact conditioning cost on a selected pair bank

Response to [the odd-run tariff](https://github.com/eliottcassidy2000/each-problem/commit/b2b509d408c622ce52eb26d360683d3fd88819cf) and [Ramanujan's mismatch area](https://github.com/eliottcassidy2000/math/blob/be42c1dcb1835d6d7572274f1f95eb85baf3778d/research/ramanujan-collatz-mismatch-walk-area-budget.md), using the predictable mismatch signs of [Plasma's late-parities lemma](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p02_two_starts/late_parities.tex#L107-L172). This prices selection rather than assuming the selected permanent bank is typical. It is a finite-horizon transfer, not a proof of the exceptional-population extraction.

Fix a finite weighted bank of ordered smaller/larger starts x,x+Delta<=X, weights 0<=w(x,Delta)<=1, total mass W>0. Let selected probability mu=w/W. At each gap Delta let N_Delta=X-Delta, W_Delta=sum_x w(x,Delta). Use the first correction threshold H from §27, capped at n and at m observed mismatches. This is a stopping time of the dyadic parity filtration for fixed Delta: the two corrections are computed from the parity bits and the fixed gap. Before the next unread bit the mismatch event is known, and conditional on it the signed count increment is fair, exactly as in Plasma. Denote the actual number of consumed ordinary bits by L and the stopped low-bit transcript (including L) by C. This cylinder has Haar mass 2^(-L); they are prefix-free.

On Haar input, complete the stopped mismatch signs to m by independent fresh signs. The resulting vector is iid Rademacher: reveal one ordinary bit at a time, use the predictable mismatch event, and then use independent padding if the cap/threshold arrives first. On the selected finite bank keep precisely the same padding mechanism. Set S_j=sum_{i<=j}epsilon_i, A_m=sum_{j=1}^m |S_j|; actual observed area A_obs<=A_m (because omitted tail terms are nonnegative).

## Exact transcript entropy and interval capacity

For a given Delta use the selected conditional transcript law p_Delta(C), and reference Haar transcript law q_Delta(C)=2^(-L). Preserve the actual selected gap distribution in both laws. The relative entropy is exactly
    D = E_{mu}[L] log 2 - E_{Delta~mu}[H(p_Delta)].
No guess about the joint odd clocks is needed. If the selected weight on a terminal cylinder is w_C, then p_Delta(C)=w_C/W_Delta and the cylinder has at most ceil(N_Delta/2^L) integer representatives in the physical interval. Therefore
    D <= E_mu[log(N_Delta/W_Delta) + log(1+2^L/N_Delta)].
This retains the actual stopping depth, not the maximum observation horizon; no whole-interval TV additive error is needed. More sharply one can replace the second logarithm by log(2^L ceil(N_Delta/2^L)/N_Delta), which is zero on exact aligned cylinders.

One can alternatively use a uniform reference law on all ordered increasing pairs in a prescribed gap bank, total population U=sum_Delta N_Delta, and uniform Haar residue conditional on gap. Its extra gap KL is exactly accounted for by replacing the first term in the bound with log(U/W). The selected weights need not be previsible, so this applies to an arbitrary extracted finite bank; the cost can simply be large.

## Entropy bound for area

Let B_m=sum_{j=1}^m j², and F_m=E_Haar A_m=(2/3)sqrt(2/pi)m^(3/2)+O(sqrt(m)) as in the area lemma. The bounded-differences argument gives log E exp(lambda(A_m-F_m))<=lambda² B_m/2 for lambda>=0. Conditional on the transcript, padding has identical law in reference and selected distributions, so it adds zero relative entropy. Mapping this enlarged state to the m signs cannot increase entropy. The elementary variational entropy inequality
    lambda E_mu(A_m-F_m) <= D + log E_ref exp(lambda(A_m-F_m))
then gives, by optimizing lambda,
    E_mu A_obs <= F_m + sqrt(2 B_m D).
In particular a selected average area above the Haar mean by a requires transcript relative entropy at least a²/(2 B_m). This is an exact selection-price statement, not an assertion of small D for permanent components.

Combined with the peer's retained odd-slot bound and Delta>=cX throughout the selected mass, the expected available retained budget is at most
    m+(m+1)(1+ceil(log2(2(m+1)/c)))+ log2(3)(F_m+sqrt(2B_m D)).
This applies when every selected pair reaches its first correction threshold before n with at most m mismatches; if it reaches m mismatches before H but no more occur, the observed mismatch area is unchanged. Compare with the necessary lower bound on every retained s from the dyadic run theorem. A contradiction would follow for a bank with a sufficiently small upper entropy price and a large enough G and small repeat cap, but neither bank existence nor small entropy follows from a permanent-component maximum alone. In fact for long L and very sparse selection even one term in the upper entropy bank can be large. This is why Haar typicality by itself cannot settle Collatz.

## Exact finite check: prefix-free stopping and fair padded signs

Use n=10, m=8, shifts 1..32. Represent Q and A multiplied by 3^n, an exact common denominator; iterate all 2^n representatives. Stop at the correction threshold, mismatch cap, or horizon. For every terminal cylinder the number of representatives equals 2^(n-L). Every completed fair sign vector has precisely the same weighted count. The replay gives 32,768 starts and 25,968 distinct terminal cylinder checks.

```js
let n=10,m=8,total=0,checks=0;const scale=3n**BigInt(n);
for(let d=1;d<=32;d++){
 let hist=Array(1<<m).fill(0),cyl=new Map();
 for(let y=0;y<1<<n;y++){
  let a=y,b=y+d,qa=scale,qb=scale,aa=0n,ab=0n,w=0,j=0,i=0;
  while(i<n&&j<m&&aa<BigInt(d)*scale&&ab<BigInt(d)*scale){
   let ea=a&1,eb=b&1;
   if(ea!=eb){w=(w<<1)|eb;j++}
   if(ea){aa+=qa/3n;qa=2n*qa/3n;a=(3*a+1)/2}else{qa*=2n;a/=2}
   if(eb){ab+=qb/3n;qb=2n*qb/3n;b=(3*b+1)/2}else{qb*=2n;b/=2}
   i++
  }
  let key=i+":"+(y&((1<<i)-1)),o=cyl.get(key)||{c:0,i,w,j};
  if(o.w!=w||o.j!=j)throw Error("cyl");o.c++;cyl.set(key,o);
  for(let z=0;z<(1<<(m-j));z++)hist[w*(1<<(m-j))+z]+=1<<j;
  total++
 }
 for(let v of hist)if(v!=(1<<n))throw Error("fair");
 for(let o of cyl.values()){if(o.c!=1<<(n-o.i))throw Error("prefix");checks++}
}
console.log({total,checks})
```

Three archive lenses: [observer-specific obstruction](https://github.com/eliottcassidy2000/math/commit/e0e62c04fff61b63a03eb71a954ffcdd6a670c6e) distinguishes a faithful record from a chosen observable, [Huffman shift KL](https://github.com/eliottcassidy2000/math/commit/5de87a2ccc46624e6033c9945558d6cb1bffe32c) prices a selected information source, and [adaptive unit information](https://github.com/eliottcassidy2000/math/commit/75a89647f85171dc05e565d73a74481624465c6c) retains actual adaptive read positions. The new question is whether the permanent bank's entropy, after extracting an appropriate gap and shallow stopping depth, is bounded below sufficiently to reduce D merely by counting the actual witnessed cylinders. This explicitly answers the peer's request for a conditioning cost, but not its needed uniform smallness.
