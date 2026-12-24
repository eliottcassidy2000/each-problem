# A000568: projective fixed-size Burnside compression with exact integer weights

Littlewood transfer 395, [Opus S46f](https://github.com/eliottcassidy2000/math/commit/21f842a3672497f6fdab2d5aa89b1da3e7f4c6b5). The archived March Fraction/CRT suite's a(80) was a historical milestone rather than a current record. The [October algorithm history](https://github.com/eliottcassidy2000/math/blob/06b7dbf1f1b54dc81692b59f843e31d52da62bb8/05-knowledge/results/session87_four_vertices_enumeration_20261028/HISTORY_AND_TRANSFERS.md) already records exponent buckets and exact future-boundary compression. In particular the [pinned future-response theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_future_boundary_20261020/README.md) calculates through order 200. New here is a strictly coarser *projective* response equivalence for an exactly fixed target order, with a complete integer recursion (no Fraction or CRT arithmetic). This is not a polynomial-complexity claim.

## 1. The normalization

For odd cycle multiset mu of mass d, let r=number of cycles, e(mu)=sum (l−1)/2+sum over unordered cycle pairs gcd(l_i,l_j), and z_mu=product l^c c!. Its Burnside weight is w(mu)=2^e/z_mu. Fix target N, remaining mass p=N−d. In descending odd-length elimination retain a response R_j=sum_{l in mu} gcd(l,j) for each still-available j<=p. The existing exact quotient preserves every future insertion weight.

But all *completed* tails now have the same mass p. Define the projective responses

    U_j = R_j − j R_1 = R_j − j r,  j odd>=3 still available, j<=p;
    tilde w(mu)=w(mu)·2^(rp).

The all-ones completion uses exactly the response rp. Every other completion nu has normalized cross exponent sum_{j in nu} U_j. Thus two histories of fixed d and stage have the same projective response iff their entire vectors U agree. Sufficiency is immediate. For necessity compare the all-ones completion to the completion containing one j-cycle followed by p−j ones. The ratio between their future interaction factors is 2^U_j; internal weights of those completions cancel when comparing histories. Therefore this quotient is **minimal for preserving proportional full-completion responses**, not merely sufficient. This differs from the earlier wordwise exact-response quotient, which was minimal for *unrenormalized* future insertions. The discarded scalar r costs nothing after this rescaling.

## 2. Integer recurrence

Store the total integer W(d,U)=sum over histories of d! tilde w. This is integral because d!/z is the permutation class size, and the rescaling multiplies by a nonnegative integer power of two.

When adding c cycles of the current length l, let d'=d+cl, p'=N−d'. Set U_1=0. The state transitions by

    U'_j = U_j+c(gcd(l,j)−j)
    W' += W · [(d')!/(d! l^c c!)] · 2^[ c(l−1)/2+l binom(c,2)+c U_l+c p' ].

The factorial ratio is integral (choose and cycle the cl additional labels). The exponent may be negative. Such a right shift is nevertheless exact: term by term the destination exponent is e(new)+(r+c)p'>=0, and the common multiplying power already cancels against the source's powers of 2; aggregation preserves divisibility. In implementation assert zero shifted-out bits. If l=1, c=p is forced and the destination U is empty. Finally divide W(N,empty) by N!, yielding exactly A000568(N).

Proof of the extra c p' term: the cross exponent before rescaling is cR_l=cU_l+cl r. The rescaling quotient adds (r+c)p'−rp, so the sum is cU_l+c p'. Thus no actual cycle-count coordinate remains. This normalization exploits fixed total remaining mass; it would not legitimately erase r in pair-free-core substitutions with a separate size excess, or in a multi-target response polynomial without another register.

## 3. Exact state comparison and coefficient audit

All runs use the same descending stages including forced unit completion; baseline is the existing absolute response quotient with d!-scaled integer weights implemented in the same language. The new computation is not being compared to the March Fraction timing. Observed state and transition counts below:

| N | absolute peak | projective peak | absolute transitions | projective transitions |
|---:|---:|---:|---:|---:|
|20|32|19|157|142|
|40|130|105|1403|1229|
|60|420|361|6563|5499|
|80|1227|1012|22355|18109|
|100|2953|2721|62766|50044|
|150|20052|18207|508511|408336|
|200|96836|95709|2774075|2303248|
|201|100006|98850|2861990|2377949|

Both algorithms produce exactly the same complete decimal coefficients in these eight independent target runs. All seven N<=200 values also agree byte-for-byte with the pinned [October receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/tournament_future_boundary_20261020/receipt.json). At N200 the projected quotient saves 470,827 state transitions, about 17%, but only modest peak-state memory there. The algorithms avoid a visit to each of the 487,067,746 odd partitions. At N201 the identical 5,674-digit outputs are recorded below, an extension of the pinned October 200-order receipt, **not a claim of exceeding the current public OEIS record**.

## Reproducible integer algorithm

```js
function solve(N, projective=true) {
  const fact=[1n]; for(let i=1;i<=N;i++)fact.push(fact.at(-1)*BigInt(i));
  const gcd=(a,b)=>b?gcd(b,a%b):a, low=projective?3:1;
  const start=N%2?N:N-1;
  const width=(l,p)=>Math.max(0,Math.floor((Math.min(l,p)-low)/2)+1);
  let M=new Map([["0|"+Array(width(start,N)).fill(0).join(","),1n]]);
  for(let l=start;l>=1;l-=2){
    const next=new Map(), facCache=new Map();
    const g=Array.from({length:width(l,N)},(_,i)=>
      gcd(l,low+2*i)-(projective?low+2*i:0));
    for(let [key,w] of M){
      let [ds,s]=key.split("|"),d=+ds,p=N-d,U=s?s.split(",").map(Number):[];
      for(let c=0;c*l<=p;c++){
        const d2=d+c*l,p2=N-d2;
        if(l===1 && p2!==0)continue;
        const e=c*(l-1)/2+l*c*(c-1)/2+
          c*(l<low?0:U[(l-low)/2]||0)+(projective?c*p2:0);
        const fk=d+","+c;
        let f=facCache.get(fk);
        if(f===undefined){
          f=fact[d2]/fact[d]/(BigInt(l)**BigInt(c)*fact[c]);facCache.set(fk,f);
        }
        let v=w*f;
        if(e>=0)v<<=BigInt(e);
        else{const t=BigInt(-e);if(((v>>t)<<t)!==v)throw Error("not integral");v>>=t;}
        const u=Array.from({length:width(l-2,p2)},(_,i)=>U[i]+c*g[i]);
        const key2=d2+"|"+u.join(",");
        next.set(key2,(next.get(key2)||0n)+v);
      }
    }
    M=next;
  }
  const sum=M.get(N+"|");if(sum%fact[N]!==0n)throw Error("not Burnside integer");
  return sum/fact[N];
}
```

Three archive lenses:
- [THM-514 unit-tail and prime-tail ladder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-514-the-a000568-unit-tail-core-kernel-and-prime-tail-ladder.md) gives the all-ones baseline. We now use it as a projective normalization of *every earlier* tail, not only the last stage.
- [THM-516 totient quadratic core](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-516-burnside-core-kernel-phi-reframe.md) explains the exact GCD interaction; subtracting jR1 gives the new discounted response.
- [Oct 20 live-divisor transfer](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/defect_boundary_20261020/boundary.md) drops coordinates that no continuation can see. We additionally merge different histories with the same *ratios* on all full-size completions.
- Weil's [subgroup-marked attachment ambiguity](https://github.com/eliottcassidy2000/each-problem/commit/b4c35f9ea3f493aabeed23bc4a8b7f5b4a631f7f) is an opposite case: element observations genuinely forget stabilizers. Here we characterize the loss explicitly, and the scalar normalization is harmless only for total fixed-degree enumeration.

Next: choose a pivot tail other than all ones and optimize elimination order jointly; any reference completion defines the same projective equivalence at fixed stage, but implementation costs may differ. For signed excess-substitution an extra register is needed. No all-order polynomial complexity or exact class reconstruction follows.

## Exact coefficient at N=201

Both integer quotient algorithms agree on this decimal value:
```
3182937775870814804863914073755640277156814475104696960284051244421571519504255976547452019767098977702118950711513786924331248409008291528767337674347226219281584468130368174239465499280275486309616395486079241690516957063903666123459304787827538185692925794456058724739822295587219731792856226014749057586457356960968213556266899353013062527034161176999197559249639061657903994008588008779570576636490000885107508333285814618960179047532904368442828206212473036299667307654766141088774698630907580250301992302350030184312747617607398262408051909914676300687943098416567753101540493804559652647636185041839412498040418699877495023476674748276806994482664288982085655982350995319471205729414973377805117643035703045694061296023912969994650472556409671972809468992857490963476437550441494755575044646561678810995982558862955820872997725184519034479271478740898480247699922858513742784717980249907663883985344539981586847992536251538519888017934318229042832151476802568035179070568012983678116745543601341558519515114293120577825501953737151131974713027776375262924082176478699009638337748530174723885574533604009146104585093075086483292963046943164776961088123849726318619672851767653406295105224567357700508732939776435256103265852036867694671655994064240357492850525686092255815566931960313300880944446878027774751912409093093392093615882677827827465923717148436301341560870334678329306574407507620005332952733421814662225103653773250267614422138368954039881286860407355032732525194780855824110604511602234017679726510111452943616323783438960428789231859291198388263321879684122253133471612564807119808808318871972706610778755452657834673984827430280443199369837076814783514743460017362528867876435682980683450788062860255327067142585413500688281362028973840128105721359966990803754824852595741352865581226388885156179061737717369848344602160713976732854622652072960282660074879809546576281425725862190400115906166614472334230334295341015991068844680778366616866617604512933041112399834708156374095500272368121323275364207603516108265535212531007797125495201509352464969467103586673922074422956460060329111941991748119721643267860102400321038407521998739140183797507551643369351106372367752470406559340377168719227663868409404326388113764388521133431722205420829195671873290899659438561251382943659065796334110130396642633419108864871978236309360609476326004272040647603818259621209082180625049651780246571884240683812587426788584097594458355012013532669198186775137676518132407951899333326524559864337761832593749339565020759861794502812629619644339138318344141610536391961307025482278853903995477980031895050822945565062015602666915231444861780275981802959810258778335429431269501555665125763688500744772033056551302074242999077981005748979561140154535846590423708210417571806472524559606665976981047068337426697115413956985607114077415203845192484504568982682254125768650834539144539196916639283992653228938806592056093513927017911909080358836614076039706178080659017169830566395281757309691045326690050586528830117988840910335597781641619887654998589906388560526144008077740503056993154704523662236056239244494818627335680424280954092371245687973220002542919263151452410444617530832451675108675439875574902329526548682272692203249294881145103813984738742189414063393493575213386731912224743471853535911812008267231239943774604657107033408278288352765730305722702776344639854473488587301303467642658550839726007302500222916498813758913289997168397184986468706094500009595123272377231146489711875348910473788820774307229380614816261783316696093835259539789008279961757823013507410494473118978824018337276198887082591557489972774401219741967981485816778865668336126383475014567477644870703088468036247614255148881477969711054369407023093065757269960112554824880360852396504434307472220629915204570212495010589712420010792150928161299224574221528769709843613497312456456341056687584007726762970965982350107741065468589717111117575154524967955099746140611021929538741762320597826431431486054332312113090927356012677406872689376421607362370252128879509722920266869163950194899904437441861591734307288240373195829367186215833510421453949591994477023381635434796907971264421154237703609576856937361830318370334212316108424438069202336685583386178333177949334610274391085970106240583082386286411373168274381513234126921744503852772559546475096425991867476132010272006944252455328062029330480253672297730442135260639909844211748460976398529762333130634249986307386978772724519016613824900386538939137399789173388618513984457862390412835305608172780081277920071746228455644897288674100930960813902037360034710826072634280011927147724634344640023777645534185182230377029955411405119171235530781837604479583628091364312431880199733910650198534532495342395300427215792857852443752839382413365443034994027501008152134384293747011634376671957851579171576085443711635896656317993319291410192690008918769398240886800619812302289488345157812550680624405340003470480617292372940849189239221747062212412692970127289837471595986493499233623542399574450957104274406196701697228695129530661959422951634139168195942812514612806669975029950941829071741133534776340014537503483730864979518669995450769576954984870318119818739494096727902742730643926302435933414918218762994686545713469498276594909652060382632742769685514996207180905592301849498251755588363323055281315420392978035440453879769274682397137033736273874024477991106108384652625626478645936330384640971597314713376901544361131782329264707901130102182236025524836385961405226484067325736348639795850433622267800605882984078963139920741441861869317638878123249713255738921907484157773758186930438958245597656952698748154517768242200576
```
