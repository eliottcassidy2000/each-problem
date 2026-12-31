# Quadratic canonical receiver: a nearly fivefold stronger atomic transfer

Scope: exact weighted inequality for the actual Collatz failure set, not a proof that its mass vanishes. Uses the [peer's squared-slope replay](https://github.com/eliottcassidy2000/each-problem/commit/94e5b80e768f1bef0ff0ab739adce0b55a091c9e), [geometric residue bank](https://github.com/eliottcassidy2000/each-problem/commit/1e8c5593bb511479c526f7188b1899301415fc7d), and [monotone rational upper certificates](https://github.com/eliottcassidy2000/each-problem/commit/3b738d87e2ac348035a06aed1fa7f38d118e3ef8).

Let S be outcome-invariant and disjoint from [1,B], B=2,000,000 verified below. Write mu(S)=sum_{n in S} 1/(n(n+1)), nu(S)=sum_{2000i in S} 1/(i(i+1)). Then

    nu(S) >= c mu(S), c=(45/64)(2000001/2000002)(16001/16002)125^2*176/2^37 > 1/72000.

The previous coefficient 50015625/2^44 is smaller by a factor 4.948. Consequently any finite upper certificate U for nu(failures) certifies mu(failures) <= 72000 U. The upper certificates do not estimate their limiting value.

## Proof

Use the same disjoint route family with Q=10, j<=15, e<=32. Every canonical odd root n not 5 mod 8 has all selected images y=125i in S, with y<=alpha(n+1/3) and alpha=2^(Q-q+2j+sum e)/3^q. Since S avoids [1,B], i>=16001. Hence

    1/[i(i+1)] >= (16001/16002)i^(-2)
      >= (16001/16002)125^2 alpha^(-2)/[n(n+1)].

Here (n+1/3)^2<=n(n+1). The depth-ten replay gives sum alpha^(-2)>=176/2^37 for EVERY canonical residue. Sum disjoint images.

Every positive integer is uniquely 2^a A^j(n) for canonical odd n, A(n)=4n+1. Writing d=2^a4^j gives x>=dn, hence

    1/[x(x+1)] <= d^(-2)/n^2 <= (2000002/2000001)d^(-2)/[n(n+1)].

The geometric sum over a,j is (4/3)(16/15)=64/45, not 8/3. Combine the inequalities. Exact rational comparison verifies c>1/72000. The finite base is used only to reduce the two elementary endpoint losses, not as an asymptotic convergence argument.

## Replays (JavaScript, exact integers)

First verify shortcut Collatz convergence throughout the base with memoized paths; every intermediate integer is checked safe. The observed maximum intermediate height is 78457189112.

```js
const B=2_000_000, ok=new Uint8Array(B+1);ok[1]=1;let peak=1;
for(let n=2;n<=B;n++){if(ok[n])continue;let x=n,a=[];
 while(x>B||!ok[x]){a.push(x);if(a.length>10000)throw Error("loop");
 x=x%2?(3*x+1)/2:x/2;if(!Number.isSafeInteger(x)||x<=0)throw Error("not exact");
 peak=Math.max(peak,x)}
 for(let v of a)if(v<=B)ok[v]=1}
if(peak!==78457189112||ok.reduce((a,b)=>a+b,0)!==B)throw Error("base");
```

Repeat the squared-slope bank with S=2^37, Q=10 in place of 2^40 and Q=9 to accommodate exact IEEE integers. The output minima at q=8,9,10 are 87,131,176. The final maximum is 457019808997516, minimizing residue 5112348. All rounded computations are downward; every addition is checked safe.

```js
const M=125,S=2**37,Q=10;let f=Float64Array.from({length:M},(_,r)=>r===0?S:0),h=f;
for(let q=1;q<=Q;q++){
 const d=f.length*3,p=f.length;let a=new Float64Array(d),b=new Float64Array(d);
 for(let r=0;r<d;r++){const v=2*r%d;if(v%3===1){const val=f[(v-1)/3];a[r]=9*Math.floor(val/4)+Math.floor(9*(val%4)/4);if(!Number.isSafeInteger(a[r]))throw Error("overflow")}}
 for(let k=1;k<32;k*=2){const t=4**k,mod=2**k%d;for(let r=0;r<d;r++){b[r]=a[r]+Math.floor(a[(mod*r)%d]/t);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}[a,b]=[b,a]}
 f=a;for(let r=0;r<d;r++){b[r]=a[r]+Math.floor(h[r%p]/4);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}h=b;
 if(q>=8){
 let a=h,b=new Float64Array(d),c=new Float64Array(d);
 for(let k=1;k<16;k*=2){const t=16**k,mod=4**k%d,off=(4**k-1)/3%d;for(let r=0;r<d;r++){b[r]=a[r]+Math.floor(a[(mod*r+off)%d]/t);if(!Number.isSafeInteger(b[r]))throw Error("overflow")}a=b;b=b===c?new Float64Array(d):c}
 let min=Infinity,root=-1,max=0;for(let r=0;r<d;r++){if(a[r]<min){min=a[r];root=r}max=Math.max(max,a[r]);}
 if(q===10&&(min!==176||root!==5112348||max!==457019808997516))throw Error("bank");
 console.log({q,min,root,max});
 }}
if(72000n*45n*2000001n*16001n*125n**2n*176n<=64n*2000002n*16002n*2n**37n)throw Error("coefficient");
```

The dual-register idea connects the archive's [reciprocal/product equality at 42](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8), [height-weighted local law](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed), and [summable atomic crossroads law](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/crossroads_poset_20260926_board.md): the correct exponent of the physical carrier must persist through every normalization. These are structural comparisons, not additional assumptions.
