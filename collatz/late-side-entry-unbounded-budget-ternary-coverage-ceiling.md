# A 10.7% 3-adic ceiling for all late side-entry certificates on an initial odd Collatz ascent

This audit extends [Euclid's minimum-even ghost-tree compiler](https://github.com/eliottcassidy2000/math/blob/450be1ac23fe578912afaae3c0d5c92d696e6740/research/euclid-collatz-multirun-late-side-entry-ghost-tree-optimal-even-budget.md). We remove both the bound on the even budget and the requirement that the final reverse tail be pure odd. This is a limitation of one proof route, not a counterexample to Collatz or a statement about the natural density of convergent integers. [Tao's logarithmic-density theorem](https://arxiv.org/abs/1909.03562) has a different quantifier and is unrelated to this measure ceiling.

**Claim.** Fix a signed shortcut rail T_sigma, σ=±1, with odd step (3x+σ)/2 and even step x/2. Let n≥100, and n+σ be a unit modulo 3. Suppose the first r≥1 forward steps from n are odd. A side-entry certificate leaves the r-th successor by reverse E (doubling) and takes any legal reverse word to a smaller positive source. All such certificates, even pooled over r and all finite reverse word lengths, require n+σ to lie in a 3-adic open set of conditional unit Haar measure <107/1000. The 3-adic open set slightly overcounts the actual certificates. In particular nothing here implies its complement contains a positive integer satisfying a specified parity pattern.

Use shifted u=x+σ; inverse E is u→2u−σ and inverse O is u→2u/3 on multiples of 3. Start at (3/2)^r(n+σ) and truncate at the first u<n+σ. Up to that stop, each E multiplies by at least λ=201/101: for σ=+1 the current u≥n+1≥101, while for σ=−1 its multiplier exceeds 2. After r+h total O's and E total even steps, the first drop therefore requires λ^E(2/3)^h<1, with h≥1. Take the ghost prefix through just before the (r+1)-st O: it starts E, has r odd letters, e even letters, and ends at v with 3∤v, where v starts 0, E(v)=2v+1, O(v)=2v/3. These claims follow from the shifted identity u=2^(e+o−r)3^(r−o)(n+σ)−σv for o≤r, exactly as in Euclid's prefix; the next O is possible only on a unit ghost. In particular e≥2.

Now let the tail start O and stop at the first time the weaker multiplier λ^E(2/3)^h becomes <1, which is at or before the first actual drop. Tail words for a given ghost prefix are prefix-free. Each legal tail with h odd letters prescribes at most one residue of n+σ modulo 3^h: the coefficient of the input is a 3-adic unit at each successive divisibility test before dividing. This holds for arbitrarily interleaved E's.

Assign the tail letters auxiliary probabilities x=257/1000 for E and y=743/1000 for O. For θ=79/40, exact integer comparisons give x≥λ^(−θ) and y≥(3/2)^θ/3. If the tail has k even and h odd letters, its cylinder measure 3^(−h) is consequently at most x^(e+k)y^h, by the weak multiplier first passage. Since all prefix-free tails start O, their Bernoulli mass is ≤y. Hence the total unconditional 3-adic measure per ghost prefix is ≤yx^e. This comparison is for integer n≥100 and does not discard near-unit affine multipliers or exceptional short members of a progression.

**Explicit exact bound.** Let C_e count unit-ended ghost prefixes with e even and at least one odd letter. Their states are all distinct, since w=v+1 is the ordinary inverse tree of the positive 3x−1 shortcut rooted at 1, with its self-loop removed. Each state's w≤2^e because O decreases w off the root. Thus C_e≤2^e at every e. Enumeration through e=28 gives:
```
0,1,1,2,2,4,5,8,12,20,29,44,65,102,155,226,330,489,
739,1116,1675,2504,3756,5613,8434,12623,18951,28525
```
This enumerates E-layers, exhausting the legal O chain from every starting node in the layer and sending its E child to the next layer. All arithmetic is exact. Multiplying by 3/2 to condition on 3-adic units, the bound is
`(3/2)y [sum_{e≤28}C_e x^e + (2x)^29/(1−2x)] < 107/1000`
(approximately 0.106730153). The ghost vector list and the inequality can be replayed with:
```js
let layer=[[1,0]], C=[];
for(let e=1;e<=28;e++){
  let next=[],count=0;
  for(let [v,r] of layer){
    while(true){ if(r&&v%3)count++; next.push([2*v+1,r]);
      if(v%3)break; v=2*v/3;r++; }
  }
  C.push(count);layer=next;
}
if(257n**40n*201n**79n < 1000n**40n*101n**79n)throw Error("x");
if((3n*743n)**40n*2n**79n < 1000n**40n*3n**79n)throw Error("y");
let S=C.reduce((a,c,j)=>a+BigInt(c)*257n**BigInt(j+1)*1000n**BigInt(27-j),0n);
if(3n*743n*(486n*S+514n**29n)>=2n*107n*486n*1000n**28n)throw Error("bound");
```

**Next proof target.** A valid universal proof still needs a mechanism outside this initial-odd-rail side-entry family, or a reason the relevant positive integers hit the exceptional 3-adic cover even though it has small Haar mass. The next repeat pattern to test is 110, which replenishes leading 3-adic and 2-adic information differently. Do not treat this bound as a natural-density bound or even as exhibiting one uncovered positive integer; a countable open cover can contain a dense set of measure zero.

Archive lenses:
- [Collatz refuel-bill geometric code](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/collatz_refuel_bill_code_20261005.md): independent of the old fixed-parameter theorem, the prefix-free first stop pays a geometric mass here.
- [Session 77 ternary composition](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/05-knowledge/results/session77_ternary_color_20261027/README.md): count the actual marked input digits, not just the number of branches.
- [Markoff dyadic target-density rescaling](https://github.com/eliottcassidy2000/math/blob/510e26c407e0381951adb137ac9dc704861260c8/research/markoff-dyadic-uniform-target-full-distribution-and-moments.md): distinguish a Haar cover from its largest individual fiber and from actual integer frequency.
