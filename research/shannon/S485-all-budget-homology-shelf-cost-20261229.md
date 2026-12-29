# S485 / S55: arbitrary-deletion Betti and inclusion shelves

The [historical S55](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) found positive rational H3 cards whose inclusion vanishes. The [peer transfer](https://github.com/eliottcassidy2000/each-problem/commit/4a7196829164f368bc062613eba6988047796b33) independently classified the low-degree deck of explicit eight-site masks (62,164,88,98,202,212,131,13), and at most one deletion per ordinal factor. We now certify *every* degree and *every* deletion budget, yielding a sharp cost law for reaching new absolute shelves. The path convention throughout prohibits repeated vertices.

## Full local deck

The 255 nonempty induced cards have no positive homology beyond degrees 1 or 3. Each positive card has one reduced integral group Z in exactly one such degree. Number of positive cards by deletion count a:

| a | H1=Z | H3=Z | H3 inclusion primitive |
|---:|---:|---:|---:|
|0|0|1|1|
|1|0|3|2|
|2|1|0|0|
|3|20|0|0|
|4|37|0|0|
|5|19|0|0|
|6,7|0|0|0|

All remaining nonempty cards are reduced-acyclic. For the full augmented complex the empty card contributes H(-1)=Z. The exact two-deletion H1 witness retains mask 125. Both the local positive H3 inclusion ranks and the full degree bank have unit-pivot certificates below. In particular, raw boundaries have saturated images in the ambient face lattice. For the allowed-path complex, the image of the restricted boundary is the intersection of the raw image with the allowed target lattice: a preimage with allowed boundary already belongs to the allowed-path kernel. Thus this image is primitive in the cycle lattice, and the rank computations identify torsion-free integral homology. The marked H3 maps of rank one in every characteristic are primitive.

## Arbitrary budget: a bivariate literal deletion enumerator

For the ordinal join of r copies (all cross arcs oriented forward), the augmented chain complexes tensor naturally under any retained sets, as proved in the peer transfer. The degree of a tensor of augmented classes is the sum of their degrees plus r-1. Let z charge deleted vertices and t charge homology degree plus one. Define

    F(z,t)=(1+3z)t^4+(z^2+20z^3+37z^4+19z^5)t^2+z^8.

Then [z^a t^(d+1)]F^r is **exactly** the number of cards with reduced H_d=Z and all other reduced groups zero. Every card not counted is acyclic, except that the empty card is counted as H(-1). This counts all labeled cards of the fixed board, not isomorphism types. No torsion appears by integral Künneth. The parent has reduced H_(4r-1)=Z. The primitive inclusion enumerator over deletion count is (1+2z)^r: only the top-degree tensor can reach the parent, and none of its factors may take the invisible deletion. Every other positive card maps to zero. Thus out of 82^r homologically positive augmented cards only 3^r reach the parent; the fraction of all positive cards reaching it is (3/82)^r, and among top-shelf positive cards it is (3/4)^r. The other 256^r-82^r cards are acyclic.

## Sharp new-shelf cost

At d=4r-1-2u, 0≤u≤2r, write a for the number of H1 cards and b for the empty factors. Then a+2b=u, a+b≤r. Their minimal deletion charge is 2a+8b=2u+4b. The minimum is uniquely at b=max(0,u-r), a=u-2b. Thus the exact first budget for this shelf is

    D_r(u)=2u+4 max(0,u-r),

and the number of cards at that budget is r!/(a! b! (r-a-b)!). All other shelves are impossible. For example degree 4r-3 first appears after two deletions, in r different cards, none reaching the parent. The slope switches from two to six per half-degree lost exactly when every factor has already fallen to H1. This is an actual support budget, not a dimension-only inference.

The relative groups are equally explicit by the long exact sequence. A primitive card gives zero relative homology. An acyclic card yields only H_(4r-1)=Z in the relative complex. Every nonprimitive positive card at degree d contributes the parent group H_(4r-1)=Z and a second relative H_(d+1)=Z. These two degrees are distinct by parity. This includes d=4r-1 (adjacent shelves), and the empty card via augmented relative homology. This all-budget result is not a claim about strongly connected ordinal joins or repeated-vertex GLMY homology.

## Replay

The following extends the peer's raw unit-pivot engine through the maximum possible degree of every card, not just degree four.
```javascript



function testData(R,k,W,drop,sh,simple){
 let nr=0, seen=new Map(),B=new Map(),F=new Map(),N=new Map(),a=0,b=0,c=0,d=0;
 function ins(M,y){for(let [i,z] of M){let a=y.get(i)||0;if(!a)continue;for(let [j,t] of z){let c=(y.get(j)||0)-a*t;if(!Number.isSafeInteger(c))throw Error("overflow");if(c)y.set(j,c);else y.delete(j)}}if(!y.size)return 0;let u=[...y].find(([i,a])=>a===1||a===-1); if(!u)throw Error("nonunit:"+[...y.values()].slice(0,20));let [i,b]=u;if(b===-1)for(let [j,t] of y)y.set(j,-t);M.set(i,y);return 1}
 function add(y,h,c){let u=(y.get(h)||0)+c;if(u)y.set(h,u);else y.delete(h);}
 function visit(w,mask){
 if(w.length===k+1){a++;let x=new Map(),y=new Map(),z=new Map();for(let i=0;i<w.length;i++){let f=w.filter((_,j)=>j!==i);if(f.some((x,j)=>j&&x===f[j-1]))continue;let key=f.join("");if(!seen.has(key))seen.set(key,nr++);let h=seen.get(key),bad=f.some((x,j)=>j&&!(R[f[j-1]]>>x&1));let c=i%2?-1:1;add(x,h,c);if(bad)add(y,h,c);if(bad||(Array.isArray(drop)?f.some(v=>drop.includes(v)):f.includes(drop)))add(z,h,c);}b+=ins(B,x);if(sh){c+=ins(F,y);d+=ins(N,z)}return}
 for(let y=0;y<R.length;y++)if(W>>y&1&&R[w.at(-1)]>>y&1&&(!simple||!(mask>>y&1)))visit([...w,y],mask|1<<y);
 }
 for(let x=0;x<R.length;x++)if(W>>x&1)visit([x],1<<x);
 return [a,b,c,d]
}


const R=[62,164,88,98,202,212,131,13],hist={},live=[];
function assert(c){if(!c)throw Error("certificate")}
for(let W=1;W<=255;W++){
 let n=W.toString(2).replace(/0/g,"").length,dat=[];
 for(let k=1;k<=n;k++)dat.push(testData(R,k,W,-1,true,true));
 const nonzero=[];
 for(let k=1;k<n;k++){let[a,b]=dat[k-1],v=a-b-dat[k][1]+dat[k][2];if(v)nonzero.push([k,v])}
 assert(nonzero.length<=1&&nonzero.every(([k,v])=>[1,3].includes(k)&&v===1));
 const degree=nonzero.length?nonzero[0][0]:0,key=(8-n)+":"+degree;hist[key]=(hist[key]||0)+1;
 if(degree===3){const del=Array.from({length:8},(_,i)=>i).filter(i=>!(W>>i&1));let a=testData(R,4,255,del,true,true);let ker=a[1]-a[3]-dat[3][1]+dat[3][2];live.push([W,1-ker])}
}
assert(String(live)==="223,1,239,1,254,0,255,1");
assert([hist["2:1"],hist["3:1"],hist["4:1"],hist["5:1"]].join()==="1,20,37,19");
assert(hist["1:3"]===3&&hist["0:3"]===1);

```

## Independently sampled archive lenses

- [Neutral arc mechanism census](https://github.com/eliottcassidy2000/math/commit/cda33a8c6c5b06e45af701f0c08a7ed773cfb62a): twin and complex neutrals look identical after forgetting the acting permutation; here equal Betti values hide an actual zero map.
- [OCF activity-two / Condorcet spectra](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54336-L54342): one polynomial evaluation can hide pair information; here F(z,t) counts homological shelves but a separate map-polynomial is essential.
- [Reversal-symmetrization vacuity](https://github.com/eliottcassidy2000/math/commit/7029288c2a9b7bb27e5b67866fcc90e18b16193d): marginal symmetrization can lose the distinguishing channel. The deletion enumerator keeps the degree shift and physical cost rather than averaging them.
