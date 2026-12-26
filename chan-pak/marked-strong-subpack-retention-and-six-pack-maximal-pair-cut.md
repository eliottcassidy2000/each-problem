# Strong marked subpack retention, and a two-interface six-pack cutoff

## An unconditional retained-pack comparison

Let T be a strong tournament with ℓ marked vertex-disjoint directed triangles. For every 3≤k≤ℓ there is an induced strong T′, containing exactly k of the named triangles intact and disjoint from the other ℓ−k. Divide T into its marked triangle blocks and singleton spares. The quotient retaining both available arc directions is strong and semicomplete. Whenever there are more than k marked blocks, delete one quotient node while preserving strong connectivity: at quotient order m≥4 there is a cycle of length m−1 by [Bang-Jensen–Gutin, Theorem 1.5.3 (semicomplete pancyclicity)](https://www.math.ucdavis.edu/~saito/data/digraphs/bang-jensen-gutin_digraph-book.pdf#page=37). Stop as soon as k marks remain; each step loses at most one mark. The surviving union is strong, because each block is strong and each quotient arc has a literal witness. Directed odd-cycle packs reduce to this case by choosing a directed triangle within each term of the pack.

In particular the complete odd-cycle packing polynomial, with z marking each chosen cycle, satisfies coefficientwise

    P_T(z) ≥ (1+z)^(ℓ−k) P_(T′)(z).

A pack on T′ can be extended by any subset of the omitted named triangles, with all choices distinct. Thus H(T)≥3^(ℓ−k)H(T′) by [the Rédei–Berge specialization](https://arxiv.org/abs/2307.05569). If T starts as a literal triangle factor (no spares), T′ is on exactly 3k sites. For the three-spare mutually singleton endpoint case, the newly formed extreme-return triangle uses precisely the three spares: there is now a (k+1)-factor, and the original board costs at least **three times** the saturated k-pack minimum. This comparison needs no known k+1 floor and complements the [more general all-spare path-shuffle argument](https://app.slack.com/archives/C0CR5PHT4LR/p1798311683983069) for the cases without an extra disjoint mark. It is not a proof of a new value of the saturated minimum.

## No two maximal pair weights on a six-pack candidate

In a literal six-triangle factor let e_ij=H(T[{i,j}])-9 as in the [positive partition ledger](https://github.com/eliottcassidy2000/each-problem/commit/c0e76c3bd18177f76e9abafdd987805255c5c0df). A weight-36 interface is any of the 30 maximizing 3×3 cross masks, not just the six marked [no-successor-swap masks](https://github.com/eliottcassidy2000/each-problem/commit/5acdfe104d4a423f7a5f3c929027327c77a8ca75).

* If two weight-36 interfaces are disjoint, their singleton/pair partition contributions are already at least 729+81·72+9·36²=18,225>17,977.
* If they meet, the connected three-block term f on those named endpoints is at least 768, even allowing all 512 masks on the third interface. This is an exact small census: relabel to put the shared block first; independent rotations of the three fixed directed triangles reduce the two masks to 44 joint representatives. Test every third mask on each representative (22,528 exact endpoint DPs). A sharp example is the lex mask list (84,238,511), with total H=1011 and disconnected baseline 243. On six blocks each contribution f can be combined with any singleton choice in the other three blocks. Hence H≥729+81·72+27·768=27,297.

Therefore any candidate at or below the bridge's 17,977 has **at most one** weight-36 interface, whether or not the interface admits a successor swap. This rules out a square of swap-blockers without using its alternating phase, and strengthens the [three-block no-swap triangle cut](https://github.com/eliottcassidy2000/each-problem/commit/fc9e427a7aedb557275f194a780460eda8a02b51). The unrestricted six-pack floor is not inferred.

```js
const hh=new Int32Array(9*512);
function hp(n,ports){
 const a=Array(n).fill(0),N=1<<n;
 for(let i=0;i<n;i++)a[i]|=1<<(3*(i/3|0)+(i+1)%3);
 const B=n/3;let t=0;
 for(let i=0;i<B;i++)for(let j=i+1;j<B;j++){
 let p=ports[t++];for(let x=0;x<3;x++)for(let y=0;y<3;y++){
 let u=3*i+x,v=3*j+y;if(p>>(3*x+y)&1)a[u]|=1<<v;else a[v]|=1<<u;
 }}
 hh.fill(0,0,n*N);for(let i=0;i<n;i++)hh[(1<<i)*n+i]=1;
 for(let m=1;m<N;m++)for(let w=m;w;w&=w-1){let i=31-Math.clz32(w&-w),z=hh[m*n+i];if(z)for(let l=a[i]&~m;l;l&=l-1){let b=l&-l;hh[(m|b)*n+31-Math.clz32(b)]+=z}}
 return hh.slice(n*(N-1),n*N).reduce((x,y)=>x+y);
}

const ew=Array.from({length:512},(_,a)=>hp(6,[a])-9);
const D=ew.flatMap((x,i)=>x===36?[i]:[]);
function rot(a,r,s) {
  let b=0;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(a>>(3*i+j)&1)
    b|=1<<(3*((i+r)%3)+(j+s)%3);
  return b;
}
let reps=0,f=Infinity,count=0;
for(let a of D)for(let b of D){
  const key=512*a+b;
  let min=key;
  for(let i=0;i<3;i++)for(let j=0;j<3;j++)for(let k=0;k<3;k++)
    min=Math.min(min,512*rot(a,i,j)+rot(b,i,k));
  if(min!==key)continue;
  reps++;
  for(let c=0;c<512;c++){
    f=Math.min(f,hp(9,[a,b,c])-27-3*(ew[a]+ew[b]+ew[c]));
    count++;
  }
}
if(D.length!==30||reps!==44||count!==22528||f!==768||hp(9,[84,238,511])!==1011)
  throw Error("maximal-pair replay");
```

Three archive parallels: [Gilbreath's one-spare all-subset threshold](https://github.com/eliottcassidy2000/math/commit/e7ea3a045c1df8a1e8ad0117b7c5209b07eee3bd) reads what survives removing a *named* position; [thin-triangle two-spare repair](https://github.com/eliottcassidy2000/math/commit/c00789702c8ace4f943da4890e59e7dceaa7d28c) distinguishes legal geometry from optimizing a count; [the 97-class singleton-loss fence](https://github.com/eliottcassidy2000/math/commit/39f2c542c31d8e13487d2756a43ccf5635e18ce2) exemplifies separate prices for two labelled interfaces, rather than forgetting their contact graph.
