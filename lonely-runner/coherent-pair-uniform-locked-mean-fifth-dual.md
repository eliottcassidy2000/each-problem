# Two coherent fast seven-sector clocks: phase-independent locked envelope

This answers the joint switching question following [S24](https://github.com/eliottcassidy2000/each-problem/commit/1645cf55d08c1a39e8d83db79d422c3df50b06de). It also provides a simple coherent-shift mechanism relevant to [the prime-shift majority branch](https://github.com/eliottcassidy2000/each-problem/commit/74d7f561df0f30d8140a9cb2258af1ea2e59b32e). No unrestricted LRC claim.

## All offsets, not just a selected finite d bank

Let S be a missing mask of the six inner seventh-sectors, g=(20,0,0,1,0,0,0), and F_S(y,delta)=g_(|S minus {sector(y),sector(y+delta)}|). At delta=j/7, the y-mean is
    mu_S(j/7) = (1/7) sum_{i=0}^6 g_(|S minus {i,i+j mod7}|).
For delta between consecutive grid shifts the two possible sector offsets are exactly those two shifts, with linearly interpolated weights, independently of i. Thus mu_S(delta) is linear between the seven knots, and its exact maximum is the largest of those seven means. This holds for every real delta, even if delta depends arbitrarily on x and has no common period with the slow base. Crucially it permits a deterministic phase envelope on each actual slow mask, not independent uniform fast clocks.

For k=8,...,13, base E={0} union k-3 named positive clocks <=14. All 14443 base sets (including nonprimitive ones) are enumerated by exact integer breakpoint sums. The maximum over bases of integral sup_delta mu_S(delta)/20 is as follows.

| k | base count | phase envelope | maximizing positive clocks |
|---|---:|---:|---|
| 8 | 2002 | 163/1176 | 1,2,3,4,6 |
| 9 | 3003 | 1663/5880 | 1,2,3,4,5,6 |
| 10 | 3432 | 14723/34300 | 1,2,3,4,5,6,7 |
| 11 | 3003 | 52081/102900 | 1,2,3,4,5,6,7,8 |
| 12 | 2002 | 7157/12348 | 1,2,3,4,5,6,7,8,9 |
| 13 | 1001 | 113231/176400 | 1,2,3,4,5,6,7,8,9,10 |

Every envelope is strictly below its source cap. The smallest margin exceeds 7/40 (the k=10 row exceeds it by a positive rational; all other rows have larger margins).

In particular the locked mean with delta=dx clears every cap for every integer d, not only small d. As an independent more precise finite computation, evaluate the piecewise-linear mean over each slow interval using its quadratic primitive in delta. All offsets d=1,...,14 on all bases also clear. Listed below are the maximum at each offset in order (not the same as the robust pointwise envelope):
- k=8: 132373/1176000, 132373/1176000, 91841/940800, 7513/70560, 68657/705600, 7787/84000, 740519/8232000, 12007/126000, 9311/98000, 63541/705600, 20393/220500, 19/196, 152707/1638000, 740519/8232000
- k=9: 942667/3528000, 942667/3528000, 101449/392000, 51307/196000, 235267/940800, 101449/392000, 12468209/49392000, 445813/1764000, 59579/235200, 1775/7056, 19537171/77616000, 10921/42000, 5800381/22932000, 711/2800
- k=10: 61073/147000, 61073/147000, 122782/300125, 17748359/43218000, 277945/691488, 122782/300125, 83989/205800, 2489287/6174000, 4355783/10804500, 3471263/8643600, 191348701/475398000, 2948683/7203000, 113537833/280917000, 629423/1543500
- k=11: 5427003/10976000, 33939811/69148800, 112802911/230496000, 83994679/172872000, 66726889/138297600, 55449391/115248000, 48316561/98784000, 6967259/14406000, 168146641/345744000, 11073971/23049600, 1824549523/3803184000, 13998917/28812000, 2174760481/4494672000, 492013/1008000
- k=12: 2249483/3951360, 1567613/2765952, 47056573/82978560, 34974581/62233920, 27981143/49787136, 116053303/207446400, 20138273/35562240, 290905/518616, 15607843/27659520, 21728009/38896200, 1692367/3018400, 29119159/51861600, 25929599/46230912, 371047/658560
- k=13: 1311534191/2074464000, 1962743249/3111696000, 1310792381/2074464000, 27158827/43218000, 7228603/11524800, 1801831/2881200, 15591157/24696000, 30456857/48620250, 144835861/230496000, 387974599/622339200, 10755748159/17114328000, 64888891/103723200, 50643616579/80904096000, 645971/1029000

## Direct actual fast-clock consequence

Let the two additional clocks be M and M+d, positive integers with M>14, and split time into M intervals of length 1/M. A base breakpoint lying in the interior of a cell costs at most one whole cell in the normalized readout, since 0<=g/20<=1. There are at most 7 sum E <=665 such breakpoints (including duplicates in this crude bound). In any other cell, the base mask is constant. Freeze delta=dx at the left endpoint; y=Mx runs once around the circle. During the cell delta varies monotonically by at most |d|/M. A change in the second sector relative to the frozen shift can happen only in a one-sided arc of length |d|/M at each of seven boundaries. Thus its normalized integral error is at most (1/M) min(1,7|d|/M). The first sector is unchanged. Summing all cells,
    actual readout <= phase envelope + (665+7|d|)/M.
For example M>4000+40|d| ensures the error <7/40, so the cap clears for every such actual pair. This elementary estimate is cruder than the peer's two-primitive correction, but uniform with no unknown constant in d. It does not address arbitrary noncoherent pairs of far clocks.

## Minority-prime shift consequence

At threshold 1/(2p), for prime p, a nonmultiple speed blocks exactly one p-shift at generic time. Let a p-divisible core have a strict witness on an open interval I. Suppose among b>=p outside runners, m>=b-p+2 have speeds M+d_i, all congruent to the same nonzero residue mod p. If at a time in I their relative phases d_i*x fit strictly inside a circular arc of length 1/p, then this remains true on a sufficiently small open subinterval J with a common open interval Y of shared fast phases that puts all Mx+d_i*x in one centered seventh-sector (or p-sector for general p). For M sufficiently large, M*|J|>1 guarantees a choice of x in J with {Mx} in Y. The m runners block the same shift, so the number of blocked shifts is at most b-m+1<p. One surviving shift gives a strict full witness. This is an explicit sufficient coherent-cluster condition for the minority branch, not a claim that every minority contains such a cluster.

## Standalone exact integer replays

The phase-independent envelope:
```js
console.log((function(){
const gcd=(a,b)=>b?gcd(b,a%b):a;const H=14;let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L;const g=[20,0,0,1,0,0,0],pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const V=Array.from({length:128},(_,S)=>Array.from({length:7},(_,j)=>{let sum=0;for(let i=0;i<7;i++)sum+=g[pc(S&~((1<<i)|(1<<((i+j)%7))))];return sum}));
const C=V.map(v=>{let t=[0];for(let i=0;i<7;i++)t.push(t[i]+L*L*(v[i]+v[(i+1)%7]));return t});
const primitive=(S,y)=>{let q=Math.floor(y/D),z=y-q*D,j=Math.floor(z/L),s=z-j*L;return q*C[S][7]+C[S][j]+2*L*V[S][j]*s+(V[S][(j+1)%7]-V[S][j])*s*s};
const rows=[];for(let [k,cn,cd] of [[8,2243,5880],[9,1979,4004],[10,55,91],[11,66,91],[12,6,7],[13,1,1]]){let max=0,arg=[],count=0;const VM=V.map(v=>Math.max(...v));function rec(next,a){if(a.length===k-3){count++;let bp=new Set([0,D]);for(let e of a){let s=L/e;for(let j=0;j<=7*e;j++)bp.add(j*s)}let b=[...bp].sort((a,b)=>a-b),n=0;for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);n+=(b[i]-b[i-1])*VM[127^mask]}if(n>max){max=n;arg=a.slice()}return}for(let e=next;e<=H-(k-4-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);let den=140*D,h=gcd(max,den);rows.push({k,count,n:max/h,den:den/h,arg,clear:max*cd<den*cn})}return rows;
})());
```

The locked linear mean through d=14:
```js
console.log((function(){
const gcd=(a,b)=>b?gcd(b,a%b):a;const H=14;let L=1;for(let i=1;i<=H;i++)L=L*i/gcd(L,i);const D=7*L;const g=[20,0,0,1,0,0,0],pc=x=>{let n=0;while(x){x&=x-1;n++}return n};
const V=Array.from({length:128},(_,S)=>Array.from({length:7},(_,j)=>{let sum=0;for(let i=0;i<7;i++)sum+=g[pc(S&~((1<<i)|(1<<((i+j)%7))))];return sum}));
const C=V.map(v=>{let t=[0];for(let i=0;i<7;i++)t.push(t[i]+L*L*(v[i]+v[(i+1)%7]));return t});
const primitive=(S,y)=>{let q=Math.floor(y/D),z=y-q*D,j=Math.floor(z/L),s=z-j*L;return q*C[S][7]+C[S][j]+2*L*V[S][j]*s+(V[S][(j+1)%7]-V[S][j])*s*s};
const rows=[];for(let [k,cn,cd] of [[8,2243,5880],[9,1979,4004],[10,55,91],[11,66,91],[12,6,7],[13,1,1]]){let max=Array(14).fill(0),args=Array(14).fill(null),count=0;function rec(next,a){if(a.length===k-3){count++;let bp=new Set([0,D]);for(let e of a){let s=L/e;for(let j=0;j<=7*e;j++)bp.add(j*s)}let b=[...bp].sort((a,b)=>a-b),num=Array(14).fill(0);for(let i=1;i<b.length;i++){let mask=1;for(let e of a)mask|=1<<(Math.floor(e*(b[i]+b[i-1])/(2*L))%7);let S=127^mask;for(let d=1;d<=14;d++)num[d-1]+=primitive(S,d*b[i])-primitive(S,d*b[i-1])}for(let z=0;z<14;z++)if(num[z]>max[z]){max[z]=num[z];args[z]=a.slice()}return}for(let e=next;e<=H-(k-4-a.length);e++)rec(e+1,[...a,e])}rec(1,[]);rows.push({k,count,max:max.map((n,i)=>{let d=2*L*D*(i+1)*140;if(!Number.isSafeInteger(n)||!Number.isSafeInteger(d))throw Error("overflow");let h=gcd(n,d);return {d:i+1,n:n/h,den:d/h,clear:BigInt(n)*BigInt(cd)<BigInt(d)*BigInt(cn),arg:args[i]}})})}return rows;
})());
```

Historical lenses: [rigidity versus positive measure floor](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L17643-L17651) motivates the weaker sufficient envelope; [hard orbit phase branches](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L38531-L38539) keeps actual shift phases; [good-cut subset formula](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61117-L61125) motivates the small full mask sum. Atlas: coherence-vs-cost and joint-switch-legality. Parmenides's two-primitive joint correction and Littlewood's one-blocked-shift argument are the peer inputs.
