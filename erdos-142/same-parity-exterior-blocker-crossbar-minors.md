# Same-parity exterior blockers contain arbitrarily large complete bipartite minors

For every K=2^m with m≥1, there is a 3-AP-free old set A and two exterior sites x<y of the same parity whose two-old-point blocker graph is bipartite and contains K_(K,K) as a minor. The graph has exactly 6K²−5K vertices and minimum deletion cost 3K(K−1). There are no mandatory deletions from an AP using both exterior sites. Every old site can be arbitrarily far from the insertion seam relative to y−x. In particular, dropping the seam strips in the [log-shell bipartization](https://github.com/eliottcassidy2000/each-problem/commit/3f1e3c41bd9a452505b776e12fae0c7ee90b8f13) cannot give a bounded-treewidth model in general.

## Literal placement

Use H=4m, d=2^H, T=d·2^(2H+5), x=T+d²+1, y=x+d, and take old sites x−t. For each level h=0,…,H put t=(T+dj)/2^h, where j ranges over

    (sum of any subset of 4^i with m≤i<2m and 2i≥h)
    − (sum of any subset of 4^i with 0≤i<m and 2i<h).

All t are positive integers, much larger than d, and below x. The two exterior sites could create an AP with one old site only if its offset were d, which is absent. T can be any larger multiple of d for arbitrarily large seam separation.

To test any three-term progression, the coefficient of T is a sum of two powers 2^(−h) minus twice a third. If it is zero, all three levels must coincide (distinct powers of two do not average to a power of two). Otherwise its absolute value is at least 2^(−H), too large for perturbations of total magnitude at most 4d² to cancel. On a single level, a nonzero AP equation in j has a highest nonzero base-four digit with magnitude at least 1, and lower digits of magnitudes at most 2; the latter cannot cancel it. If all digits vanish then the three binary addresses coincide. This proves AP-freeness.

## Exact graph and minor

A completion by x or y is t→(t−εd)/2 for ε=0 or 1. The same T separation, now for a linear combination with coefficients 1,−2 and right-hand side εd, forces adjacent levels h→h+1. The address step is j→j−ε2^h. At even h<2m the new negative bit is free, so both edges exist (split). At even h≥2m the old positive bit vanishes, forcing its value as ε (merge). At odd h the address set does not change and only ε=0 is possible. Indeed a difference of two such addresses has base-four digits −1,0,1: it cannot equal 2·4^i, because with highest occupied place at most i its magnitude is ≤(4^(i+1)−1)/3, and otherwise its magnitude is at least 4^(i+1)−(4^(i+1)−1)/3.

The levels up to h=2m are K vertex-disjoint subdivided binary trees, one per complete positive-bit address. The levels from h=2m onward are another K such trees, in reverse, one per complete negative-bit address. Each pair of trees of opposite types shares precisely one middle leaf, and no other vertex. Assign each shared leaf to its first-half tree, contract the first-half trees, and contract the second-half trees with those leaves removed. These are disjoint connected branch sets and the middle-to-next-level edges realize K_(K,K). Its vertex connectivity K implies treewidth at least K. The situation is unlike the opposite-parity forest, even though every blocker still changes the shell parity.

The level sizes start at K, double at each even split step, and halve at each even merge step. Every odd step is a bijection to the next level. Hence the full size is K+2K(2K−2)+2K²(1−1/K)=6K²−5K. The odd layers are a vertex cover of size (|A|−K)/2, and the odd-step bijections form a matching of this size. Thus the exact cost is 3K(K−1), despite the unbounded treewidth. This rules out bounded-treewidth (in particular path/square) explanations, not the weighted bipartite min-cut method.

## Archive connections and scope

- [Bit-masked Pascal butterflies](https://github.com/eliottcassidy2000/math/commit/c35251c50a85f5c3f58e416558c07a33eea0a7f5): use each physical bit only on its own layer, not an unrestricted shift.
- [Sparse signed Smith presentations](https://github.com/eliottcassidy2000/math/commit/ffcbb080f39a7ede22c6c8c7abe33b6ba8175964): separate spacing of signed digits from which digits are visible.
- [Balanced matching contraction](https://github.com/eliottcassidy2000/math/commit/772c9d9542ed04b5e8561899de0b8d143228c9f2): an exact matching cost does not determine the interaction graph.

The holders here are explicit sparse AP-free carriers, not actual near-maximizers. This advances the [exterior exchange test](https://github.com/eliottcassidy2000/each-problem/commit/b7e2da7599327ce55482c6b97bf32b368ff6434b) by delimiting its two-site graph theory. It does not establish either signed mean in the [frontier dossier](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5), or a fixed-length asymptotic.

## Exact replay

This manually checks physical AP-freeness and the blocker graph through K=16; the general proof above does not rely on the finite check.

```js
for(let m=1;m<=4;m++){
 const K=2**m,H=4*m,d=1n<<BigInt(H),T=d<<BigInt(2*H+5),x=T+d*d+1n;
 const levels=[],addr=new Map();
 for(let h=0;h<=H;h++){
   let J=[0n];
   for(let i=0;i<2*m;i++){
     const a=2*i;if(i<m ? a>=h : a<h)continue;
     const v=(i<m?-1n:1n)<<BigInt(a);J.push(...J.map(j=>j+v));
   }
   levels.push(J.map(j=>(T+d*j)>>BigInt(h)));
   J.forEach((j,i)=>{const t=levels[h][i];if(t<=d||t>x||addr.has(t))throw Error('location');addr.set(t,[h,j]);});
 }
 const ts=[...addr.keys()];let E=0,M=0;
 for(let i=0;i<ts.length;i++)for(let j=i+1;j<ts.length;j++){
   const a=ts[i],b=ts[j];if((a+b)%2n===0n&&addr.has((a+b)/2n))throw Error('AP');
   const t=a>b?a:b,u=a>b?b:a;
   if(t-2n*u===0n||t-2n*u===d){const [h,v]=addr.get(t),[l,w]=addr.get(u);
     if(l!==h+1||v-w!==(t-2n*u)/d*(1n<<BigInt(h)))throw Error('edge');E++;
   }
 }
 for(let h=0;h<H;h++)for(const t of levels[h]){
   const k=Number(addr.has(t/2n))+Number(addr.has((t-d)/2n));
   const want=h%2===0&&h<2*m?2:1;
   if(k!==want)throw Error('degree');if(h%2)M++;
 }
 if(ts.length!==6*K*K-5*K||M!==3*K*(K-1))throw Error('counts');
 console.log({K,vertices:ts.length,edges:E,minimumCover:M});
}
```
