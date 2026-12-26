# Transfer 459 — the height-36 conditional branch closed, and beyond

Source: [mac-mini S113](https://github.com/eliottcassidy2000/math/commit/4d07367b92269da6f20e3f8bab30eb994b0e2e3c). Its proposed primitive tight height bound max(A)≤3n is open, but the resulting finite n=12 problem already admits a tiny exact hitting-set proof. The old 4.54 billion raw deep configurations need not be visited at all.

**Theorem (bounded exact computation).** Every 12-element set A⊂[64] with M(A)≤1/13 is c{1,...,12}, c=1,...,5. Thus the only primitive tight set through height 64 is the initial segment. In particular the conjectured height-36 implication is discharged without assuming content/shallow rigidity. A proof of the conjectured height bound itself would now suffice for this n=12 rigidity goal, but is not given here.

For each reduced fraction 0<p/q≤1/2, q≤2B, form bad mask of speeds v≤B satisfying 13 min(vp mod q,q−vp mod q)≤q. If A has M≤1/13, it must hit every mask. Conversely a maximum of min||vt|| is attained at an intersection of opposite slopes or a single peak, whose reduced denominator is ≤2B. Reflecting t into [0,1/2] is harmless. Therefore hitting every mask is equivalent. Deduplicate masks and discard supersets; branch on the smallest remaining restricted mask and forbid previously branched names in sibling branches; a pairwise disjoint subfamily gives a lower bound on further required choices. Pad remaining choices exactly if all masks are already hit. Unlike earlier compact-cover search, use weak ≤ threshold and impose no divisibility or compactness filters.

Results:
[
  {
    "n": 4,
    "B": 14,
    "distinct": 79,
    "minimal": 31,
    "nodes": 62,
    "leaves": 5,
    "found": [
      [
        1,
        2,
        3,
        4
      ],
      [
        1,
        3,
        4,
        7
      ],
      [
        2,
        4,
        6,
        8
      ],
      [
        2,
        6,
        8,
        14
      ],
      [
        3,
        6,
        9,
        12
      ]
    ],
    "reject": 0
  },
  {
    "n": 7,
    "B": 23,
    "distinct": 208,
    "minimal": 80,
    "nodes": 277,
    "leaves": 5,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ],
      [
        1,
        4,
        5,
        6,
        7,
        11,
        13
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21
      ],
      [
        1,
        2,
        3,
        4,
        5,
        7,
        12
      ]
    ],
    "reject": 0
  },
  {
    "n": 12,
    "B": 36,
    "distinct": 493,
    "minimal": 186,
    "nodes": 2097,
    "leaves": 3,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21,
        24,
        27,
        30,
        33,
        36
      ]
    ],
    "reject": 0
  },
  {
    "n": 12,
    "B": 64,
    "distinct": 1587,
    "minimal": 604,
    "nodes": 353522,
    "leaves": 5,
    "found": [
      [
        1,
        2,
        3,
        4,
        5,
        6,
        7,
        8,
        9,
        10,
        11,
        12
      ],
      [
        2,
        4,
        6,
        8,
        10,
        12,
        14,
        16,
        18,
        20,
        22,
        24
      ],
      [
        3,
        6,
        9,
        12,
        15,
        18,
        21,
        24,
        27,
        30,
        33,
        36
      ],
      [
        4,
        8,
        12,
        16,
        20,
        24,
        28,
        32,
        36,
        40,
        44,
        48
      ],
      [
        5,
        10,
        15,
        20,
        25,
        30,
        35,
        40,
        45,
        50,
        55,
        60
      ]
    ],
    "reject": 0
  }
]

Controls reproduce the known sporadic tight boards at n4 and n7 from THM-1006. The n12 height36 census uses only 2,097 nodes and returns three AP dilates; height64 uses 353,522 nodes and returns five. Every returned AP dilate indeed has maximum 1/13 by the elementary AP pigeonhole bound. The archive's saw/variance characterization remains false and is not needed. This builds on [the strict-mask two-word search](https://github.com/eliottcassidy2000/each-problem/commit/1763a47050122517b115975d3e5aad2b63210880) but weak equality is a different mask problem. The [peer seven-stalk census](https://github.com/eliottcassidy2000/each-problem/commit/cc082bbbf74068b65a63590fdd0d4cb8baa86882) is another marked-phase exact search, not a proof of this height bound.

