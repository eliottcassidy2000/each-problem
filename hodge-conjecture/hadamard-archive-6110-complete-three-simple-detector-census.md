# Complete census of rank-six three-simple-generated detector codes

2026-12-24, transfer 6110. [Source noncoordinate Grassmann patterns](https://github.com/eliottcassidy2000/math/blob/785341418ab8c75d5610a898c24fde548cf2f9e6/05-knowledge/results/hodge_noncoordinate_grassmann_patterns_20261210/README.md). In binary rank six use volume duality to represent degree-four detector words as bivectors. We classify the rank profiles, flag counts and closure of *every* dimension-three code spanned by decomposable words. The source geometric realization theorem then applies to each of them individually. This is not a geometric realization of arbitrary collective-only codes.

## Result
There are exactly 33,839,290 such three-spaces. Every one has common-zero decomposable span of dimension twelve, so the archived realization has exact detector space equal to the chosen code. Rank-profile bins (not assertions of single GL-orbits) are:
| sorted seven nonzero ranks | spaces | ordinary index-four flags | stable generic quotients (all simple charts marked) |
|---|---:|---:|---:|
|2222222|11160|448|7|
|2222244|410130|480|5|
|2222444|4374720|496|4|
|2224444|13488720|512|3|
|2224446|15554560|516|3|

The 512 row includes the noncoordinate example in the source. Since the ordinary flag closure is exact for every simple-generated three-plane, the exceptional collective three-plane with a larger closure cannot have a basis of simple detectors. The generic quotient count follows from the [archived criterion](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hodge_generic_quotient_collective_detector_20261210/README.md) when marking every simple word.

## Finite proof and orbit reduction
The 651 simple bivectors are indexed by two-planes. For the first two independent simple generators, their planes either intersect in a line, or are disjoint. GL_6(F₂) is transitive on both ordered configurations: choose bases for the intersection and extend to a simultaneous basis. Fix e0∧e1 as first and e0∧e2 or e2∧e3 as second. For a fixed first plane, the second choices are respectively 3·15·2=90 and 35·16=560, by the subspace intersection formula. The third generator can be any simple word outside the first two-span. This gives 648+649=1297 canonical triples.

For each triple enumerate the common zero decomposables, perform exact binary elimination, and count the ordered simple bases of its full three-space. The rank of the common-zero span is 12 in every case. This is exhaustive after the two-pair congruence reduction; no orbit assumption about the third word is needed. Weight each canonical triple by 651 times the number of second choices, then divide by its code's number of ordered simple bases. The resulting multiplicity is an integer in every profile bin. The flags also follow from the alternating-form weights 256,320,336: each visible flag is read by four nonzero code words. The following exact replay reconstructs the entire table.

```js
let pairs=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)pairs.push([i,j]);
let W=new Set;
for(let x=1;x<64;x++)for(let y=x+1;y<64;y++){
 let a=0;for(let k=0;k<15;k++){let [i,j]=pairs[k];a|=(((x>>i&1)*(y>>j&1))^((x>>j&1)*(y>>i&1)))<<k}W.add(a)
}
let w=[...W];function par(x){x^=x>>>8;x^=x>>>4;x^=x>>>2;x^=x>>>1;return x&1}
function rank(a){let rows=Array(6).fill(0);for(let k=0;k<15;k++)if(a>>k&1){let [i,j]=pairs[k];rows[i]|=1<<j;rows[j]|=1<<i}let r=0;for(let j=0;j<6;j++){let i=rows.findIndex((v,k)=>k>=r&&(v>>j&1));if(i<0)continue;[rows[r],rows[i]]=[rows[i],rows[r]];for(let k=r+1;k<6;k++)if(rows[k]>>j&1)rows[k]^=rows[r];r++}return r}
let a=1,bs=[{b:2,m:90},{b:1<<pairs.findIndex(([i,j])=>i===2&&j===3),m:560}],hist={},checks=0;
for(let {b,m} of bs)for(let c of w)if(c!==a&&c!==b&&c!==(a^b)){
 let L=[a,b,c,a^b,a^c,b^c,a^b^c],simple=L.filter(x=>W.has(x)),ord=0;
 for(let x of simple)for(let y of simple)if(x!==y)for(let z of simple)if(z!==x&&z!==y&&z!==(x^y))ord++;
 let zeros=w.filter(v=>!par(v&a)&&!par(v&b)&&!par(v&c)),piv=Array(15).fill(0),r=0;
 for(let v of zeros){let x=v;while(x){let j=31-Math.clz32(x);if(piv[j])x^=piv[j];else{piv[j]=x;r++;break}}}
 if(r!==12)throw Error([a,b,c,r]);
 let type=L.map(rank).sort().join(""),key=type+":"+r+":"+(651-zeros.length)+":"+ord;
 hist[key]=(hist[key]||0)+651*m;checks++
}
let total=0;
for(let k in hist){let ord=Number(k.split(":")[3]);if(hist[k]%ord)throw Error(k);hist[k]/=ord;total+=hist[k]}
if(checks!==1297||total!==33839290)throw Error([checks,total]);
console.log(hist)
```

## Connections
Three archive lenses: [true filtered support](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [literal boundary span](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871), [single-tooth fee](https://github.com/eliottcassidy2000/math/commit/2512434d564a2d541826fcb3fa540bb4d85880f7). The [peer fixed-direction skew-set distribution](https://github.com/eliottcassidy2000/math/commit/81a8ef9db9ce202025944107a1ac54d08437492c) likewise reduces a huge physical census to marked orbit types before aggregating. Here it is the first two simple supports, not the full detector code, that make the exhaustive check small. The geometry follows only via the previously archived simple-generated realization theorem; the non-simple collective case remains unresolved.
