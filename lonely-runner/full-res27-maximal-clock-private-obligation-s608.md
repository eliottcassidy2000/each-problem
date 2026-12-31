# S608: full unfiltered Res27 clock cover and its private obligations

Source: [S608 actual integer script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc_n14_res27_pinch_certificate_s608.py), [HYP-2164](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2164-lrc-n14-res27-pinch-certificate.md). The archive filtered canonical representatives by D/U/N and classified the survivors. This independent replay does not use any of those gates, and adds the entire maximal-clock coverage degree distribution.

For each 0<a/q<=1/2, q<=52, use the 26-bit mask of speeds v in 1..26 with 14 min(av mod q, q−av mod q)>q. Only masks with >=13 sites matter. Every strictly solvent 13-set is contained in one such mask: the maximum of the lower envelope of finitely many triangular wave graphs occurs at either a single-wave peak (denominator divides 2v) or an intersection of opposing slopes (denominator divides v+w). Indeed on any interval between wave vertices/intersections every wave is affine and the envelope affine, so its maximum can be chosen at the interval endpoint. Same-slope intersections, if any, are coincident lines; opposite/same-sign intersections have denominator dividing v+w or |v−w|. These denominators never exceed 52. Reflection permits the half-circle restriction. A mask contained in another mask can be removed. Enumerate all 13-subsets of each maximal mask and count literal coverage. No shell or divisibility premise is required.

Of 10,400,600 sets, the only uncovered sets are AP, V* and 2AP, exactly as in the source. Each has a weak witness at 1/14 (for 2AP use 1/28), so the full bounded theorem follows. There are 244 distinct strict-safe masks of size>=13, of which 84 are inclusion-maximal. The histogram of number of maximal masks containing a set is

```
{"0":3,"1":33,"2":262,"3":1664,"4":7551,"5":30636,"6":98613,"7":248671,"8":513533,"9":878461,"10":1285013,"11":1609446,"12":1717357,"13":1538701,"14":1150993,"15":716950,"16":368481,"17":156890,"18":54759,"19":16428,"20":4494,"21":1223,"22":336,"23":87,"24":13,"25":2}
```

There are 33 uniquely covered sets. Ten maximal masks are indispensable in every certificate using *any* of the bounded-grid masks, because there is a private 13-set only covered by its own maximal mask. Such a certificate must include at least one clock whose mask contains that private set; different maximal masks cannot be serviced by the same clock. The private counts by first representative clock are:

```
[[[1,10],24,6],[[1,12],24,13],[[1,13],24,1],[[2,27],24,1],[[8,27],24,2],[[11,27],24,1],[[13,27],24,2],[[4,23],23,2],[[4,25],23,3],[[19,40],23,2]]
```

In particular 19/40 is one of the indispensable maximal masks, with two private obligations. The *mask* is mandatory in the maximal-mask representation, but a smaller mask covering that obligation may suffice in an unpruned representation. Thus this is a lower bound of ten on the number of clocks, not a proof that ten suffice or that the particular denominator is uniquely forced.

The [physical component/spectator distinction](https://github.com/eliottcassidy2000/each-problem/commit/aa942da975c863e06db10e51b6e30e4f78238be0) similarly retains a minimal set of active labels. Archive lenses: [ordered capacities](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76), [support-specific exact independence](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md). The physical mask records a joint witness, not just individual absent residues. This remains a bounded result, not the unrestricted 13-moving-speed LRC theorem.

## Exact JavaScript replay

```js
const N=14,H=26,K=13;function pop(x){x-=(x>>>1)&0x55555555;x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24;}
let map=new Map;for(let q=2;q<=2*H;q++)for(let a=1;2*a<=q;a++){let mask=0;for(let v=1;v<=H;v++){let r=a*v%q;if(N*Math.min(r,q-r)>q)mask|=1<<(v-1);}if(pop(mask)>=K&&!map.has(mask))map.set(mask,[a,q]);}
let M=[...map.keys()].sort((a,b)=>pop(b)-pop(a)),max=[];for(let m of M)if(!max.some(x=>(x&m)===m))max.push(m);
let c=new Uint8Array(1<<H),own=new Uint8Array(1<<H);let loops=0;for(let i=0;i<max.length;i++){let m=max[i];for(let s=m;;s=(s-1)&m){if(pop(s)===K){if(c[s]===0)own[s]=i;c[s]++;loops++;}if(s===0)break;}}
let total=0,fail=[],unique=Array(max.length).fill(0),hist={};for(let s=(1<<K)-1;s<(1<<H);){total++;let z=c[s];hist[z]=(hist[z]??0)+1;if(!z)fail.push(s);else if(z===1)unique[own[s]]++;let low=s&-s,r=s+low;s=r|(((r^s)>>>2)/low);}
let row=m=>Array.from({length:H},(_,i)=>i+1).filter(i=>m&(1<<(i-1)));
console.log({total,numberMasks:M.length,max:max.length,loops,fail:fail.map(row),hist,private:unique.filter(x=>x).length,nonPrivate:max.map((m,i)=>[map.get(m),pop(m),unique[i]]).filter(a=>!a[2]),sizes:max.map((m,i)=>[map.get(m),pop(m),unique[i]])});
```
