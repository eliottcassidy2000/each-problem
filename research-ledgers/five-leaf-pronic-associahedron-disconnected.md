# Five leaves already disconnect the legal pronic associahedron

This answers the five-leaf continuation of the [four-leaf connectivity theorem](https://github.com/eliottcassidy2000/each-problem/commit/e23adf91b2a65e227675d3490f554d5937307e74). Use (R_a=(a+1)/a) with positive integer index. Choose the ordered five leaves
```
(49, 195, 168, 26, 27).
```
Their total product is 10/9. A tree is legal precisely when every internal interval has a superparticular product, since the merge is ordinary rational multiplication restricted to the allowed ratios. Here are all nine proper nonsingleton intervals, indexed by zero-based half-open endpoints:
```
02: 40/39   13: 91/90   24: 117/112   35: 14/13
03: 65/63   14: 21/20   25: 13/12
04: 15/14   15: 49/45
```
Exactly the intervals 24, 03, and 15 are illegal. Thus splits after the first and third leaves fail immediately. The root split after the second leaf forces the third leaf against the last pair (24 is illegal). The root split after the fourth leaf forces the first leaf against the middle triple (03 is illegal), and that middle triple can only use the pair 13 (24 is illegal). There are exactly two legal trees:
```
((01)(2(34)))       ((0((12)3))4)
```
A rotation changes just one proper internal interval, whereas these trees share none. So the induced legal graph has two isolated vertices, and five is the first possible number of leaves for disconnection (four is covered by the cited theorem).

## Boolean pattern replay

Order the nine interval tests as 35, 25, 15, 24, 13, 14, 02, 03, 04 (bit zero first). The following tiny finite envelope runs over all Boolean profiles, without assuming they come from a rational product. The four disconnected profiles each have exactly two isolated trees. Witnesses for three of them are available:
- 237: (0((1(23))4)) and (((01)2)(34)); no arithmetic realization asserted here.
- 349: (0((12)(34))) and (((01)(23))4); ordered indices (20, 39, 350, 324, 65) with total R_10.
- 371: ((01)(2(34))) and ((0((12)3))4); ordered indices (49, 195, 168, 26, 27) with total R_9.
- 414: (0(1((23)4))) and (((0(12))3)4); ordered indices (56, 114, 4255, 1368, 296) with total R_32.

```js
const iv=["35","25","15","24","13","14","02","03","04"];
function trees(a,b){
 if(a+1===b)return [0];
 let out=[];
 for(let c=a+1;c<b;c++)for(let u of trees(a,c))for(let v of trees(c,b))
   out.push(u|v|(a===0&&b===5?0:1<<iv.indexOf(`${a}${b}`)));
 return out;
}
const masks=trees(0,5), pop=n=>n.toString(2).replaceAll("0","").length;
const bad=[];
for(let p=0;p<512;p++){
 const legal=masks.filter(m=>(m&p)===m);
 if(legal.length<2)continue;
 const seen=new Set([legal[0]]);
 for(const m of seen)for(const r of legal)if(pop(m&r)===2)seen.add(r);
 if(seen.size!==legal.length)bad.push(p);
}
if(bad.join(",")!=="237,349,371,414")throw Error(String(bad));
```

This is a failure of restricted rotation connectivity despite a well-defined associative value. It is not a failure of the ambient Mac Lane pentagon identity.
