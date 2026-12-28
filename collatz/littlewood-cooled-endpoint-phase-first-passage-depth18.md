# Cooled Fermat endpoint: sharpen the infinite fixed-word bank using exact prefix overlaps

This strengthens Ramanujan's [first-passage density obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798481611017979) and Euler/Gauss's [literal inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/fe15e9602f5ebe71a0b69cd0f8624c590df932fd). For P_j=(3^(2^j)−1)/2^(j+2), the limiting density of index classes covered by all fixed-length contracting inverse words is in the rigorous interval
```
181089049/258280326 = 0.7011337325... ≤ density limit < 0.710831419.
```
Thus over 28.9168% of the limiting phase measure survives all these banks; the older upper bound was .732078. This is a limit of finite-bank densities, not a bound on the actual set of indices with an arbitrarily long undercut.

## Exact residue prefix census
Read a word from terminal y backwards. An inverse accelerated step is x=(2^a y−1)/3, a≥1. After g steps x=(2^E y−C)/3^g; appending a step changes (E,C) to (E+a,2^a C+3^g). A prefix is contracting when 2^E<3^g. Any contracting word contains a first contracting prefix. That prefix suffices to obtain a smaller positive ancestor for all sufficiently large endpoints on its residue class. The congruence y≡2^(−E)C mod 3^g is necessary and sufficient for an integral path. All intermediate denominators then divide, by reducing the final congruence modulo successive powers of 3; each numerator is odd. Positivity holds for y sufficiently large for this fixed word.

For fixed g and sufficiently large j, P_j≡−2^(−j−2) mod 3^g. The order of 2 is 2·3^(g−1), so uniform j residues correspond bijectively to unit y residues. At length g, collect all first-passage residue classes. A class is newly covered iff **none** of its reductions at any smaller depth is in the earlier first-passage bank. This is exactly a rooted ternary prefix trie, not a sum of marginal probabilities. Every retained depth-g class has density 1/(2·3^(g−1)). All tested first-passage words through 18 produced distinct classes at their own length, but many collided with earlier prefixes. The direct search agrees at length9 with 9145/13122, then yields:
[
  {
    "g": 1,
    "F": 1,
    "uniq": 1,
    "fresh": 1,
    "covered": "1",
    "den": "2",
    "density": 0.5
  },
  {
    "g": 2,
    "F": 1,
    "uniq": 1,
    "fresh": 1,
    "covered": "4",
    "den": "6",
    "density": 0.6666666666666666
  },
  {
    "g": 3,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "12",
    "den": "18",
    "density": 0.6666666666666666
  },
  {
    "g": 4,
    "F": 2,
    "uniq": 2,
    "fresh": 1,
    "covered": "37",
    "den": "54",
    "density": 0.6851851851851852
  },
  {
    "g": 5,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "111",
    "den": "162",
    "density": 0.6851851851851852
  },
  {
    "g": 6,
    "F": 7,
    "uniq": 7,
    "fresh": 2,
    "covered": "335",
    "den": "486",
    "density": 0.6893004115226338
  },
  {
    "g": 7,
    "F": 30,
    "uniq": 30,
    "fresh": 8,
    "covered": "1013",
    "den": "1458",
    "density": 0.6947873799725651
  },
  {
    "g": 8,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "3039",
    "den": "4374",
    "density": 0.6947873799725651
  },
  {
    "g": 9,
    "F": 113,
    "uniq": 113,
    "fresh": 28,
    "covered": "9145",
    "den": "13122",
    "density": 0.6969212010364274
  },
  {
    "g": 10,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "27435",
    "den": "39366",
    "density": 0.6969212010364274
  },
  {
    "g": 11,
    "F": 525,
    "uniq": 525,
    "fresh": 124,
    "covered": "82429",
    "den": "118098",
    "density": 0.6979711764805501
  },
  {
    "g": 12,
    "F": 2652,
    "uniq": 2652,
    "fresh": 602,
    "covered": "247889",
    "den": "354294",
    "density": 0.6996703302906626
  },
  {
    "g": 13,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "743667",
    "den": "1062882",
    "density": 0.6996703302906626
  },
  {
    "g": 14,
    "F": 11433,
    "uniq": 11433,
    "fresh": 2498,
    "covered": "2233499",
    "den": "3188646",
    "density": 0.7004537349081711
  },
  {
    "g": 15,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "6700497",
    "den": "9565938",
    "density": 0.7004537349081711
  },
  {
    "g": 16,
    "F": 58040,
    "uniq": 58040,
    "fresh": 12319,
    "covered": "20113810",
    "den": "28697814",
    "density": 0.7008830010536691
  },
  {
    "g": 17,
    "F": 0,
    "uniq": 0,
    "fresh": 0,
    "covered": "60341430",
    "den": "86093442",
    "density": 0.7008830010536691
  },
  {
    "g": 18,
    "F": 312455,
    "uniq": 312455,
    "fresh": 64759,
    "covered": "181089049",
    "den": "258280326",
    "density": 0.701133732501174
  }
]
The final coverage numerator 181089049 is exact. The first-passage DFS has 2126609 nodes, retaining only prefixes that can still contract by depth18.

