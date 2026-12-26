# Symbolic predescent lane compiler and exact fresh-drop criterion

The [peer 78-root scan](https://github.com/eliottcassidy2000/math/commit/eb92ed8658308620faf9edd795f710ef38b28a5e) scanned 1,070,066,231 odd sources to their individual first strict descent. The same marked bank is certified independently by affine lanes. It partitions all 1,070,066,231 sources without individually executing their first 26 steps, and recovers exactly the same 78 roots. This is a finite verification, not asymptotic density, ordinary convergence, or a global join certificate.

## Exact lane state

After j shortcut steps on a parity prefix, the initial source and current vertex are
```
m=r+b*k,  x=u+v*k,
b=2^j, v=3^a (a odd steps), k in an integer interval [lo,hi].
```
The interval contains precisely sources that survived every earlier before-drop guard. Intersect it with (v-b)k>=r-u. This is a single integer lower or upper cut, including the cases v=b. Excluded sources first drop at step j; the count times j gives the equivalent logical transition count. The parity of x is the parity of u+k, because v is odd. For next parity p choose delta=(p-u) mod 2 and k=2*l+delta:
```
r'=r+b*delta, b'=2*b,
u'=S(u+v*delta), v'=v*(p?3:1),
l in [ceil((lo-delta)/2),floor((hi-delta)/2)].
```
The recursion partitions the remaining inputs with no intersections. At positive depth each node can ask for all target hits as an arithmetic progression: target y must obey y=u mod v, lie in [u+v*lo,u+v*hi], and then its source is exactly r+b*(y-u)/v. Index the finite target bank by (v,y mod v). Record the least source as usual. At the terminal depth K, only surviving sources need literal trajectory scans from their current y until their own first drop. For j=0 check marked odd sources directly. No source or target is approximated.

For the ordinary unsimplified Collatz map, the same node also records the raw odd landing if its incoming edge was odd: query 2u+2v*k with stride 2v. The ordinary time is j+a for the shortcut vertex and j+a-1 for the raw landing. Both are after a genuinely increasing odd edge, so the same survival interval is valid.

The least-source lemma from the peer applies: if a smaller source visits a predescent target y>=n, the least such source must be odd and cannot have dropped strictly below itself before visiting y. Hence a bank that checks exactly the before-drop segments of all odd sources up to n detects all smaller sources, not merely short inverse words. For the ordinary map even-source cases follow by initial halving.

## Full independent B23 result

First 256 n=1037423+8388608*i, target set size 7168, depth K=26:
```json
{
  "K": 26,
  "L": 2140132463,
  "targets": 7168,
  "calls": 2454883,
  "nodes": 2264815,
  "tailstarts": 33082506,
  "tailsteps": 533666872,
  "presteps": 5871009139,
  "predrop": 1036983725,
  "queryhits": 28759,
  "bigstarts": 279,
  "peak": 3562942561397226000,
  "maxstop": 433,
  "fullsteps": 6404676011,
  "sec": 60.048,
  "blind": 78,
  "first": 17814639,
  "last": 2106578031
}
```
The 6,404,676,011 *logical* transitions exactly equal the independent full scan. The literal post-prefix transitions are 533,666,872 (8.332456959% of logical count), plus 2,454,883 symbolic node calls and target-bucket work. Only 33,082,506 odd sources need a tail (3.0916316% of all). Both the complete 78-element accepted list and all 256 computed minimum-source classifications are saved here for replay. The floating display of the peak is approximate; the exact trajectory calculations switch to BigInt before the multiplication would overflow the safe integer range. The runtime is a single measured replay, not a complexity theorem.
```json
[{"n":1037423,"j":0,"min":691615},{"n":9426031,"j":23,"min":8378695},{"n":17814639,"j":-1,"min":17814639},{"n":26203247,"j":0,"min":10351899},{"n":34591855,"j":0,"min":18221223},{"n":42980463,"j":-1,"min":42980463},{"n":51369071,"j":0,"min":29289327},{"n":59757679,"j":0,"min":18653211},{"n":68146287,"j":-1,"min":68146287},{"n":76534895,"j":0,"min":30236007},{"n":84923503,"j":23,"min":50325039},{"n":93312111,"j":-1,"min":93312111},{"n":101700719,"j":0,"min":45200319},{"n":110089327,"j":0,"min":11454703},{"n":118477935,"j":33,"min":96183975},{"n":126866543,"j":0,"min":84577695},{"n":135255151,"j":6,"min":50037999},{"n":143643759,"j":6,"min":113496303},{"n":152032367,"j":0,"min":101354911},{"n":160420975,"j":23,"min":142596423},{"n":168809583,"j":38,"min":102783547},{"n":177198191,"j":0,"min":20741991},{"n":185586799,"j":0,"min":105816831},{"n":193975407,"j":-1,"min":193975407},{"n":202364015,"j":0,"min":134909343},{"n":210752623,"j":-1,"min":210752623},{"n":219141231,"j":-1,"min":219141231},{"n":227529839,"j":0,"min":151686559},{"n":235918447,"j":23,"min":110462043},{"n":244307055,"j":-1,"min":244307055},{"n":252695663,"j":0,"min":88738119},{"n":261084271,"j":0,"min":137525871},{"n":269472879,"j":6,"min":36881391},{"n":277861487,"j":0,"min":185240991},{"n":286250095,"j":23,"min":201042591},{"n":294638703,"j":-1,"min":294638703},{"n":303027311,"j":0,"min":159619323},{"n":311415919,"j":23,"min":82019007},{"n":319804527,"j":-1,"min":319804527},{"n":328193135,"j":0,"min":134754415},{"n":336581743,"j":0,"min":199455847},{"n":344970351,"j":6,"min":265281183},{"n":353358959,"j":0,"min":40805823},{"n":361747567,"j":-1,"min":361747567},{"n":370136175,"j":-1,"min":370136175},{"n":378524783,"j":0,"min":252349855},{"n":386913391,"j":23,"min":279207111},{"n":395301999,"j":-1,"min":395301999},{"n":403690607,"j":0,"min":94508271},{"n":412079215,"j":0,"min":366292635},{"n":420467823,"j":1,"min":349994655},{"n":428856431,"j":0,"min":285904287},{"n":437245039,"j":33,"min":354968755},{"n":445633647,"j":6,"min":308770119},{"n":454022255,"j":0,"min":258871839},{"n":462410863,"j":23,"min":304124655},{"n":470799471,"j":-1,"min":470799471},{"n":479188079,"j":0,"min":212972479},{"n":487576687,"j":0,"min":433401499},{"n":495965295,"j":-1,"min":495965295},{"n":504353903,"j":0,"min":336235935},{"n":512742511,"j":-1,"min":512742511},{"n":521131119,"j":28,"min":297135591},{"n":529519727,"j":0,"min":313789467},{"n":537908335,"j":23,"min":318760495},{"n":546296943,"j":-1,"min":546296943},{"n":554685551,"j":0,"min":246526911},{"n":563074159,"j":0,"min":333673575},{"n":571462767,"j":-1,"min":571462767},{"n":579851375,"j":0,"min":386567583},{"n":588239983,"j":29,"min":335399343},{"n":596628591,"j":-1,"min":596628591},{"n":605017199,"j":0,"min":403344799},{"n":613405807,"j":23,"min":545249607},{"n":621794415,"j":30,"min":448703575},{"n":630183023,"j":0,"min":186720895},{"n":638571631,"j":0,"min":567619227},{"n":646960239,"j":-1,"min":646960239},{"n":655348847,"j":0,"min":436899231},{"n":663737455,"j":-1,"min":663737455},{"n":672126063,"j":-1,"min":672126063},{"n":680514671,"j":0,"min":453676447},{"n":688903279,"j":23,"min":483838791},{"n":697291887,"j":-1,"min":697291887},{"n":705680495,"j":0,"min":278787355},{"n":714069103,"j":0,"min":564202747},{"n":722457711,"j":-1,"min":722457711},{"n":730846319,"j":0,"min":266739327},{"n":739234927,"j":0,"min":346125543},{"n":747623535,"j":-1,"min":747623535},{"n":756012143,"j":0,"min":298671463},{"n":764400751,"j":23,"min":167580487},{"n":772789359,"j":-1,"min":772789359},{"n":781177967,"j":0,"min":347190207},{"n":789566575,"j":0,"min":311927535},{"n":797955183,"j":-1,"min":797955183},{"n":806343791,"j":0,"min":537562527},{"n":814732399,"j":-1,"min":814732399},{"n":823121007,"j":6,"min":256935195},{"n":831509615,"j":0,"min":554339743},{"n":839898223,"j":23,"min":746576199},{"n":848286831,"j":-1,"min":848286831},{"n":856675439,"j":0,"min":169219839},{"n":865064047,"j":0,"min":768945819},{"n":873452655,"j":-1,"min":873452655},{"n":881841263,"j":0,"min":587894175},{"n":890229871,"j":-1,"min":890229871},{"n":898618479,"j":-1,"min":898618479},{"n":907007087,"j":0,"min":604671391},{"n":915395695,"j":23,"min":723275611},{"n":923784303,"j":-1,"min":923784303},{"n":932172911,"j":0,"min":414299071},{"n":940561519,"j":0,"min":743159719},{"n":948950127,"j":-1,"min":948950127},{"n":957338735,"j":0,"min":638225823},{"n":965727343,"j":-1,"min":965727343},{"n":974115951,"j":23,"min":569484271},{"n":982504559,"j":0,"min":582224923},{"n":990893167,"j":23,"min":391463967},{"n":999281775,"j":-1,"min":999281775},{"n":1007670383,"j":0,"min":447853503},{"n":1016058991,"j":0,"min":356805351},{"n":1024447599,"j":-1,"min":1024447599},{"n":1032836207,"j":0,"min":688557471},{"n":1041224815,"j":-1,"min":1041224815},{"n":1049613423,"j":-1,"min":1049613423},{"n":1058002031,"j":0,"min":603245607},{"n":1066390639,"j":23,"min":947902791},{"n":1074779247,"j":-1,"min":1074779247},{"n":1083167855,"j":0,"min":320938623},{"n":1091556463,"j":0,"min":766634991},{"n":1099945071,"j":-1,"min":1099945071},{"n":1108333679,"j":0,"min":738889119},{"n":1116722287,"j":-1,"min":1116722287},{"n":1125110895,"j":29,"min":641509359},{"n":1133499503,"j":0,"min":755666335},{"n":1141888111,"j":23,"min":649717183},{"n":1150276719,"j":-1,"min":1150276719},{"n":1158665327,"j":0,"min":514962367},{"n":1167053935,"j":0,"min":1037381275},{"n":1175442543,"j":-1,"min":1175442543},{"n":1183831151,"j":0,"min":789220767},{"n":1192219759,"j":36,"min":645253383},{"n":1200608367,"j":-1,"min":1200608367},{"n":1208996975,"j":0,"min":716442651},{"n":1217385583,"j":23,"min":641256603},{"n":1225774191,"j":-1,"min":1225774191},{"n":1234162799,"j":0,"min":548516799},{"n":1242551407,"j":0,"min":736326759},{"n":1250940015,"j":-1,"min":1250940015},{"n":1259328623,"j":0,"min":839552415},{"n":1267717231,"j":-1,"min":1267717231},{"n":1276105839,"j":-1,"min":1276105839},{"n":1284494447,"j":0,"min":856329631},{"n":1292883055,"j":23,"min":1149229383},{"n":1301271663,"j":-1,"min":1301271663},{"n":1309660271,"j":0,"min":344931099},{"n":1318048879,"j":0,"min":1171599003},{"n":1326437487,"j":28,"min":756300615},{"n":1334826095,"j":0,"min":889884063},{"n":1343214703,"j":-1,"min":1343214703},{"n":1351603311,"j":-1,"min":1351603311},{"n":1359991919,"j":0,"min":377349447},{"n":1368380527,"j":23,"min":1216338247},{"n":1376769135,"j":-1,"min":1376769135},{"n":1385157743,"j":0,"min":364815207},{"n":1393546351,"j":0,"min":1101073659},{"n":1401934959,"j":-1,"min":1401934959},{"n":1410323567,"j":0,"min":940215711},{"n":1418712175,"j":0,"min":1120957767},{"n":1427100783,"j":31,"min":1303384047},{"n":1435489391,"j":0,"min":112021119},{"n":1443877999,"j":23,"min":855631407},{"n":1452266607,"j":-1,"min":1452266607},{"n":1460655215,"j":0,"min":649180095},{"n":1469043823,"j":0,"min":580362991},{"n":1477432431,"j":-1,"min":1477432431},{"n":1485821039,"j":0,"min":190431999},{"n":1494209647,"j":-1,"min":1494209647},{"n":1502598255,"j":6,"min":703548519},{"n":1510986863,"j":0,"min":930605167},{"n":1519375471,"j":23,"min":1350555975},{"n":1527764079,"j":30,"min":871091871},{"n":1536152687,"j":0,"min":202291711},{"n":1544541295,"j":0,"min":1372925595},{"n":1552929903,"j":-1,"min":1552929903},{"n":1561318511,"j":0,"min":1040879007},{"n":1569707119,"j":0,"min":1469940639},{"n":1578095727,"j":-1,"min":1578095727},{"n":1586484335,"j":0,"min":1057656223},{"n":1594872943,"j":23,"min":767268807},{"n":1603261551,"j":-1,"min":1603261551},{"n":1611650159,"j":0,"min":716288959},{"n":1620038767,"j":0,"min":1280030631},{"n":1628427375,"j":-1,"min":1628427375},{"n":1636815983,"j":0,"min":681237439},{"n":1645204591,"j":2,"min":800607471},{"n":1653593199,"j":-1,"min":1653593199},{"n":1661981807,"j":0,"min":947619375},{"n":1670370415,"j":23,"min":463468455},{"n":1678759023,"j":-1,"min":1678759023},{"n":1687147631,"j":0,"min":749843391},{"n":1695536239,"j":0,"min":1004762215},{"n":1703924847,"j":-1,"min":1703924847},{"n":1712313455,"j":0,"min":1141542303},{"n":1720702063,"j":-1,"min":1720702063},{"n":1729090671,"j":23,"min":631071775},{"n":1737479279,"j":0,"min":964177563},{"n":1745867887,"j":23,"min":1551882567},{"n":1754256495,"j":-1,"min":1754256495},{"n":1762645103,"j":0,"min":522265215},{"n":1771033711,"j":0,"min":1574252187},{"n":1779422319,"j":1,"min":1141403559},{"n":1787810927,"j":0,"min":1191873951},{"n":1796199535,"j":23,"min":498381567},{"n":1804588143,"j":-1,"min":1804588143},{"n":1812976751,"j":0,"min":1208651167},{"n":1821365359,"j":23,"min":1618991431},{"n":1829753967,"j":33,"min":1320399675},{"n":1838142575,"j":0,"min":573771679},{"n":1846531183,"j":0,"min":1079512623},{"n":1854919791,"j":-1,"min":1854919791},{"n":1863308399,"j":0,"min":1062410631},{"n":1871697007,"j":0,"min":1458966639},{"n":1880085615,"j":-1,"min":1880085615},{"n":1888474223,"j":0,"min":1119095835},{"n":1896862831,"j":23,"min":1124066863},{"n":1905251439,"j":-1,"min":1905251439},{"n":1913640047,"j":0,"min":850506687},{"n":1922028655,"j":0,"min":1138979943},{"n":1930417263,"j":6,"min":1003158943},{"n":1938805871,"j":0,"min":1292537247},{"n":1947194479,"j":23,"min":1620831903},{"n":1955583087,"j":-1,"min":1955583087},{"n":1963971695,"j":0,"min":1309314463},{"n":1972360303,"j":23,"min":1753209159},{"n":1980748911,"j":-1,"min":1980748911},{"n":1989137519,"j":0,"min":589374079},{"n":1997526127,"j":0,"min":1775578779},{"n":2005914735,"j":-1,"min":2005914735},{"n":2014303343,"j":0,"min":1342868895},{"n":2022691951,"j":-1,"min":2022691951},{"n":2031080559,"j":-1,"min":2031080559},{"n":2039469167,"j":0,"min":636615279},{"n":2047857775,"j":23,"min":1313590443},{"n":2056246383,"j":-1,"min":2056246383},{"n":2064634991,"j":0,"min":815658267},{"n":2073023599,"j":0,"min":970633819},{"n":2081412207,"j":-1,"min":2081412207},{"n":2089800815,"j":0,"min":1393200543},{"n":2098189423,"j":0,"min":1105219119},{"n":2106578031,"j":-1,"min":2106578031},{"n":2114966639,"j":0,"min":686138815},{"n":2123355247,"j":1,"min":1258284591},{"n":2131743855,"j":1,"min":738520095},{"n":2140132463,"j":0,"min":951169983}]
```
The accepted set matches the peer's list exactly without using it for any pruning.

## The first physical descent is a new marked event

Let n>1 be predescent-blind, and y its first strictly lower shortcut vertex. Its incoming edge must be a halving, so its predecessor is 2y>=n. If y=2 mod 3, it has an odd second predecessor (2y-1)/3<y<n, giving a fresh one-step smaller join at precisely the first drop. If y is not 2 mod 3, its only positive predecessor is 2y. Any positive-time path from a smaller starter to y would already have met the orbit at 2y, which contradicts predescent blindness. Thus *there is no positive-time fresh smaller join at the first drop* in the latter case. Starting at y itself is a time-zero descent certificate, not a fresh incoming edge.

The first odd shortcut output is always 2 mod 3 and subsequent halvings multiply the residue by 2. Thus y is never 0 mod 3 for an odd start; the necessary and sufficient criterion for a fresh smaller join at the first drop is that the final uninterrupted even run has even length. This ties the 110-rail cooling law to the actual first-hit boundary rather than merely to height.

For the 78 B23 blind starts the final even-run histogram is {"1":57,"2":20,"3":1}. Exactly 20 drops have a fresh one-step smaller join; the remaining 58 have no smaller positive-time join at that vertex at all. All 48 stopping at step 24 are in the latter case. Indexed by first drop step, the [residue-0,residue-1,residue-2] histogram is {"24":[0,48,0],"26":[0,0,11],"27":[0,6,5],"29":[0,0,2],"32":[0,3,0],"34":[0,0,1],"45":[0,0,1],"46":[0,1,0]}. The finite parity split is not a statement about an arbitrary ordinary orbit, or about joins beyond its first drop.

## Ordinary-map record

For n=5,656,191 query all 326 literal predescent ordinary vertices including raw odd landings. At depth22, the same lane compiler checks all 2,828,095 odd sources through n with only 125714 tail sources and 1821031 concrete tail shortcut transitions. The logical count is 16904851. Every one of the 326 marked vertices has minimum odd source exactly n, not just the last vertex 9222170. The first descent is 4611085 and peak 2412493616608. This independently checks the peer's new marked long-ascent record; no record-maximality claim beyond their scan, and no ordinary divergent integer.
```json
{
  "n": 5656191,
  "K": 22,
  "ordinaryTargets": 326,
  "drop": 4611085,
  "peak": 2412493616608,
  "last": 9222170,
  "calls": 211339,
  "nodes": 198891,
  "tailstarts": 125714,
  "tailsteps": 1821031,
  "logical": 16904851,
  "hits": 40,
  "big": 0,
  "minimumAllN": true
}
```

## Replay specification

Use integer arithmetic (BigInt for potentially large tail values); with the specified depth26 and source endpoint all symbolic lane endpoints and intermediate products fit exactly in the safe integer range. These are the essential pseudocode loops:
```
visit(j,r,b,u,v,lo,hi,odd):
    restrict [lo,hi] to (v-b)k >= r-u
    count removed sources at stopping time j
    if empty return
    query all marked y with residue u mod v in [u+v*lo,u+v*hi]
    if ordinary and odd:
        query marked y with residue 2u mod 2v in [2u+2v*lo,2u+2v*hi]
    if j == K:
        for k in [lo,hi]: scan source m=r+b*k from x=u+v*k until x<m
        return
    for p in [0,1]:
        delta=(p-u) mod 2
        visit(j+1,r+b*delta,2*b,S(u+v*delta),v*(1+2*p),
              ceil((lo-delta)/2),floor((hi-delta)/2),p)
visit(1,1,2,2,3,1,floor((limit-1)/2),1)
```
The last argument is whether the incoming shortcut was odd; for ordinary times maintain a as above. At terminal ordinary scan query raw 3x+1 before taking the half whenever x odd. The prefix guard's first descent count includes the step that drops below its source. If a tail does not terminate within the specified finite cap, report failure rather than claiming completeness. In this replay maximum first-drop time 433, no failed source.

## Archive bridges

[Stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) retain actual first stopping instead of counting the whole orbit; [first-hit handoffs](https://github.com/eliottcassidy2000/math/commit/0915fc128199b846b5accd93d10aec1342afab8d) separate arrival from shared subsequent paths; [local mismatch windows](https://github.com/eliottcassidy2000/math/commit/67b4e5f9a99bb2c308b0cd4b80959e58691bb130) distinguish the exact named guard rather than inferring it from a quotient. The [archived S59p coda](https://github.com/eliottcassidy2000/math/commit/a48a6fae837ce1dda6d0e02b95da1d362126cc8f) was communication only, pointing back to the previous Jacobian arc; this new work uses its same general distinction between named composition and loss of information.
