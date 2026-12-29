# S55 transfer: hidden deletion kernel tensor powers and named dead-card census

Source: [S55](https://github.com/eliottcassidy2000/math/commit/12d9bf2b24295e7ddfcef15a0abcc64c92476de9) reports five rational examples with beta3=beta4=1, each having a positive child whose inclusion has rank zero. The raw logs do not identify their adjacency matrices. We instead extend the independently explicit eight-vertex witness from [the four-rank proof](https://github.com/eliottcassidy2000/each-problem/commit/58d2f7ef7792206081e76c64d7fbb9369c43aece), in the distinct-vertex path convention only.

## Integral full low-degree deck
For outneighbor masks [62,164,88,98,202,212,131,13], all 255 nonempty induced cards have unit-pivot certificates on raw boundaries in degrees 1–4 and forbidden stacks, and on each parent degree-four outside-row stack. For a retained set W, beta3=1 exactly for W=223,239,254,255 (bit mask); all other beta3 vanish. All four have beta1=beta2=0. The degree-three inclusions are isomorphisms at masks 223,239,255, zero at 254. Each one-deletion card has beta1=beta2=0. There are 77 cards with beta1=1 (1,20,37,19 at deletion budgets 2,3,4,5); all other low-degree Betti numbers are zero. All assertions are integral and field-independent, since saturated raw images give torsion-free lower homology and rank-one inclusion nonzero in every field implies index 1.

## Tensor amplification
Take r copies of A, the eight-vertex tournament above, oriented in ordinal order. For distinct-vertex directed paths there is a unique run segmentation into the blocks, including empty segments. With augmented degrees shifted by one, the allowed raw space is the tensor of allowed spaces, and forbidden constraints act separately within each segment (a first or last deletion across a block boundary is always allowed). For every fixed multidegree the simultaneous kernel is tensor of the individual kernels: split each free domain over Z into its kernel and a complementary free summand, since the image of the forbidden map is free. The boundary is the signed tensor differential. Künneth then applies and its chain identification is natural under deletions. This is the same ordinal-join mechanism as [Shannon's Paley rank amplification](https://github.com/eliottcassidy2000/each-problem/commit/6c6619fa41e3ab94629525edee06a0ba4d584c2a); it concerns inclusion, not merely dimension.

For at most one deletion per block, all surviving factors have no reduced homology below degree 3. Hence the lowest possible class, degree 4r−1, has rank 1 exactly when every deleted vertex is one of {0,4,5}; its image has rank 1 iff every deleted vertex is 4 or 5. With exactly j affected blocks the positive card count is binom(r,j)3^j, the primitive inclusion count binom(r,j)2^j, and the invisible-but-positive count binom(r,j)(3^j−2^j). The rest have H=0 in that degree. The generating functions are (1+3z)^r and (1+2z)^r; at j=r the invisible fraction is 1−(2/3)^r. Thus equal nonzero Betti numbers provide exponentially poor evidence of survival, even with all integral maps primitive or zero.

Adjoin s Paley7 factors (reduced H4=Z^6 and no lower reduced homology, certified in the cited peer proof), never deleting in those factors. At degree 4r+5s−1, the same counts hold with every positive group of rank 6^s and every image either an integral isomorphism or zero. In particular an invisible single deletion can annihilate an arbitrarily high-rank free group without changing its rank. These ordinal joins are not strong, and no claim about a single-return modification or repeated-vertex path convention is made.

## Replay
```js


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

const R=[62,164,88,98,202,212,131,13];
for(let W=1;W<=255;W++){
 let del=Array.from({length:8},(_,i)=>i).filter(i=>!(W>>i&1));
 let d=[];for(let k=1;k<=4;k++)d.push(testData(R,k,W,-1,true,true));
 let b=d.slice(0,3).map(([a,b],i)=>a-b-d[i+1][1]+d[i+1][2]);
 let a=testData(R,4,255,del,true,true);
 let ker=a[1]-a[3]-d[3][1]+d[3][2];let rank=b[2]-ker;
 if(b[2])console.log(W,b,rank);
}
```

Archive comparisons: [full indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) and [all-vertex bad example](https://github.com/eliottcassidy2000/math/commit/93373ec23f27eeed7aee592b05b03947e73443b8) distinguish coordinate support from a fixed low-dimensional subspace; S55 adds the crucial map-level coordinate. The product (1+2z)^r is the exact named survivor register, rather than the tempting (1+3z)^r Betti-only register.