# Ordinary Collatz: prefix-closed Pareto frontier, 28-step exact least-counterexample sieve

2026-12-24. Extends [Boole's canonical inverse bank](https://github.com/eliottcassidy2000/each-problem/commit/ddcfb9936cc45dfff82ee1c61a70c61f7fb5fdba) and [the 24-step mixed-odd-count sieve](https://github.com/eliottcassidy2000/each-problem/commit/de9cfa040f807b9583c20ec4bb0382be8bbe16bf). The latter generated every same-count canonical state before mixed pruning. There is no need to keep those dominated states at all.

**Result:** if a least nonconvergent positive integer exists, at most **1,976,972** of the **2^28** first-parity classes remain, i.e. **0.7364794612%**. This improves the 24-step 1.0303737% fraction by 28.52% relatively. Every first eliminated branch has a named literal smaller predecessor for n>108; the finite ordinary verification reaches 1 for all n<=108, each within 75 shortcut steps. No averaging over integers or iid parity law is used.

## 1. Pure Pareto pruning is safe

An inverse receipt W with length h, k odd moves, numerator C, is the affine map x=(2^h y−C)/3^k on a named ternary residue r mod3^k. Write its slope alpha=2^h/3^k and normalized intercept beta=C/3^k. Receipt V dominates W if it is legal throughout that residue cylinder, has j<=k odd moves, and either has strictly smaller slope or has equal slope and larger normalized intercept. The smaller odd count is essential for compatible legality. Equal slopes imply h=l and j=k; distinct words with identical h,k,C and compatible cylinder are impossible by deterministic forward dynamics from sufficiently large positive endpoints.

If a tail W has a dominator V, prepend the same legal inverse symbol E or O to both. The slopes are multiplied by the same positive factor and the normalized intercept order in the equal-slope case is preserved. The new lower odd count is still <= that of the original word. The extended competitor is legal on the whole original extended cylinder: the named first inverse step is legal and its endpoint is in the old original cylinder. Thus dominance is inherited under prepending, i.e. appended forward bits. **Every forward prefix of a Pareto receipt is itself Pareto.**

For any strictly lower slope competitor with j<=k, its length l<h. Hence when processing depth h, already retained states at earlier lengths suffice. If a proposed rival was discarded, follow its dominating chain to a Pareto receipt: strict slope dominance lowers length; equal-slope tie improves a finite intercept set. Legality and the condition j<=k are transitive. At a fixed h,k,r, retaining only largest C handles equal slopes; a smaller C cannot save a strictly slope-dominated board. Therefore the sparse search enumerates exactly the Pareto frontier, not just an arbitrary subset of surviving paths.

The same argument shows that a hypothetical least counterexample of sufficiently large starting value cannot take any pruned branch. Indeed for a strictly lower-slope witness, from y=(3^k n+C)/2^h the actual rival x is smaller than the root n when
```
n > floor((C−2^(h−l)B)/(2^(h−l)3^j−3^k)).
```
The denominator is positive and integer. If legal inverse steps start positive their endpoints are positive. For j=0 the empty inverse receipt represents direct descent. For tied slope, strictly larger B is sufficient for every positive n. Record the maximum over the minimum available cutoff at each first discarded child; induction at the actual physical root then certifies exclusion. There is no need for the earlier same-count 2n odd-count cap in this implementation.

## 2. Exact finite bank
```
depth  retained states  candidates  strict-slope prunes  global cutoff
18          4600             4998           398              24
19          8463             9200           737              24
20         15870            16926          1056              24
21         28147            31740          3593              24
22         52176            56294          4118              24
23         97978           104352          6374              27
24        172868           195956         23088              27
25        322021           345736         23715              27
26        602780           644042         41262              27
27       1061510          1205560        144050             108
28       1976972          2123020        146048             108
```
The first 24 layers exactly reproduce the previous full-bank survivor counts. No equal-length same-key tie is encountered among the retained candidates through 28 (this is an observation, not a general no-tie theorem). Each retained forward word has its own residue modulo 2^h by the ordinary parity-vector bijection. Therefore the denominator in the percentage is 2^28, not the number of visited ternary states.

## 3. Deterministic JS replay

All arithmetic is exact through H=28: h*3^H+C <2^53; when l>=j the product 2^(h−l)3^j<=3^h, and |C−2^(h−l)B|<2^52. This last bound makes the floor quotient exact by the 1/den integer-boundary separation, even for negative cutoffs. The replay builds only retained states and their two candidate children.
```js
let H=28,q=Array.from({length:H+1},(_,i)=>3**i),p2=Array.from({length:H+1},(_,i)=>2**i),pack=q[H];
let seen=Array.from({length:H+1},()=>new Map),layer=Array.from({length:H+1},()=>new Map);
layer[0].set(0,0);seen[0].set(0,0);
let globalCut=-Infinity;
for(let h=1;h<=H;h++){
 let nxt=Array.from({length:H+1},()=>new Map),nCand=0,lower=0,same=0;
 function put(k,r,c){
  nCand++;
  let cutoff=Infinity;
  for(let j=0;j<=k;j++){
   let v=seen[j].get(r%q[j]);if(v===undefined)continue;
   let l=Math.floor(v/pack),B=v-l*pack;
   if(l>=h||p2[h-l]<=q[k-j])continue;
   cutoff=Math.min(cutoff,Math.floor((c-p2[h-l]*B)/(p2[h-l]*q[j]-q[k])));
  }
  if(cutoff<Infinity){globalCut=Math.max(globalCut,cutoff);lower++;return}
  let old=nxt[k].get(r);if(old!==undefined)same++;
  if(old===undefined||c>old)nxt[k].set(r,c);
 }
 for(let k=0;k<h;k++)for(let [r,c] of layer[k]){
  if(k){let y=r%2?(r+q[k])/2:r/2;put(k,y,c)}
  let t=3*r+1,y=t%2?(t+q[k+1])/2:t/2;
  put(k+1,y,3*c+p2[h-1]);
 }
 let n=0;
 for(let k=1;k<=h;k++)for(let [r,c] of nxt[k]){seen[k].set(r,h*pack+c);n++}
 layer=nxt;
 if(h===24&&n!==172868)throw Error("old bank");
 if(h===28&&(n!==1976972||nCand!==2123020||lower!==146048||same!==0||globalCut!==108))
  throw Error("new bank");
 console.log(h,n,nCand,lower,same,globalCut);
}
for(let i=1;i<=108;i++){
 let n=i,h=0;
 while(n!==1){n=n%2?(3*n+1)/2:n/2;if(++h>75)throw Error("small cutoff")}
}
```
The omission of E from k=0 is safe: the only retained k=0 state is the empty word and E on it has slope 2, dominated by the empty receipt of slope 1. The actual n>108 loses by direct halving in that first even case.

## Archive connections and next target

- [Rooted first-entry currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1): retain first elimination on the actual marked path instead of revisiting every descendant.
- [First-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md): cut at the first irreversible dominance event.
- [Directed deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e): once a marked comparison is inherited, all later extensions can be contracted out.
- [The peer's reset-rate fence](https://github.com/eliottcassidy2000/each-problem/commit/1f8daef44c86d8a779b0bd9ec37e53097c840e0d) constrains the complexity of a single itinerary; the Pareto bank instead removes all descendants of a marked forbidden prefix. A genuinely useful next step is a structural bound on the complexity or odd-count costs of entire surviving branches.

The frontier has infinite paths (e.g. all-odd 2-adic address −1), so finite depth improvements and a declining observed fraction do not prove integer nonexistence or Collatz.
