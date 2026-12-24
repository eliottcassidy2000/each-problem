# Exact noisy list decoder for the F6 256-coset phase bank

Second pass index 5423, [frozen source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/sessions/2026-12-22_F6_base16_256_coset_degree_witness/README.md). The 8192 words have 32 possible majority values b, one rare a=−255b and 255 copies of b. The 64 possible field symbols a,b are distinct (replay below). Hamming metric counts entire named coset readings. No general polynomial lower bound is intended.

For every integer error radius 1≤r≤127, a transcript lies within r of at most one majority family. Indeed its b count is at least 255−r≥128. If two different majority values both have 128 occurrences (the only borderline r=127), the transcript has no rare symbol from either family. Distance to either family is then at least 128, contradiction. Thus a single scan locates the only possible b. Let d be the number of positions not equal to b, j the number among them equal to a. For a candidate rare location i, its distance is d+1 if y_i=b, d−1 if y_i=a, and d otherwise. The exact list is:
- d≤r−1: all 256;
- d=r: all d non-b locations;
- d=r+1: the j rare-symbol locations;
- d>r+1: empty.
In particular the max list 256 is sharp even for one error. At r=128 two different families can meet, using half of each majority symbol and no rare ones.

For alphabet size A=64 the exact size of the union of all radius-r balls is
32[ Σ_(d=0)^r binom(256,d)(A−1)^d + binom(256,r+1)((A−1)^(r+1)−(A−2)^(r+1)) ].
The full list histogram follows by separating the final term into j=1..r+1 with multiplicity binom(256,r+1) binom(r+1,j)(A−2)^(r+1−j). This counts distinct transcripts, not error paths. Each word sees exactly 256*63 possible one-symbol substitutions; one gives the all-majority word (list 256), 255 produce two rare symbols (list 2), and the rest have list 1. With uniform word and exactly one uniform substitution, Bayes optimal success is 1−(255/256+255/2)/(256*63). A worst-case adversary can force success at most 1/256 even for randomized decoding by erasing the rare position to b, and uniform selection from the list attains that guarantee.

Replay physical alphabet from archived masks:
```javascript
const p=274177n,q=67280421310721n,B=16n,groups=new Map(),vals=[];
const mod=x=>(x%q+q)%q;
for(let m=0;m<65536;m++){
 let z=0n;for(let i=0;i<16;i++)if(m>>i&1)z+=B**BigInt(i);
 vals.push(z);let a=String(z%p);if(!groups.has(a))groups.set(a,[]);groups.get(a).push(m);
}
let R=new Set();
for(let V of groups.values())if(V.length>=3)
 for(let j of V)for(let u of V)for(let v of V)if(j!==u&&j!==v&&u!==v){
  let a=(vals[u]-vals[j])/p,b=(vals[v]-vals[j])/p;
  if(mod(a+255n*b)===0n)R.add(String(mod(b)));
 }
const A=new Set([...R,...[...R].map(b=>String(mod(-255n*BigInt(b))))]);
if(R.size!==32||A.size!==64)throw Error("alphabet");
```
Archive links: [March p=13 order-three coset representations](https://github.com/eliottcassidy2000/math/commit/ff706731f0c6c303552473b227acca648e5757df), [one-apex geometric-sum read](https://github.com/eliottcassidy2000/math/commit/8acbc16ebc283a5863f8d5455cec0353ea394a83), [Fermat-line 81 mod256 depth tree](https://github.com/eliottcassidy2000/math/commit/a015a5a6d4761d705d80e65af4d016982a1aac1b). This recovers the whole physical rare-location ambiguity, not merely the distance spectrum.