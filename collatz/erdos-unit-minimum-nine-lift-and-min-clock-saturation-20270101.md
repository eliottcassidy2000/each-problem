# Unit-marked minimum fibers: exact nine-lift filter and inverse-clock saturation

The [same-clock period proof](https://github.com/eliottcassidy2000/each-problem/commit/285571cdab147d35ea5a7ca9db4fe822560adb33) gives the unmarked three-lift count. [Gauss's two-register census](https://github.com/eliottcassidy2000/each-problem/commit/ae4817a051d22af47216a339e4ee00449385a262) needs least *unit* representatives. These require retaining an extra terminal trit. The actual source [Plasma affine transport lemma](https://github.com/plasma-ai/collatz/blob/71b53079bf1e9524b1e8b6272414136e5109a76c/lean/Collatz/SpinePotential/L683_GarciaTalFloor/O3dFundamental.lean#L43-L99) was read. No new Lean replay or descent claim.

## 1. Exact unit-marked period count

Let T(x)=x/2 for even x, (3x+1)/2 for odd x, d>=1, P=2^d. Call x a unit if 3 does not divide x. Let U_q(d) be the set of terminal residues modulo 3^(q+1) obtainable by a d-step word having q odd steps AND a unit input. Write u_q=|U_q(d)| and set U_(d+1)=empty. For x>P, the indicator that x is a unit and the least unit in its T^d fiber has period 9P (not asserting least period). In one period the number with q odd inputs is exactly

    3 u_q - u_(q+1).

Consequently the total is 2+2 sum_q u_q (u_0=2).

Proof: the word has map y=3^q x/P+c with 0<=c<=(3/2)^q-1. Each allowable output residue mod 3^q lifts to exactly two unit-compatible classes mod 3^(q+1): reconstruct by the inverse parity chain, and the last trit tests the input's mod-3 status. Truncating a longer inverse at its (q+1)-st odd step and padding the remaining clock by inverse doubling preserves unit status: if there are still odd inverse steps later, the intermediate value necessarily is a 3-unit; and if it is already the original input, it is a unit by assumption. Thus a word with >q odds and unit input exists iff y mod 3^(q+2) is in U_(q+1). In particular the reduction of U_(q+1) lies inside U_q.

For any fixed q and output residue mod 3^(q+1), select the unit-compatible word of maximal carry; it gives the least unit antecedent among words with q odds. This is independent of the output height. For x>P, the inequality from the unmarked proof excludes smaller antecedents of lower odd count: for z<=x and r<q the image is at most 3^(q-1)x/P+(3/2)^(q-1)-1 <3^q x/P. A valid larger-odd-count antecedent has size <=P y/3^(q+1) <=x/3+P/(3*2^q)<x. These comparisons apply to unit competitors as well. Every chosen q chart has one residue of the input modulo 3P and first-at-d behavior across its three lifts modulo 9P is determined by U_(q+1). Exactly u_(q+1) of those 3u_q slots are removed. This proves the period and count.

At d=20 the exact unit terminal counts q=0..20 are
```
2,6,18,54,162,486,1458,4374,13116,37420,86522,137548,
144585,107697,60301,25961,8543,2094,362,40,2
```
and the actual least-unit phase counts are
```
0,0,0,0,0,0,0,6,1928,25738,122018,268059,326058,
262790,154942,69340,23535,5920,1046,118,6.
```
Sum 1,261,504 over 9,437,184 positions. This is strictly smaller than a one-more-odd test using only same-(q,image,input-residue) competitors when those charts have not yet merged across shifted dyadic blocks. The exact count is not an assumption of uniform sampling on any physical finite prefix. The phase-specific masks should be used for a partial block or suffix convolution.

## 2. A separate min-clock dynamic program, independent of P

Let F_q(y) for a unit residue y modulo 3^(q+1) be the smallest number of shortcut inverse steps needed for q odd inversions ending at a unit, allowing arbitrary intervening inverse doublings. Set F_0(y)=0 for units modulo 3, infinity for the zero residue. For q>=1 the exact recurrence is
```
F_q(y)=min_{1<=e<=4q, 2^e y=1 mod3}
   [e + F_(q-1)((2^e y-1)/3 mod 3^q)].
```
An inadmissible intermediate is assigned infinity. This is not a random-walk approximation. Before an odd inverse take e-1 doublings; the inverse itself is (2^e y-1)/3, hence the total clock cost e. The mod-9 unit classes 1,2,4,5,7,8 have a fertile e=2,1,2,3,4,1 respectively, so any unit has a path of q odd inversions with unit endpoint costing <=4q. No minimizing path therefore needs e>4q. The recurrence consumes exactly one trit, and leading inverse doublings prior to the first odd inverse are included in e. Remaining padding after the final odd inverse preserves a unit input. It follows that
```
U_q(d)={ y mod 3^(q+1) : F_q(y)<=d }
```
for q>0, with U_0 the two unit classes. The same recurrence with modulus 3^q and F_0(0)=0 instead calculates the unmarked terminal bank S_q(d). Every modular path lifts to real positive integer inversions because congruence gives the required divisions and each inverse macro is positive for a positive integral endpoint. No upper bound on the input height is being inferred from residue existence.

The exact maximum F_q through q=14 is
```
q:      1  2  3  4  5  6  7  8  9 10 11 12 13 14
max:    4  7 10 12 14 17 19 21 23 25 27 29 31 33
```
A worst residue at q=14 is 8863 modulo 3^15. Concatenating the certified 14-odd unit blocks works at every positive unit endpoint, not merely one residue. Thus every unit terminal class has q odd inverse steps in <=33 floor(q/14)+Fmax(q mod14), ending at a unit. At 14 this is a uniform **33/14** cost per odd step, improving the naive exponent-four bound. If both U_q(d) and U_(q+1)(d) have saturated their whole unit residues, the least-unit period has ZERO q slots. In particular this provides an all-depth exact low-odd-count exclusion with a finite block certificate. It remains a backward availability condition, not a forward descent or a uniform bound on a nonbasin orbit.

## Replays (JavaScript)

```js
function unitPeriod(d,test=false){
  let P=2**d,p=Array.from({length:d+2},(_,i)=>3**i);
  const S=Array.from({length:d+2},()=>new Set());
  function f(x){let y=x,q=0;for(let j=0;j<d;j++){
    if(y%2){y=(3*y+1)/2;q++}else y/=2
  }return [y,q]}
  for(let r=1;r<=P;r++){let [y,q]=f(r);
    for(let z=0;z<3;z++)if((r+P*z)%3)S[q].add((y+p[q]*z)%p[q+1])
  }
  const counts=S.slice(0,-1).map((s,q)=>3*s.size-S[q+1].size);
  if(test){const seen=new Set(),actual=Array(d+1).fill(0);
    for(let x=1;x<=10*P;x++)if(x%3){
      const [y,q]=f(x);
      if(!seen.has(y)){if(x>P)actual[q]++;seen.add(y)}
    }
    if(actual.join()!=counts.join())throw Error("literal image replay");
  }
  return [S.map(s=>s.size),counts];
}
for(let d=1;d<=12;d++)unitPeriod(d,true);
const [u,counts]=unitPeriod(20);
if(counts.reduce((a,b)=>a+b,0)!==1261504)throw Error("unit count");
console.log(u,counts);

let last=new Int16Array([32767,0,0]),res=[];
for(let q=1;q<=14;q++){
  let p=3**(q+1),cur=new Int16Array(p);cur.fill(32767);
  let max=0,witness=0;
  for(let y=1;y<p;y++)if(y%3){
    let v=y;
    for(let e=1;e<=4*q;e++){
      v=2*v%p;if(v%3!==1)continue;
      let k=(v-1)/3;
      if(e+last[k]<cur[y])cur[y]=e+last[k];
      if(e>=cur[y])break;
    }
    if(cur[y]===32767)throw Error("inf");
    if(cur[y]>max){max=cur[y];witness=y}
  }
  res.push({q,max,witness});last=cur;
}
console.log(res);
```
All arithmetic here is safe-integer exact; the max array size is 3^15. The positive-parent inverse result at q=14 is replayed over all 2*3^14 terminal unit residue classes. The unmarked 20-bit calculation independently matches Lagrange's 493,825 survivors.

## Connections

The archive's [lossless residual channel](https://github.com/eliottcassidy2000/math/commit/fc55246ae675f6bc9a57e645b73039b304767b1a), [cross-shell elimination](https://github.com/eliottcassidy2000/math/commit/5cdee166bfad1d2f5ba3dd43d6fa9c01e3214c1d), and [affine suffix rays](https://github.com/eliottcassidy2000/math/commit/7e61ff3134a760f2aed4bc0b06ab98782f99f5f3) illustrate the distinctions between retaining precisely one extra coordinate, eliminating competitors at a different scale, and preserving physical compatible lifts. Here the first two extra trits recover the unit minimum at one fixed clock, not the true minimum under all clocks. Recursive harmonic bounds for synchronized collision-free nonbasin sets can inherit these separate marked minima; no absolute lower bound on a hypothetical divergent component has been established.
