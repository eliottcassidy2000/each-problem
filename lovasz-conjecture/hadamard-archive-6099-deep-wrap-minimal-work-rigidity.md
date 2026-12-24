# Minimum work at the sharp deep-wrap split

2026-12-24, transfer 6099. [Source arbitrary circular wrap](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/hamilton_domino_arbitrary_wrap_balanced_split_spectrum_20261210/README.md). With q sites, shorter wrap r (1<=r<=q/2), and at most B>=r layers, let L=ceil(q/(B+r)). The source gives largest cycle count C=q-r(L-1). Here we optimize total adjacent transpositions among all depth-B maximizers, and characterize their actual token motion.

## Theorem
The minimum work at that maximum is exactly r(q-rL). At every work-minimizing maximizing schedule there are r positive-winding cycles of length L and winding one; all other tokens are fixed with winding zero. Every performed swap moves a token belonging to a positive-winding cycle forward and a fixed zero-winding token backward. This holds even when B exceeds q. The claim concerns the circular swap permutation model, not unrestricted tournament path counts.

### Proof for L>=2
For each permutation cycle of length l and integer winding w>0, the source winding inequality is l-1>=w(L-1). The sum of all winds is r. If C is maximal, the sum of losses l-1 equals r(L-1). Since L-1>0, every negative wind would strictly raise the positive sum and contradict equality. Every zero-wind cycle must have length one, and each positive-wind cycle must have length 1+w(L-1).

If the number of positive cycles is c<=r, the number of zero-wind fixed tokens is exactly q-r(L-1)-c>=q-rL. Each such fixed token has signed displacement -r before the wrap. Every adjacent swap makes at most one unit of negative signed progress on the entire set of these fixed tokens (it makes zero if both endpoints belong to the set). Hence total swap count is at least r(q-rL). The source balanced fast/slow schedule realizes rL active tokens and q-rL inactive tokens, each inactive crossing exactly r active ones, so attains this count at depth B.

Equality forces c=r. Thus all positive winds equal one and their lengths equal L. Every single swap must contribute one unit of backward progress to the zero-wind fixed set, which is precisely the claimed two-color crossing restriction.

### Proof for L=1, including very large budgets
The maximum is the identity permutation. Each token has lifted prewrap displacement d_i=q k_i-r for some integer k_i satisfying sum k_i=r. Let W be the number of swaps. The total forward progress of tokens with k_i>=1 cannot exceed W; for each such token d_i=qk_i-r >= (q-r)k_i. Therefore W>= (q-r)sum_{k_i>=1}k_i >=r(q-r). The balanced construction attains this because B>=q-r. Equality in both inequalities forces all k_i in {0,1}, exactly r ones, and every swap must move one of these tokens forward and a zero-wind token backward. This gives the same statement with L=1.

## Exact finite replay
Enumerate all circular matchings and maintain the least work reaching each token permutation after at most B layers (empty matching allows unused layers). On q=3..8 the 63 parameter triples with B>=r check both cycle maximum and minimum work, exploring 169830 permutation-state counts summed over layers.

```js
let checks=0,states=0;
for(let q=3;q<=8;q++){
 let masks=[];
 for(let m=0;m<1<<q;m++)if(!(m&(((m<<1)|(m>>(q-1)))&((1<<q)-1))))masks.push([m,m.toString(2).replaceAll("0","").length]);
 let dp=new Map([[Array.from({length:q},(_,i)=>i).join(","),0]]);
 for(let B=1;B<=q-1;B++){
  let next=new Map;
  for(let [key,w] of dp){
   let p=key.split(",").map(Number);
   for(let [m,k] of masks){
    let a=p.slice();for(let i=0;i<q;i++)if(m>>i&1)[a[i],a[(i+1)%q]]=[a[(i+1)%q],a[i]];
    let s=a.join(","),v=w+k;if(v<(next.get(s)??Infinity))next.set(s,v)
   }
  }
  dp=next;states+=dp.size;
  for(let r=1;r<=Math.min(B,Math.floor(q/2));r++){
   let L=Math.ceil(q/(B+r)),best=-1,cost=Infinity;
   for(let [key,w] of dp){
    let p=key.split(",").map(Number),f=[];for(let i=0;i<q;i++)f[p[i]]=(i+r)%q;
    let seen=0,c=0;for(let i=0;i<q;i++)if(!(seen>>i&1)){c++;let j=i;while(!(seen>>j&1)){seen|=1<<j;j=f[j]}}
    if(c>best){best=c;cost=w}else if(c===best)cost=Math.min(cost,w)
   }
   if(best!==q-r*(L-1)||cost!==r*(q-r*L))throw Error([q,r,B,L,best,cost]);checks++
  }
 }
}
if(checks!==63||states!==169830)throw Error([checks,states])
```

Archive lenses: [first-termination currents](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e), [four-window coupling](https://github.com/eliottcassidy2000/math/blob/c10693a9478f93df9940661cb998d8f290fba791/01-canon/theorems/THM-528-lrc-gp-coupling-four-window-decoupling.md), [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac). The [peer triangle holonomy](https://github.com/eliottcassidy2000/each-problem/commit/0780d94f97a831faf671d6028cb5d43a88bca75b) retains signed lifts through a cycle; the analogous integer circulation here fixes the work at equality. The next question is work-optimality on the shallow sail or at nonmaximal cycle count.
