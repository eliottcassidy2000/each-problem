# One omitted prime, followed by 64 actual prime endpoints

Extends the [single-endpoint scan and complete gap-basin criterion](https://github.com/eliottcassidy2000/each-problem/blob/167936066e077a245f7d854d2d91215666a40f3e/gilbreath/right-edge-complete-gap-basin-single-prime-omission.md). For each of the first 4,096 possible omissions (starting by allowing omission of 3), omit exactly one prime from an otherwise genuine run starting at 2. Test the apex at the next 64 genuine primes. There are 262,144 exact tests.

There are precisely seven apices other than 1; all are 3. Five are the already recorded failures at the first endpoint after the omission (omit 3, 5, 7, 11 or 23). Two remain at the second endpoint, omitting 5 or 7. At the third and all the next 61 tested endpoints there are no failures at all. This is finite evidence about a single deletion, not an unrestricted deletion theorem, an infinite return law, or a proof for prime prefixes.

The algorithm keeps the actual right edge until the omission, copies it, and feeds the merged gap and then the genuine following gaps. One must keep the entire new right edge after each feed. A return of the apex to 1 does not certify that the old and new edges are identical; in fact aligned-from-right edges at the same prime endpoint have their anchored odd entries at different depths.

```js
function scan(){
const N=4096,H=64,U=50000, mark=new Uint8Array(U+1),p=[];for(let q=2;q<=U;q++)if(!mark[q]){p.push(q);if(q*q<=U)for(let v=q*q;v<=U;v+=q)mark[v]=1}
const r=new Int32Array(N+H+1),b=r.slice(),hist=Array(H).fill(0),first=Array(H).fill(null),byOmission=[],tops=new Map(),steps=[];
function feed(q,l,x){for(let k=0;k<l;k++){const z=q[k];q[k]=x;x=Math.abs(x-z)}q[l]=x;return x}
for(let j=0;j<N;j++){b.set(r.subarray(0,j));let many=0,firsth=null;for(let h=0;h<H;h++){const z=feed(b,j+h,h?p[j+h+2]-p[j+h+1]:p[j+2]-p[j]);if(z!==1){many++;if(firsth===null)firsth=h;hist[h]++;if(!first[h])first[h]=[p[j+1],p[j+h+2],z];tops.set(z,(tops.get(z)??0)+1);if(steps.length<10&&j>=8)steps.push([j,h,p[j+1],p[j+h+2],z]);}}if(many)byOmission.push([j,p[j+1],many,firsth]);if(feed(r,j,p[j+1]-p[j])!==1)throw Error("baseline");}
return {hist,first,omissions:byOmission.length,earliest:byOmission.slice(0,18),last:byOmission.slice(-10),tops:[...tops],steps};
}
console.log(scan());
```

## A separate height-two counting result

In the [prime-torsion area model](https://github.com/eliottcassidy2000/math/blob/9e2395d0e5cf6b59710396a4f12fbf7813131312/research/marked-smith-prime-torsion-height-two-vosper-frontier.md), with p≥7 and both generator heights ≥3, the odd number of holes b=p−6 has exactly binom(p,3)+(p−6)p(p−1)/2 minimizers. At minimum genus the retained height-one set has size three. The six unordered sums of a triple (allow repeats) collide iff one element is the midpoint of the other two: non-disjoint pairs cancel, and two doubled elements cannot agree. The midpoint is unique since p≠3. Each of the p(p−1)/2 progression triples leaves b+1 available holes, so contributes b+1 choices of b holes. Each other triple leaves precisely b and contributes one. Checks at p=7,11,13,17,19 give 56,440,832,2176,3192. This is a torsion-model multiplicity, not the Project 11 quotient.

## Atlas and three historical tests

The [common-certificate atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/common-error-certificate/archive-notes.md) requires the same named object across tests. Here the endpoint is reused while the prime rank changes, so equality of apex is weaker than equality of state.
- [Six-tooth tomography](https://github.com/eliottcassidy2000/math/blob/79cce1f69e1325b7ed26d042b2e26e1392dabce8/01-canon/theorems/THM-2564-six-tooth-doubly-centered-tomography-and-section-holonomy-boundary.md): the ordered section retains a wrap carry even after reconstructing signed profiles. Likewise retain the full right edge across a return to apex 1.
- [Equal-quintile Pell rails](https://github.com/eliottcassidy2000/math/blob/6f9c5d59b0d4a5616397be00f4a08edda15f4d17/05-knowledge/results/first25_spread_target_returns_20261116/QUINTILES.md): exact matching uses named endpoints, not a prime rank analogy. Here compare deletions at the same prime endpoint, not equal tape length.
- [Apéry warm-start framework](https://github.com/eliottcassidy2000/math/blob/e0143993ba76e20b6d76a562696b6cd17af971ca/05-knowledge/reference/apery-style-irrationality-framework.md): a small residual is useful only against a separately bounded denominator. Likewise finite recovery after a deletion must not be read as uniform recovery without controlling the remaining input.
