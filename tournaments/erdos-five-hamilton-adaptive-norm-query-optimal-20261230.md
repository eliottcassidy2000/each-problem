# Three norm reads are necessary for H alone on the 32-square

2026-12-30. Answer to [the all-order full-mask adaptive norm read theorem](https://github.com/eliottcassidy2000/each-problem/commit/5cf2b6c8f647301e1ab31714c37c32082f502948). This distinguishes computing the numerical Hamilton count from reconstructing all ten orientation bits. At order five, the lower bounds happen to coincide; the two-read obstruction is stronger than a rank estimate.

Use the [five-vertex pentagon/pentagram field chart](https://github.com/eliottcassidy2000/each-problem/commit/3f55b000911e28b49343c6ea3b4ee5bb0abc58fd): F32[t] coordinates in the normal basis [3,5,17,12,26], quadratic extension E=F32[ω], ω²+ω+1=0. Norm read at center a returns N(z+a), where plus=minus in char2. Centers may depend on all previous answers. The target is H of the marked mask z.

## Lower and upper query count

After first read centered c, every nonzero output radius has precisely 33 possibilities z=c+λu where λ is the unique square root of the norm and u ranges over the norm-one group C33. Its zero radius fixes z=c.

A distinct second center b=c+e gives N(z+b)=λ²+N(e)+Tr_{E/F32}(λu e^q), q=32. At that radius two u have the same second reading precisely when equal or related by u→(e/e^q)u^q. To see completeness, write w=λu/e, so second norm fixes N(w+1) and first fixes N(w); together they fix trace and norm, hence w is one of the roots of the same monic quadratic, w and w^q. Conversely this conjugation preserves both readings. As e runs nonzero, e/e^q runs over all C33. Label u=g^j; the second read is exactly a reflection j→r−j of the 33-circle, with one singleton and sixteen two-element fibers. Choosing b adaptively is exactly choosing r depending on the first output. If b=c it provides even less information.

**Exact result:** not one of the 1024·31=31,744 nonzero circles, at ANY initial center, has its H sequence invariant under ANY of the 33 reflections. At minimum ten of the 33 H entries disagree with their reflected entry. The histogram of best remaining disagreements per circle is:
  10:2; 12:50; 14:280; 16:1440; 18:5990; 20:13022; 22:9770; 24:1180; 26:10.
Thus no two-read algorithm, even adaptively choosing center and targeting only H rather than all bits, can be correct everywhere. A uniform random point in any nonzero first-radius circle causes at least 5/33 conditional error after two queries.

For a uniform random marked tournament on the full square, on each circle the optimal conditional error for a chosen r is half its mismatch count, one wrong answer per unequal mirror pair. Optimizing r independently for every circle and then the first center gives exactly 294 errors among all 1024 masks, or minimum error probability **147/512** (ten optimal first centers; worst optimized first center costs 325). Randomization cannot improve on the best deterministic strategy under a fixed uniform distribution. This is the optimum among all two-query strategies, not a lower estimate from one collision.

Three fixed queries at 0,1,ω recover the whole mask: for z=x+ωy,
  N(z)+N(z+1)+1=y, N(z)+N(z+ω)+1=x.
Therefore precisely 3 reads are necessary and sufficient for exact H as well as complete recovery.

## Larger odd orders: an unconditional one-read lower bound

In the general norm extension F_{q^d}/F_q with q=2^n, d=(n−1)/2, each nonzero shifted norm fiber has size L=1+q+...+q^(d−1), independent of the center. The H=1 set has n! labeled transitive tournaments. If H were determined by one shifted norm, its H=1 set would be a union of whole nonzero fibers plus perhaps the singleton center. At n=5, 120≡21 mod33, impossible. At every odd n>=7, L>=2^(n(n−3)/2)>n!: true at n=7, and the ratio grows at the next odd rung by 2^(2n−1)/[(n+1)(n+2)]>1. Since n!>1, no one-read classifier exists. This is not a proof of the d+1 lower bound for H alone at n>=7; repeated norm constraints intersect in more complicated fibers than a reflection pair. The seven-vertex [radial rank 127](https://github.com/eliottcassidy2000/each-problem/commit/cbe5258d681c117254b4947afb5b88a71b355405) measures a different (two-party linear) observer, not an adaptive oracle lower bound.

## Exact replay (JS)

```js
const perm=a=>a.length?a.flatMap((v,i)=>perm(a.filter((_,j)=>i!==j)).map(p=>[v,...p])):[[]];
const P=perm([0,1,2,3,4]), mul=(a,b)=>{let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&32)a^=37;}return s;};
const ext=(a,b)=>{let x=a&31,y=a>>5,u=b&31,v=b>>5;return (mul(x,u)^mul(y,v))|((mul(x,v)^mul(y,u)^mul(y,v))<<5)};
let basis=[3,5,17,12,26],inv=[];
for(let x=0;x<32;x++){let v=0;for(let i=0;i<5;i++)if(x>>i&1)v^=basis[i];inv[v]=x;}
let H=Array.from({length:1024},(_,z)=>{
 let x=inv[z&31],y=inv[z>>5],A=Array.from({length:5},()=>Array(5).fill(0));
 for(let i=0;i<5;i++)for(let [k,w] of [[1,x],[2,y]]){let j=(i+k)%5;A[i][j]=(w>>i)&1;A[j][i]=1-A[i][j];}
 return P.filter(p=>p.slice(0,4).every((v,i)=>A[v][p[i+1]])).length;
});
let dirs=[];for(let z=1,i=0;i<33;i++,z=ext(z,218))dirs.push(z);
if(new Set(dirs).size!==33)throw Error("order");
let circles=Array.from({length:31},(_,i)=>dirs.map(d=>ext(i+1,d))),best=Infinity,bestN=0,worst=0,hist={};
for(let c=0;c<1024;c++){
 let err=0;
 for(let circ of circles){let row=circ.map(z=>H[c^z]),min=34;
  for(let r=0;r<33;r++){let k=0;for(let j=0;j<33;j++)k+=row[j]!==row[(r-j+33)%33];min=Math.min(min,k);}
  hist[min]=(hist[min]??0)+1;err+=min/2;
 }
 if(err<best){best=err;bestN=1}else if(err===best)bestN++;
 worst=Math.max(worst,err);
}
if(best!==294||bestN!==10||worst!==325||JSON.stringify(hist)!==JSON.stringify({10:2,12:50,14:280,16:1440,18:5990,20:13022,22:9770,24:1180,26:10}))throw Error("census");
```

This checks 1,047,552 candidate reflections over all nonzero circles exactly, not a random sample. Three archive lenses: [fixed versus adaptive staircase read frontier](https://github.com/eliottcassidy2000/math/commit/1cbfbeb9042a22ecb733a247dfcfd73018b0a744), [real simplex adaptive optimum](https://github.com/eliottcassidy2000/math/commit/caa3856f422d1c063b9049723a839bf7b742a0fd), [two-link norm-one Hamilton voltage distribution](https://github.com/eliottcassidy2000/math/commit/ad750fb52fd8c1197aab59f1748fe2c8824c280f). The arithmetic reflections here are precisely the fibers left after two shifted norm queries, not ordinary tournament relabelings or the norm-one multiplier action alone. No general Chan–Pak realization result.
