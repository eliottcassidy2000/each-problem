# When one shared bit is not enough for a Gilbreath arm join

[The 389–431 one-bit certificate](https://github.com/eliottcassidy2000/math/blob/c73df7d50f17b7edf1ae1071c1f9fae2c48f697f/research/gilbreath-zero-middle-one-bit-certificate-389-431.md) and the [ordered-middle-pair contraction](https://github.com/eliottcassidy2000/abstract-structures/blob/14943350d7e53958d7a16716bb70ee05300063f7/abstract-concepts/gilbreath-persistent-strip-sharp-memory-horizon.md) leave a local compression question. Here is an exact answer in the *rectangular pooling* model and a prime-window counterexample to a uniform one-bit rule.

## Same shared label, then Cartesian product

Fix a permitted middle difference d. Each ordered middle pair u=(y,z) with |y−z|=d supplies a left set L_u and right set R_u after its unary arm filters; discard pairs with either empty set. The uncompressed pair support is the union of L_u×R_u. Let F be the final height screen, and let A_d be the exact allowed absolute differences of that union intersected with F.

For a common mark assigning the same label to some middle pairs, the relaxed decoder pools the two arms within each mark class and takes their full Cartesian product. Make a graph on the viable middle pairs: connect u and v iff a cross-rectangle L_u×R_v or L_v×R_u gives a difference in F outside A_d. Then the exact minimum number of labels is the chromatic number. Every color-class merge has only pairwise cross-rectangles, so graph independence is necessary and sufficient. A cap-only certificate uses an edge if a pooled combination in F exceeds the cap, even when some lower spurious values do not matter. This is a description of the specified pooling model: an unrestricted decoder allowed to reinsert an exact relational predicate like l=r has no such communication lower bound. The labels may be arbitrary deterministic functions of the **same** underlying pair; restricting the available probe bits is a different optimization.

## Zero fiber and symmetric singleton outer heights

If the two outside seeds equal a and d=0, then y=z and both arm values equal |y−a|. Let D be the distinct common arm values admitted by all preceding filters. If 0∈F and all pairwise distances among D belong to F, the exact fiber has apex zero and the conflict graph on the distinct values is a clique. The number of extra fixed-width bits is ceil(log₂ |D|). More generally without a final filter veto, a bound T permits grouping sorted D into diameter-≤T clusters, and taking each longest cluster starting at the first uncovered value uses the fewest marks. That greedy rule follows by the usual left-to-right exchange; it does not extend directly to a holey final mask.

## Actual centered-screen examples

Below 100,000, at centered depths 2–48, there are **19** such zero fibers with at least three distinct values and all cross distances surviving the final filter (12 with three, 5 with four, 2 with five). This is a sharply specified scan, not a count of all difficult fibers.
- **28,111–28,201:** the depth-two screens are ( {0}, {1,3,5,7}, {1,3,5,7}, {0} ). All four shared choices survive, and each mismatched pair produces a forbidden false nonzero for the zero fiber but a value still permitted by the final mask. **Two bits are necessary.** The actual depth-two heights are (0,5,5,0), so this is an actual zero-middle prime window.
- **47,713–47,779:** the five shared choices are 1,3,5,7,9, and all their pairwise distances pass the final mask. This screened zero fiber needs **three bits**. The actual depth-two word is (0,7,15,0), with nonzero middle difference; the lower bound here is for the alternative zero fiber allowed by the screen, not for the actual observed middle difference.

This is a local conditional compression result, not a proof about the infinite prime wall or arbitrary sign recovery.

```js
const N=100000,B=new Uint8Array(N),P=[];for(let x=2;x<N;x++)if(!B[x]){if(x>2)P.push(x);for(let j=x*x;j<N;j+=x)B[j]=1;}
const g=P.slice(1).map((p,i)=>(p-P[i])/2);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
function S(t,i){let G=0,base=g[i],lo=base,hi=base,b=0;for(let j=0;j<=t;j++){let x=g[i+j];G=gcd(G,x-base);lo=Math.min(lo,x);hi=Math.max(hi,x);if((j&t)===j)b^=x;}
if(!G)return [0];let a=[];for(let x=(b&(G&-G))?G:0;x<=hi-lo;x+=2*G)a.push(x);return a;}
let best=null, bestActual=null, tested=0, hist={};for(let t=2;t<=48;t++)for(let i=0;i+t+3<g.length;i++){
 const X=S(t,i);if(X.length!==1)continue;const W=S(t,i+3);if(W.length!==1||X[0]!==W[0])continue;
 const Y=S(t,i+1),Z=S(t,i+2),b=S(t+1,i+1);if(!b.includes(0))continue;
 const a=S(t+1,i),c=S(t+1,i+2),l=S(t+2,i),r=S(t+2,i+1);const outer=X[0];
 const D=[...new Set(Y.filter(y=>Z.includes(y)).map(y=>Math.abs(y-outer)).filter(d=>a.includes(d)&&c.includes(d)&&l.includes(d)&&r.includes(d)))];if(D.length<3)continue;
 const O=S(t+3,i);if(!O.includes(0))continue;
 const k=D.length;if(!D.every(x=>D.every(y=>O.includes(Math.abs(x-y)))))continue;
 const now={t,i,X,Y,Z,W,k,D,O,primes:P.slice(i,i+t+5),g:g.slice(i,i+t+4)};
 let z=now.g;for(let j=0;j<t;j++)z=z.slice(1).map((x,i)=>Math.abs(x-z[i]));now.actual=z;
 if(!best||k>best.k)best=now;if(z[1]===z[2]&&(!bestActual||k>bestActual.k))bestActual=now;
 hist[k]=(hist[k]??0)+1;tested++;
}
console.log({best,bestActual,tested,hist});
```
