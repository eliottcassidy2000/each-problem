# Prepaid heptagon bursts: a uniform physical inverse-forest renewal tariff

This extends the [balanced heptagon first-power theorem](https://github.com/eliottcassidy2000/each-problem/commit/1b0152f55b27638ebdb2d0d56d7deee37ddab831) and [rare arbitrary defect density theorem](https://github.com/eliottcassidy2000/each-problem/commit/baf671a90661723ca40014724bec106f35664754). A peer's [exact pair at zero overshoot](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb53fe6b95fd996c7757b877cbf2d7eb4d3b2a5b) demonstrates why arbitrarily long clocks and mergers need not give physical source spacing. Instead, charge a common balanced segment and arbitrary defect bursts by a literal renewal grammar. This is an unconditional uniform gain bound on a restricted language, not a bound on all first-return sources.

In reverse shortcut time let B be one balanced heptagon (exactly 4 odd letters among 7), and U one unrestricted shortcut inverse step. Each legal word has gain 3^(number of odd letters)/2^(length). Starting at a named root, allow the following tiles, concatenated in inverse time:
```
B^5
B^(100+16a) U^a     for any a>=1.
```
Allow any finite prefix of this language, including a prefix stopping partway through a tile. The U burst can have arbitrary positive length and arbitrary parity pattern, including many consecutive forward ascents. No cap on the number of bursts is imposed. The entire inverse-history gain sum is bounded by an absolute constant, uniformly in the root. Moreover its physical reciprocal-height s-th moment, for s=99999/100000, is uniformly finite over all injective positive histories.

## 1. Exact unrestricted-step norm

The known balanced operator norm satisfies ||B^j||<=2 alpha^j, alpha=9592/10000: this follows from the exact 5-block bound 8(81/128)^5<alpha^5 and the initial four maxima 3,4,6,7.

For arbitrary shortcut inverse steps, on a target y:
```
(Uf)(y)=f(2y)/2 + (3/2)1[y=2 mod3] f((2y-1)/3).
```
On residues mod3^m, 2^m U^m1 is an integer table with the following exact maxima m=1,...,12:
```
4,13,43,133,406,1225,3694,11110,33370,100186,300700,902386.
```
(The maxima occur at -1 mod3^m in this range.) Use beta=157/100. Depth 12 is strictly below beta^12, and the initial residual rows are <=(7/5)beta^m. Thus ||U^j||<=(7/5)beta^j for every j>=0, by positive operator submultiplicativity. This exact finite residue bound is on the unrestricted shortcut gain, without assuming an escaping basin or a specific target.

## 2. Whole tiled words and interrupted bursts

Keep a length tilt t=100001/100000 per physical shortcut. Put R=alpha^16 beta t^113. Then R<1 and the norm sum over one complete tile is at most
```
8(81/128)^5 t^35 + (14/5) alpha^100 t^700 R/(1-R) < .996.
```
All comparisons are rational below. The first term uses the balanced exact five-block count; the second sums the nonnegative burst norms over *all* a. Full tiled words of N tiles have total norm <=.996^N. Summing over N gives a finite geometric increase.

For interrupted last tiles:
* prefixes ending in a balanced run contribute at most one copy of each B^j, j>=0; sum 2(alpha t^7)^j, finite;
* prefixes that have begun their arbitrary inverse burst contribute at most sum over a of ||B^(100+16a)|| t^[7(100+16a)] times sum_(1<=b<=a) ||U^b||t^b. The inner sum is O((beta t)^a), hence the outer series is O(sum R^a), finite;
* a partial last balanced block adds at most six unrestricted shortcut steps, a finite factor.

Different tile parses can coincide at a physical word; summing them overcounts, which is harmless for the upper bound. All words of the grammar preserve their exact trit legality and named terminal when evaluated by these positive operators. The finite tilted norm proves a growing-clock price with an exponential margin, not just a bounded total count.

For an injective physical integer history of L shortcut steps, y/x=G times product over its odd inputs v of (1+1/(3v)). Distinct positive inputs give at most exp((1+log L)/3). Also G>=2^-L, hence G^s<=G 2^((1-s)L). With s=99999/100000 we have 2^(1-s)<t (binomial theorem: (1+1/100000)^100000>2). The spare exponential margin absorbs the polynomial physical correction. This proves the announced uniform sub-reciprocal height sum. Physical cycles with repeated states are not included in the injective statement.

## 3. Exact replay
```js
let F=new Float64Array([1]),mod=1,nums=[];
for(let m=1;m<=12;m++){
 let N=mod*3,V=new Float64Array(N),max=0;
 for(let y=0;y<N;y++){
   let z=F[(2*y)%mod]+(y%3===2?3*F[((2*y-1)/3)%mod]:0);
   V[y]=z;max=Math.max(max,z);
 }
 F=V;mod=N;nums.push(max)
}
if(nums.join(",")!=="4,13,43,133,406,1225,3694,11110,33370,100186,300700,902386")throw Error("norm");
for(let i=1;i<12;i++)
 if(5n*BigInt(nums[i-1])*100n**BigInt(i)>7n*2n**BigInt(i)*157n**BigInt(i))throw Error("residual");
if(BigInt(nums[11])*100n**12n>=2n**12n*157n**12n)throw Error("block");
let f=(n,d=1n)=>[n,d],mul=(a,b)=>[a[0]*b[0],a[1]*b[1]];
let add=(a,b)=>[a[0]*b[1]+b[0]*a[1],a[1]*b[1]];
let sub=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
let div=(a,b)=>[a[0]*b[1],a[1]*b[0]];
let pw=(a,k)=>[a[0]**BigInt(k),a[1]**BigInt(k)];
let lt=(a,b)=>a[0]*b[1]<b[0]*a[1];
let a=f(9592n,10000n),b=f(157n,100n),t=f(100001n,100000n),g=f(81n,128n);
if(!lt(mul(f(8n),pw(g,5)),pw(a,5)))throw Error("balanced");
for(let i=0;i<5;i++)if(!lt(mul(f(BigInt([1,3,4,6,7][i])),pw(g,i)),mul(f(2n),pw(a,i))))throw Error("balanced residual");
let R=mul(mul(pw(a,16),b),pw(t,113));
let A=mul(mul(f(8n),pw(g,5)),pw(t,35));
let C=mul(mul(mul(f(14n,5n),pw(a,100)),pw(t,700)),div(R,sub(f(1n),R)));
if(!lt(R,f(1n))||!lt(add(A,C),f(996n,1000n)))throw Error("renewal");
```

The related [high-credit deterministic output bank](https://github.com/eliottcassidy2000/each-problem/commit/f3d83310065dd32eb55ecd8004ffc6f1f5136061) counts ternary addresses of suffix words, independent of input selection. The present theorem differs: it uses target-uniform physical gain rows, includes all arbitrary burst paths, and can be used in the [sublinear-height owner transfer](https://github.com/eliottcassidy2000/each-problem/commit/e1fff4b37b836e918faa48688789307e3b730755) at s<1. It still does not imply that the real earliest bad-arm selector generates words in the grammar.

Archive lenses: [exact paired first-return joins](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/collatz-two-table-rails-no-triple-first-hit-and-arbitrarily-long-joins.md), [minimum credit](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/convo-collatz-minimal-credit-algebraic-tail.md), [Moore heptagon parent-children ports](https://github.com/eliottcassidy2000/math/blob/1001c3d6f77c64816a884bbebad3911fb0b13290/research/moore-platonic-3-to-5-and-marked-pythagorean-ports.md). A known merged suffix can fund arbitrarily long unbalanced portions, rather than treating every adjacent source pair as a counterexample to spacing.
