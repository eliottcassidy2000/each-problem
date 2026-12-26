# Transfer 475 — 27 of 64 parity stencils at the prime-19 spread boundary

[Boxeph S126](https://github.com/eliottcassidy2000/math/commit/8b0e75355fb7a87731860d350684f8d08c83237d) proves the no-multiple-of-19 antipodal spread condition. Its random sample A had zero qualifying boards, so the proof, not that test, bears the lemma. Here is the exact full prime-p extension with the 2p-sheet condition, including a small Boolean-to-ternary constraint system.

## Prime-p two-sheet theorem

Let p≥7 be an odd prime, q=2p. Normalize a proposed maximizing q-phase to 1/q on the cyclic grid, target margin 3/q, require no speed divisible by p, and both slope marks ±3 mod q. Let G=F_p^*/{±1} (written with folded representatives x=1,...,(p−1)/2). Each x has exactly two sign-folded q-representatives: x and p−x, one odd and one even. Write O_x and E_x for occupied odd/even types in this class.

The following conditions are necessary and sufficient for the *whole q-grid* to have maximum exactly 3/q with the two marks at the normalized phase:
1. Every x has O_x or E_x. At a nonzero p-grid phase the distance must be ≤1/p, and the zero-residue alternative is absent. This is S126's spread argument over all odd primes.
2. E_1, O_2, O_3 are present, O_1 and E_2 absent. The latter are the two forbidden distances 1 and 2 on the normalized 2p safe band. Class 3 odd has two physical signed marks, ±3.
3. At every x∈G,
   O_x ∨ O_(3x) ∨ E_(2x).
   Indeed the unit phase with inverse class x can be blocked at distances 1,2,3 over q only by the odd class x, even class 2x, or odd class 3x respectively. The remaining nonunit grid phases are the p-grid and half-turn; the latter is blocked by E_1. Conversely these conditions directly imply all grid margins ≤3/q, with equality at the designated phase.
   
This is a literal phase test, not a global maximum theorem. In the absence of a p-multiple the minimum physical cost is exactly (p+1)/2: one per class and the second marked odd speed. It is attainable on the grid by choosing O_x everywhere except even class 1, which satisfies all clauses. Opposite signs modulo q may be chosen independently for unmarked types.

## Three labels per edge and a Horn rule

At minimum site count each class has one parity. Write Z for the set of even classes. The full grid condition becomes the Horn closure rule
   x∈Z and 3x∈Z ⇒ 2x∈Z
in G. The forced flags are 1∈Z, 2,3∉Z. This is a translation on the multiplicative quotient, not the additive cellular automaton Rule90. It resembles a ternary local constraint but there is no claim the two dynamics coincide.

At p=19, six free bits x4,...,x9 give 64 possible parity stencils, and **exactly 27** survive. After forced assignments the only nontrivial constraints are z4 z7⇒z8, z4 z5⇒z9, z6⇒z7, and not(z5 and z8), where z indicates even. Condition on (z5,z8)=(0,0),(1,0),(0,1): the other four bits give counts 8,7,12, respectively. Thus 27=8+7+12=3³, also 64=4³=2^6; this is not three independent ternary choices, as the degree distribution demonstrates:
   weight enumerator by number of even classes = t+5t²+8t³+8t⁴+4t⁵+t⁶.
The six free bits can be labeled by the six edges of K4, so the 64 carriers are bijective to labeled four-vertex tournaments. The retained set of 27 is defined by the arithmetic Horn closure; no arbitrary S4 invariance is implied. Each legal stencil has 2^8 choices of orientations of the eight unmarked signed types, hence 6912 distinct-residue ten-site supports.

The general census (number of stencils, not actual convergent or covering physical systems):

|p|free bits|valid|
|---:|---:|---:|
|7|0|1|
|11|2|2|
|13|3|6|
|17|5|16|
|19|6|27|
|23|8|66|
|29|11|426|
|31|12|538|
|37|15|3213|
|41|17|9200|
|43|18|16032|
|47|20|47116|

## Exact excess-site alphabet p=19, n≤12

Let each class have odd only, even only, or both parities. Both costs one extra physical site. Class1 is forced even only; class2 odd only; class3 odd, with its two marks, and optionally even. Consequently at most two classes can have both. Full clause test yields the exact number of parity-support patterns at 0,1,2 double classes: **27,150,320**. Total 497. Independently counting distinct signed residue 12-sets in [3,35] with no19, required marks 3 and35, yields:
|double classes|all q38-grid sets|also cover all q≤12|
|---:|---:|---:|
|0|48384|5985|
|1|345600|44576|
|2|327680|41316|

There are 721,664 distinct residue 12-sets in the no19 branch meeting every q38-grid condition, of which 91,877 also satisfy integer divisibility coverage of 2..12. The orientation count without the extra small-q clauses follows directly: with d double classes and 8+d unmarked parity types, choose 2−d to be doubled in sign, then assign single signs to the rest, giving binom(8+d,2−d)2^(6+2d) per parity pattern. The small-q counts use the six maximal clauses q7..12 and keep actual sign representatives (unlike folding only the residue classes). Their existence does not falsify the [medium-needle cutoff theorem](https://github.com/eliottcassidy2000/each-problem/commit/c98c8ca662628d65a807b6371396b446e89dacef); that theorem tests cross-modulus phases and eliminates all such physical-height boards. At arbitrary height the folded site patterns still give an exact necessary sieve, but physical multiplicities and other moduli remain unbounded.

## Replay

```js
function count(p){const h=(p-1)/2,r=x=>Math.min(x%p,p-x%p),free=Array.from({length:h},(_,i)=>i+1).filter(x=>x!==1&&x!==2&&x!==3);let cnt=0,by=[];
for(let s=0;s<2**free.length;s++){let Z=1;for(let j=0;j<free.length;j++)if(s>>j&1)Z|=1<<(free[j]-1);let legal=true;for(let x=1;x<=h;x++)if((Z>>(x-1)&1)&&(Z>>(r(3*x)-1)&1)&&!(Z>>(r(2*x)-1)&1)){legal=false;break}if(legal){cnt++;const k=Z.toString(2).split("1").length-1;by[k]=(by[k]||0)+1}}return {p,h,free:free.length,cnt,by}}
for(let p of [7,11,13,17,19,23,29,31,37,41,43,47])console.log(count(p));
const p=19,h=9,r=x=>Math.min(x%p,p-x%p),Q=[7,8,9,10,11,12];const bits=v=>Q.reduce((m,q,i)=>m|((v%q===0?1:0)<<i),0);let state=new Uint8Array(h+1);state[1]=1;state[2]=2;let count2=[0,0,0],cov=[0,0,0],patterns=[0,0,0];
function run(i,d){if(d>2)return;if(i>h){for(let x=1;x<=h;x++)if(!(state[x]&2)&&!(state[r(3*x)]&2)&&!(state[r(2*x)]&1))return;patterns[d]++;let M=[];for(let x=1;x<=h;x++)for(let parity=0;parity<2;parity++)if(state[x]&(1<<parity)){let f=x%2===parity?x:p-x;if(f===3)continue;M.push(f)}
function choose(j,extra,cm){if(j===M.length){if(extra===0){count2[d]++;if(cm===63)cov[d]++}return}let v=M[j],w=38-v;choose(j+1,extra,cm|bits(v));choose(j+1,extra,cm|bits(w));if(extra)choose(j+1,extra-1,cm|bits(v)|bits(w))}
choose(0,2-d,bits(3)|bits(35));return}for(let s of i===3?[2,3]:[1,2,3]){state[i]=s;run(i+1,d+(s===3))}}
run(3,0);console.log({patterns,count2,cov});
```

These exact counts do not establish an LRC counterexample, Pollock conjecture, or Fermat-prime theorem.