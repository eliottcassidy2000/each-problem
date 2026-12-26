# Transfer 471 — prime-power lift masks and the complete binary residue-lift census

[Boxeph S122](https://github.com/eliottcassidy2000/math/commit/3035cf44a01088bf8ed4c0972fc48404437d085b) reports the 2/23 covering-restricted runner-up in height18. The [height64 strict spectrum](https://github.com/eliottcassidy2000/each-problem/commit/49894e0a884925785e0ec22517d1e456a8c296b2) changes the conclusion: every board with M<1/12 automatically blocks every q≤12, so all seven low-spectrum boards are covering. Its true restricted runner-up in that box is also 2/25.

## Whole binary residue-lift cube
Choose one of r,r+13 for each r=1,...,12. There are 4096 literal choices, exactly one nonprimitive (all even = 2[12]). Of the remaining 4095, 655 are covering, with 80 distinct covering maximum values. The most important six rows M≤2/23 are:

|lifted residues|M|maximizing phases in (0,1/2]|covering?|
|---|---|---|---|
|none|1/13|1/13,2/13,3/13,4/13,5/13,6/13|true|
|12|1/12|1/12,5/12|false|
|6|2/23|4/23|true|
|4,6|2/25|6/25|true|
|2,6|2/23|4/23,11/23|true|
|1,3,5,7,9|1/12|1/24,5/24,7/24|true|

The two-lift mask {4,6} beats the single-lift {6} in this cube: 2/25 <2/23. The eleven-source-pair archive cannot assign an active pair simply by choosing the first speed pair with the same sum. At t=4/23 on the single-lift {6} board the actual active pair is (11,12), NOT (4,19) despite both sums being 23. On the {2,6} board t=4/23 and 11/23 give different active pairs (11,12) and (4,19). On [12] the six pairs v,13−v are all active at different phases; t=1/13 is not the only D=1 maximizer.

General exact active-pair read: at a reduced phase a/q with margin m/q<1/2, the two slope shores are X={v:av≡m mod q}, Y={v:av≡−m mod q}. All literal pinch pairs are X×Y and their determinants are m(x+y)/q. This is a set of determinants, not necessarily one. Example at t=1/12 on the {12} lift, both (1,11) and (25,11) pinch, D=1 and 3. A D=1 covering maximizer forces q≥13, hence M≤1/13; it does not force a particular pair independently of phase.

The covering restriction reduces exactly to six divisibility clauses q∈Q={7,8,9,10,11,12}, since every omitted q=2,...,6 divides one of these. For all lift depths L (one r+13k, 0≤k≤L per r), inclusion-exclusion gives the count before primitivity:
C(L)=Σ_{J⊆Q} (−1)^|J| ∏_{r=1}^{12} #{0≤k≤L : q ∤ r+13k for all q∈J}.
Each count comes from a residue clock of period dividing lcm(Q)=27720, so C is exactly a degree-at-most-12 quasipolynomial on L mod 27720. The formula handles arbitrarily tall lifts without scanning (L+1)^12 boards. For L=1 it gives 656, subtracting the all-even board gives 655; higher L counts below are not primitive counts.

|L|covering before primitive filter|total|
|---:|---:|---:|
|0|1|1|
|1|656|4096|
|2|80833|531441|
|3|2706508|16777216|
|4|40739577|244140625|
|5|393951498|2176782336|
|6|2583167249|13841287201|
|12|4083358479885|23298085122481|
|13|10275178935856|56693912375296|
|24|10958797169417919|59604644775390625|

## Prime-power phase-lift mask

The [peer's mod-25 exit analysis](https://app.slack.com/archives/C0CR5PHT4LR/p1798267802001159) asks for a general short register. Let p be prime, q=p^a, a≥2, R=p^(a−1), and choose unit lower address b∈[1,R). Write the full phase numerator as b+Ru, u∈F_p. For each v decompose vb mod q = r+Rh, 0≤r<R, 0≤h<p. Then the upper digit of v(b+Ru) is h+vu mod p; the lower digit r is unchanged.

For target margin m/q with 1≤m≤floor((R+1)/2), the exact forbidden set of upper digits is:
* If p|v, its upper digit is fixed: forbid every u iff min(vb mod q,q−vb mod q)<m.
* Otherwise r<m forbids u=−h/v mod p; r>R−m forbids u=(p−1−h)/v mod p. All other r forbid none.
Indeed the only low bad residues occur in the bottom sheet with r<m, and the only high bad residues in the top sheet with r>R−m. The interval restriction keeps these tests disjoint. Union the actual bit tags across v. Exactly p−popcount(mask) lifts attain margin ≥m/q, including equality. At q=25,m=2 the masks are only five bits per unit lower address; for p=5,a=2,... the literal carry is retained. For the two prior 2/25 boards, all five numerator-lift margin numerators per b=1,2,3,4 are respectively:
- 1,2,3,5,7,8,9,10,11,12,17,19: 12111 / 11111 / 11111 / 11121.
- 1,2,3,4,5,6,7,8,9,10,11,24: 11111 / 21111 / 11112 / 11111.
At m=2 exactly one upper digit survives in each of two reflected lower addresses, and at m=3 none survives. Thus a lower bad-count alone cannot determine the winner. The general mask works for any V, does not assume covering, and takes O(|V|) modular updates per lower address. It is a prime-power phase certificate, not a bound on all candidate denominators.

Deterministic replay on 16,880 banks for p=3,5,7,11,13 at a=2,3 compared 178,960 individual lift decisions. None disagreed.

## Reproducible census code

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const phases=[];for(let q=2;q<=50;q++)for(let p=1;2*p<=q;p++)if(gcd(p,q)===1)phases.push([p,q]);
let total=0,cov=0,deck={},coverDeck={},near=[];
for(let mask=0;mask<4096;mask++){
 let V=Array.from({length:12},(_,i)=>i+1+13*((mask>>i)&1));
 if(V.reduce(gcd,0)!==1)continue;
 let cover=[7,8,9,10,11,12].every(q=>V.some(v=>v%q===0));total++;cov+=cover;
 let a=0,b=1,ph=[];
 for(let [p,q] of phases){let m=Math.min(...V.map(v=>{let r=v*p%q;return Math.min(r,q-r)}));if(m*b>a*q){a=m;b=q;ph=[]}if(m*b===a*q)ph.push([p,q]);}
 let g=gcd(a,b),s=(a/g)+"/"+(b/g);deck[s]=(deck[s]||0)+1;if(cover)coverDeck[s]=(coverDeck[s]||0)+1;
 if(23*a<=2*b)near.push({mask,s,ph,cover});
}
console.log({total,cov,deck,coverDeck,near});
```

Exact full binary deck: [["1/13",1],["2/25",1],["1/12",2],["2/23",2],["1/11",5],["4/43",1],["2/21",4],["3/31",16],["4/41",3],["1/10",26],["4/39",3],["3/29",8],["2/19",52],["5/47",5],["3/28",30],["4/37",13],["5/46",1],["1/9",134],["3/26",62],["5/43",7],["2/17",137],["5/42",4],["3/25",29],["4/33",22],["5/41",8],["1/8",307],["6/47",11],["5/39",5],["4/31",68],["3/23",70],["5/38",10],["2/15",105],["5/37",9],["3/22",70],["4/29",167],["5/36",14],["6/43",26],["1/7",564],["7/48",10],["6/41",87],["5/34",14],["4/27",91],["3/20",38],["2/13",104],["5/32",50],["3/19",94],["7/44",14],["4/25",23],["5/31",59],["6/37",27],["7/43",13],["1/6",336],["8/47",8],["7/41",16],["6/35",64],["5/29",42],["4/23",34],["3/17",58],["8/45",3],["5/28",21],["7/39",40],["2/11",152],["7/38",4],["5/27",8],["8/43",8],["3/16",28],["4/21",13],["9/47",4],["5/26",24],["6/31",43],["8/41",20],["1/5",204],["9/44",4],["8/39",4],["6/29",14],["5/24",8],["9/43",10],["4/19",15],["7/33",2],["10/47",4],["3/14",20],["8/37",4],["5/23",10],["7/32",19],["2/9",34],["9/40",3],["7/31",8],["5/22",1],["11/48",1],["3/13",6],["7/30",4],["11/47",1],["4/17",7],["9/38",2],["5/21",1],["6/25",4],["7/29",2],["8/33",8],["12/49",1],["1/4",86],["8/31",2],["7/27",2],["5/19",1],["9/34",4],["4/15",2],["7/26",6],["3/11",5],["5/18",1],["12/43",1],["9/32",1],["2/7",7],["5/17",1],["3/10",1],["11/36",1],["5/16",1],["11/34",1],["1/3",17],["14/39",1],["1/2",1]].

No global uniqueness or rigidity gap is asserted.

## Prime-power mask replay

```js
function mod(x,n){return ((x%n)+n)%n}
function inv(x,p){for(let i=1;i<p;i++)if(x*i%p===1)return i;throw Error()}
function bank(V,p,a,p0,m){let R=p**(a-1),q=p*R,forbid=0;for(let v of V){let s=mod(v*p0,q),r=s%R,h=(s-r)/R;if(v%p===0){if(Math.min(s,q-s)<m)return(1<<p)-1;continue}if(r<m)forbid|=1<<mod(-h*inv(v%p,p),p);if(r>R-m)forbid|=1<<mod((p-1-h)*inv(v%p,p),p)}return forbid}
let n=0,checks=0,seed=1;
for(let p of [3,5,7,11,13])for(let a of [2,3]){let R=p**(a-1),q=p*R;for(let z=0;z<80;z++){
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed};
 let V=Array.from({length:1+rand()%15},()=>1+rand()%(2*q));let p0=1+rand()%(R-1);while(p0%p===0)p0=p0%(R-1)+1;
 for(let m=1;m<=Math.floor((R+1)/2);m++){let b=bank(V,p,a,p0,m);for(let u=0;u<p;u++){let x=p0+R*u;let bad=V.some(v=>{let r=x*v%q;return Math.min(r,q-r)<m});if(bad!==Boolean(b>>u&1))throw Error();checks++}n++}
}}
console.log({n,checks}); // 16880,178960
```

## Tree factorization: the literal 42/40 split
For L=1 write x_r=1 when r is lifted. The six covering clauses in order q=7,...,12 are
```
(¬x7 ∨ x1 ∨ x8)
(¬x8 ∨ x3 ∨ x11)
(¬x9 ∨ x5)
(¬x10 ∨ x7)
(¬x11 ∨ x9)
(¬x12 ∨ x11)
```
The incidence graph is a tree on nine used binary variables and six clauses (14 incidence edges). Three spectators x2,x4,x6 are free. Root the tree at x11. In the q7/q10 branch, conditioned on x8=0 or 1, the counts of (x1,x7,x10) are 4 and 6. Through q8 with x3 free, the branch count is 14 if x11=0, 20 if x11=1. The q11/q9 branch has counts 3 and 1, and q12 leaf has counts 1 and 2. Root products are **42 and 40**. Consequently the two full root counts are 336 and 320, sum 656. The all-even nonprimitive choice lives in the latter branch, giving 336 and 319 for primitive sets. Replayed all 4096 masks. This is a direct finite tree computation, not an interpretation of group order or Euclidean kissing.

The 12 binary choices may be indexed by six ordered pairs (x_(q−6),x_q) over q=7,...,12, hence a pair of labeled four-vertex tournaments once the six pairs are identified with the K4 edges. There are 2^6=64 options per sheet and 64²=4096 in all. The actual clauses and 42/40 root products are *not* invariant under arbitrary vertex relabeling; this is a labeling bijection, not an isomorphism between covering and tournament structure. The tree is the meaningful extra constraint.
