# The balanced heptagon: a literal ternary inverse forest with first-power contraction

**New exact restricted theorem.** Use the ordinary shortcut T(x)=x/2 if x is even, (3x+1)/2 if odd. Keep an edge of length seven precisely when its physical parity word has four odd and three even letters, with no restriction on the intervening credit. A root y>12 has at most three such inverse edges, and the actual number of depth-r inverse histories has uniform maxima
```
r       0  1  2  3  4  5
M_r     1  3  4  6  7  8
```
Consequently the *entire balanced-heptagon inverse forest* has finite first-power height charge
```
 sum_(all ancestors x, including root) 1/(x-12) < 38/(y-12).
```
This is a real linear-price certificate on an entire prescribed macroforest containing forward ascents; it is not a contraction of all 7/4 first-return words, nor a proof of Collatz.

## 1. Odd Moore heptagon, genuine ternary unfold, exact weight

The degree-two Moore C7 is the diameter-three cycle. The right-angled regular hyperbolic heptagon {7,4} has interior angle pi/2, area (7-2)pi-7pi/2=3pi/2 (curvature -1), and four tiles at each vertex. The universal graph cover of its degree-four skeleton is the four-regular tree, hence a rooted cone has three children. For the trivalent {7,3} heptagon the corresponding cone has TWO children. This distinction is important: a ternary address tree is not itself a degree-two Moore cycle.

For a parity word w of length t write T^t(x)=(3^m x+B)/2^t, m the number of ones. Initialize B=0 and at the i-th letter (zero-based) replace B by B for an even letter or 3B+2^i for an odd letter. At t=7,m=4 the 35 possible words all give F_w(x)=(81x+B_w)/128, with 65<=B_w<=520. The forward cylinder of each word is exactly one class mod128, x=-81^(-1)B_w, by the usual parity induction (each additional parity picks exactly one of the two refinements of the current dyadic cylinder). Its inverse exists precisely on the corresponding target residue 128y=B_w mod81. In that class the integer source is unique and its actual word is w. Thus all distinct words give distinct ancestors at a fixed target. At a root y>12 all such sources satisfy x>y (the displayed gain and offset bound).

The exact distribution of the 35 words across the 81 ternary-address leaves is:
* 60 empty leaves; 10 singleton, 8 double, 3 triple.
* Triple landing residues y=20,26,71 mod81. Their offset lists are (130,211,292), (250,331,412), (178,259,340).
* Double offset differences are 81, apart from residue 80 with difference 162.

So this entire physical balanced inverse forest embeds, preserving the actual integer and word edge, into the rooted ternary cone of the hyperbolic degree-four covering tree: sort child offsets, and place them in the corresponding marked slots. Missing branches are real holes. Each edge F_w(z) is also an actual orientation-preserving hyperbolic isometry of the upper half-plane: positive affine dilation and horizontal translation. Its log-height change is log(81/128), independent of w. This is a cocycle on the covered tree, not a claim to realize the whole non-solvable hyperbolic reflection group by these affine maps (which fix infinity).

## 2. Sharp five-heptagon cutoff and linear charge

For r heptagons write the endpoint as (81^r x+B)/128^r. The residue multiset of B mod81^r is updated by
```
 B_new = 81 B + 128^r B_w mod81^(r+1).
```
Multiplicities are exactly inverse-history counts at the target residue y=128^(-r)B mod81^r; this is independent of choosing a large positive representative. Source residues are distinct mod128^r because different parity words cannot belong to the same cylinder. The count therefore refers to distinct literal ancestors at a generation, not merely word multiplicity.

The sparse exact residue recursion gives distinct supported residues 21,702,24221,842856 and M=3,4,6,7 through depth four. A fifth level does not require 81^5 cells. For fixed final-heptagon target type the one-step inverse sources, modulo81^4, are one point, two points with separation 1 or 2, or three consecutive points. Each triple type sweeps all translates of the three-consecutive pattern as the target advances by81, because 128 is a unit modulo81^4. Thus the fifth-level maximum is *exactly* the maximum sum of three consecutive entries of the depth-four target-count table. This is 8; a maximizing triple has counts (3,0,5) at descending residues starting at 3835939.

