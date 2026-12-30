# Unbounded canonical nine-unit-spine theorem for fourteen runners (S576)

Source [S576/HYP-2096](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57337-L57344) checks canonical C=27 unit spine U={1,2,4,5,7,8,10,11,13} plus four distinct multiples of 3 through 42. We remove the height restriction entirely.

**Theorem.** For every four distinct positive integers a<b<c<d, the 13-speed set
    V=U union {3a,3b,3c,3d}
has M(V)≥1/14. Equality occurs exactly for (a,b,c,d)=(1,2,3,4) and (1,2,3,8), i.e. the AP and archived V* row. All other choices have a positive-length interval of good times at 1/14 and thus strict M(V)>1/14. This resolves the entire canonical-spine sector, not arbitrary representatives of the nine unit shells or general fourteen-runner LRC.

Proof. Fold time by s=3t mod1; the four slack runners see phases as,bs,cs,ds. The folded spine-good set P for threshold 1/14 is exactly the following union, with the wrapping component unwrapped around zero:
    [-1/14,1/14],
    {3/14},
    [17/70,25/98],
    [31/98,5/14],
    [73/154,81/154],
    [9/14,67/98],
    [73/98,53/70],
    {11/14}.
Compute it by intersecting rational closed intervals [(14j+1)/(14v),(14j+13)/(14v)] for each named v∈U, then multiplying by 3 and reducing. The exact replay below recomputes P, including the two isolated points. For every s∈P at least one lift t makes all nine spine runners good. A slack choice sees t only through s, so its feasibility is exactly intersection of P with their four sets ||us||≥1/14.

**Sharp enough tail guard.** At speed u, the bad indicator is periodic of period 1/u, mean beta=1/7. Its mean-zero primitive has oscillation beta(1−beta)/u=6/(49u): it increases by (1−beta) times the bad-segment length beta/u, then decreases by beta times the complement length. Thus the bad mass on *any* interval of length l is at most l/7+6/(49u). If r≤4 slack runners remain and all have speed > B=floor(6r/(7(7−r)l)), their union of bad sets has measure strictly less than l. An actual positive-length witness set survives the remaining runners. This holds for every future height, not just a finite maximum speed.

Recursively intersect P with the previously fixed small speeds. At each prefix with r remaining, choose its longest positive interval length l. All completions whose next speed exceeds B are immediately certified by the guard (remaining speeds are greater still). For the other completions enumerate next speed from previous+1 through B, then recurse. At r=0 check exact nonempty closed intersection and whether it has positive length. There is no unresolved branch with r>0 and no positive interval. Exact enumeration gives prefix counts 1,8,56,60,46; maximum B at depths 0,1,2,3 is 8,15,24,17, respectively. The max-bound prefixes are empty, (2), (1,6), (1,3,4). There are 92 internal nodes where B≤previous and no further small-child enumeration is required; every internal node also certifies its entire above-B tail. Every one of the 46 full small leaves is nonempty. Exactly two have zero length, (1,2,3,4) and (1,2,3,8). The strict claim follows since any positive-length intersection permits avoiding finitely many equality endpoints, and a strictly good witness at the threshold would require a positive-length projected neighborhood. For the two isolated leaves such a neighborhood does not exist, so no higher threshold is possible. QED.

**Exact reproducible certificate (JavaScript BigInt rationals).** No floating point is used for any threshold, interval or branch.

```js
function gcd(a,b){return b===0n?(a<0n?-a:a):gcd(b,a%b)}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g]}
const cmp=(a,b)=>{let n=a[0]*b[1]-b[0]*a[1];return n<0n?-1:n>0n?1:0},
max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b;
const add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),
neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,n)=>Q(a[0]*BigInt(n),a[1]);
const floor=a=>Number(a[0]>=0n?a[0]/a[1]:-((-a[0]+a[1]-1n)/a[1]));
const str=a=>a[0].toString()+"/"+a[1].toString();
function merge(X){
 X.sort((a,b)=>cmp(a[0],b[0]));let N=[];
 for(let z of X){let w=N.at(-1);if(w&&cmp(z[0],w[1])<=0)w[1]=max(w[1],z[1]);else N.push(z.slice())}
 return N
}
function clip(X,v){
 let N=[];for(let[a,b]of X)for(let j=floor(mul(a,v))-1;j<=floor(mul(b,v));j++){
  let c=max(a,Q(14*j+1,14*v)),d=min(b,Q(14*j+13,14*v));if(cmp(c,d)<=0)N.push([c,d])
 }return merge(N)
}
let X=[[Q(0),Q(1)]];for(let v of [1,2,4,5,7,8,10,11,13])X=clip(X,v);
let P=[];for(let[a,b]of X){a=mul(a,3);b=mul(b,3);for(let j=floor(a);j<=floor(b);j++){
 let c=sub(max(a,Q(j)),Q(j)),d=sub(min(b,Q(j+1)),Q(j));if(cmp(c,d)<=0)P.push([c,d])
}}
P=merge(P);if(cmp(P[0][0],Q(0))===0&&cmp(P.at(-1)[1],Q(1))===0){P[0][0]=sub(P.at(-1)[0],Q(1));P.pop()}
console.log("P",P.map(z=>z.map(str)));
let counts=[0,0,0,0,0],maxB=[0,0,0,0],fast=0,zero=[];
function walk(A,last,word){
 let d=word.length,r=4-d;counts[d]++;
 if(r===0){
  if(!A.length)throw Error("empty leaf "+word);
  if(!A.some(([a,b])=>cmp(a,b)<0))zero.push(word);
  return;
 }
 let l=Q(0);for(let[a,b]of A)l=max(l,sub(b,a));
 if(l[0]<=0n)throw Error("finite internal "+word);
 let B=floor(Q(BigInt(r*6)*l[1],BigInt(7*(7-r))*l[0]));
 maxB[d]=Math.max(maxB[d],B);
 if(B<=last){fast++;return}
 for(let v=last+1;v<=B;v++)walk(clip(A,v),v,[...word,v]);
}
walk(P,0,[]);console.log({counts,maxB,fast,zero});
// counts [1,8,56,60,46], maxB [8,15,24,17], fast 92,
// zero [[1,2,3,4],[1,2,3,8]].
```

