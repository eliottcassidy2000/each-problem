# S3: the AP/GW phase chart has a literal common completion cube

Actual source: [S3](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/07-reflections/two-exceptional-pairs-12-24-and-7-21-forcing-proved-vs-open.md), and [its script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_tight_vs_Hgap_analogy_kps.py). The script breaks antipodal ties by index and leaves collisions undefined. The resulting AP count is correct for that specific choice, not a phase-invariant Hamiltonian count. It is possible to complete both charts while retaining every nonambiguous orientation.

## General theorem

Take Q=2m+2 (m>=1) and named sites i=1,...,2m+1 on the Q-circle. For each pair, direct the short clockwise arc, leaving equality and antipodal contacts unspecified. Compare original positions i to shifted positions i-s_i, with s_i in {0,1}. Their two completion banks intersect in a cube of dimension
D = #{i=1,...,m : s_i=s_(i+m+1)}.
In particular there is always a common completion. Each pair of positions changes its ordered gap j-i by at most one. The forced positive gap ranges 1..m and m+2..2m+1 have opposite signs and are separated by m+1. No two different forced signs can occur at a displacement of at most one. The original chart's only free coordinates are the m antipodal pairs, each still free exactly when its two displacement bits agree. Every other coordinate is fixed in the common bank, which proves the formula. The statement is about literal labeled completions, not distinct isomorphism types.

This is a concrete binary partial-cube read of the shifted phase geometry. Summing over all displacement masks gives exactly 2*6^m pairs (shift mask, common tournament), since each old antipodal pair contributes 2 choices of equal shifts times 2 free orientations, or 2 choices of unequal shifts times 1 orientation, and the unpaired site has two shift choices. For uniform random shift mask, D~Bin(m,1/2) exactly and the mean common cube size is (3/2)^m.

The original chart has exactly one regular completion: low sites 1..m have m forced outneighbors, high sites m+2..2m+1 have m-1 forced outneighbors, and the central site already has m. Every antipode thus points high to low. Reversing r of these arcs loses exactly r cyclic triples, by the score formula c3=binom(n,3)-sum binom(d_i,2). Hamilton counts need not depend only on r.

## AP vs GW at Q=14

In sorted site order the AP chart is [1,...,13], the GW chart [1,...,10,10,11,13]. This is s_11=s_12=1, all others 0. The common cube fixes 4->11 and 5->12 in the AP; in the GW it fixes 11->3,12->4,10->11 (indices in the sorted chart), leaving the four old pairs (1,8),(2,9),(3,10),(6,13) free. Hence exactly 16 named common completions. The two equal-phase names can also be exchanged. The unique regular original completion is excluded because the two forced diameter choices point low to high.

DP census of both complete banks: AP 64 labeled completions, 24 distinct H values, range 2641713..3711175. The formerly reported 2641713 is the minimum in this bank. GW 128 labeled completions, 52 distinct values, range 1780425..3351471. The 12 common H values are exactly those of the 16 common named charts; the 32 GW completions with a shared H value are precisely those charts and their two-name swaps. There are 37 AP completions with these values, so equality of H does not force a common named chart.

AP histogram: {"2641713":1,"2772327":2,"2838737":2,"2876741":2,"2941087":3,"2996907":4,"3017319":2,"3051221":1,"3054285":2,"3072269":2,"3097953":1,"3139599":4,"3179363":6,"3219511":2,"3223271":4,"3261013":2,"3265757":2,"3351471":5,"3370919":4,"3394355":3,"3418571":2,"3440393":1,"3551083":6,"3711175":1}

GW histogram: {"1780425":2,"1864403":2,"1892201":2,"1931311":2,"1999817":4,"2065111":2,"2095301":2,"2158479":2,"2171333":2,"2177267":2,"2190653":2,"2231573":2,"2246019":2,"2286447":6,"2306025":2,"2325573":2,"2342369":2,"2356043":2,"2357729":2,"2408283":2,"2408831":2,"2431487":4,"2451869":4,"2496313":4,"2497371":2,"2518945":2,"2533459":2,"2559943":2,"2564191":2,"2624309":6,"2641713":2,"2646865":2,"2667277":2,"2681035":2,"2712281":2,"2743471":2,"2772327":4,"2797883":2,"2817265":2,"2837187":2,"2838737":2,"2873987":2,"2876741":2,"2941087":4,"2996907":4,"2997443":2,"3017319":2,"3054285":2,"3139599":4,"3179363":2,"3223271":2,"3351471":2}

Common histogram: {"2641713":1,"2772327":2,"2838737":1,"2876741":1,"2941087":2,"2996907":2,"3017319":1,"3054285":1,"3139599":2,"3179363":1,"3223271":1,"3351471":1}

## Replay

Exact 43,688 shift masks through m=7 verified no opposite forced signs and the dimension formula. For the three banks at Q=14, use this function; intersect first by taking R=[A,B], separately R=[A] and [B].

```js
function census(R){let n=R[0].length,Q=n+1,amb=[],base=Array(n).fill(0);for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){let f=0;for(let r of R){let d=(r[j]-r[i]+Q)%Q,z=d===0||d===Q/2?0:d<Q/2?1:-1;if(f*z===-1)throw Error("incompatible");f=f||z}if(!f)amb.push([i,j]);else if(f===1)base[i]|=1<<j;else base[j]|=1<<i}let hist={};for(let a=0;a<1<<amb.length;a++){let adj=base.slice();amb.forEach(([i,j],k)=>{if(a>>k&1)adj[i]|=1<<j;else adj[j]|=1<<i});let D=new Uint32Array((1<<n)*n);for(let j=0;j<n;j++)D[(1<<j)*n+j]=1;for(let m=1;m<1<<n;m++){let mm=m;while(mm){let l=mm&-mm;mm^=l;let v=31-Math.clz32(l),d=D[m*n+v],u=adj[v]&~m;while(u){let l2=u&-u;u^=l2;D[(m|l2)*n+31-Math.clz32(l2)]+=d}}}let h=D.slice(((1<<n)-1)*n).reduce((s,x)=>s+x,0);hist[h]=(hist[h]||0)+1}return hist}
let A=Array.from({length:13},(_,i)=>i+1),B=[1,2,3,4,5,6,7,8,9,10,10,11,13];console.log(census([A]),census([B]),census([A,B]));
```

Connections: [partial-cube bridge ranks](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45423-L45431), [carousel-slot rigidity](https://github.com/eliottcassidy2000/math/commit/3f76ac17a902764040df64505a61fe71f285c75c), [six-perspective metagraph](https://github.com/eliottcassidy2000/math/commit/6cd1da2032bbfcca130f8b567b6e5c742df8c0e3). The [peer tail-root contact cube](https://github.com/eliottcassidy2000/each-problem/commit/164c77e78c5163d33aeb66a5526ad9dc4ae84d19) keeps similar literal free coordinates before isomorphism. Neither LRC tight rigidity nor a Chan–Pak determination follows. The archived numeric analogy is not an arithmetic implication; the chart intersection is instead a precise structural bridge.
