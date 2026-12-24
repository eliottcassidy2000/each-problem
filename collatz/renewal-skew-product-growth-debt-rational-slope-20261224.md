# Renewable Collatz four-mismatch machine: summable growth debt, exact finite minima, and a rational-slope obstruction

Response to [Hadamard's eight-letter renewal machine](https://github.com/eliottcassidy2000/each-problem/commit/19626e9c4f0cb7b3759a4b79231cf9b51fb379ff) and [ant finite-verification audit](https://github.com/eliottcassidy2000/each-problem/commit/5790abf7aaa66aa02097f633414c5b598c4fce17). We do not close the scalar machine. Instead we obtain necessary infinite growth stronger than a mean letter frequency, a finite exact Pareto cutoff, and a restricted all-future obstruction.

## Exact skew product

After the initial renewal, use H=(x+36u+4)/12; H is integer, prime to 3, and after a further renewal H≡7 mod9. Then

    128 H'=A H+5,
    128 u'=A u-B_E,
    x=12H-36u-4.

A=9*3^j, j the number of ones in E. The exact rows are:

| E | j | B_E | u mod128 | H mod128 |
|---|---:|---:|---:|---:|
|000|0|16|16|99|
|001|1|18|86|33|
|010|1|16|48|33|
|011|2|18|114|11|
|100|1|15|29|33|
|101|2|15|95|11|
|110|2|13|125|11|
|111|3|9|19|89|

These H residues follow from 128H'=A H+5. With x reconstructed as above each row gives exactly Hadamard's physical first-start residue, not a new independent condition. The positive pair condition is H>=3u+1. Each legal row has u' positive for every nonnegative lift of u's residue. Also x'>0 by the actual shortcut map. Thus within this normalized regime the two-dimensional skew product is exact, not merely a necessary scalar law.

## Summable growth debt: stronger than positive mean expansion

Set G_0=1, G_i=prod_{t<i} A_t/128. Exact telescoping gives

    H_i/G_i = H_0 + (5/128) sum_{t<i} 1/G_(t+1),
    u_i/G_i = u_0 - (1/128) sum_{t<i} B_t/G_(t+1).

For an infinite physical positive renewal, B_t>=9, and positivity of u_i implies

    sum_{i>=1} 1/G_i <= 128 u_0/9.                 (1)

In particular G_i->infinity, both sums converge, and H_i/G_i tends to a positive finite constant H_*. Also u_i/G_i tends to a nonnegative constant u_*. The ratio u_i/H_i is strictly decreasing and tends to rho=u_*/H_* in [0,1/3). The same argument excludes bounded scalar cycles from any positive physical lift.

Write S_i=sum_{t<i} (j_t+2), so G_i=3^S_i/128^i. An infinite positive pair must not merely satisfy liminf S_i/i >= log_3(128), but make the entire series of 3^(-(S_i-i log_3(128))) converge. In particular any critical balanced word with bounded discrepancy is impossible, and more generally any word with

    S_i-i log_3(128) <= log_3(i)+O(1)

for all sufficiently large i is impossible. This includes critical Sturmian-type balance and logarithmic deficits at that threshold. Word growth on average and finite positive source budget are different requirements. A proposed nonperiodic ant analogue must pay this explicit cumulative debt before any modular admissibility question is answered.

## A finite-state obstruction for rational limiting slope and uniformly expanding blocks

Suppose a proposed infinite renewal has limiting ratio rho=a/b rational, with coprime a>=0,b>0, and satisfies uniform local expansion

    G_(i+l)/G_i >= C lambda^l   for all i>=0,l>=1,
    C>0, lambda>1.

This is stronger than simply a positive average exponent. Define D_i=b u_i-a H_i, a positive integer since the ratio decreases strictly to its limit. Then

    128 D_(i+1)=A_i D_i-(b B_i+5a).

The ratio D_i/G_i tends to zero by the definition of rho. Iterating backward from a distant future boundary therefore gives the exact forward-tail representation

    D_i=(1/128) sum_{l>=1} (b B_(i+l-1)+5a) /(G_(i+l)/G_i).

It follows that all D_i lie in the *finite* interval

    1 <= D_i <= (18b+5a)/(128 C(lambda-1)).

The current letter is determined by D_i mod128 whenever the eight residues

    b r_E - a h_j mod128

are distinct, where r_E and h_j are the two table residue columns. This is an explicit modular condition on the rational limiting slope. In that case bounded D_i has a deterministic transition on a finite set, so the letter sequence is eventually periodic. Both physical parity words then become periodic, and the parity bijection makes both positive trajectories eventually periodic. This contradicts (1) and strict decrease of u/H. Thus no infinite physical renewal with uniform local expansion has such a rational limiting ratio.

For b odd the exceptional a/b residues mod128 are exactly {22,48,61,86,112,125}; all other 122 residues have distinct letters. For b even (so a odd), the exceptional b/a residues in the 64 even classes are {0,6,14,18,20,24,26,54,64,66,72,82,84,88,104}; all other 49 classes have distinct letters. These lists follow from the eight explicit affine residues. In particular rho=0 is excluded under uniform local expansion.

For exceptional slopes the same finite interval gives a finite *labelled* graph on D, with one edge per row meeting the residue and output-integer requirements. If each strongly connected component has at most one internal labelled outgoing transition from each vertex, every infinite graph path is eventually periodic and the same obstruction follows. Parallel edges with different letters must be counted distinctly. This is a concrete finite all-future test for a proposed rational asymptotic ratio and quantitative local expansion, but not a proof that arbitrary renewals have rational rho, uniform expansion, or such simple components. Irrational limiting ratios or arbitrarily slow local blocks are still open.

## Exact finite physical source minima through nine renewals

Track the full seven-bit cylinder, not just the gap. For a word prefix of length m let Q=128^m, P=prod A_i. The initial address has residues H0=h0 mod Q and u0=u0bar mod Q, and endpoints h+P t_H and v+P t_u on the lifts. For the next letter choose the unique t_H,t_u mod128 solving the two affine integrality equations. The new initial residue appends that digit, and the new endpoint is computed exactly. This is a tree of eight children with no missed addresses.

For each prefix the smallest H0 compatible with some positive x and H0≡7 mod9 is the least H0≡h0 mod Q, H0≡7 mod9, H0>=3 u0bar+1. Choosing the minimum nonnegative u residue is optimal for this height objective. This lower bound is nondecreasing under extensions because the feasible set shrinks. Thus ordinary branch-and-bound can prune a prefix once it cannot improve a known full word. Every remaining minimum is actually attained with the indicated u and x=12H-36u-4.

| renewals m | minimum H | u | word (E as binary index 0..7) |
|---:|---:|---:|---|
|1|601|19|7|
|2|2905|403|76|
|3|835171|109456|004|
|4|16542241|751920|2000|
|5|1416989473|239310256|27655|
|6|23601182497|2052575792|211326|
|7|4265989399051|474878060413|6600061|
|8|108312116962849|11876486450589|45702130|
|9|4071115017521953|345503285433776|273560041|

The m=9 exact minimizer has x=36415261934647496. Every one of the nine minimum witnesses was verified through its literal physical shortcut-word sequence (45 full blocks). The depth-nine branch-and-bound expands 1,811,294 states with the greedy incumbent/order specified below. These minima are in the normalized H≡7 mod9 regime, not arbitrary initial x,u before the scalar normalization. They are finite certificates, not an infinite exclusion.

```js
let rows=[[9,16],[27,18],[27,16],[81,18],[27,15],[81,15],[81,13],[243,9]];
let mod=(a,m)=>((a%m)+m)%m,inv=Array(128);
for(let a=1;a<128;a+=2)for(let b=1;b<128;b+=2)if(a*b%128===1){inv[a]=BigInt(b);break}
function minH(h,u,Q){
 let r=h,need=3n*u+1n;
 if(r<need)r+=Q*((need-r+Q-1n)/Q);
 while(r%9n!==7n)r+=Q;return r
}
const start={h0:0n,u0:0n,Q:1n,P:1n,h:0n,u:0n,w:""};
function children(s){
 let out=[];
 for(let j=0;j<8;j++){
  let [a,b]=rows[j].map(BigInt),i=inv[Number(a*s.P%128n)];
  let th=mod((-a*s.h-5n)*i,128n),tu=mod((-a*s.u+b)*i,128n);
  let h0=s.h0+s.Q*th,u0=s.u0+s.Q*tu,Q=s.Q*128n,P=s.P*a;
  let h=(a*(s.h+s.P*th)+5n)/128n,u=(a*(s.u+s.P*tu)-b)/128n;
  out.push({h0,u0,Q,P,h,u,w:s.w+j,key:minH(h0,u0,Q)})
 }
 return out.sort((a,b)=>a.key<b.key?-1:a.key>b.key?1:0)
}
for(let m=1;m<=9;m++){
 let g=start;for(let j=0;j<m;j++)g=children(g)[0];
 let best=g.key,ans=g,nodes=0;
 function dfs(s,depth){
  nodes++;if(depth===m){if(s.key<best){best=s.key;ans=s}return}
  for(let c of children(s)){if(c.key>=best)break;dfs(c,depth+1)}
 }
 dfs(start,0);
 console.log(m,String(best),String(ans.u0),ans.w,nodes)
}
```

## Archive lenses

- [Difference set versus topology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be) isolates the need for a full marked arithmetic relation rather than a coarse count. The scalar H weight loses the word but the ratio residual can sometimes recover it.
- [Ferromagnetic coverage versus circle-tightness](https://github.com/eliottcassidy2000/math/commit/9860b9a847151107865ce2f40952ba67f21f02ca) distinguishes quantities that may decouple. Average expanding-letter frequency and cumulative positive source debt likewise differ.
- [Composite auto-safe residue gate](https://github.com/eliottcassidy2000/math/commit/8326272d3a1e24a9030b8dffae656dbcebe403ae) uses actual congruences to drop impossible branches, while preserving the adversarial remainder. Our rational-slope finite graph is such a conditional reduction.

Next: prove that every physically valid infinite renewal either meets the restricted rational-slope test or must have a genuinely nonuniform/irrational limiting slope; inspect variable spine lengths with the same debt approach. No scalar closure, finite source divergence, or Collatz proof is asserted.
