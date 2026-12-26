# Seven-pack cyclic-majority complements and the six-bridge deletion audit

The [reported ordered six-pack proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798312819207709) gives 17,977. Its full lower-bound replay is not rerun here. The endpoint DP below independently checks its cited witness and every nonempty union of its marked blocks. For seven marked triangles, use the bridge upper bound 102,497. The [2,332-pattern ordered screen](https://github.com/eliottcassidy2000/each-problem/commit/a99ea60ba1e6ddc6b0d9d00dba478538f9371966) assumes a transitive majority order; what follows is an unconditional restriction on the **complement** of any majority cycle, using the cited small majority-triple bound.

## Cyclic-majority complement

Use the [exact 9-site cyclic-majority floor](https://app.slack.com/archives/C0CR5PHT4LR/p1798312085428889): the board induced by such a triple U has H≥373. Two vertex-disjoint majority cycles are impossible below 102,497, since their disjoint counts alone give H≥3·373². In particular the complementary four blocks U^c have a transitive majority order. Their own H is at most floor(102497/373)=274 by disjoint multiplication of odd-cycle packing families.

For these four blocks the singleton/pair baseline is
```
B4=81+9Σe+Σ_disjoint e_i e_j.
```
Thus Σe≤21. The only way to have two mixed pairs is e=8 for each, from the exact two-block weight alphabet 0,8,14,18,20,22,24,28,32,34,36. If disjoint they already give B4=289. If adjacent they induce a strong three-block board (two bidirected quotient edges suffice), so the known strong three-pack floor 97 forces its connected term f≥97−27−3·16=22. The fourth singleton multiplies this contribution by 3, giving 81+9·16+3·22=291. Hence the complement has **at most one mixed pair**.

If that one mixed pair skips a block in the complementary majority order, keep one upward physical arc of the pair and a skipped middle block. Count odd directed cycles using that arc and visiting the middle block. All arcs to and from the middle block are pure downward, so any other upward arcs in the same mixed pair do not affect this counted family. The endpoints have (even,odd) vertex-count weights (1,2); the visited middle triangle has weights (3,6). The number of odd cycles is (1·1+2·2)·6+(1·2+2·1)·3=42. Their connected term 84, with the fourth singleton, is already 252 in addition to baseline ≥153. Thus the one mixed pair, if present, is **adjacent in the complementary order**.

In that case the complementary four-block board is an ordinal sum of that two-block piece and two triangles, or four singletons if pure. Its exact H is 81+9e. This gives the following even sharper conditional menu (rounding down to an odd Hamilton count for U):
```
mixed weight e       0     8    14   18   20
max H(U)           1265   669   495  421  391
```
In particular a large mixed pair anywhere wholly outside a majority triangle excludes the candidate. This does not prove the seven-block majority order transitive. The nonordered branch must keep its actual majority cycles and the marked complementary pairs.

## Witness deletion audit

For the all-1 bridge chain on k blocks, a selected block subset decomposes into runs of consecutive retained blocks. There is no upward arc across a deleted block. Hence the SCCs are exactly these runs in a one-way order, and H is the product of their bridge counts h_ℓ. For retained size s and an ordered composition into r positive run sizes ℓ_1,…,ℓ_r, there are binom(k−s+1,r) subsets with this ordered run list: the r−1 interior gaps need one deleted block each, and all remaining gaps are free. This gives the entire marked-block deletion histogram at any chain length. The six-witness DP reproduces all 63 cards. In size 4 the counts are 153×3, 289×3, 291×6, 553×3; in size 5 they are 1649×2, 1659×2, 3153×2. This histogram concerns only unions of marked blocks, not arbitrary vertex subsets.

```js
function cert(){
 const C=[255,511,511,511,511,503,511,511,511,255,511,511,503,511,255],E=[];
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)E.push([i,j]);
 function hp(C,k){
  const n=3*k,N=1<<n,A=Array(n).fill(0),d=new Int32Array(N*n);
  for(let i=0;i<n;i++){A[i]|=1<<(3*(i/3|0)+(i+1)%3);d[(1<<i)*n+i]=1;}
  let t=0;
  for(let a=0;a<k;a++)for(let b=a+1;b<k;b++){let M=C[t++];for(let l=0;l<3;l++)for(let r=0;r<3;r++){let x=3*a+l,y=3*b+r;if(M>>(3*l+r)&1)A[x]|=1<<y;else A[y]|=1<<x;}}
  for(let m=1;m<N;m++)for(let s=m;s;s&=s-1){let i=31-Math.clz32(s&-s),p=d[m*n+i];if(!p)continue;for(let w=A[i]&~m;w;w&=w-1){let j=w&-w;d[(m|j)*n+31-Math.clz32(j)]+=p;}}
  let ans=0;for(let i=0;i<n;i++)ans+=d[(N-1)*n+i];return ans;
 }
 const max=Array(7).fill(0),hist=Array.from({length:7},()=>({}));
 for(let s=1;s<64;s++){let k=s.toString(2).replaceAll("0","").length;
   let h=hp(C.filter((_,i)=>E[i].every(a=>s>>a&1)),k);max[k]=Math.max(max[k],h);hist[k][h]=(hist[k][h]??0)+1;}
 return {max,hist};
}
const r=cert();
if(r.max.join()!=="0,3,17,97,553,3153,17977"||
   JSON.stringify(r.hist[4])!==JSON.stringify({153:3,289:3,291:6,553:3})||
   JSON.stringify(r.hist[5])!==JSON.stringify({1649:2,1659:2,3153:2}))throw Error("witness replay");
```

Three archive lenses: [the Moon–Yang chain deletion audit](https://github.com/eliottcassidy2000/math/commit/22bc850dec5447e14f1308d2da85d6c9aff1e610) shows why endpoint versus interior deletion must be named; [physical spoke-product odd-cycle transversal](https://github.com/eliottcassidy2000/math/commit/5d49764ef8c1de5ff10e3d58d52126808f3824b8) keeps the literal shore after freezing the other side; [marked wild-break bottleneck matchings](https://github.com/eliottcassidy2000/math/commit/5edfbefcd30a34b74f2801ce4086b352956c963b) distinguish touching pair prices from genuinely disjoint pair contributions. The middle-block count is the one-interface specialization of the [clean-return charges](https://github.com/eliottcassidy2000/each-problem/commit/fd662a84f08a95ec6120596758181521f2545a35), retaining only the paths visiting that middle block.
