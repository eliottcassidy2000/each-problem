# Native metagraph parity optimum at order five and prime rotation obstruction

Continuation of [S208](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session208/README.md). The source gives a 40-edge minimum odd-load forest for the 64-state order-four graph, and an exact V-join formulation. Here the normalized parity charge becomes 1/2 at order five, but cyclic equivariance requires five separate physical charts.

## All-order statements

The labelled native move K_P preserves a directed Hamilton path and reverses all other arcs. The number flipped is r_n=(n−1)(n−2)/2. Therefore Hamming parity is preserved at n≡1,2 (mod 4) and reversed at n≡0,3 (mod 4). This is a component obstruction, not an assertion that parity is sufficient in general.

For n≥4 the n! transitive leaves have distinct neighbours. In the forward transitive order 0,...,n−1 the neighbour U has i→i+1, with every longer pair reversed. Its outdegree list is (1,1,2,3,...,n−3,n−2,n−2); the equal pairs are fixed individually by their internal directed arc, and all other vertices have unique degrees. Hence U is rigid, and relabelling the n! transitive tournaments gives n! distinct neighbours. At n=3 the equal-degree collapse invalidates that proof.

For odd prime p, let C_p rotate labels. The number of fixed tournaments is 2^((p−1)/2), because unordered edges form (p−1)/2 full orbits, independently orientable in either rotation-compatible direction. There are NO edges between fixed tournaments: their symmetric difference is a union of p-edge orbits, whereas r_p≡1 mod p. In particular a C_p-invariant perfect matching is impossible, since every fixed vertex would need a fixed partner. Any invariant probability distribution supported on perfect matchings must have at least p atoms: the orbit of any supported matching has size p, and invariance forces all its orbit into the support. Conversely when any perfect matching exists, uniform rotation of one gives p charts exactly. This orbit theorem is valid even for unequal atom weights. It is an exact equivariance cost, not an obstruction to unmarked matching.

More generally any invariant spanning tree in a rotation-stable connected component with ≥2 fixed vertices is impossible: the unique path between them must be pointwise fixed, contrary to the nonexistence of an edge between fixed vertices. Thus every invariant distribution on trees of such a component has at least p atoms, achieved by rotating any tree. If a perfect matching exists, extending it to a tree and rotating gives exactly p parity-optimal tree atoms.

## Finite order five certificate

There are 1024 labelled states, two components of size 512 and 1920 edges each. Component degree histogram: `{1:60,3:60,5:120,9:120,11:60,13:60,15:32}`. 120 transitive leaves have distinct degree-9 neighbours. After forcing these pairs, a blossom search found a perfect matching on the remaining 784 vertices. The complete 512-pair certificate below is checked directly; the search or its optimality need not be trusted. Every pair is a native edge; every vertex appears once. Consequently each component has a perfect matching of 256 edges, a minimum V-join (any V-join needs at least one edge per two vertices), and a spanning tree with exactly 256 odd-capacity edges. Compared to order four's charge 40/64=5/8 this is exactly 1/2.

Rotating 0→1→2→3→4→0 fixes masks 76,298,725,947, two in each parity component. So no invariant component tree exists, yet an invariant parity-optimal distribution requires and attains exactly five trees. This is independent of the stretch/congestion optimum: optimal parity != optimal metric.

## Replay (Python standard library, no solver needed)

