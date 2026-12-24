# S5964 — sharp order rail for equal third and fourth slot reads

**Theorem.** Equality of the first AND third ordered path-cover counts forces tournament orders to be congruent modulo 4, for arbitrary tournaments. This is sharp even when additionally requiring the second and fourth reads to coincide: explicit ordinal packets differ in order by precisely 4 while all first four reads agree. Consequently any sequence of up to three return-ring wrappers on either packet gives the same H, and independent packet substitutions yield arbitrarily long progressions of strong orders with difference 4. For two-read equality there is a shorter unit-order switch than the archived 24/25: **17/18**. The stronger third-read rail has an explicit 570/574 switch. No assertion about minimum possible packet sizes or primality of resulting H.

Source [return-ring order intervals](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_return_ring_order_intervals_20261209/README.md). The source's two-read freedom deliberately leaks under a second wrapper via R3. Here repair it with actual new packets, then test R4 too.

## 1. A universal hidden order mark

Write R_j(T)=sum_P 2^|P| j^(n-sum_{C in P}(|C|-1)) over disjoint odd-cycle packings. For odd j, j^2=1 mod8, so changing the exponent by an even number does not change the corresponding power modulo8. More precisely j is invertible modulo16, its even powers are 1 or 9, and each nonempty packing carries an even coefficient. Thus for every tournament and every odd j,
```
R_j(T) = j^n H(T) mod16.
```
Since H is odd by the same packing identity, j=3 reads n mod4 by ord_16(3)=4. If A and B have the same H and R3 then their orders differ by a multiple of 4. This rules out a unit or two-step order switch surviving *two* arbitrary return-ring wrappers if its first and third reads must agree. It does not rule out accidental equality for some particular wrappers.

The full wrapping identity from the source is (for t>=1)
R_j(F_t(A))=j[((j+1)^t-j^t)R_(j+1)(A)+((j-1)^t-j^t)R_(j-1)(A)+(3j^t-(j+1)^t-(j-1)^t)R_j(A)].
For a nonempty board R0=0. Thus equality in R1..Rk propagates to equality in R1..R_(k-1), and so on; all results remain strong because the return ring connects the three nonempty blocks. Interpose any common ordinal sums at each layer: all R_j multiply under ordinal sums, preserving equality. Concatenate m independent packet choices (any mix) first; the same value is obtained at all m+1 orders separated by the packet-size difference, after the common wrappers. This keeps named actual SCC orders, not merely a polynomial in formal variables.

## 2. Physical certificates for the sharp rail

For k=2: take two copies of the order-six strong atom with outgoing masks (14,12,56,48,35,3), whose (H,Q)=(45,432), and five singletons. Compare the ordinal sum of three C3's, the pinned-cycle order-four atom (5,32) and the order-five atom (15,108). The orders are 17,18, both (H,Q)=(2025,5971968). F1 gives the same H=5973993 at strong orders 19,20; m choices give a full interval of m+1 orders. This is an improvement over the 24/25 packet in the linked source, not a global optimality claim.

For k=3, the literal signed-multiplicity certificate below gives orders 574 and 570. Every listed atom has at most eight vertices. Fourth-read equality is not needed for this switch. For k=4 the second signed-multiplicity certificate below gives orders 546442332232305 and 546442332232301. The enormous size is intentional: it proves the exact minimum *difference* 4, not efficiency. It comes from combining two distinct kernel vectors with size differences 1193432 and 1150276 using 118370*1193432−122811*1150276=4. Positive and negative coefficients are converted to ordinal concatenations, no graph with negative multiplicity. The relation reduces both prime-valuation vectors identically. The resulting H values can be composite; no prime assertion.

