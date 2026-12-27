# The first ballot ternary-address collision is at 22 odds

Use the positive shortcut map n→n/2 or (3n+1)/2. For a word with a odd steps, let i_1<...<i_a be their zero-based positions. Call the list ballot if 2^(i_j)≤3^(j−1) for every j, so every prefix up to its last odd has nonnegative log slope. Its integer carry is

    C = sum_j 3^(a−j) 2^(i_j).

The modulo-3^a address of C is injective on ballot lists for a≤21, and is not injective at a=22. There are exactly five unordered collisions there. One is

    high: 0,1,3,4,6,7,9,11,12,14,15,17,18,20,22,23,25,26,28,30,31,33
    low : 0,1,2,3,4,5,6,7,8,9,11,12,13,17,18,19,20,21,24,25,30,31

with carries 165490842749 and 39966604313. Their difference is 4·31381059609=4·3^22. The other collisions are printed by the replay. An all-odd common continuation gives an address collision at every a≥22.

## Why the sieve needs only hundreds of candidates

For a≥2 all lists start at positions 0,1 since floor(log_2 3)=1. Hence any equal-address pair must differ in carry by a nonzero multiple of 4·3^a. The carries themselves are injective as integers: the least set bit of the as-yet-unsubtracted carry gives the next position i_j, its coefficient 3^(a−j) being odd. Subtract that term and repeat.

The maximum and minimum normalized carries are attained at the coordinatewise latest and earliest allowable lists. Their spread is increasing in a (each latest position is at least its corresponding earliest position); the exact spread is <4 at a=20, between 4 and 8 at a=21 and 22. Thus only the integer difference +4·3^a is possible in increasing carry order at a=21,22. The pair's third positions must differ, since if the third step bit also agrees the carry difference is divisible by 8. The only third positions are 2 and 3.

For each possible third position of the high word, impose the threshold C_high≥C_min(other branch)+4·3^a. At each partial list, prune if taking all remaining positions as late as possible falls below threshold. Membership of C_high−4·3^a in the other branch requires only the least-set-bit decoder. At a=21 just eleven high words pass the threshold, none decoding. At a=22 there are 290 possible high words and five successes. All thresholds, pruning and comparisons use integers. With spread below 8·3^22 there are no triple fibers.

## Actual positive starts

Pad the low list to length 34 with two even steps after its final odd. All five pairs have high final odd at position 33 and low final odd at 31. Padding preserves the ballot condition because 2^34<3^22. For the displayed example the congruence determines the starts

    x=7435082747+q·2^34,    x+4,    q≥0.

Assign the high-carry word to x. Their common output at time 34 is 13581056558+q·3^22. For these pairs *every* prefix stays at or above its own seed: the finite affine slope is at least one and the carry is nonnegative. There is no earlier meeting, even at unequal elapsed times, for the displayed whole pair family: the replay tests equality of the two affine height functions at each t,u≤34 for integer q≥0. Alternatively, for synchronized times each shorter collision at equal odd count would contradict the exact minimality just proved (and unequal odd counts are handled directly by the replay). This is an actual local join above the start, not eventual descent or a Collatz counterexample.

## Exact JavaScript

```js
function scan(a){let pow3=[1n],pow2=[1n],max=[],w=[];for(let j=0;j<a;j++)pow3.push(3n*pow3[j]);for(let j=0;j<3*a;j++)pow2.push(2n*pow2[j]);for(let j=0;j<a;j++){let i=0;while(pow2[i+1]<=pow3[j])i++;max.push(i);w.push(pow3[a-j-1]);}
let uf=Array(a+1).fill(0n);for(let j=a-1;j>=0;j--)uf[j]=uf[j+1]+pow2[max[j]]*w[j];
function lowest(j,i){let t=0n;for(let h=j;h<a;h++)t+=pow2[i+h-j]*w[h];return t;}
let least=lowest(0,0),diff=4n*pow3[a];if(uf[0]-least<diff)return {a,vacuous:true};
if(uf[0]-least>=2n*diff)throw Error('seam changes');
let counts=[0,0],hi=[],lo=[],ans=null,words=new Map(pow2.map((p,i)=>[p,i]));
function seek(C,j,i,target,P){let m=target-C;for(;j<a;j++){if(m<=0n)return false;let low=m&(-m);let v=words.get(low);if(v===undefined||v<i||v>max[j])return false;P[j]=v;m-=low*w[j];i=v+1}return m===0n}
function walk(C,j,i,targetMin,other,P){if(C+uf[j]<targetMin)return;if(j===a){counts[other-2]++;let T=C-diff,otherbase=w[0]+2n*w[1]+pow2[other]*w[2];lo=[0,1,other];if(seek(otherbase,3,other+1,T,lo)){hi=[...P];(ans??=[]).push({hi,lo:[...lo],high:C.toString(),low:T.toString(),mod:pow3[a].toString()});}return}
for(let v=max[j];v>=i;v--){let c=C+pow2[v]*w[j];if(c+uf[j+1]<targetMin)break;P[j]=v;walk(c,j+1,v+1,targetMin,other,P);}}
for(let j=2;j<=3;j++){let ob=5-j,c0=w[0]+2n*w[1]+pow2[j]*w[2],c1=w[0]+2n*w[1]+pow2[ob]*w[2];walk(c0,3,j+1,c1+lowest(3,ob+1)+diff,ob,[0,1,j]);}
return {a,counts,ans};}
for(let a=20;a<=22;a++)console.log(scan(a));
const m=1n<<34n,a=3n**22n,hi=165490842749n;let x=0n;
for(let j=0n;j<34n;j++)if((a*x+hi)>>j&1n)x|=1n<<j;
function trace(n){let b=[n],r=[1n];for(let t=0;t<34;t++){let i=n&1n;n=(i?n*3n+1n:n)/2n;b.push(n);r.push(r[t]*(i?3n:1n));}return [b,r.map((s,t)=>s*(1n<<BigInt(34-t)))];}
const H=trace(x),L=trace(x+4n);let equal=[];
for(let t=0;t<=34;t++)for(let u=0;u<=34;u++){let d=H[1][t]-L[1][u],e=L[0][u]-H[0][t];if(d===0n?e===0n:e%d===0n&&e/d>=0n)equal.push([t,u]);}
console.log(x.toString(),m.toString(),H[0][34].toString(),JSON.stringify(equal));
```

## Archive connections

* [Exact periodic pressure and valuation decoding](https://github.com/eliottcassidy2000/math/commit/348796ac6d9fdadb5a4393f63378212c3e64ac26) motivates retaining a valuation decoder rather than comparing projected residues alone. Here that decoder is triangular over the literal integer carry.
* [Erdős-592 seam-arity law](https://github.com/eliottcassidy2000/math/commit/08e63acfb924cd1c955d0fab49e817feac332b03) keeps a binary valuation fence distinct from the full obstruction. Here the fence removes all but the third-bit fork, but that remaining fork really does collide.
* [Digit-cycle ternary ports and accumulated carries](https://github.com/eliottcassidy2000/math/commit/804770eda2e7053d01850502363d7cb8aa2b4693) separates a local port state from its unbounded accumulator. Here one lost integer carry digit changes the input by four while leaving the ternary exit address unchanged.
