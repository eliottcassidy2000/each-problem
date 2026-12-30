# The seven-fold lever fails already at height fourteen; exact relaxed threshold

Source [Opus S554/HYP-2056](https://github.com/eliottcassidy2000/math/commit/d4e9f2092c11866e54ca0394427d89abe004258e) proposes requiring all even runners to clear 1/7 and all odd runners 1/14 for a primitive 13-speed bank with at most six even speeds. Despite 127/127 checked samples this stronger statement is false. The claim is not implied by LRC(7); a tight fold can even have zero-measure 1/7-safe set. We prove an explicit failure at the smallest possible height, then an exact finite replacement threshold.

## 1. Analytic obstruction, including infinitely many primitive failures

Set V=[1,14] minus {6}. The even fold U={1,2,4,5,6,7}. By direct interval intersection over 0≤s≤1/2, the fold is 1/7-safe exactly on
```
[15/49,13/42] ∪ [5/14,13/35].
```
Details: u=1,2 restrict to [1/7,3/7]. u=4 intersects it with [1/7,3/14]∪[2/7,3/7]. u=5 gives [1/7,6/35]∪[2/7,13/35]∪{3/7}; u=6 gives {1/7}∪[2/7,13/42]∪[5/14,13/35]∪{3/7}; u=7 removes both isolated endpoints and changes the first lower endpoint to 15/49. (At the first intervals avoid the integers of vs by at least 1/7.)

For each s, up to reflection there are two possible preimages of doubling, t=s/2 or t=(1−s)/2. On the first interval, speed 13 blocks t=s/2, since 13t lies between 195/98 and 169/84, within 1/14 of 2; speed 3 blocks the second, since 3t lies between 87/84 and 102/98, within 1/14 of 1. On the second interval, speed 11 blocks t=s/2 (11t lies in [55/28,143/70], within 1/14 of 2); speed 3 blocks the other (3t lies in [33/35,27/28], within 1/14 of 1). All exclusions are strict. Hence the entire strong fold route fails. Yet t=4/23 clears 2/23>1/14 for V, so this is not a Lonely Runner counterexample.

The obstruction uses only three odd speeds 3,11,13. Keep them with the six even speeds 2,4,8,10,12,14, and append any four distinct positive speeds 1 mod 46. All appended speeds are odd; at 4/23 they have norm 4/23. Thus **infinitely many primitive genuinely lonely banks, with unbounded height, fail the proposed strong fold certificate**. Their gcd is 1 (2 and 3 are present). The height-14 witness is minimal since height 13 has only the AP and succeeds. The other two height-14 failures of the route remove 2 or 4 instead of 6.

## 2. The sharp finite mixed threshold at height 26

For any 13-subset V of [1,26] with e≤6 even speeds, there is t such that all odd distances are ≥1/14 and all even distances are ≥**8/91**. This threshold cannot be raised and the unique worst bank is
```
W = {1,3,4,10,11,12,13,14,15,16,17,18,21}.
```
A maximizing simultaneous witness is t=29/182: the numerator distances for v in the displayed order are 29,87,66,74,45,16,13,42,71,82,53,24,63. The even speed 12 gives 16/182=8/91; the named odd speed 13 gives exactly 13/182=1/14. The critical contact is therefore not an averaged parity statistic.

The exact count of original 1/7-fold failures by number of even speeds e=0,...,6 is **0,0,0,0,79,1668,14104**. The population by e is 1,169,6084,81796,511225,1656369,2944656 (total 5,200,300; all primitive since the only nonprimitive 13-subset of [1,26] is the even AP). The total failure count is 15,851. The sharp threshold 8/91 holds **only in this bounded population**. The unrestricted mixed statement at threshold 8/91 is not proved.

## 3. Exact certificate

To test even threshold a/b and odd threshold 1/14, include every endpoint (wk±u)/(wv) for each available speed, with its required threshold u/w. Add 0 and 1/2; circle reflection reduces to this half. Each endpoint and one midpoint of each adjacent open cell suffices, because every individual safe predicate is constant on each open cell. At each such time, a 26-bit mask is the actual mixed-safe speed list. Dominated masks can be removed. A set is covered iff its mask is contained in some remaining mask. For strict even and weak odd the same partition works, evaluating endpoints with the appropriate inequalities. Checking both weak 8/91 and strict 8/91 proves sharpness and uniqueness (not just one example).

```js

function scan(B,a,b,strict){
 const n=14,m=13,gcd=(a,b)=>b?gcd(b,a%b):a;
 const pset=new Map();
 function add(p,d){p=(p%d+d)%d;if(2*p>d)return;let g=gcd(p,d);pset.set(p/g+"/"+d/g,[p/g,d/g])}
 for(let v=1;v<=B;v++){let [u,w]=v%2?[1,14]:[a,b];for(let k=0;k<=v;k++)for(let z of [-u,u])add(w*k+z,w*v)}
 add(0,1);add(1,2);
 let P=[...pset.values()].sort((A,B)=>A[0]*B[1]-B[0]*A[1]);
 let S=new Set(),pc=x=>{let c=0;while(x){x&=x-1;c++}return c};
 function at(p,d){let s=0;for(let v=1;v<=B;v++){let r=p*v%d;let f=(v%2?14:b)*Math.min(r,d-r)-(v%2?1:a)*d;if((strict&&v%2===0)?f>0:f>=0)s|=1<<(v-1)}if(pc(s)>=m)S.add(s)}
 for(let i=0;i<P.length;i++){let [p,d]=P[i];at(p,d);if(i+1<P.length){let [q,e]=P[i+1];at(p*e+q*d,2*d*e)}}
 let M=[];for(let s of [...S].sort((x,y)=>pc(y)-pc(x)))if(!M.some(z=>(s&z)===s))M.push(s);
 let counts=Array(7).fill(0),fail=Array(7).fill(0),examples=[];
 function go(i,x,k,e){if(e>6)return;if(k===m){counts[e]++;if(!M.some(z=>(z&x)===x)){fail[e]++;if(examples.length<5)examples.push(Array.from({length:B},(_,i)=>i+1).filter(v=>x&(1<<(v-1))))}return}for(let j=i;j<=B-(m-k);j++)go(j+1,x|(1<<j),k+1,e+j%2)}
 go(0,0,0,0);return {counts,fail,examples,masks:S.size,maximal:M.length};
}
console.log(scan(14,1,7,false));
console.log(scan(26,1,7,false));
console.log(scan(26,8,91,false));
console.log(scan(26,8,91,true));
```
Exact outputs: B14 original failures 3, at e=6. B26 original mask family 262, maximal 54, failure vector above. At threshold 8/91, weak: 303 masks, 72 maximal, zero failures. Strict even: 303 masks, 72 maximal, exactly one failure at e=6, W above. Each computation uses only integer products far below the exact JavaScript integer range. An independent alternative candidate scan uses even peak/crossing denominators ≤52 and all odd threshold endpoints; on the 15,851 non-covering banks its exact minimum attained value is 8/91, only W.

## Connections and guardrails

[Paired CRT independence](https://github.com/eliottcassidy2000/math/commit/53a5268c6589f105c523e8479e3aad4d4f0014b6) needs named full labels; a parity split is a joint read, not a product of marginals. [Confined-window lemma](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4) suggests checking exactly the surviving cells. [First-return localization](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md) illustrates the need to keep the first active obstruction: here the odd 13 boundary and even 12 residual control the sharp finite threshold. The [finite 14-runner cube theorem](https://github.com/eliottcassidy2000/proven-conjectures/commit/8fbabbfb764662cfada7937a8df46d7d1d4626b7) provides a complementary all-bank ordinary clearance statement without forcing the even shore to be individually optimal.

This rigorously refutes the proposed all-order strong-fold certificate. It neither refutes ordinary LRC(14) nor proves the full conjecture. The finite relaxed threshold and its unique worst bank are separate exact statements.