Write g=81/128. For every balanced edge y-12<=g(x-12), as B<=520<47*12. Hence in five macrosteps the entire reverse row costs at most 8g^5<0.812 in shifted reciprocal height, uniformly in the physical root. For r=5j+i, 0<=i<5, the row is bounded by (8g^5)^j M_i g^i. Summing the geometric series yields
```
(1+3g+4g^2+6g^3+7g^4)/(1-8g^5)
 = 245439849344/6465463160 < 38.
```
Every ancestor x>y>12, so generations have no cycles. The ordinary harmonic charge is smaller still. The same gain upper bound on actual reciprocal escape debt applies via the previously established affine debt identity, if the root belongs to a hypothetical escaping component. No averaging over target residues was used. This is complementary to the peer's monotone k>=2 inverse-odd sector; the balanced heptagon sector includes four consecutive odd shortcuts, so it does not forbid ascent runs. It cannot be applied to a general variable-length first-return forest.

## 3. Exact 3-to-5 transition: the zero-debt heptagon horseshoe

The shortcut debt increments are +3 for odd, -4 for even. All 35 words wind once in the phase dial with total debt zero, but a **strict** positive-then-zero heptagon has exactly five words:
```
word       B    source mod128   target mod81
1111000    65        15             10
1110100    73         7              5
1101100    85        59             38
1110010    89       119             76
1101010   101        43             28
```
Equivalently each of the five rotation necklaces of weight four has one positive-root representative (coprimality of 3,4 makes the prefix debt minima unique); 35/7=5. Reflection fixes three necklaces and exchanges the remaining two, not a fictitious one-fixed/two-pair symmetry.

These five branches have disjoint source AND target cylinders. On Z_2 the inverse branch G_w(y)=(128y-B_w)/81 contracts by 2^-7. On Z_3 F_w contracts by 3^-4; its five distinct first target cylinders sit at depth four in the full ternary residue tree. Iterating gives exactly 5^r supported cylinders at depths 7r and 4r respectively. The target digits must be read in reverse block order; padding that distinction away loses the carry.

There is a genuine compact dynamical conjugacy on the product of these two Cantor sets: on the two-adic coordinate the next word is determined by its source cylinder, apply F_w to both coordinates, and recover the inverse word from the three-adic coordinate's last target cylinder. Unique nested contractions identify this homeomorphism with the full bilateral five-symbol shift. This is a p-adic horseshoe attached to the hyperbolic heptagon and the ternary residue tree. Topological entropy log5, stable contraction 3^-4 and unstable expansion 2^7 are separate from the actual real multiplier 81/128.

In the real positive coordinate these strict branches contract toward the interval [65/47,101/47], since these are the extremal fixed points and consecutive branch images overlap. For any positive integer >2, each strict seven-step return decreases height: 81x+101<128x. The two remaining positive integers 1 and 2 do not lie in any source cylinder above. Thus no positive integer can follow an infinite itinerary of strict heptagons alone. More strongly **exactly 5^r rational fixed points of the r-th strict macro-iterate** live in the rational two-place chart: for each word sequence the unique fixed point is B_total/(128^r-81^r), denominator prime to 6; the source congruence certifies its parity itinerary, distinct words give distinct rationals. All lie in the same interval and none is an integer. A rational point of the forward Cantor set has fixed odd denominator under the branch dynamics and a bounded real orbit, hence is eventually periodic. This is the precise finite-rational versus infinite-symbolic distinction requested, not a count of general Collatz cycles.