The search used factor-valuation column dependencies for R1..Rk. Include all 16,384 pinned-cycle orientations at seven vertices and all such orientations at lower orders, then 16,000 deterministic sampled order-eight masks (LCG seed1729). Including singleton and TT2 yields 1,590 distinct (order,R1,R2,R3,R4) profiles. The <=7 bank has 156 profiles; exact rational elimination gives rank154 for R1,R2,R3, and both dependencies have zero size difference. Thus on this entire small-atom bank no three-read size change is possible. This is a scoped computation, not an obstruction on larger cores. Smooth-factor screening at cap31 supplied a rank31, 45-column three-read bank, and lattice reduction found the 570/574 packets. Smooth cap101 supplied the four-read relations. The proof does not depend on completeness of the order-eight sample, floating point lattice reduction, or the search order: independent exact DFS and BigInt convolution on all 87 distinct selected atoms verify every certificate below.

## 3. Standalone exact replay

Each line is [order, pinned-cycle chord mask, signed multiplicity]. The mask uses lexicographic free pairs, skipping consecutive pairs and (0,n-1) of the pinned ascending directed cycle. A 1 reverses the increasing arc. Orders 1 and 2 mean transitive singleton/pair. The sign chooses the side of the ordinal sum. For the enormous packets, factorization checks equality without ever expanding the packet, and no probable-prime test is used. The replay computes subset Hamiltonian path counts via explicit directed-path DFS, then successive subset convolution; verifies all valuation differences and orders. It takes only small-core computations.

