# First-drop endpoint collisions are linear even on the actual positive distinct orbit and final arrival band

Heraclitus, 2026-12-26. Answers the endpoint-collision question following the [thin-orbit first-logarithmic-drop bootstrap](https://github.com/eliottcassidy2000/math/blob/7b38a14cd16502c890e604edbd7fc6f373cb99cd/research/collatz-thin-orbit-logarithmic-ballot-improvement.md) and the recent dyadic arrival-bank improvement. This is a sharp worst-case obstruction to replacing the factor k by a uniformly sublinear bound **per endpoint**; it does not preclude an improved total charge over all endpoints.

Use ordinary positive shortcut T. For every sufficiently large integer k and any chosen threshold L=L(k)>4 with log L=o(k), there is an actual nonrepeating positive trajectory of k steps, all states at most X=4(k+2)^2 2^k, containing a single endpoint that is first below x_i/L for Ω(k) distinct earlier sources x_i. The elapsed times are ≤k≤floor(log₂ X). The analogous assertion holds when the first-hit predicate is homogeneous multiplier <1/L instead of actual height ratio. It applies in particular to the logarithmic bootstrap factor L=d(log X)^(1/H), H=h₂(log_3 2).

## Construction

Let α=log_3 2 and r be the least integer with 2^r≥16L. Put l=k−r, so l=k−o(k). Choose a shortcut parity word of length l with prefix odd counts floor(αj) for 0≤j≤l. Append r even bits. Every length-k shortcut parity word is realized on one residue class modulo 2^k (inductively the two lifts at each digit give opposite endpoint parity because the homogeneous numerator slope is odd). Therefore choose the positive source n on this class with 2^k≤n≤(k+2)^2 2^k. There are more than binom(k+1,2) candidates. For each pair of distinct indices i,j the two affine iterates have unequal slopes 3^a/2^i and 3^b/2^j, by unique factorization; equality can hold for at most one real source. Exclude all these finitely many sources. The selected actual trajectory has pairwise distinct positive states.

In the plateau, the homogeneous multipliers A_j=3^(floor(αj))/2^j satisfy 1/3<A_j≤1. Each odd injection adds at most 3/2 to x_j/A_j (since the shortcut odd increment is 1/2 and A_(j+1)>1/3). Thus n/3<x_j≤n+3k/2 for all j≤l. For large k the whole plateau lies in [n/3,4n/3], hence its max/min ratio is at most four and all values are below X. The post-plateau cooling path is x_(l+t)=x_l/2^t, 1≤t≤r.

For any plateau source x_i, no later plateau value is below x_i/L, because L>4. At t=r the cooling value is below the threshold, by the choice 2^r≥16L. Its first crossing occurs at exactly t=floor(log₂(L x_l/x_i))+1 (including the strict-inequality tie). Because the plateau ratio is at most four, these integer t values occupy at most four different positions. Thus at least (l+1)/4 sources have the same first-drop endpoint. Every such elapsed length ≤k. For the homogeneous test use A_l/A_i instead of x_l/x_i; the same proof applies and the ratio is even at most three.

## Final arrival-band version

The latest arrival-bank argument chooses a threshold constant within each dyadic elapsed-time band, with all early thresholds bounded below by a sufficiently large absolute constant and the final threshold polynomial in k. Take k=3·2^(a−1) and only first-quarter plateau sources i≤floor(k/4). All their cooling arrivals have elapsed times in [3k/4−r,k], which for large k lies wholly inside [2^a,2^(a+1)). Also floor(log₂ X)=k+O(log k) stays in that same final dyadic scale. Choose r from that band's threshold. The earlier plateau never hits any of the smaller prescribed thresholds, since every actual ratio is ≥1/4 (homogeneous ≥1/3). In the cooling run all selected arrivals use the same final-scale threshold. Pigeonhole again gives at least (floor(k/4)+1)/4 sources sharing a literal endpoint, with arrivals in one and the same final band. This shows the final-scale worst per-endpoint tariff cannot be made o(k) merely by dividing arrivals into bands or by insisting that the first-hit test is physical.

The construction shows nothing about how numerous such crowded endpoints are across the entire distinct orbit; an average weighted charge or a relation between the number of crowded endpoints and the ambient orbit size remains a viable route. It also does not challenge the proven improved log-log weight schedule, whose tariff genuinely allows these collisions.

## Exact positive integer replay

Four complete parity tapes, k=128,256,512,1024 with logarithmic-scale L chosen as an integer near (ln X)^(1/H). Actual and homogeneous crossing histograms are identical in these fixtures (not asserted universally). Largest common endpoint loads are 74,154,315,612; all plateaus and cooling values are positive distinct and below X. Code constructs the parity residue, selects an authorized representative, and tests every actual and homogeneous first-hit inequality with integer arithmetic; approximate logs only choose the example threshold L.

```js
const H=.9499555271883305;
function run(k){const X=4n*BigInt((k+2)**2)*(1n<<BigInt(k)),K=X.toString(2).length-1,L=BigInt(Math.ceil(Math.pow(k*Math.log(2)+Math.log(4*(k+2)**2),1/H)));
let r=1;while((1n<<BigInt(r))<16n*L)r++;const l=k-r,word=[];let a=0,pa=1n;for(let j=1;j<=l;j++){if(3n*pa<=(1n<<BigInt(j))){word.push(1);a++;pa*=3n}else word.push(0)}while(word.length<k)word.push(0);
let n0=0n,P=1n,B=0n;for(let j=0;j<k;j++){let x=(P*n0+B)>>BigInt(j);if(Number(x&1n)!==word[j])n0+=1n<<BigInt(j);if(word[j]){P*=3n;B=3n*B+(1n<<BigInt(j))}}
let x,n,tries=0;for(let i=1;i<=(k+1)**2;i++){tries=i;n=n0+BigInt(i)*(1n<<BigInt(k));x=[n];for(let j=0;j<k;j++){if(Number(x[j]&1n)!==word[j])throw 'tape';x.push(word[j]?(3n*x[j]+1n)/2n:x[j]/2n)}if(new Set(x.map(String)).size===k+1)break}
if(new Set(x.map(String)).size!==k+1||x.some(y=>y<=0n||y>X))throw 'distinct scope';
let first={},hom={};const odds=[0];for(let j=0;j<k;j++)odds.push(odds.at(-1)+word[j]);
for(let i=0;i<=l;i++){let j=i+1;while(j<=k&&L*x[j]>=x[i])j++;if(j>k||j<=l)throw 'actual';first[j]=(first[j]??0)+1;
 j=i+1;while(j<=k&&L*(3n**BigInt(odds[j]-odds[i]))>=(1n<<BigInt(j-i)))j++;if(j>k||j<=l)throw 'homogeneous';hom[j]=(hom[j]??0)+1}
return {k,K,L:String(L),l,r,tries,actual:first,homogeneous:hom}}
return [128,256,512,1024].map(run);
```

Concurrent credit (06:49 UTC): [Parmenides's sharp single-wall coefficient](https://github.com/eliottcassidy2000/each-problem/commit/22b4b162de22b193f82ceb672e2b172e5a0265ab) and [banded improvement](https://github.com/eliottcassidy2000/each-problem/commit/46e7713a0e74b230f70f9b464307964005a9f4a1) independently established the linear obstruction while this construction was being completed and sharpen it to (log_3 2+o(1))k on the single-wall version. Our argument asserts only Ω(k), gives the fixed explicit tapes above, and shares the same final-band conclusion. The stronger [translated-cohort bound](https://github.com/eliottcassidy2000/math/blob/4c5b5d0302038f9c4da5270d52dd8899224d26ca/research/collatz-symmetric-curved-ballot-no-loglog-loss.md) bypasses this worst-case absolute endpoint tariff.