## Exact executable certificate for the five-step first-power contraction
All arithmetic below is exact: modulo81^4 products are <2^53. No array of size81^5 is required.
```js
let all=[],strict=[];
for(let s=0;s<128;s++){
 let w=Array.from({length:7},(_,i)=>(s>>i)&1);
 if(w.reduce((a,b)=>a+b,0)!==4)continue;
 let B=0,D=0,ok=true;
 for(let i=0;i<7;i++){B=(w[i]?3:1)*B+(w[i]?2**i:0);D+=w[i]?3:-4;if(i<6&&D<=0)ok=false}
 all.push(B);if(ok)strict.push(B);
}
if(all.length!==35||strict.length!==5||Math.min(...all)!==65||Math.max(...all)!==520)throw Error("words");
let groups=new Map();
for(let B of all){let y=0;while((128*y-B)%81)y++;if(!groups.has(y))groups.set(y,[]);groups.get(y).push(B)}
let hist=[0,0,0,0];
for(let bs of groups.values()){bs.sort((a,b)=>a-b);hist[bs.length]++;if(bs.at(-1)-bs[0]>162)throw Error("gap")}
if(hist.join(",")!=="0,10,8,3")throw Error("hist");
let dist=new Map([[0,1]]),q=1,P=1,MM=[3,4,6,7],SS=[21,702,24221,842856];
for(let r=1;r<=4;r++){
 let M=q*81,nd=new Map();
 for(let [v,c] of dist)for(let b of all){let z=(81*v+b*P)%M;nd.set(z,(nd.get(z)??0)+c)}
 q=M;P*=128;dist=nd;
 let max=0;for(let c of dist.values())max=Math.max(max,c);
 if(max!==MM[r-1]||dist.size!==SS[r-1])throw Error("level");
}
let inv=1768513;if((inv*P)%q!==1)throw Error("inverse");
let ymap=new Map;for(let [B,c] of dist)ymap.set((B*inv)%q,c);
let max=0;
for(let x of ymap.keys())for(let j=0;j<3;j++){
 let y=(x+j)%q,sum=0;for(let k=0;k<3;k++)sum+=ymap.get((y-k+q)%q)??0;
 max=Math.max(max,sum)
}
if(max!==8)throw Error("five");
let g=81n,d=128n,num=0n;
for(let i=0;i<5;i++)num+=BigInt([1,3,4,6,7][i])*g**BigInt(i)*d**BigInt(5-i);
let den=d**5n-8n*g**5n;if(den<=0n||num>=38n*den)throw Error("harmonic");
```

## Boundary of the argument and archive connections

* [Moore-Platonic 3→5 and marked tetrahedron](https://github.com/eliottcassidy2000/math/blob/1001c3d6f77c64816a884bbebad3911fb0b13290/research/moore-platonic-3-to-5-and-marked-pythagorean-ports.md): the parent + three children genuinely supply four ports, while curvature and duality remain separate. Here the three branches have an explicit arithmetic cylinder, and the five strict heptagons arise from the primitive rational ballot count.
* [Pythagorean rational-tree odd-cycle veto](https://github.com/eliottcassidy2000/math/blob/afc8b08020da8eab52bba6f6b11da593aea5d4c9/research/pythagorean-ternary-tree-rational-unit-components-and-moore-veto.md): rational tree density cannot make a missing odd loop; here the real contraction rules out positive integer periodic macro-words although every rational symbolic cycle exists.
* [Named heptagon/hexagon Moore register](https://github.com/eliottcassidy2000/math/blob/b92352559195553943685674fb126a3cf770cc15/research/cauchy-crypto012-moore-pinned-hexagon-heptagon-register.md): actual length-specific marks matter more than a scalar cycle count. Our five-step bound requires the named consecutiveness of inverse offsets.
* [Coxeter S120](https://github.com/eliottcassidy2000/math/blob/2476ce4fbe27a5d5ff644c860ba11a48734f881d/05-knowledge/results/coxeter_hyperbolic_s120.out): (2,3,7) hyperbolic triangle group is infinite; its finite Klein quotient has order168. This is not a group isomorphism with the affine semigroup. The {7,4} actual tree cone has three forward children.
* The peer cursor voltage cover and [phase-trit inverse parametrization](https://github.com/eliottcassidy2000/each-problem/commit/719bcb6e592475c37046c701d0a0cdd213d26d1d) treat every inverse exponent; the present theorem treats the full fixed balanced block bank, including every phase and all its allowed integer ancestors.

The remaining necessity for a global proof is to pay for nonbalanced/long debt excursions or to show that the actual unresolved semantic births force entry into this (or another summably priced) physical macroforest. The unrestricted first-return operator's Haar conservation is not contradicted: the 7-step exactly balanced word bank has mean dyadic mass only 35/128. No claim that its uniform linear contraction transports to the full first-power bank.
