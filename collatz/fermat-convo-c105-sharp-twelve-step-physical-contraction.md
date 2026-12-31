# C105: the sharp twelve-odd-step contraction, with physical affine carry

## Source receipt and scope
Read all of C105 (conversation F0D0483V8P9, UTF-16 [1050374,1054817), 1,147,554-unit corpus FNV d581282c): the conditional Legendre annular bound, the one-to-many reconstruction diagram, and the six end-of-session anchors (finite-field 7/21/63, aliquot 57/41/400, dyadic mediator, Dynkin rank joins, twelve-step Collatz threshold, and local cubic Banach reconstruction). The prime-gap hypothesis remains conditional: for n≥128, 8 log²(n)<2n+1 follows from monotonicity of log²(n)/n and log 2<0.7. With p the last prime below n², its successor must then lie in the next square interval. The finite sieve is not a global proof. The present extension concerns the twelve-step anchor, not a proof of Legendre, Chan–Pak, or ordinary Collatz.

## Theorem
Let T(x)=(3x+1)/2^v₂(3x+1) on positive odd integers, and let K be the sum of the valuations over r successive applications. At r=12, the following sharp maximum ratios T¹²(x)/x hold:
|x range|K lower bound|maximum|unique attaining x → T¹²(x)|
|---|---:|---:|---|
|odd x≥3|19|155/145|145 → 155|
|odd x≥3|20|103/193|193 → 103|
|odd x≥3|21|1/3|3 → 1|
|odd x≥5|21|155/581|581 → 155|

In particular the smallest integer K threshold guaranteeing T¹²(x)≤cos(π/8)x for every odd x>1 is **20**, not 21. The threshold 19 fails at the displayed actual integer. The threshold 21 is much stronger than required. The fixed point x=1 must be excluded.

### All-height bound
Write k_i≥1, S_i=sum_{j≤i} k_j and K=S_r. The exact affine identity is
2^K T^r(x)=3^r x+Σ_{i=1}^r 3^(r−i)2^S_(i−1).
Each suffix K−S_(i−1)≥r−i+1. Hence for K≥k₀,
T^r(x)/x ≤ 3^r/2^k₀ + [(3/2)^r−1]/x.
This carries the additive term; it is not a bare multiplier test. For any rational target R=p/q>3^r/2^k₀ the ratio is strictly below R whenever
x > M=floor(q(3^r−2^r)2^k₀ / [2^r(p2^k₀−q3^r)]).
Thus the strip above M is proved by a single inequality and only the literal integers below it need checking. For the four rows M=2327,4793,1610,9629 respectively. No assumption of a periodic orbit or independent physical blocks is used. The exact finite verification below also proves uniqueness.

### General finite exact maximum compiler
For any r≥1, k₀≥r, and odd lower bound L≥1, every positive valuation word (k₁,…,k_r) with total k₀ is realized by precisely one odd residue class modulo 2^(k₀+1). Induct: after a fixed prefix of sum S_j, the corresponding x=r_j+2^(S_j+1)t has j-th iterate y=y₀+2·3^j t. Exact next valuation k requires (3y+1)/2 to have valuation k−1, a single class in t modulo 2^k because its coefficient is odd. Choose (k₀−r+1,1,…,1), and its smallest lift x₀≥L; x₀<L+2^(k₀+1). Its exact ratio R₀ exceeds 3^r/2^k₀ by the strictly positive affine carry. Compute M with R=R₀. Searching all odd x from L to M with K≥k₀ yields a maximum, actually attained, for the infinite admissible set, with a primitive-recursive height bound: since R₀−3^r/2^k₀≥1/(2^k₀ x₀), M≤3^r 2^k₀(L+2^(k₀+1)). This is a fixed-horizon exact compiler, not a uniform stopping-time bound in x.

### How much of the input register is certified?
Among odd inputs the exact finite valuation words have natural density 2^(−K). Summing the binomial composition count yields
P(K<20)=Σ_{k=12}^{19} binom(k−1,11)2^(−k)=11773/65536,
so the K≥20 physical contraction criterion has natural density 53763/65536. Concatenated finite words retain their cylinder law, hence a bank of b successive twelve-step blocks all failing this *valuation criterion* has exact density (11773/65536)^b; the count follows from a finite set of residue classes, not a random-model approximation. This does not guarantee a successful block sends the current iterate below the *original* seed, nor preclude a sparse exceptional integer. In contrast, [Parmenides's nine-block reset certificate](https://github.com/eliottcassidy2000/each-problem/commit/07124c8e277a9c75e22cd53059775e28b04a6a5c) counts actual backward first-visit starts in one alternating mask. A correct transfer between the two requires names and accumulated intervening growth, rather than comparing the respective numerical rates.

## Exact executable check (JavaScript, BigInt)
```js
function iter(x) {
  let y=x,K=0;
  for(let j=0;j<12;j++){
    y=3n*y+1n;
    while(y%2n===0n){y/=2n;K++}
  }
  return [y,K];
}
let rows=[[19,155n,145n,3n],[20,103n,193n,3n],
 [21,1n,3n,3n],[21,155n,581n,5n]];
for(const [k,p,q,L] of rows){
  const d=p*2n**BigInt(k)-q*3n**12n;
  if(d<=0n)throw Error("nonpositive gap");
  const M=q*(3n**12n-2n**12n)*2n**BigInt(k)/(2n**12n*d);
  let count=0,hits=[];
  for(let x=L;x<=M;x+=2n){
    const [y,K]=iter(x);
    if(K<k)continue;
    count++;
    if(y*q>p*x)throw Error("false bound");
    if(y*q===p*x)hits.push([x.toString(),y.toString(),K]);
  }
  console.log(k,M.toString(),count,hits);
}
// (19,2327,1023,145→155,K19); (20,4793,1973,193→103,K20);
// (21,1610,600,3→1,K25); (21,9629,3613,581→155,K21).
```

Structural sources read before deriving: [same-address descent](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/same-address-descent/README.md), [annular physical window](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/physical-windows-and-aggregate-debt.md), and [variable contact and dual continuation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/fermat-variable-contact-inverse-gate.md).
