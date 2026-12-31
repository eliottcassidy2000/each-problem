# S569 transfer — exact conditional blocker load and the two-blocker barrier

Read the actual [S569 source](https://github.com/eliottcassidy2000/math/commit/2d49b175148b747940e8413044ffd818331399da), including the literal psp enumeration and the reflection. For distinct positive a,b put D=a+b, s=D/gcd(a,b). Assume 3<=s<=n. At the clock t=m/D, the pair is safe at floor 1/n exactly when s does not divide m. The source's sufficient absence of an anchor is correct (take m=1), but the asserted iff is false: n=4, V={2,4,7}, a=2,b=4, D=6. The third runner's distance at 1/6 is 1/6<1/4, yet at 2/6 every runner has distance 1/3. This distinction matters for a proof of the proposed block-all lemma.

## Exact conditional load

For a third speed c let d=D/gcd(c,D) and e=d/gcd(d,s), and put B(d)=2 ceil(d/n)-1. Then its count of killed pair-safe clock ticks, m in [0,D), is exactly

    L(c) = (D/d) B(d) - (D/(s e)) B(e).

Indeed c m/D has period d, visiting every residue of denominator d equally. Exactly B(d) of those have circular distance <1/n. On the excluded ticks m=sj the period is e, and the same count is repeated D/(se) times. In particular the normalized conditional load depends on d and s, not on the numerator of c. Any shield-free obstruction bank must satisfy sum_c L(c)>=D(1-1/s); the converse can fail because the numerators govern overlaps. A shield d=1 kills every pair-safe tick, as expected.

## Two-blocker barrier at every n>=8

No two nonshields can kill every pair-safe tick. Work in the cyclic m-register of size D. For a nonshield d>=3 the full bad fraction B(d)/d is <=1/3: d<=n has B=1; 9<=d<=11 has B<=3; d>=12 has B/d<2/n+1/d<=1/3. Thus for two such blockers the union has fraction strictly below 2/3, since their intersection includes m=0. The pair-safe fraction is 1-1/s>=2/3.

If one blocker has d=2, it kills exactly the even m, leaving odd m. Among odd m at least 2/3 are pair-safe (all if s even, 1-1/s otherwise). If the other order d is odd, its bad fraction on odd m is unchanged from the full register, hence <=1/3. If the other d is even, and d<=n, none of the odd residues are bad. For d>n, writing q=ceil(d/n)-1, the number of bad odd residues among the d/2 odd residues is 2 ceil(q/2); its fraction is <=(2q+2)/d<2/n+2/d<2/3, since d>=10 and n>=8. If both orders are 2, neither kills an odd tick. Hence an eligible odd tick always survives. This proof is uniform in the actual physical height D; no finite speed box or prime assumption.

The barrier does not assert that three nonshields can always obstruct a pair, that any specific bank has a witness, or that small unblocked pairs occur in every measure-zero configuration. It isolates a necessary combinatorial burden even when numerous individual anchors are present.

## Exact replay
```js
let checks=0,pairs=0;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
for(let n of [4,6,8,10,12,14,16])for(let D=3;D<=64;D++)
for(let s=3;s<=Math.min(n,D);s++)if(D%s===0){
 let target=0n;for(let m=1;m<D;m++)if(m%s)target|=1n<<BigInt(m);
 let masks=[];
 for(let c=1;c<D;c++){
  let d=D/gcd(D,c),e=d/gcd(d,s),B=x=>2*Math.ceil(x/n)-1;
  let formula=D/d*B(d)-D/s/e*B(e),obs=0,mask=0n;
  for(let m=1;m<D;m++)if(m%s&&n*Math.min(c*m%D,D-c*m%D)<D){obs++;mask|=1n<<BigInt(m)}
  if(obs!==formula)throw Error("formula");checks++;masks.push(mask);
 }
 if(n>=8)for(let i=0;i<masks.length;i++)for(let j=i;j<masks.length;j++){
  if((masks[i]|masks[j])===target)throw Error("two cover");pairs++;
 }
}
console.log({checks,pairs});
```

Output 19145 individual load comparisons and 349806 two-blocker comparisons, all exact.

The [fixed-short ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) gives the right model: keep the actual intersections of marked clock subsets before mixing numerators. Compare the prior [divisor-closed pair grid](https://github.com/eliottcassidy2000/each-problem/commit/0863c5ab562f611150e520a416e1eaf1ee8b1eaf) and the [conditional rank-one bank](https://github.com/eliottcassidy2000/proven-conjectures/commit/9fc8c66055ab690bd238ed633eba11848835ec5a). Neither this lemma nor the source establishes LRC14.