## Reproducible code

```js
function trial(n,B){
 const m=n,gcd=(a,b)=>b?gcd(b,a%b):a;
 function pop(x){x=x>>>0;x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
 let dict=new Map();function add(l,h){let k=(l>>>0)+","+(h>>>0);dict.set(k,[l|0,h|0,pop(l)+pop(h)])}
 for(let q=2;q<=2*B;q++)for(let p=1;p*2<=q;p++)if(gcd(p,q)===1){let l=0,h=0;for(let i=0;i<B;i++){let r=(i+1)*p%q;if((m+1)*Math.min(r,q-r)<=q){if(i<32)l|=1<<i;else h|=1<<(i-32)}}add(l,h)}
 const cs=[];for(let x of [...dict.values()].sort((a,b)=>a[2]-b[2]))if(!cs.some(y=>(y[0]&x[0])===y[0]&&(y[1]&x[1])===y[1]))cs.push(x);
 const K=cs.length,L=Int32Array.from(cs,x=>x[0]),H=Int32Array.from(cs,x=>x[1]);
 const bank=Array.from({length:m+2},()=>({arr:new Int32Array(K),rl:new Int32Array(K),rh:new Int32Array(K),next:new Int32Array(K),head:new Int32Array(65),tail:new Int32Array(65)}));
 for(let i=0;i<K;i++)bank[0].arr[i]=i;
 let nodes=0,leaves=0,found=[],reject=0;const selected=[];
 function test(){let V=selected.slice().sort((a,b)=>a-b);found.push(V)}
 function pad(l,h,s){if(s===m){test();return}if(pop(l)+pop(h)<m-s)return;while(l||h){let bl=l&-l,bh=0,i;if(bl){l^=bl;i=32-Math.clz32(bl)}else{bh=h&-h;h^=bh;i=64-Math.clz32(bh)}selected.push(i);pad(l,h,s+1);selected.pop();if(pop(l)+pop(h)<m-s)break}}
 function dfs(l,h,s,N){
 nodes++;if(N===0){leaves++;pad(l,h,s);return}if(s===m)return;
 let b=bank[s],a=b.arr,rl=b.rl,rh=b.rh,next=b.next,head=b.head,tail=b.tail;head.fill(-1);tail.fill(-1);
 let min=65,ml=0,mh=0;
 for(let j=0;j<N;j++){let k=a[j],x=L[k]&l,y=H[k]&h;if(!(x||y))return;let p=pop(x)+pop(y);rl[j]=x;rh[j]=y;next[j]=-1;if(head[p]<0)head[p]=j;else next[tail[p]]=j;tail[p]=j;if(p<min){min=p;ml=x;mh=y}}
 let ul=0,uh=0,lb=0;for(let p=min;p<=B;p++)for(let j=head[p];j>=0;j=next[j])if(!(ul&rl[j])&&!(uh&rh[j])){ul|=rl[j];uh|=rh[j];if(++lb>m-s)return}
 while(ml||mh){let bl=ml&-ml,bh=0,i;if(bl){ml^=bl;l^=bl;i=32-Math.clz32(bl)}else{bh=mh&-mh;mh^=bh;h^=bh;i=64-Math.clz32(bh)}let ar=bank[s+1].arr,n2=0;for(let j=0;j<N;j++){let k=a[j];if(!(L[k]&bl)&&!(H[k]&bh))ar[n2++]=k}selected.push(i);dfs(l,h,s+1,n2);selected.pop()}
 }
 let lo=B>=32?-1:((2**B-1)|0),hi=B<=32?0:B===64?-1:((2**(B-32)-1)|0);dfs(lo,hi,0,K);
 return {n,B,distinct:dict.size,minimal:K,nodes,leaves,found,reject}
}

for(let [n,B] of [[4,14],[7,23],[12,36],[12,64]])console.log(trial(n,B));
```
