# Named transfer 550 — S17: window-30 exact tight locus and quantitative epsilon seed

Source [kind-pasteur 2026-07-02 S17](https://github.com/eliottcassidy2000/math/commit/fc789484ddec9589b685cccbbe4bdb92b4cebf3c), logical 2832, raw ordinal 2851. Read the definitions and actual dispatcher proofs in frozen [LRCWindowData.lean](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lean/TournamentH7/TournamentH7/LRCWindowData.lean#L6184): positive row gate, sorted-sublist bridge, two native_decides, and hwindow20_closed with the explicit LRCUpTo13 citation. The source explicitly leaves length-positivity as the next invariant. Bare pointwise loneliness cannot imply positive good-region measure. Here is a small actual certificate for a larger base window, without using that citation.

## 1. The strict/open-cell distinction

For a support S of at most 13 positive speeds from [1,30], let G_h(S)={t mod 1: ||vt||>=h for every v in S}, with h=1/14. On [0,1/2] partition at all boundaries (14k±1)/(14v) and at 0,1/2. There are 447 distinct endpoints. Each of the 446 open intervals has one constant bad-speed mask, sampled by its exact midpoint. Unlike a closed witness bank, a support has zero good measure iff it meets **every** open-cell bad mask.

There are 402 distinct open masks and 109 inclusion-minimal ones. Branch on each possible element of the smallest remaining mask, discarding every mask hit, and memoize by selected support (remaining edges are determined by this support). Stop at 13 chosen speeds. There are just 75,340 recursive calls, and the entire set of transversals of size <=13 consists of these three supports:

    AP={1,2,...,13}
    GW={1,2,...,11,13,24}
    2AP={2,4,...,26}.

All are size 13, hence repeats and smaller supports have positive measure. This certifies a classification over 119,759,850 possible 13-subsets without enumerating them. The first two are the classical tight shapes, the third is an imprimitive copy, not a third primitive extremizer. Direct checking at the endpoints shows AP and GW are good precisely at a/14 for units a modulo 14, and 2AP at the double preimages. In particular every support in the window is lonely. The new scope beyond [S15's 24-window](https://github.com/eliottcassidy2000/each-problem/commit/0dc9dfa613c31c66b45e5c424b7ffa8a67fb6f39) includes the full 30-window and separates strict from isolated witnesses.

## 2. Explicit quantitative seed for *all* rows

Two distinct original boundaries of speeds v,w in [1,30] are separated by at least 1/(14vw), since their numerator difference after multiplication has integral coefficient in denominator 14vw. If v=w the gap is at least 1/(14v); endpoints 0,1/2 obey the same lower bound. Thus every open cell has length at least delta=1/(14*29*30)=1/12180. Any non-tight support owns a cell, and reflection gives measure at least 2delta=1/6090 at threshold h itself.

For the three tight supports, let 0<=epsilon<=delta/4=1/48720. Lower the threshold to h-epsilon. Every boundary moves by at most epsilon/v<=epsilon, so groups of unequal original endpoints cannot cross. Away from epsilon neighborhoods of original endpoints the membership is unchanged. An isolated old good point is the only kind of endpoint that can generate a new interval for a tight support: if a speed is strictly bad at an old cut, its own boundaries are distinct original cuts at distance >=delta, hence this speed stays bad throughout the epsilon neighborhood even at the lowered threshold.

For AP and GW, each of the six marked times a/14 has exactly two binding speeds u,v (the unique representatives of ±a^{-1} modulo 14). Their respective inequalities give the new interval length epsilon*(1/u+1/v). All other speeds have margin at least 1/14 at that mark, so are inactive on this tiny interval. Summation over the six units gives

    |G_(1/14-epsilon)(AP)| = |G_(1/14-epsilon)(GW)|
      = 2 epsilon * sum_{v in {1,3,5,9,11,13}} 1/v
      = (23324/6435) epsilon.

The doubling map preserves normalized circle measure, giving the same for 2AP. Since (23324/6435)*delta/4 < 2delta, the **exact minimum over every family of 13 signed, possibly repeated nonzero speeds of magnitude <=30** is (23324/6435) epsilon throughout the stated interval. At epsilon=0 the minimum is zero, so a strictly positive uniform base invariant at the original threshold would be false, even after primitive normalization (AP and GW live there). This provides a genuine uniform epsilon seed, not a proof of the far-element trajectory. For a completed epsilon-sensitive peel at every sufficiently small epsilon, compactness of the time circle would return the closed h witness, but the needed variable-height propagation remains open.

## 3. Replay

```js
const W=30,gcd=(a,b)=>b?gcd(b,a%b):a,pop=x=>{let c=0;for(;x;x&=x-1)c++;return c};
function insist(x){if(!x)throw Error("certificate");}
let P=[[0,1],[1,2]];
for(let v=1;v<=W;v++)for(let k=0;k<=Math.ceil(v/2);k++)for(const d of [-1,1]){
 let a=14*k+d,b=14*v;if(a<0||2*a>b)continue;
 const g=gcd(a,b);P.push([a/g,b/g]);
}
P=[...new Map(P.map(t=>[t.join("/"),t])).values()].sort(([a,b],[c,d])=>a*d-b*c);
function bad(a,b){let m=0;for(let v=1;v<=W;v++){let r=a*v%b;if(14*Math.min(r,b-r)<b)m|=1<<(v-1)}return m}
let M=new Set;
for(let i=1;i<P.length;i++){
 const [a,b]=P[i-1],[c,d]=P[i]; M.add(bad(a*d+c*b,2*b*d));
 insist((c*b-a*d)*12180>=b*d);
}
const A=[...M].sort((a,b)=>pop(a)-pop(b));
const G=A.filter((m,i)=>!A.slice(0,i).some(n=>(m&n)==n));
const memo=new Set,solutions=new Set;let nodes=0;
function dfs(E,chosen){
 nodes++;if(memo.has(chosen))return;memo.add(chosen);
 if(!E.length){solutions.add(chosen);return}
 if(pop(chosen)>=13||!E[0])return;
 for(let m=E[0];m;m&=m-1){const b=m&-m;dfs(E.filter(x=>!(x&b)),chosen|b)}
}
dfs(G,0);
const B=Array.from({length:13},(_,i)=>i+1);
const S=[B,[...B.filter(v=>v!==12),24],B.map(v=>2*v)];
const masks=S.map(s=>s.reduce((m,v)=>m|(1<<(v-1)),0));
insist(P.length===447&&M.size===402&&G.length===109&&nodes===75340);
insist(solutions.size===3&&masks.every(m=>solutions.has(m)));
for(let i=0;i<3;i++){
 const actual=P.filter(([a,b])=>!(bad(a,b)&masks[i]));
 const want=i<2?[[1,14],[3,14],[5,14]]:[[1,28],[3,28],[5,28],[9,28],[11,28],[13,28]];
 insist(JSON.stringify(actual)===JSON.stringify(want));
}
function mass(V,D){
 D=BigInt(D);const h=D/14n-1n,L=V.reduce((x,y)=>x*BigInt(y)/gcd(x,BigInt(y)),1n)*D;
 let E=new Set([0n,L]);
 for(const v of V.map(BigInt))for(let k=0n;k<=v;k++)for(const d of[-1n,1n]){
   const a=(D*k+d*h)*L/(D*v);if(a>=0&&a<=L)E.add(a);
 }
 E=[...E].sort((a,b)=>a<b?-1:a>b?1:0);let total=0n;
 for(let i=1;i<E.length;i++){
   const a=E[i-1]+E[i],b=2n*L;
   if(V.every(v=>{const r=a*BigInt(v)%b;return D*(r<b-r?r:b-r)>=h*b}))total+=E[i]-E[i-1];
 }
 insist(total*6435n*D===23324n*L);
}
for(const V of S)for(const D of[48720,97440,487200])mass(V,D);
```

## Archive joins
- [S24 completeness gap for measure-zero dilated AP](https://github.com/eliottcassidy2000/math/commit/c16515be4172d88e30e5e5c71b05fb211cd99392) exposed why the length gate cannot cover all rows. Here even primitive AP and GW give exact zero, and their radius derivative supplies the correct seed.
- [S4 defect-five tight-locus result](https://github.com/eliottcassidy2000/math/commit/4f4d578ac7bcbf1e34582b5c3bb443c8033d605d) treats a different, unbounded defect regime. Our physical 30-window is an independent incidence proof, not an expansion of its unbounded classification.
- [Three Gilbreath boundary cells](https://github.com/eliottcassidy2000/math/commit/9a1c52567ce2017c7150b8415f97b96614188469) distinguishes named boundary data from an aggregate query. Here the literal binding pair at each isolated clock reads the exact one-sided opening derivative.
- [Ramanujan's 17-clock optimum](https://github.com/eliottcassidy2000/each-problem/commit/fd6fed3cc1c22f71873555128370bdbebfbe2057) uses closed-time masks; open masks cannot be silently substituted, because the three tight supports hit every open cell but miss particular endpoints.

Finite checks are exact integer arithmetic, with no new Lean rebuild or general LRC proof claimed.
