# Gilbreath actual prime panel: noninteracting transient erasure certificates

Source: [earlier pinned-run first-difference decoder](https://github.com/eliottcassidy2000/each-problem/commit/f9a52224f7c36fbc4cb6a59eebbabd98bac83d7c), actual 8,192 half-gaps, same least dyadic buckets/parities and global cap 36. The earlier decoder reconstructs the entire first difference row, which is stronger than the leading predicate. Instead make some source coordinates unobserved and prove that every allowed value is erased before the binary reset. This produces an offline certificate of the actual leading-one panel; it is NOT an online total-bit compression theorem (the marked erasure list is advice), nor a uniform prime theorem.

## Noninteracting erasure lemma

Let x_i be a finite integer tape, define absolute-difference rows Δ^r. Fix a candidate baseline tape b; at marked indices i, allow a finite set S_i of values including b_i. Suppose for every individual replacement at i:
1. Its difference rows coincide globally with the baseline by row r_i.
2. Every changed leading cell before that time is in {0,1}.

If every pair of marked indices i,j satisfies |i−j|>min(r_i,r_j), then all independent replacements can be made simultaneously: each affected cell through time r has at most one live source perturbation. Proof by induction. A perturbation from i can only affect row r at positions [i−r,i] intersected with the physical row. Two distinct perturbations could interact in one update only when r≥|i−j| and both were still live at the previous row, which would imply r≤min(r_i,r_j). The strict separation rules that out. At erasure time the local patch equals baseline and is never needed again. Thus the combined triangle is the baseline plus disjoint live patches, without assuming linearity of absolute differences. If the baseline leading column is binary through R and every r_i≤R, its entire row R is binary iff the same holds for every simultaneous assignment. Binary row R makes all later rows binary by XOR.

On genuine prime gaps after 3, the half-gap triangle supplies the even part of the original difference triangle; if its leading column is binary, the original first odd entry 1 stays 1 by |1−2h|=1 for h∈{0,1}. This covers the finite 8,192-half-gap panel, not all primes.

## Actual certificate

Using the earlier bucket/parity sets, we tested every one-coordinate alternative to the actual tape (7,159 alternatives). Among nonsingleton coordinates, 3,738 were eligible for erasure by row64; five failed. Greedy cost-first selection (larger number of source bits first, then shorter erasure time, then smaller index), retaining only pairwise separated marks, gives 624 coordinates whose exact values need not be read. Their bucket indices would otherwise cost 1,085 bits, leaving 4,224 source-value bits out of the original 5,309. Alternate time-first gave 738 marks saving 882 bits. The 4,224 is not claimed as a lower online query cost because the erasure list itself is additional information.

Crucially the certificate can be checked **without knowing any omitted actual values**: set every marked source coordinate to its minimum allowed bucket value, reconstruct the baseline from only the unmarked values, and run the same local tests for each marked alternative. All 1,714 alternate-value tests at these 624 sites pass within the supplied erasure horizons, all baseline wall rows through64 are binary, and row64 is entirely binary. Thus all simultaneously permitted tapes (not just the real one) satisfy the finite wall predicate. The actual prime-derived bucket/parity and retained values remain explicit premises.

### Marked zero-based site:erasure-time register
```
32:5 40:4 51:8 64:9 78:7 97:18 113:9 123:12 136:5 152:22 155:2 166:8 175:8 187:19 201:13 215:44 230:9 238:4 248:8 257:16 277:1 291:14 304:6 325:18 340:11 358:6 373:18 380:5 395:4 400:6 414:18 435:7 444:11 460:22 478:8 489:13 495:4 501:11 508:6 520:21 534:4 547:11 560:9 571:12 580:8 595:12 621:15 633:10 648:14 652:3 675:20 688:2 695:9 706:22 736:16 755:23 775:8 788:8 796:4 809:20 824:8 840:12 853:12 867:14 888:34 902:3 907:11 915:4 926:31 936:9 947:10 956:8 966:13 979:3 985:26 1004:9 1011:6 1026:17 1043:11 1057:54 1070:8 1091:17 1097:4 1114:24 1128:13 1137:6 1149:10 1161:8 1175:2 1181:44 1193:7 1201:16 1216:5 1227:46 1250:11 1270:16 1281:4 1286:11 1302:16 1323:10 1334:12 1353:10 1363:3 1368:24 1407:50 1425:11 1438:16 1455:42 1461:4 1473:10 1481:4 1493:7 1503:6 1512:10 1519:5 1530:50 1549:18 1568:15 1583:14 1596:5 1599:2 1601:1 1611:12 1634:13 1648:11 1661:54 1673:11 1694:21 1697:1 1715:10 1717:1 1732:6 1744:17 1755:10 1764:4 1769:2 1773:19 1782:7 1790:16 1799:1 1809:1 1816:13 1819:1 1845:40 1856:9 1885:21 1898:12 1912:19 1927:11 1938:6 1948:14 1959:10 1973:10 1984:24 2000:8 2016:13 2030:22 2041:10 2055:19 2079:19 2092:8 2104:12 2115:7 2123:10 2132:1 2135:6 2156:10 2167:39 2180:8 2203:8 2223:38 2236:6 2248:12 2255:2 2260:5 2268:14 2283:6 2308:38 2319:10 2327:3 2340:15 2356:9 2368:13 2385:14 2404:31 2427:15 2441:5 2448:5 2455:10 2464:5 2473:8 2488:13 2506:11 2522:35 2534:7 2548:25 2556:5 2568:6 2575:2 2578:13 2590:7 2605:10 2608:2 2615:8 2635:21 2644:7 2661:11 2668:6 2673:2 2687:10 2698:36 2706:7 2722:16 2734:10 2747:8 2760:10 2786:50 2812:21 2819:4 2824:6 2830:5 2836:16 2849:9 2864:14 2879:9 2891:18 2899:4 2910:8 2920:12 2935:12 2945:9 2956:14 2963:6 2974:38 2991:6 3002:8 3015:19 3030:8 3040:22 3054:11 3062:4 3067:8 3085:44 3095:7 3112:8 3132:12 3148:8 3160:16 3175:1 3178:12 3199:19 3219:26 3227:1 3243:10 3267:11 3279:11 3293:4 3300:46 3307:6 3315:12 3330:10 3343:4 3348:18 3371:21 3397:8 3412:11 3425:52 3430:4 3445:12 3481:20 3503:36 3523:19 3536:4 3542:16 3560:20 3573:8 3585:19 3609:14 3626:9 3642:32 3647:2 3660:11 3673:10 3680:4 3690:40 3713:10 3730:28 3744:4 3750:11 3764:2 3775:15 3791:26 3815:9 3826:23 3838:11 3842:3 3844:1 3859:43 3876:8 3892:13 3906:4 3911:6 3931:13 3940:8 3957:11 3972:2 3979:7 3983:3 3993:25 4016:13 4031:16 4050:18 4066:13 4087:10 4100:12 4133:44 4140:6 4147:13 4162:15 4181:18 4194:11 4206:12 4229:17 4245:8 4262:52 4277:7 4289:9 4301:10 4317:4 4322:32 4335:5 4344:11 4360:11 4373:16 4387:8 4401:10 4415:15 4426:2 4433:36 4452:13 4464:3 4469:6 4481:53 4493:11 4504:8 4511:4 4520:32 4525:4 4540:7 4562:42 4574:7 4584:5 4596:11 4610:23 4633:12 4646:13 4654:7 4663:8 4675:33 4694:18 4700:4 4706:2 4716:14 4726:7 4741:38 4765:12 4778:9 4788:15 4802:4 4814:10 4825:16 4847:19 4866:13 4868:1 4882:12 4900:24 4906:5 4913:12 4927:4 4932:7 4944:42 4952:7 4964:3 4973:13 4981:5 4995:16 5015:4 5028:34 5049:11 5059:5 5065:19 5076:5 5091:38 5102:2 5108:14 5116:4 5131:20 5142:4 5151:13 5176:44 5193:7 5202:11 5214:12 5227:38 5244:11 5263:4 5272:24 5284:6 5293:15 5317:12 5336:16 5353:26 5363:6 5373:8 5382:6 5398:14 5408:8 5419:21 5424:4 5434:8 5446:10 5459:11 5474:6 5482:11 5499:6 5516:20 5525:8 5539:16 5554:11 5567:16 5584:9 5601:18 5623:13 5631:4 5637:12 5655:17 5679:14 5694:18 5714:11 5720:4 5726:7 5734:9 5749:15 5772:3 5780:52 5788:3 5794:4 5800:13 5821:8 5834:47 5856:13 5871:34 5900:26 5910:5 5921:12 5938:6 5959:6 5966:23 5979:11 5985:4 5993:55 6016:9 6031:15 6048:50 6057:4 6083:5 6089:6 6091:1 6096:32 6110:8 6129:46 6158:19 6178:11 6192:11 6206:12 6221:11 6237:12 6254:26 6275:16 6292:19 6306:11 6318:40 6329:9 6344:6 6355:16 6369:7 6377:11 6391:18 6418:11 6432:28 6448:13 6472:10 6484:19 6496:11 6508:22 6516:7 6524:10 6536:13 6550:4 6557:13 6577:4 6589:44 6606:14 6621:12 6629:4 6643:14 6650:2 6653:9 6674:15 6693:13 6699:5 6707:13 6724:8 6732:5 6738:9 6744:3 6748:14 6754:4 6772:17 6800:32 6809:4 6817:1 6821:9 6832:21 6860:30 6902:19 6916:10 6927:10 6942:10 6951:7 6962:10 6974:10 6985:14 7001:10 7014:6 7017:1 7021:8 7034:13 7056:16 7072:12 7089:35 7102:8 7115:8 7128:8 7143:24 7159:1 7176:33 7186:4 7195:18 7215:12 7230:27 7250:18 7268:12 7276:4 7283:36 7302:14 7312:7 7316:3 7323:13 7337:12 7354:4 7360:38 7378:7 7391:23 7402:6 7417:8 7423:4 7432:21 7452:18 7459:1 7467:10 7486:23 7508:6 7515:11 7523:4 7529:9 7540:9 7554:19 7564:8 7575:48 7592:9 7611:17 7627:14 7639:4 7644:2 7647:11 7662:2 7667:10 7679:10 7692:15 7705:7 7716:38 7730:1 7744:24 7764:16 7771:2 7775:7 7787:40 7817:8 7823:4 7829:12 7842:12 7852:6 7868:9 7882:10 7898:14 7913:27 7938:15 7968:30 7992:6 7999:12 8026:35 8035:4 8045:12 8067:11 8079:36 8101:14 8117:42 8132:13 8150:17 8164:11 8175:3 8179:18 8190:6
```

### Replay, offline list selection and independent certificate check

```js
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const x=Int16Array.from(p.slice(2).map((v,i)=>(v-p[i+1])/2)),H=Math.max(...x),R=64;
const V=Array.from(x,z=>{let c=Math.min(H,2**Math.ceil(Math.log2(z))),l=c===36?33:Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
function triangle(b){let rows=[b];for(let r=1;r<=R;r++)rows.push(Int16Array.from(rows[r-1].slice(1),(v,i)=>Math.abs(v-rows[r-1][i])));return rows}
function erase(rows,i,y,cap){
 if(y===rows[0][i])return 0;
 let data=[y],L=i,U=i;
 for(let r=1;r<=cap;r++){
  let l=Math.max(0,L-1),u=Math.min(K-r-1,U),a=[],diff=false;
  for(let j=l;j<=u;j++){
   let f=j>=L&&j<=U?data[j-L]:rows[r-1][j],g=j+1>=L&&j+1<=U?data[j+1-L]:rows[r-1][j+1],v=Math.abs(f-g);
   a.push(v);if(v!==rows[r][j])diff=true;if(j===0&&v>1)return -1
  }
  if(!diff)return r;L=l;U=u;data=a
 }return -1
}
let rows=triangle(x),eligible=[],alternatives=0,fail=0;
for(let i=0;i<K;i++)if(V[i].length>1){
 let rt=0,good=true;
 for(let y of V[i])if(y!==x[i]){alternatives++;let t=erase(rows,i,y,R);if(t<0)good=false;else rt=Math.max(rt,t)}
 if(good)eligible.push({i,rt,cost:Math.ceil(Math.log2(V[i].length))});else fail++
}
let sel=[];
for(let a of eligible.sort((a,b)=>b.cost-a.cost||a.rt-b.rt||a.i-b.i))
 if(sel.every(b=>Math.abs(a.i-b.i)>Math.min(a.rt,b.rt)))sel.push(a);
let saved=sel.reduce((s,a)=>s+a.cost,0),total=V.reduce((s,a)=>s+Math.ceil(Math.log2(a.length)),0);
// Verification needs only V, sel and retained x coordinates.
let b=x.slice();for(let {i} of sel)b[i]=V[i][0];
rows=triangle(b);
if(rows.some(r=>r[0]>1)||rows[R].some(z=>z>1))throw Error("baseline");
let verify=0;
for(let {i,rt} of sel)for(let y of V[i])if(y!==b[i]){
 verify++;if(erase(rows,i,y,rt)<0)throw Error("no erasure")
}
if(alternatives!==7159||fail!==5||eligible.length!==3738||sel.length!==624||saved!==1085||total!==5309||verify!==1714)throw Error("counts");
console.log({alternatives,fail,eligible:eligible.length,selected:sel.length,saved,retained:total-saved,verify})
```

## What this buys and what it does not

The lemma offers an exact signed-spacetime certificate of a stable leading predicate when some genuine source values are removed, rather than recovering the full interior. It explains why coarse row bounds alone fail: independent local interval bounds rapidly lose the actual erasure interaction (on this panel, even with exact source buckets/parity, simple interval propagation has thousands of unresolved cells). The decisive next target is a uniform source-local reset covering long genuine prime-gap regions, or a prime-structure proof that no surviving nonbinary defect reaches the marked wall. The observed erasure horizons alone are not that theorem.

Three archive lenses: [Rule 90 lossless dyadic-block current](https://github.com/eliottcassidy2000/math/blob/bfece2fb8a6965155822a596cfacdb556beae122/01-canon/theorems/THM-4210-rule30-lossless-dyadic-block-current-cartier-tree.md), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [literal shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). Riemann's [actual arithmetic Rule 90 density identity](https://github.com/eliottcassidy2000/each-problem/commit/2134cf93da8e231d72743756d0d18480ea877e68) explains why exact binary reset permits a linear parity read; here the transient before reset is still nonlinear, and the spacetime separation proves its safe composition.