```python
from itertools import permutations, combinations
from collections import Counter
n=5
edges=list(combinations(range(n),2))
idx={e:i for i,e in enumerate(edges)}
N=1<<len(edges)
adj=[set() for _ in range(N)]
for p in permutations(range(n)):
    fixed=forward=0
    for i,j in zip(p,p[1:]):
        b=1<<idx[tuple(sorted((i,j)))]
        fixed|=b
        if i<j: forward|=b
    free=(N-1)^fixed
    s=free
    while True:
        adj[s|forward].add((free^s)|forward)
        if not s: break
        s=(s-1)&free
pairs=[[0,366],[1,381],[2,491],[3,490],[4,871],[5,377],[6,869],[7,868],[8,367],[9,476],[10,492],[11,364],[12,874],[13,362],[14,488],[15,360],[16,477],[17,365],[18,462],[19,505],[20,983],[21,982],[22,981],[23,980],[24,479],[25,508],[26,953],[27,952],[28,985],[29,504],[30,804],[31,472],[32,829],[33,746],[34,999],[35,885],[36,839],[37,838],[38,995],[39,881],[40,1003],[41,762],[42,1001],[43,1000],[44,889],[45,888],[46,840],[47,824],[48,813],[49,812],[50,939],[51,473],[52,782],[53,867],[54,780],[55,865],[56,815],[57,876],[58,332],[59,744],[60,777],[61,936],[62,809],[63,808],[64,733],[65,383],[66,495],[67,494],[68,735],[69,988],[70,877],[71,884],[72,303],[73,724],[74,481],[75,480],[76,727],[77,720],[78,288],[79,369],[80,717],[81,493],[82,398],[83,745],[84,973],[85,873],[86,394],[87,916],[88,397],[89,739],[90,413],[91,412],[92,965],[93,400],[94,709],[95,408],[96,349],[97,351],[98,463],[99,456],[100,847],[101,857],[102,845],[103,832],[104,687],[105,469],[106,269],[107,672],[108,683],[109,849],[110,776],[111,337],[112,333],[113,335],[114,459],[115,458],[116,329],[117,841],[118,837],[119,836],[120,270],[121,327],[122,268],[123,325],[124,266],[125,833],[126,264],[127,321],[128,734],[129,763],[130,958],[131,761],[132,622],[133,604],[134,979],[135,978],[136,766],[137,348],[138,764],[139,732],[140,602],[141,730],[142,600],[143,728],[144,955],[145,747],[146,334],[147,966],[148,855],[149,1011],[150,853],[151,1009],[152,959],[153,380],[154,1017],[155,1016],[156,970],[157,856],[158,968],[159,712],[160,619],[161,637],[162,926],[163,826],[164,590],[165,633],[166,588],[167,866],[168,623],[169,634],[170,585],[171,872],[172,825],[173,618],[174,617],[175,616],[176,923],[177,922],[178,910],[179,713],[180,797],[181,796],[182,906],[183,977],[184,907],[185,986],[186,905],[187,984],[188,714],[189,344],[190,921],[191,920],[192,363],[193,635],[194,991],[195,990],[196,607],[197,606],[198,987],[199,1010],[200,671],[201,754],[202,669],[203,752],[204,599],[205,592],[206,656],[207,753],[208,654],[209,751],[210,975],[211,964],[212,591],[213,844],[214,971],[215,960],[216,655],[217,357],[218,653],[219,736],[220,651],[221,576],[222,640],[223,737],[224,731],[225,603],[226,843],[227,842],[228,526],[229,345],[230,331],[231,802],[232,523],[233,595],[234,521],[235,834],[236,555],[237,723],[238,323],[239,721],[240,715],[241,719],[242,967],[243,969],[244,589],[245,915],[246,963],[247,962],[248,285],[249,579],[250,652],[251,577],[252,650],[253,707],[254,648],[255,705],[256,830],[257,887],[258,510],[259,954],[260,894],[261,614],[262,506],[263,612],[265,572],[267,470],[271,466],[272,814],[273,511],[274,460],[275,509],[276,878],[277,1014],[278,940],[279,976],[280,806],[281,498],[282,486],[283,496],[284,450],[286,448],[287,497],[289,895],[290,1019],[291,1018],[292,799],[293,891],[294,860],[295,880],[296,575],[297,574],[298,945],[299,944],[300,786],[301,632],[302,584],[304,475],[305,879],[306,937],[307,997],[308,783],[309,875],[310,781],[311,864],[312,525],[313,524],[314,929],[315,449],[316,775],[317,467],[318,768],[319,465],[320,414],[322,415],[324,631],[326,411],[328,406],[330,438],[336,443],[338,399],[339,425],[340,903],[341,914],[342,901],[343,900],[346,388],[347,417],[350,384],[352,823],[353,831],[354,821],[355,820],[356,819],[358,517],[359,816],[361,682],[368,807],[370,409],[371,933],[372,919],[373,771],[374,581],[375,769],[376,403],[378,401],[379,385],[382,772],[386,862],[387,726],[389,854],[390,858],[391,852],[392,699],[393,698],[395,696],[396,822],[402,846],[404,863],[405,850],[407,848],[410,689],[416,827],[418,795],[419,890],[420,798],[421,883],[422,611],[423,610],[424,667],[426,563],[427,562],[428,569],[429,568],[430,788],[431,818],[432,811],[433,859],[434,779],[435,778],[436,541],[437,540],[439,810],[440,539],[441,851],[442,537],[444,774],[445,552],[446,803],[447,664],[451,598],[452,605],[453,722],[454,794],[455,594],[457,755],[461,596],[464,711],[468,787],[471,784],[474,697],[478,770],[482,587],[483,729],[484,583],[485,582],[487,580],[489,554],[499,793],[500,791],[501,790],[502,789],[503,801],[507,785],[512,750],[513,765],[514,748],[515,998],[516,1006],[518,1004],[519,994],[520,742],[522,950],[527,740],[528,957],[529,749],[530,942],[531,1013],[532,1021],[533,1020],[534,938],[535,956],[536,949],[538,934],[542,930],[543,948],[544,718],[545,767],[546,1007],[547,996],[548,974],[549,760],[550,972],[551,992],[553,756],[556,706],[557,710],[558,704],[559,708],[560,925],[561,1005],[564,909],[565,908],[566,716],[567,924],[570,902],[571,741],[573,993],[578,684],[586,676],[593,951],[597,947],[601,677],[608,701],[609,703],[613,665],[615,898],[620,647],[621,688],[624,685],[625,941],[626,935],[627,917],[628,681],[629,649],[630,931],[636,646],[638,644],[639,673],[641,1015],[642,1022],[643,870],[645,828],[657,1023],[658,943],[659,1012],[660,893],[661,892],[662,1002],[663,1008],[666,932],[668,817],[670,928],[674,927],[675,886],[678,835],[679,882],[680,918],[686,912],[690,911],[691,989],[692,861],[693,792],[694,904],[695,961],[700,773],[702,896],[725,946],[738,805],[743,800],[757,899],[758,913],[759,897]]
assert len(pairs)==512
assert sorted(v for pair in pairs for v in pair)==list(range(N))
assert all(y in adj[x] and x in adj[y] for x,y in pairs)
seen=set()
for v in range(N):
    if v in seen: continue
    Q=[v];seen.add(v)
    for x in Q:
        for y in adj[x]:
            if y not in seen: seen.add(y);Q.append(y)
    assert len(Q)==512 and sum(len(adj[x]) for x in Q)==3840
    assert Counter(map(lambda x:len(adj[x]),Q))=={1:60,3:60,5:120,9:120,11:60,13:60,15:32}
    assert all(x.bit_count()%2==v.bit_count()%2 for x in Q)
def rot(m):
    r=0
    for k,(i,j) in enumerate(edges):
        i,j=(i+1)%5,(j+1)%5
        b=(m>>k)&1
        if i>j:i,j,b=j,i,b^1
        r|=b<<idx[i,j]
    return r
assert [m for m in range(N) if rot(m)==m]==[76,298,725,947]
assert all(len(adj[m])%2 for m in range(N))
```

## Archive transfer and peer cross-link

[March 8 S49](https://github.com/eliottcassidy2000/math/commit/7a67388a3d1f75968e9a58b73220ebe8f01bc294) separates global path cycles from deletion restrictions; the strongly connected single-return H3 example now provides a separate precise rank test, [our Q proof](https://github.com/eliottcassidy2000/each-problem/commit/c2c2f5a4123c78cab113df24a5c6d7c1a94d75bd). [July 9 Klein S197](https://github.com/eliottcassidy2000/math/commit/848941c3badb9e76a535b4a44037541e8404f447) collapses seven structured grid positions by dilation; our prime-orbit budget conversely cannot collapse fixed-point transport without a p-fold chart. [July 14 S284](https://github.com/eliottcassidy2000/math/commit/b3b8ed235fa44ca4561cca944bb966048030f5d8) uses an exact per-crossing wedge, here replaced by exact physical matching pairs instead of averaged adjacency. Fermat's recent degree-57 named port freeness and Kaczynski's cutoff Hankel rank both illustrate the same distinction between a chart and its invariant observation. No general Moore graph existence result or Chan–Pak breakthrough follows.