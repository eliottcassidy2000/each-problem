# Exact skip-predecessor corridor: even-half equality and the n=14 scale law (S560)

Source [codex:2026-06-02:S560](https://github.com/eliottcassidy2000/math/commit/60458c7a8ec407ec003269822a3bc280af735ef3), HYP-2064. It reports the scale-7/14/28 skip-6 family ratios 5/924,5/1848,5/3696. The scale factor is not an empirical coincidence, and even order admits a parity-sensitive sharpness criterion.

## General deleted AP gate

Let p>=4, 1<=s<p, 2s<=p-1, Q={1,...,p-1} minus {s}, h=1/p. Every positive-length component of the h-safe set has ||s y|| in [h/2,h]. The lower bound uses 2s in Q; the upper bound follows because the full AP safe set has only primitive p-grid ticks. A full component cannot cross the tent's boundary h transversely into a safe interval of the full AP. Hence its width is <=1/(2ps), exactly as for the [skip-middle odd order](https://github.com/eliottcassidy2000/each-problem/commit/ebb584750b0c411bd247bc468566c7809592a0f8).

Equality forces one endpoint to have ||s y||=h; this is a full-AP safe time y=a/p, gcd(a,p)=1. Therefore equality is IMPOSSIBLE unless gcd(s,p)=1. If gcd(s,p)=1, take the two inverse unit ticks with s a≡±1 mod p. Each has exactly one direction where the omitted distance falls from h to h/2. Test the far constraints at the other endpoint without wrapping them past any forbidden region, using the exact directional interval certificate. This gives a necessary-and-sufficient finite criterion for equality; simply checking endpoints without retaining the first boundary would not suffice.

## Even half index gives equality for p=2k,s=k-1

When k>=4 is even, gcd(k-1,2k)=1. Put y0=(k-1)/p and W=1/[p(p-2)]. At y0 the omitted phase is h, and it decreases to h/2 at y0-W. For each even j in Q the initial residue is p-j>=2, so the decreasing shift jW<=1/p cannot cross its lower safe endpoint. For odd j<=k-3 the residue is k-j>=3; for odd j>=k+1 it is 3k-j>=k+1. Even the largest shift (p-1)W is <2/p. All upper endpoints remain safe because every phase decreases without wrapping. Thus [y0-W,y0] is a full safe interval, attaining the universal bound. For k odd, gcd(k-1,2k)=2, so the universal bound is strictly unattainable. This is a literal even/odd half-index distinction rather than a prime/composite analogy.

## n=14 exact base corridor and unrestricted scale factor

At p=14 and s=6, exact rational endpoints on [0,1/2] give precisely

    {1/14}, [29/182,9/56], [29/168,27/154], {3/14}, {5/14}.

Reflection gives the other half. There are 84 distinct cut boundaries including 0 and 1/2. The unique longest half-circle component is [29/168,27/154], width W0=5/1848 (and its reflected copy). Replay:
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function rat(a,b){let g=gcd(a,b);return [a/g,b/g]}
function cmp(a,b){return a[0]*b[1]-a[1]*b[0]}
let p=14,v=Array.from({length:13},(_,i)=>i+1).filter(x=>x!==6),mp=new Map;
function add(a,b){let z=rat(a,b);mp.set(z.join("/"),z)}
add(0,1);add(1,2);
for(let w of v)for(let j=0;j<=w;j++)for(let s of [-1,1])if(p*j+s>=0&&2*(p*j+s)<=p*w)add(p*j+s,p*w);
let arr=[...mp.values()].sort(cmp),out=[];
function safe(a,b){return v.every(w=>{let z=w*a%b;return p*Math.min(z,b-z)>=b})}
for(let i=0;i<arr.length;i++){
 let x=arr[i];
 if(safe(...x)&&(!out.length||cmp(out.at(-1)[1],x)!==0))out.push([x,x]);
 if(i+1<arr.length){
   let y=arr[i+1],a=x[0]*y[1]+x[1]*y[0],b=2*x[1]*y[1];
   if(safe(a,b)){
     if(out.length&&cmp(out.at(-1)[1],x)===0)out.at(-1)[1]=y;
     else out.push([x,y]);
   }
 }
}
console.log(arr.length,out);
```

Now dilate Q by a positive integer g and add one speed r with gcd(r,g)=1. Every gate corridor has width <=W0/g. The g copies of the exhibited longest interval have breaker phases at their left endpoints forming a translated g-grid. When
     
    r W0 <= (1-2/14)g -1 = 6g/7 -1,

one copy survives the whole breaker-safe band because the admissible left phases form a closed interval of length >=1/g. Thus the augmented bank has longest safe width EXACTLY W0/g throughout this explicit range. The condition applies to every coprime r in 1..13 for g=7,14,28. The gap/th ratio is 14 W0/g=5/(132g), yielding exactly 5/924,5/1848,5/3696. No scale-specific search is needed. The theorem also covers much larger g and r satisfying the inequality.

Three archive lenses: [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [CRT occupancy](https://github.com/eliottcassidy2000/math/commit/313eb200bb8a4c1a6c27c1812a45484aa031ebf5). The peer's [forward-only drift budget](https://github.com/eliottcassidy2000/each-problem/commit/3552a8091618b4382ad59266fdd76e90e0a5d514) likewise exploits a retained full interval. This proves the observed family scale law, not that skip-6 is universally worst or that all n=14 inputs have such a window.