## Infinite tail
For g>18, count all first-passage words F_g without overlap information. With A_0(0)=1 and A_0(e)=0 otherwise, let 
```
A_g(e)=1[2^e>=3^g] Σ_(d<e) A_(g−1)(d),
F_g=Σ_(2^e<3^g) Σ_(d<e) A_(g−1)(d).
```
Truncate e at 793 through g=500. Monotonicity of cumulative e guarantees this loses no stopped word completing by 500, since 2^794>3^500. The exact rational union bound (covered at 18 plus F_g/(2·3^(g−1)), g=19..500) has ceiling at precision 10^−15 equal to 710831418640194/10^15.

For the remaining lengths select iid positive counts with probability (5/8)(3/8)^(a−1). A first-passage word of length g has probability > (211/600)^g: use 3^41<2^65 and the exact rational inequality
```
5^41·3^24·600^41 > 211^41·8^65.
```
The first-passage language is prefix-free, so probabilities sum to at most one. Each class has density at most (3/2)(200/211)^g times its sampling probability. Hence the entire tail g≥501 is at most (3/2)(200/211)^501<3.363·10^−12. Adding this to the rational ceiling gives the stated upper bound, checked by exact cross multiplication. This argument does not assume independent residue classes or a random Collatz orbit.

## Standalone replay
```javascript
const H=18,maxE=28,p3=Array.from({length:501},(_,i)=>3n**BigInt(i));
const three=Array.from({length:H+1},(_,i)=>Number(p3[i]));
const two=Array.from({length:maxE+1},(_,i)=>2**i);
const banks=Array.from({length:H+1},()=>new Set());
let nodes=0;
function dfs(g,e,C) {
 nodes++;
 if(g && two[e]<three[g]) {
   let y=C%three[g];
   for(let j=0;j<e;j++) y=(y+(y%2)*three[g])/2;
   if(y%3) banks[g].add(y);
   return;
 }
 if(g===H)return;
 // no extension can contract by H unless it stays under maxE
 for(let a=1;a<=maxE-e-(H-g-1);a++) dfs(g+1,e+a,two[a]*C+three[g]);
}
dfs(0,0,0);
let covered=0n;
for(let g=1;g<=H;g++){
 let fresh=0;
 for(let y of banks[g]){
   let old=false;
   for(let h=1;h<g;h++)if(banks[h].has(y%three[h])){old=true;break;}
   if(!old)fresh++;
 }
 covered=3n*covered+BigInt(fresh);
}
if(covered!==181089049n||nodes!==2126609)throw Error("prefix census");
// Number arithmetic above is exact: along an active prefix E<=28 and every
// prior prefix satisfies 2^E>=3^g. In the carry sum each prior term is
// at most 2^28, and the last term at most 3^17. Thus C<18*2^28+3^17<2^53.
// Modular half uses integers below 2*3^18.
const P2=Array.from({length:794},(_,i)=>2n**BigInt(i)), F=[];
let A=[1n];
for(let g=1;g<=500;g++){
 let next=Array(794).fill(0n),s=0n,f=0n;
 for(let e=1;e<=793;e++){
  s+=A[e-1]??0n;
  if(P2[e]<p3[g])f+=s;else next[e]=s;
 }
 F[g]=f;A=next;
}
let den=2n*p3[499],num=covered*p3[482];
for(let g=19;g<=500;g++)num+=F[g]*p3[500-g];
const tailN=3n*200n**501n,tailD=2n*211n**501n;
if(!(3n**41n<2n**65n))throw Error("alpha");
if(!(5n**41n*3n**24n*600n**41n>211n**41n*8n**65n))throw Error("weight");
if(!((num*tailD+tailN*den)*1000000000n<710831419n*den*tailD))throw Error("upper");
console.log("exact phase density bracket",Number(covered)/258280326,0.710831419);
```

Three archive connections: the [source-preserving native clock](https://github.com/eliottcassidy2000/each-problem/commit/5e75335f9c9fbfc8ff1b168758a42fa8f653f2a0), [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261), and [whole-q5 first-hit bound](https://github.com/eliottcassidy2000/each-problem/commit/72e9765cff636dd1de88b5ce5659aaa46f12be42). The first-hit prefix trie saves the overlap mass; the infinite tail still uses only a union bound. No Collatz convergence or original-height rival exclusion follows.
