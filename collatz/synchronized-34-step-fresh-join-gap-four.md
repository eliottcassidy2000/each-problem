# A shortest synchronized strict-prefix first join at length 34

Use the positive shortcut map \(T(x)=x/2\) for even \(x\) and \(T(x)=(3x+1)/2\) for odd \(x\). There are two equal-duration, equal-odd-count strict-prefix arms with different final parity and a common first descent at the next halving. Here is a gap-four family, with bit words in chronological order:

    1111111101111011101101011000100100
    1101101110011011010110110110110101

Both words have 34 bits and 22 odd steps. Their affine offsets are \(c_0=36621226265\), \(c_1=162145464701\), with slope \(P/Q=31381059609/17179869184\). In particular \(c_1-c_0=4P\). Put
\[
 z=27822043514+62762119218\,t,\qquad t\in\mathbb Z_{\ge0}.
\]
The starts \(x_i=(Qz-c_i)/P\) are precisely
\[
15231450879+34359738368t,\qquad 15231450875+34359738368t,
\]
and both first drop at \(z/2=13911021757+31381059609t\).

## Literal certification

Replaying the initial roots checks both parity words exactly; increasing \(t\) shifts each root by a multiple of \(2^{34}\), so all prescribed parity bits persist. The displayed affine identity then gives the common exit exactly, and the even exit permits its halving. Every nonempty prefix of each word satisfies \(3^{a_j}>2^j\). Its nonnegative offset therefore keeps the state strictly above its own initial root. For the last halving, \((2Q-P)z>2\max(c_0,c_1)\) holds for every integer \(z\ge109\).

Different final bits give different incoming edges. No earlier asynchronous intersection is hidden: the 69 distinct suffix maps \(z\mapsto (2^{|s|}z-c_s)/3^{a_s}\), including the shared empty suffix, have no identical affine pairs; all 1,479 positive pairwise intersection values are strictly less than 194. This is a finite integer check: form each pair's numerator and nonzero denominator, normalize denominator positive, and test numerator \(<194\) times denominator for positive numerator. Thus none can meet after the earliest seam in the family. The shared next halving cannot equal any earlier state, all of which were above their respective root. Finally any strict-prefix arm of length at least two begins with \(\mathtt{11}\): \(\mathtt{0}\) fails the first prefix and \(\mathtt{10}\) fails the second. Its start is then \(3\bmod4\). Gap four is the smallest possible positive displacement between two strict-prefix roots.

## Exact scope of the shortest-length check

For any candidate length \(k\ge2\) in this same homogeneous-prefix model, a shared first descent at the next halving requires \(3^a<2^{k+1}\), and an odd-terminal strict-prefix arm requires \(3^a>(3/2)2^k\). The only \((k,a)\) through 34 meeting both strict slope inequalities are \((26,17),(31,20),(34,22)\); this is a scan of integer powers. The first two searches are independently exhausted. The last finds the displayed pair:

| length, odds | odd-terminal words | even-terminal words | cross-terminal residue |
|---|---:|---:|---|
|26,17|108950|203505|none|
|31,20|1900470|4036203|none|
|34,22|13472296|26521599|5240166656 modulo \(31381059609\)|

The parity arithmetic tests equality of \(c\) modulo \(3^a\), which is exactly shared exit-residue compatibility at common denominator \(2^k\). The script below enumerates the strict-prefix words. It sorts the odd-terminal residue array and scans the even-terminal words; the coarse bit array only rejects negative lookups, never certifies a match. Arithmetic is exact here: prefixes give \(c/3^a\le a/3\), and all powers, offsets, and encoded words in these three searches fit below \(2^{53}\). Both witnesses are directly checkable without the search. This shortest claim concerns strict *homogeneous* prefixes, equal duration and equal odd count, and one following halving. It does not exclude shorter unequal-duration families or address general convergence.

```js
const run = function(k,a){
const p3=Array.from({length:a+1},(_,i)=>3**i),p2=Array.from({length:k+1},(_,i)=>2**i),M=p3[a];
const allowed=Array.from({length:k+1},(_,j)=>p3.map(x=>x>p2[j]));allowed[0][0]=true;
const d=Array.from({length:k},()=>Array(a+1).fill(0));d[0][0]=1;
for(let j=0;j<k-1;j++)for(let b=0;b<=a;b++)if(d[j][b]){if(allowed[j+1][b])d[j+1][b]+=d[j][b];if(b<a&&allowed[j+1][b+1])d[j+1][b+1]+=d[j][b];}
const odds=new Float64Array(d[k-1][a-1]);const bits=new Uint32Array(1<<22), mask=(1<<27)-1;
function h(c){const y=(c|0)^Math.imul((c/4294967296)|0,0x9e3779b1);return Math.imul(y^(y>>>16),0x85ebca6b)^Math.imul(y>>>13,0xc2b2ae35);}
let v=0,w=0,pass=0,found=null;
function add(j,b,c){if(j===k-1){let x=(3*c+p2[j])%M;odds[v++]=x;let s=h(x)&mask;bits[s>>>5]|=1<<(s&31);return}
if(allowed[j+1][b]&&b+(k-2-j)>=a-1)add(j+1,b,c);
if(b<a-1&&allowed[j+1][b+1]&&b+1+(k-2-j)>=a-1)add(j+1,b+1,3*c+p2[j]);}
add(0,0,0); if(v!==odds.length)throw Error("wrong odd volume");odds.sort();notify({k,a,v,oddSorted:true});
function test(j,b,c,word){if(found)return;if(j===k-1){w++;let x=c%M,s=h(x)&mask;if(!(bits[s>>>5]>>(s&31)&1))return;pass++;let l=0,r=v;while(l<r){let m=(l+r)>>>1;if(odds[m]<x)l=m+1;else r=m}if(l<v&&odds[l]===x)found={x,word};return;}
if(allowed[j+1][b]&&b+(k-2-j)>=a)test(j+1,b,c,word);
if(b<a&&allowed[j+1][b+1]&&b+1+(k-2-j)>=a)test(j+1,b+1,3*c+p2[j],word+p2[j]);}
test(0,0,0,0);
if(!found&&w!==d[k-1][a])throw Error("wrong even volume");return {k,a,v,w,pass,found};
};
for (const [k,a] of [[26,17],[31,20],[34,22]]) console.log(run(k,a));
```
The optional progress callback `notify` in the script may be set to `console.log`.
