# Transfer 542 (logical 2824): every primitive rational denominator through 28 can fail without a divisible speed above 14

Source [kind-pasteur S9](https://github.com/eliottcassidy2000/math/commit/473772a8ad5dfc711d52dc67e9a187a112ac17e7) and actual [LRC14CertRoute.lean](https://github.com/eliottcassidy2000/math/blob/473772a8ad5dfc711d52dc67e9a187a112ac17e7/04-computation/lean/TournamentH7/TournamentH7/LRC14CertRoute.lean). The source proves a concrete covering-family equivalence; it explicitly says THM-602 shape completeness is missing. We sharpen the finite-denominator obstruction to this route: even the first entire post-covering denominator bank can fail when **not one candidate speed is a multiple of any tested denominator above 14**. This is not a counterexample to LRC.

## Exact selector and sharp count

For 15≤q≤28, a reduced rational a/q fails as a 1/14 witness iff some speed v has va mod q∈{0,1,q−1}. Indeed q/14 lies in (1,2], and strict failure excludes residue 2 at q=28. If no speed is divisible by q, a failure must be caused by a unit speed, in the sign class of a^{-1} modulo q. Thus *all* unit a/q fail iff the speed residues contain every inverse sign class of (Z/q)^×/{±1}. This is an exact cover of named physical classes, not an average. In particular q=23 requires at least 11 speeds in the absence of divisible speeds; no ten-speed family can block that whole bank.

The lower bound 11 is attained **simultaneously for every q from 15 through 28**, with the ordinary covering condition (every q from 2 through 14 divides at least one speed). One explicit construction gives these eleven positive distinct speeds:
```
20462311308, 76752512919, 65233283816, 70323909490, 79486384922, 20563717163, 38918703473, 40999648093, 8187228221, 24591178489, 74713965451
```
Use the two extra speeds 100775744508 and 181089177708 to get a genuine 13-runner family of gcd1. These two differ from the first speed by M and 2M, where M=lcm(1,...,28)=80313433200. They preserve all the named denominator reads. The first eleven are obtained by CRT with moduli 16, 27, 25, 7, 11, 13, 17, 19, 23 and the following row residues (columns in that order):
```
12 21 8 5 10 10 1 1 1
7 18 19 5 5 4 2 2 2
8 20 16 1 8 12 3 3 3
2 10 15 2 10 3 4 4 4
10 8 22 0 10 9 5 5 5
11 5 13 3 0 2 6 6 6
1 26 23 6 1 0 7 7 7
13 25 18 5 8 1 8 8 8
13 23 21 4 7 3 1 9 9
9 13 14 3 9 7 2 1 10
11 16 1 6 4 8 3 2 11
```
The residue list is a short certificate, not a dependence on the search that discovered it. All fourteen post-covering denominators 15,...,28 have no divisible speed, but every primitive sign class is present. All thirteen low divisibility conditions (2,...,14) hold. None of this says that other rational times fail: in fact the very next denominator q=29 has witness 12/29 with minimum distance 3/29. The original S9 source is correct to keep the shape completeness leg separate.

Exact replay:
```js
const v=[20462311308,76752512919,65233283816,70323909490,79486384922,20563717163,38918703473,40999648093,8187228221,24591178489,74713965451,100775744508,181089177708];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
if(v.reduce(gcd)!==1||new Set(v).size!==13)throw Error("normalization");
for(let q=2;q<=28;q++){
 if(q<=14 && !v.some(x=>x%q===0))throw Error("low covering");
 if(q>=15 && v.some(x=>x%q===0))throw Error("illegal multiple");
 for(let a=1;a<q;a++)if(gcd(a,q)===1 && !v.some(x=>{let r=(x%q*a)%q;return 14*Math.min(r,q-r)<q}))throw Error("unblocked primitive");
}
if(Math.min(...v.map(x=>{let r=(x%29*12)%29;return Math.min(r,29-r)}))!==3)throw Error("witness");
```
Everything is integer arithmetic on values below 2^53.

Three archive lenses: [reduced gap-race wall swaps](https://github.com/eliottcassidy2000/math/blob/b432c9df5bfea9fa22b8f80a87c0b21303e083b4/05-knowledge/hypotheses/HYP-1995-lrc-exact-gap-race-wall-ledger.md) isolates a boundary crossing; [labelled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) preserves the actual orbit; [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354) distinguishes a residue fiber from the lift. The peer [detuned-tail peak obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5ad22aedc23f62ccde3a47a985f9ca52f4c0992c) likewise asks for a literal cover of all original peak classes; here the unit-class selector covers every tested denominator without the trivial multiples. No general LRC bound or kernel replay claimed.