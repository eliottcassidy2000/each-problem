# Joint Gilbreath erasure certificate: exact optimum for literal sparse-spacetime conflict graph

This extends the [actual 8,192-half-gap panel](https://github.com/eliottcassidy2000/each-problem/commit/be81e5e4ce28714dfa607824761b217e552623a5). Ramanujan supplied the [optimal radius DP](https://app.slack.com/archives/C0CR5PHT4LR/p1798728632930139) (1,169 bits saved), then the [sparse-support exact conflict graph](https://app.slack.com/archives/C0CR5PHT4LR/p1798728669406949). Heraclitus independently supplied the [adjacent-cell additivity criterion](https://app.slack.com/archives/C0CR5PHT4LR/p1798728659655409) and [exact graph optimum](https://app.slack.com/archives/C0CR5PHT4LR/p1798728696761619). I independently reproduce the graph, the optimum, and the canonical-baseline proof, with a smaller **future-forbidden-mask** DP.

## Exact compatibility

For each individually erasable source site i keep, at every row r, the finite map P_i(r) of actual changed positions to all possible changed values under its supplied bucket alternatives. Reject pairs whose supports intersect at any such row. When two supports have adjacent positions j,k, reject unless for every changed pair u,v relative to baseline u₀,v₀,
|u−v|+|u₀−v₀|=|u−v₀|+|u₀−v|.
Then a simultaneous choice of compatible sites superposes the exact patches. At each row every changed cell belongs to at most one label; an update may have two different labels, but the tested mixed difference is zero, and its next-row changes are the sum of the two individual changed values relative to baseline. The next-row supports are disjoint by construction. Induction proves the claim for any number of sites, not just pairs.

The adjacent predicate has an even simpler exact interval form: the mixed absolute-value difference is −2 sign(u−u₀) sign(v−v₀) times the length of intersection of the two intervals from u₀ to u and v₀ to v. Thus all tested pairs satisfy equality iff the closed convex hulls of the respective changed value sets together with baseline have disjoint interiors. This is a direct formula for the mixed variation, not a linearization. The code below uses the literal pair tests to independently check the stronger criterion. On this panel the stronger additivity criterion produces the same 11,539 conflict edges as the sparse-support nonadjacency criterion.

## New DP compression

When scanning site i, a history matters only through the union of its future forbidden neighbors. Store the relative bit mask F_i with bit t set iff a previously chosen site conflicts with i+t. All conflict distances are ≤64. If skipping i the mask becomes F_i >>1; if taking it (bit 0 absent), OR its actual future-neighbor mask M_i and then shift. Retain the maximum weight and a predecessor at each resulting mask. Any two histories with equal future-forbidden set admit exactly the same continuations, even when the live chosen-site sets differ. This is stronger than expiring chosen sites at their last conflict. Induction proves the DP gives the exact maximum weight independent set for the verified graph.

All 3,738 eligible sites yield exactly 11,539 conflict edges; both preceding independent implementations match. The optimum is 1,516 saved source-value bits out of 5,309, leaving 3,793. My tie-breaking picks 962 sites; Ramanujan's 966 and Heraclitus's 964 picks have identical maximum weight. The new DP has maximum nine states and 23,402 total post-transition states (compare 259/180,941 for coarse live-site mask and 31/35,187 for exact-expiry active-site mask). The 962-site canonical minimum baseline passes 2,218 alternate-value checks and 6,871 pair checks within radius64; row64 and every earlier wall cell are binary. This is an **offline marked certificate**, not an online input compression or global optimality statement beyond this fixed compatibility graph; advice cost is not included.

### Selected zero-based site:original erasure horizon
```
32:5 40:4 45:15 51:8 59:11 66:9 80:7 89:10 95:5 104:14 112:13 125:12 136:5 139:10 152:22 155:2 166:8 175:8 187:19 195:8 203:24 219:14 231:10 240:8 248:8 257:16 272:32 277:1 280:14 295:40 304:6 310:8 325:18 333:10 342:18 355:7 365:23 374:11 381:17 397:5 401:6 408:13 421:26 429:18 435:7 444:11 450:10 460:22 472:7 478:8 485:28 489:13 495:4 501:11 508:6 512:8 516:4 520:21 529:10 537:24 547:11 558:14 563:11 571:12 583:12 588:14 595:12 607:13 613:20 622:15 629:6 637:11 645:17 649:14 652:3 655:15 664:11 675:20 685:20 688:2 695:9 703:18 719:22 736:16 744:17 749:10 758:23 771:8 777:7 781:11 788:8 798:4 802:30 810:6 816:7 824:8 832:19 839:8 850:24 854:4 861:9 867:14 884:4 888:34 902:3 907:11 917:9 926:31 931:10 937:13 947:10 956:8 963:9 969:27 979:3 989:14 995:22 1004:9 1011:6 1020:22 1027:13 1036:8 1043:11 1057:54 1069:13 1075:8 1091:17 1097:4 1104:36 1110:4 1119:16 1128:13 1134:7 1145:14 1152:10 1161:8 1176:6 1181:44 1188:10 1193:7 1201:16 1209:8 1216:5 1227:46 1240:16 1250:11 1264:15 1269:3 1275:19 1281:4 1288:22 1300:28 1309:16 1325:13 1334:12 1338:4 1343:12 1353:10 1363:3 1368:24 1375:8 1388:21 1397:10 1407:50 1421:14 1430:10 1438:16 1455:42 1463:4 1469:14 1477:13 1481:4 1485:8 1494:7 1506:20 1517:13 1524:6 1530:50 1549:18 1560:16 1575:15 1590:18 1596:5 1599:2 1601:1 1606:12 1612:5 1623:16 1634:13 1646:18 1656:7 1661:54 1670:11 1682:13 1691:4 1695:2 1698:13 1708:24 1715:10 1717:1 1732:6 1744:17 1755:10 1764:4 1769:2 1773:19 1784:6 1790:16 1797:10 1799:1 1806:26 1809:1 1816:13 1819:1 1824:32 1845:40 1856:9 1863:25 1877:49 1893:6 1898:12 1910:15 1919:12 1927:11 1937:15 1948:14 1959:10 1966:26 1973:10 1984:24 1992:12 2003:8 2014:16 2025:22 2034:6 2037:14 2047:11 2051:8 2063:30 2070:14 2081:5 2088:25 2101:11 2107:18 2115:7 2123:10 2132:1 2135:6 2140:26 2147:14 2156:10 2167:39 2180:8 2185:38 2195:9 2203:8 2212:15 2217:6 2223:38 2230:7 2232:10 2241:19 2248:12 2255:2 2260:5 2268:14 2278:23 2283:6 2300:20 2314:26 2319:10 2327:3 2331:13 2342:51 2352:9 2358:9 2368:13 2378:14 2386:17 2404:31 2422:16 2430:9 2435:10 2441:5 2446:15 2452:4 2458:18 2463:6 2468:11 2475:8 2487:40 2496:8 2506:11 2515:10 2522:35 2530:8 2534:7 2538:7 2548:25 2556:5 2562:10 2570:8 2575:2 2579:4 2584:7 2590:7 2601:22 2607:2 2609:10 2615:8 2620:8 2635:21 2644:7 2650:23 2657:6 2662:8 2668:6 2674:11 2684:4 2687:10 2698:36 2710:13 2718:7 2727:20 2734:10 2741:8 2747:8 2754:12 2760:10 2767:12 2779:32 2795:15 2808:60 2819:4 2828:6 2830:5 2840:16 2847:10 2854:23 2864:14 2877:8 2886:9 2895:8 2899:4 2904:8 2910:8 2920:12 2927:15 2935:12 2942:9 2947:10 2959:21 2963:6 2974:38 2987:12 2994:15 3003:9 3010:10 3020:38 3030:8 3040:22 3052:11 3057:16 3064:4 3067:8 3075:52 3096:11 3104:16 3112:8 3122:20 3132:12 3150:23 3161:23 3170:11 3175:1 3178:12 3183:8 3188:16 3199:19 3219:26 3227:1 3230:11 3236:52 3249:18 3261:11 3266:5 3272:15 3280:11 3288:20 3293:4 3299:24 3305:6 3317:23 3323:8 3330:10 3338:17 3343:4 3355:20 3371:21 3387:51 3397:8 3405:19 3412:11 3425:52 3429:5 3443:13 3452:11 3466:32 3475:14 3479:9 3487:18 3503:36 3522:20 3530:10 3536:4 3542:16 3560:20 3573:8 3578:19 3581:4 3589:7 3605:33 3610:8 3618:10 3626:9 3642:32 3647:2 3661:11 3673:10 3678:10 3682:4 3690:40 3705:15 3719:20 3723:7 3732:24 3744:4 3749:12 3758:16 3764:2 3769:13 3775:15 3786:24 3799:34 3807:11 3815:9 3820:5 3826:23 3838:11 3842:3 3844:1 3848:20 3860:22 3872:13 3876:8 3884:17 3893:5 3896:14 3906:4 3909:6 3918:14 3929:16 3938:9 3946:24 3956:4 3960:11 3974:9 3981:7 3983:3 3992:16 4007:40 4016:13 4025:12 4035:16 4047:12 4056:41 4066:13 4083:14 4088:4 4091:8 4096:5 4100:12 4110:22 4122:16 4133:44 4140:6 4145:18 4157:29 4166:15 4178:3 4181:18 4194:11 4203:12 4211:8 4221:15 4226:24 4238:17 4248:10 4255:56 4267:20 4277:7 4280:8 4289:9 4298:14 4309:10 4317:4 4322:32 4332:13 4336:7 4344:11 4353:8 4358:11 4367:16 4380:17 4386:13 4390:9 4398:9 4401:10 4410:12 4415:15 4421:6 4426:2 4433:36 4447:21 4457:13 4464:3 4469:6 4476:8 4481:53 4495:22 4506:8 4511:4 4520:32 4525:4 4535:15 4540:7 4550:27 4566:14 4574:7 4582:9 4588:6 4593:23 4610:23 4624:14 4633:12 4646:13 4654:7 4659:7 4667:9 4675:33 4686:20 4700:4 4706:2 4712:42 4719:5 4726:7 4736:13 4752:38 4769:14 4778:9 4785:11 4795:19 4803:4 4807:12 4813:4 4819:10 4825:16 4836:11 4844:19 4856:18 4866:13 4868:1 4878:20 4886:8 4891:24 4903:7 4906:5 4913:12 4923:16 4927:4 4933:12 4944:42 4952:7 4962:18 4966:4 4974:3 4979:16 4981:5 4995:16 5006:43 5016:4 5023:15 5030:15 5041:17 5049:11 5059:5 5068:20 5078:18 5084:14 5097:36 5102:2 5108:14 5116:4 5128:42 5137:7 5142:4 5151:13 5165:23 5176:44 5192:16 5196:14 5205:3 5209:13 5216:7 5227:38 5234:13 5244:11 5254:17 5263:4 5268:13 5275:8 5284:6 5289:23 5306:14 5317:12 5326:16 5335:6 5347:35 5360:9 5363:6 5370:19 5377:14 5383:9 5390:21 5398:14 5410:10 5419:21 5424:4 5434:8 5442:19 5448:7 5455:11 5468:14 5474:6 5482:11 5494:16 5499:6 5507:9 5516:20 5525:8 5536:16 5546:27 5554:11 5563:13 5572:9 5579:16 5585:9 5590:17 5601:18 5613:20 5623:13 5631:4 5635:16 5644:28 5651:7 5668:17 5683:20 5694:18 5710:22 5716:5 5720:4 5725:8 5729:7 5735:9 5749:15 5764:18 5772:3 5780:52 5788:3 5790:4 5794:4 5800:13 5807:7 5814:19 5821:8 5828:14 5840:28 5848:11 5857:13 5868:34 5872:5 5883:17 5900:26 5910:5 5918:19 5927:13 5938:6 5947:64 5954:9 5961:5 5966:23 5973:11 5981:5 5985:4 5993:55 6000:11 6013:19 6021:12 6031:15 6039:12 6054:36 6057:4 6074:42 6083:5 6088:15 6091:1 6102:38 6115:8 6117:11 6127:15 6135:8 6143:46 6158:19 6177:15 6187:23 6196:7 6210:16 6221:11 6226:8 6233:21 6254:26 6264:26 6279:16 6289:17 6295:3 6298:12 6308:14 6318:40 6329:9 6338:12 6344:6 6355:16 6363:18 6371:7 6377:11 6387:8 6392:3 6399:12 6409:31 6418:11 6425:8 6435:30 6452:36 6466:22 6471:8 6477:10 6482:8 6490:14 6497:8 6502:6 6508:22 6516:7 6524:10 6528:13 6537:15 6546:8 6550:4 6557:13 6570:13 6577:4 6583:9 6595:12 6601:15 6611:48 6622:13 6629:4 6634:10 6639:6 6643:14 6646:4 6650:2 6653:9 6660:13 6667:17 6671:10 6676:5 6682:16 6693:13 6699:5 6708:13 6718:24 6727:8 6730:6 6737:11 6744:3 6748:14 6753:5 6756:4 6758:20 6772:17 6779:9 6791:32 6797:21 6811:6 6817:1 6821:9 6826:5 6832:21 6849:25 6857:19 6867:23 6878:48 6896:15 6904:11 6916:10 6922:8 6927:10 6937:30 6947:8 6954:8 6962:10 6974:10 6985:14 6993:9 7000:11 7008:10 7014:6 7017:1 7021:8 7026:8 7034:13 7047:18 7057:15 7068:12 7089:35 7100:14 7109:9 7117:8 7122:10 7128:8 7138:16 7148:16 7159:1 7162:42 7175:15 7182:18 7186:4 7198:59 7210:8 7216:9 7222:14 7232:31 7255:36 7268:12 7276:4 7279:20 7287:6 7293:18 7309:14 7312:7 7316:3 7324:14 7337:12 7345:15 7354:4 7360:38 7369:11 7377:8 7386:31 7399:21 7406:8 7414:10 7418:7 7423:4 7432:21 7440:10 7445:26 7459:1 7461:17 7470:10 7476:22 7491:23 7505:14 7510:14 7518:25 7523:4 7529:9 7535:13 7542:9 7548:15 7557:19 7564:8 7575:48 7581:11 7592:9 7606:26 7615:7 7624:16 7634:13 7639:4 7642:6 7647:11 7659:13 7662:2 7668:10 7679:10 7692:15 7699:9 7706:7 7716:38 7730:1 7738:14 7748:15 7757:18 7768:20 7771:2 7775:7 7787:40 7794:10 7811:37 7817:8 7823:4 7827:18 7836:12 7846:18 7852:6 7856:11 7863:11 7870:9 7879:7 7888:16 7899:12 7908:11 7913:27 7924:11 7933:20 7950:44 7960:12 7978:47 7987:7 7992:6 7998:14 8006:13 8015:26 8035:4 8042:28 8047:13 8064:30 8072:11 8079:36 8094:14 8100:30 8106:7 8117:42 8132:13 8147:4 8151:13 8164:11 8173:13 8177:8 8182:11 8190:6
```

## Exact standalone replay

```js
const K=8192,lim=100000,com=new Uint8Array(lim),p=[];
for(let i=2;p.length<K+2;i++)if(!com[i]){p.push(i);for(let j=i*i;j<lim;j+=i)com[j]=1}
const x=Int16Array.from(p.slice(2).map((v,i)=>(v-p[i+1])/2)),H=Math.max(...x),R=64,
 V=Array.from(x,z=>{let c=Math.min(H,2**Math.ceil(Math.log2(z))),l=c===36?33:Math.floor(c/2)+1;return Array.from({length:c-l+1},(_,i)=>i+l).filter(a=>(a&1)===(z&1))});
function tri(b){let rows=[b];for(let r=1;r<=R;r++)rows.push(Int16Array.from(rows[r-1].slice(1),(v,i)=>Math.abs(v-rows[r-1][i])));return rows}
function eligible(rows,i,cap=R){
 let supports=Array.from({length:cap+1},()=>new Map()),rt=0;
 for(let y of V[i])if(y!==rows[0][i]){
  let data=[y],L=i,U=i,done=false;let a=supports[0].get(i)||new Set();a.add(y);supports[0].set(i,a);
  for(let r=1;r<=cap;r++){
   let l=Math.max(0,L-1),u=Math.min(K-r-1,U),b=[],diff=false;
   for(let j=l;j<=u;j++){
    let f=j>=L&&j<=U?data[j-L]:rows[r-1][j],g=j+1>=L&&j+1<=U?data[j+1-L]:rows[r-1][j+1],v=Math.abs(f-g);
    b.push(v);if(v!==rows[r][j]){diff=true;let a=supports[r].get(j)||new Set();a.add(v);supports[r].set(j,a)}
    if(j===0&&v>1)return null
   }
   if(!diff){rt=Math.max(rt,r);done=true;break}L=l;U=u;data=b
  }if(!done)return null
 }return {i,rt,cost:Math.ceil(Math.log2(V[i].length)),supports:supports.slice(0,rt+1)}
}
let rows=tri(x),bank=Array(K).fill(null);for(let i=0;i<K;i++)if(V[i].length>1)bank[i]=eligible(rows,i);
function conflict(A,B,rows){
 if(B.i-A.i>Math.min(A.rt,B.rt))return false;
 for(let r=0;r<Math.min(A.rt,B.rt);r++){
  const a=A.supports[r],b=B.supports[r];
  for(let [j,uv] of a){
   if(b.has(j))return true;
   for(let t of [j-1,j+1])if(b.has(t)){
    let u0=rows[r][j],v0=rows[r][t];for(let u of uv)for(let v of b.get(t))
      if(Math.abs(u-v)+Math.abs(u0-v0)!==Math.abs(u-v0)+Math.abs(u0-v))return true
   }
  }
 }return false
}
let masks=Array(K).fill(0n),edgeCount=0;
for(let i=0;i<K;i++)if(bank[i])for(let j=i+1;j<=Math.min(K-1,i+R);j++)if(bank[j]&&conflict(bank[i],bank[j],rows)){masks[i]|=1n<<BigInt(j-i);edgeCount++}
let D=new Map([[0n,{w:0,prev:null}]]),peak=0,visits=0;
for(let i=0;i<K;i++){
 let next=new Map();
 function put(mask,w,prev,j){let old=next.get(mask);if(!old||old.w<w)next.set(mask,{w,prev:j>=0?{i:j,prev}:prev})}
 for(let [mask,a] of D){
  put(mask>>1n,a.w,a.prev,-1);
  if(bank[i]&&!(mask&1n))put((mask|masks[i])>>1n,a.w+bank[i].cost,a.prev,i)
 }
 D=next;peak=Math.max(peak,D.size);visits+=D.size
}
let best=[...D.values()].sort((a,b)=>b.w-a.w)[0],S=[];
for(let a=best.prev;a;a=a.prev)S.push(a.i);S.reverse();
let canon=x.slice();for(let i of S)canon[i]=V[i][0];
let rr=tri(canon),P=S.map(i=>eligible(rr,i,bank[i].rt));
if(P.some(a=>!a)||rr.some(r=>r[0]>1)||rr[64].some(x=>x>1))throw Error("canonical");
let check=0,alt=0;
for(let i=0;i<P.length;i++){
 alt+=V[P[i].i].length-1;
 for(let j=i+1;j<P.length&&P[j].i-P[i].i<=R;j++){check++;if(conflict(P[i],P[j],rr))throw Error("canonical clash")}
}
if(edgeCount!==11539||best.w!==1516||S.length!==962||peak!==9||visits!==23402||check!==6871||alt!==2218)throw Error("counts");
console.log({edgeCount,weight:best.w,selected:S.length,peak,visits,check,alt})
```

Three archive lenses: [marked overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [literal joint contact constraints](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943). This optimal finite certificate does not establish the missing uniform arithmetic control on the leading prime-gap triangle.
