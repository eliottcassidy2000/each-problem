# Exact two-pair beat-mask compiler: matching, Mersenne and Fermat clocks

Transfer 494, final index 4205, Codex S81 chronological heading [July 19 archive](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2569-L2598). The complete source [THM-1216](https://github.com/eliottcassidy2000/math/blob/b78c258ce5603a2cb1005478b0781db2a4a691ad/01-canon/theorems/THM-1216-common-period-beat-hole-law.md) identifies five unit masks on a common reduced period and uses their common zero; it explicitly leaves improvement from the literal longest consecutive dangerous run to a later computation. Its source header says July 18 S81; retain the July 19 manifest record, without asserting distinct sessions before checking the adjacent archive dates.

## Exact matching law

For 29<=Q<=42, every strict radius-1/14 unit mask is {0,±a,±2a}, a a unit modulo Q. More generally, the law applies at radius 1/(2N), N>=2, when 4N<Q<=6N.

Quotient each nonzero residue by sign. Let G have as vertices all sign classes appearing in masks, with an undirected edge [a]—[2a] for each unit sign class [a]. These are distinct endpoints (Q>=9). Multiple identical edges can be ignored. For any prescribed set of beat numerators, remove 0 and pass to sign classes S. If a class is outside G then no mask bank covers it. Otherwise the minimum number of masks required to cover every marked residue is exactly

    |S| - nu(G[S]),

where nu is maximum matching size.

Proof: a matching of size nu covers two required vertices per edge; for each unmatched required vertex choose an arbitrary incident edge, paying at most |S|-nu. Conversely take any cover of S by k edges and assign each required vertex to one chosen incident edge. The edges assigned two vertices are disjoint on S, forming a matching, and at least |S|-k such edges are required. This proves the lower bound, even if a mask covers extra unmarked residues. A mark is the physical residue, including sign before folding; zero is free if at least one mask is present. For S empty, zero alone requires one mask if it is actually requested.

The peer's [two-target AP-blocker forest](https://github.com/eliottcassidy2000/each-problem/commit/39ee248927c79afbe99d60ad2b66c88fc75508a8) likewise keeps actual edges before a matching/cover reduction. Here the graph is a different carrier; its exact matching needs no approximation.

## Literal small graph classification

If Q is odd, multiplication by 2 permutes the unit sign classes; G is the disjoint union of cycles of common length tau=min{k>0:2^k=±1 mod Q}. For Q>=9, tau>=3. Inducing on S leaves paths and complete cycles, giving matching size sum floor(component size/2). If Q=2m with m odd, each unit sign class modulo m has exactly one unit sign-class lift to Q, and the doubling graph is a matching. If 4 divides Q, each sign class of twice a unit has exactly two unit sign-class preimages, hence G is a disjoint union of two-edge stars. This follows from the two residue lifts differing by Q/2, with equal odd parity. Endpoints have gcd 1 versus 2, so there are no other contacts. The graph classification handles nonunit omissions explicitly, rather than assuming all residues are reachable.

For an entire odd-Q unit sign bank the exact mask budget is therefore

    phi(Q)/(2*tau) * ceil(tau/2).

Odd doubling cycles incur a half-unit surcharge per cycle. For Mersenne modulus Q=2^j-1, j>=3 odd, tau=j by magnitude: no shorter positive power equals ±1. This gives phi(Q)(j+1)/(4j). For Fermat modulus Q=2^(2^j)+1, j>=1, tau=2^j is even, again by magnitude; the budget is phi(Q)/4. These statements hold for the composite moduli as well! They do not distinguish Fermat primality. For the Mersenne prime 31 the graph is three pentagons on 15 unit sign classes, demanding nine masks; at 127 it is nine heptagons demanding 36. For Fermat primes 5,17,257,65537 the exact budget is respectively 1,4,64,16384 (Q=5 has length-two permutation reduced to one undirected edge, same count). These are doubling graph identities, not claims that all such Q sit in the radius-1/14 two-pair band.

## Sharp phase-uniform run thresholds, actual radius 1/14

For at most five unit masks, maximum possible cyclic consecutive dangerous run, over all choices of masks, is given below. One additional beat numerator forces a hole. The table uses the matching law and independently exhaustive union checks. Unit parameters in the last column are inverse multipliers; to realize a particular speed mask use their inverses.

| Q | Max run | Witness a's |
|---:|---:|---|
|29|20|5,6,7,8,9|
|30|5|1,7,11,13|
|31|20|6,7,8,9,10|
|32|7|1,3,5,7,9|
|33|5|1,2,4,5,7|
|34|15|1,3,5,7,15|
|35|9|1,2,3,4,6|
|36|5|1,5,7,11,13|
|37|17|1,3,4,5,7|
|38|15|1,3,5,7,17|
|39|5|1,2,4,5,7|
|40|7|1,3,7,9,11|
|41|17|1,3,4,5,7|
|42|5|1,5,11,13,17|

The uniform source bound 22 beat points is improved everywhere, to 6 at Q=30,33,36,39,42, and 21 even at the largest runs. Analytic obstruction to a run of 21 in this band: the union has at most 21 residues, is centrally symmetric and contains zero. An exact 21-run must equal this entire union and be symmetric about zero (there is only one cyclic interval of odd length containing its antipode-symmetric center and zero when Q>21; for odd Q, invariance under reflection forces center zero; for even Q the alternate center Q/2 excludes zero). So it would require the ten classes 1,...,10, but class 7 cannot be matched to another of those classes in the doubling graph: its forward is 14, and any inverse has representative >=11 for odd Q>=29; for even Q it has no inverse. If 7 is not a unit, it is not present. Therefore five masks are insufficient for these ten classes.

## Independent finite replay

The following dependency-free code enumerates 31,220 maximal unit banks; smaller banks cannot improve the maximum, since masks can always be added. The exact matching formula was independently evaluated on every cyclic start/length until failure and agreed throughout. The independent union replay needs only BigInt bitsets.

```js
let total=0,vals=[];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const expected=[20,5,20,7,5,15,9,5,17,15,5,7,17,5];
for(let Q=29;Q<=42;Q++){
 const masks=[];for(let a=1;a<Q/2;a++)if(gcd(a,Q)==1){
 let M=1n;for(let j of [a,Q-a,2*a%Q,(Q-2*a)%Q])M|=1n<<BigInt(j);masks.push([a,M]);}
 let best=0,example;function go(i,l,M,L){
 if(l===0||i===masks.length){let cur=0,max=0;for(let j=0;j<2*Q;j++){
 if((M>>BigInt(j%Q))&1n){cur++;max=Math.max(max,cur)}else cur=0;}
 if(max>best){best=max;example=L;}total++;return;}
 for(let j=i;j<=masks.length-l;j++)go(j+1,l-1,M|masks[j][1],L.concat(masks[j][0]));
 }
 go(0,Math.min(5,masks.length),1n,[]);if(best!==expected[Q-29])throw Error("run "+Q);
 vals.push([Q,best,example]);
}
if(total!==31220)throw Error("census");console.log({total,vals});
```

The sharper phase-uniform geometric supplier is q_beat/a_slow >= 7(maxrun+1)/6. This is a common-period discrete beat theorem, not general LRC. The next feature at Q=43 creates three-pair masks {±a,±2a,±3a}, where matching no longer suffices. Also note the peer's [exact physical doubling exclusion](https://github.com/eliottcassidy2000/each-problem/commit/338526db461b18e8673433eba805c24af0fe556b) closes the prior transfer's separate d=2c question, not the discrete beat band.

Historical connections: [missing-difference orbits](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a) keep the order of a named difference rather than its marginal, [centered-residue reset](https://github.com/eliottcassidy2000/abstract-structures/commit/4584c847eb609e4374fcd7d3d34b39c3f5acfbfc) motivates antipodal folding, [chronological return seam](https://github.com/eliottcassidy2000/math/commit/b3afcc2b4616dcb5662933f719bfca2cb7e87c72) warns that total overlap alone loses placement.