Connections: [S576 canonical spine](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57337-L57344), [S574 private pivot height limitation](https://github.com/eliottcassidy2000/proven-conjectures/commit/b32ca51d0967a8f563f06a818b635acb548ce6d2), and [S573 capped divisibility pairing](https://github.com/eliottcassidy2000/proven-conjectures/commit/e56c351d001c4ed1d6fbd993f811b282a7e77016). The fixed nine-unit spine serves as the literal ternary sheet, and the remaining four speeds live on its folded phase. A shrinking payment tail turns an infinite height branch into a finite complete proof rather than a density extrapolation. The open step is arbitrary noncanonical unit-shell representatives, including their distinct physical heights.

Additional exact time-deck check: for each of the two tight tuples, intersect the original time intervals (without folding) for all thirteen speeds. The complete surviving set is {1,3,5,9,11,13}/14. Hence AP and V* have identical exact six-point threshold time decks, not just equal maximin. Their distinct speed sets cannot be separated by that maximal-time register alone.

Independent review: Fermat reconstructed the entire rational arrangement afresh by sorted endpoints, tested endpoints and midpoints, folded the resulting spine set, and rebuilt each prefix intersection independently. Every value P, count, maximum cutoff, zero-length leaf, and 92 fast-only node agrees. The discrepancy guard and strictness/equality arguments pass. This is a complete unbounded canonical-unit-spine classification.

## Stronger unbounded result: any four additional speeds, not only multiples of three

In fact no residue restriction at all is needed for the four extra speeds. Keep the exact unfolded spine-good set X (computed by the code before its projection to P) and do the same tail recursion directly in t, using additional speeds v rather than u=v/3. Skip any v already in the fixed nine-speed set. The periodic measure guard applies unchanged. The exact certificate is the previous code with just these two substitutions: (i) replace P by X at the initial call; (ii) replace the loop body by `if(![1,2,4,5,7,8,10,11,13].includes(v))walk(clip(A,v),v,[...word,v]);`. It gives prefix counts [1,17,175,439,247], i.e. 879 nodes; max B [26,54,73,52] at prefixes [],[6],[3,18],[3,9,12]; 538 fast-only terminal prefixes; no empty leaves or zero-length internal sets; exactly two zero-length full leaves [3,6,9,12] and [3,6,9,24]. All other leaves and all upper tails contain a positive-length safe set. The same strictness proof therefore establishes M>1/14 for every other choice of four distinct additional positive speeds outside U, without any height or residue constraint. The equality time deck remains the same six points. This strictly extends the folded proof and makes the sector a literal fixed-nine-subset theorem. Arbitrary unit-shell representatives remain a different issue.

## Any eight of the canonical unit speeds suffice, with five arbitrary additional speeds

Remove any one h from U and fix U\\{h}. In the unfolded-time recursion use r=5−depth, start X computed from the eight fixed speeds, and skip any added speed in that fixed set. The discrepancy guard remains valid since r≤5<7. Exact BigInt replay for all nine omissions gives:

|h|prefix counts depth0..5|max B depth0..4|fast-only|
|--|--|--|--|
|1|1,40,606,1711,1217,247|48,64,61,73,52|3028|
|2|1,40,822,4338,3933,649|48,75,81,81,52|7962|
|4|1,40,843,5358,7027,941|48,96,97,89,52|11685|
|5|1,40,801,3931,3288,438|48,71,78,73,52|7027|
|7|1,40,629,1896,1148,291|48,64,61,73,52|3174|
|8|1,40,720,2841,2239,502|48,71,69,73,52|5045|
|10|1,40,795,3855,3958,846|48,71,85,73,62|7500|
|11|1,32,480,1912,1623,295|40,54,64,73,52|3437|
|13|1,34,604,2381,1848,326|42,64,71,73,52|4205|

For every omission h there are no empty full leaves or zero-length internal intervals, and precisely two zero-length full leaves: sort {h,3,6,9,12} and sort {h,3,6,9,24}. Thus **any 13-speed set containing at least eight members of U satisfies M≥1/14**, and equality is exactly the same AP and V* sets. This proves a yet larger unbounded sector of the original problem, but not arbitrary lifts or all 14-runner configurations. The same exact code reproduces the table by looping over h, filtering the initial spine, setting initial remaining count to 5, and excluding only the eight fixed speeds. The analytic tail remains strict and needs no numerical estimate.

Independent Fermat audit of the earlier 9 fixed plus 4 arbitrary extension passed, using an entirely fresh unfolded arrangement reconstruction with the same 879 nodes and all two threshold decks. The eight-fixed extension is separately queued for review.

Independent Fermat review of the eight-fixed extension also passes: a separately implemented exact two-pointer list intersection reproduces all nine per-omission depth counts, max cutoffs, fast counts and exactly the two isolated leaves per omission. The strict tail with r≤5<7 and allowance of the omitted speed are correct. All eight-fixed claims are now reviewed.