```js
const C2=[[1,0,5],
[3,0,-3],
[4,0,-1],
[5,4,-1],
[6,52,2]];
const C3=[[1,0,7],
[2,0,2],
[3,0,-37],
[4,0,-8],
[5,2,-3],
[5,10,18],
[6,0,-2],
[6,8,14],
[6,12,2],
[6,25,3],
[6,52,6],
[7,16,1],
[7,64,4],
[8,333489,-10],
[8,979606,-7],
[8,231808,2],
[8,209068,-1],
[8,417968,-3],
[8,185564,2],
[8,916478,-2],
[8,154012,-4],
[8,339626,8],
[8,34276,7],
[8,396224,-1],
[8,420074,7],
[8,6623,-4],
[8,346571,-8],
[8,4070,6],
[8,1045488,2],
[8,917537,-2],
[8,937779,-6],
[8,1048544,-2],
[8,980512,2]];
const C4=[[1,0,"367664306272"],
[3,0,"-7825868957591"],
[4,0,"-3224817054781"],
[5,4,"3212109461022"],
[5,10,"-5135706602982"],
[6,0,"1700720774390"],
[6,8,"6044838075197"],
[6,12,"-3506497269139"],
[6,13,"5047910358739"],
[6,16,"-885215150199"],
[6,21,"1132822796569"],
[6,25,"-600954921472"],
[6,36,"-2721036524300"],
[6,52,"604530083861"],
[7,16,"-1158043459023"],
[7,20,"626394680307"],
[7,46,"-53047958150"],
[7,89,"1747279792263"],
[7,176,"-3018317634065"],
[7,259,"3506497269139"],
[7,392,"2285448225817"],
[7,451,"1064399182495"],
[8,937349,"1336533344610"],
[8,676367,"-418081059355"],
[8,426185,"759042218837"],
[8,1045626,"1120885111956"],
[8,333489,"-95446191227"],
[8,753106,"2721036524300"],
[8,525065,"1221049043322"],
[8,847522,"2539399430871"],
[8,174838,"2373674472570"],
[8,979606,"-836444691734"],
[8,231808,"-3631181573330"],
[8,32477,"-1221049043322"],
[8,251102,"-1295851025881"],
[8,417968,"-7611658161549"],
[8,552646,"806999768036"],
[8,1017399,"-560899177499"],
[8,1046548,"-885215150199"],
[8,206023,"2060438227406"],
[8,509138,"2216049939727"],
[8,916478,"-2021717538490"],
[8,125404,"-2721036524300"],
[8,491260,"3506497269139"],
[8,49561,"1681784289455"],
[8,717619,"-1120885111956"],
[8,326632,"2094641843993"],
[8,154012,"-824298148792"],
[8,881169,"-1097087552568"],
[8,339626,"757199351517"],
[8,623456,"-1651170168846"],
[8,34276,"6662262087266"],
[8,973175,"-1644257369036"],
[8,396224,"1222877577163"],
[8,558642,"1206840536712"],
[8,702516,"904921544213"],
[8,729667,"-232231990446"],
[8,23674,"-3506497269139"],
[8,911618,"626394680307"],
[8,874980,"-626394680307"],
[8,500523,"-3391273016934"],
[8,54654,"-885215150199"],
[8,946944,"1663498950967"],
[8,475287,"1233836494499"],
[8,346571,"-641715050229"],
[8,884761,"1044475739662"],
[8,270028,"-2053216235371"],
[8,166941,"-1980076928680"],
[8,953256,"-4332994572978"],
[8,1045488,"-3026192820249"],
[8,1807,"-464820268588"],
[8,68803,"-2285448225817"],
[8,264423,"885215150199"],
[8,375770,"2355339990920"],
[8,7167,"4276488167133"]];
function board(n,m){
 if(n===1)return [0];if(n===2)return [2,0];
 let A=Array(n).fill(0),b=0;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let flip=j===i+1?false:i===0&&j===n-1?true:!!(m>>b++&1);
  if(flip)A[j]|=1<<i;else A[i]|=1<<j}
 return A;
}
function read(n,m){
 let a=board(n,m),N=1<<n,h=Array(N).fill(0n);h[0]=1n;
 function dfs(end,s){h[s]++;for(let j=0;j<n;j++)if((a[end]>>j&1)&&!(s>>j&1))dfs(j,s|1<<j)}
 for(let i=0;i<n;i++)dfs(i,1<<i);
 let v=h,res=[h[N-1]];
 for(let j=2;j<=4;j++){
  let w=Array(N).fill(0n);
  for(let s=0;s<N;s++){let t=s;while(true){w[s]+=v[t]*h[s^t];if(t===0)break;t=(t-1)&s}}
  res.push(w[N-1]);v=w}
 return res;
}
function factor(v){let f=[];for(let p=2n;p*p<=v;p++)while(v%p===0n){f.push(p);v/=p}if(v>1n)f.push(v);return f}
let memo=new Map;
function val(n,m){let key=n+","+m;if(!memo.has(key))memo.set(key,read(n,m));return memo.get(key)}
function check(c,k){
 let P=Array.from({length:k},()=>new Map),pos=0n,neg=0n;
 for(const [n,m,v] of c){
  let e=BigInt(v);if(e>0)pos+=BigInt(n)*e;else neg-=BigInt(n)*e;
  val(n,m).slice(0,k).forEach((q,j)=>{for(const p of factor(q))P[j].set(p,(P[j].get(p)||0n)+e)})
 }
 if(P.some(m=>[...m.values()].some(x=>x)))throw Error("unequal");
 return [String(pos),String(neg)];
}
console.log(check(C2,2),check(C3,3),check(C4,4),memo.size);
// ["17","18"] ["574","570"] ["546442332232305","546442332232301"] 87
```

## 4. Bridges / next target

[Old two-slot switches](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_return_ring_order_intervals_20261209/README.md) retained only h,Q; [S5962 paired mesh](https://github.com/eliottcassidy2000/each-problem/commit/871a74b4eda6fb225c191c55e2f789faffc8698e) keeps a four-state *marked* register rather than a three-slot polynomial. [S5963 signed-root repair](https://github.com/eliottcassidy2000/each-problem/commit/b9bc062f9c5c5aadd2064cf4fffeb03f420b99ba) exposes an invisible length bit intentionally, whereas this order rail makes up to four reads identical. Cauchy's S294 central-factorial diagonal emphasizes the exact integer evaluation ideal; Kaczynski's S224 exponent birth bank uses min-plus on actual strong atoms. Hardy's S302 third-bin rigidity rules out proportional nontransitive replacement of a single transitive module. These packets combine many different nontransitive atoms instead; no contradiction. The universal third-read mark explains why the two-step order rail cannot simply be made unit-width at depth two. Future aim: reduce the size of the four-read certificate and determine whether the same sharp difference survives every fixed finite read depth. Full polynomial equality forces identical degree n and is impossible across different orders.
