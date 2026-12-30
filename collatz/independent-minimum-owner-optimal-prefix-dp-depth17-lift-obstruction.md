# Minimum-owner optimal-prefix DP, depth 17 census and delayed-block lift obstruction

30 December 2026. Independent extension of [physical minimum-owner inverse-clock optimum](https://github.com/eliottcassidy2000/each-problem/commit/20bd0fea65610c5d2d25cb2904ad014ffb3ca15a). The source gives a rigorous minimum-K, maximum-carry necessary condition through a physical horizon and an exhaustive depth-16 census. Here we use an optimal-state dynamic program rather than enumerate all compositions, verify all its ascending counts and masses, add depth17, and give an exact obstruction to translating standalone forbidden blocks to arbitrary later positions. This is not a Collatz proof.

## 1. One-state optimal receipt compiler

For a word of length j with total K and affine carry C, the terminal residue a=2^(-K)C mod3^j. Append exponent k≥1 to get

    K'=K+k, C'=3C+2^K,
    a'=(3a+1)/2^k mod3^(j+1).

These formulas operate on the marked residue even though the carry is not reduced. For a fixed final horizon m and total cap L=floor(log₂3^m), at intermediate depth j keep states with K≤L−(m−j); every suffix requires at least m−j units. For each residue, retain only one pair (least K, greatest C among ties). The source prefix-compatibility argument proves this is exact: if another prefix has the same residue and lower K, then appending the same suffix retains the final residue and lowers total K. If K ties, increasing C strictly increases the final carry. A discarded state therefore cannot produce a later optimum. The replacing word need not itself be pure-ascending, which is why **all** intermediate receipts fitting the horizon cap are included, and the ascending flag is kept separately.

The carry determines every earlier prefix sum K_i, 1≤i≤j−1: subtract its first term 3^(j−1), then the valuation of the remaining sum is the next K_1 (all later K_i strictly larger, coefficients odd). Subtract that term and repeat. Together with K this recovers the entire valuation word. Thus there is no multiplicity or ambiguous ascending flag at an identical optimal pair.

The final optimum condition actually implies all earlier ones, so intersecting all prefix gates cannot shrink the final optimum census. The dynamic program implements that intersection **by pruning**, rather than testing only final words after expanding all compositions.

## 2. Exact results through depth17

Let A_j be the number of pure-ascending words (2^K_i<3^i at each prefix), O_j the number of those satisfying all lex optimum gates, and p_j,q_j their normalized odd-Haar masses, respectively. Every word is one odd dyadic class of mass 2^(-K), so these are exact sums, not inferred relative frequencies of integer orbits. The common denominator in the last two numerical columns is 2^L_j, L_j=floor(log₂3^j).

| j | A_j | O_j | mass numerator p_j | mass numerator q_j |
|---:|---:|---:|---:|---:|
|1|1|1|1|1|
|2|2|2|3|3|
|3|3|3|4|4|
|4|7|6|13|12|
|5|12|10|19|17|
|6|30|24|64|55|
|7|85|67|226|189|
|8|173|137|367|304|
|9|476|378|1295|1064|
|10|961|768|2114|1735|
|11|2652|2128|7495|6141|
|12|8045|6459|27328|22350|
|13|17637|14195|46611|38137|
|14|51033|41117|168807|138062|
|15|108950|87977|286581|234616|
|16|312455|252485|1037374|849219|
|17|663535|537361|1762293|1444296|

At depth16 this independently reproduces the source's 59970 exclusions and 849219/2^25 kept mass. At depth17, 126174 pure-ascending words are excluded; the kept mass is 1444296/2^26≈.0215216875, or .8195549775 of the unfiltered rising mass. The conditional Shannon entropy of the dyadic word distribution is E[K]+log₂(total mass). At depth17 it is 18.590792 bits unfiltered, 18.270962 bits filtered. These finite entropy values and the relative mass near .82 are not evidence by themselves of an improved asymptotic exponential rate.

At final horizon17 the DP retains 1742432 optimal residue pairs, whereas the original enumeration would inspect 3124550 total compositions within the final K cap. The exact carry guard from the source at j=17 has first crossing K=27 and C_max=88068513601, giving floor(C_max/(2^27−3^17))=17344. All prior cutoffs are smaller. Therefore every physical minimum owner n>17344 must have pure ascending slopes through 17 and satisfy these exact gates (horizon17≤2n).

## 3. First forbidden-prefix bank and a genuine uniform mass saving

Record the first bad prefix (pure asc, all proper prefixes optimum, itself not optimum). These prefixes are prefix-free. The following exact first-bad counts and dyadic mass numerators (common denominator 2^L_j) are obtained by extending the previous kept state histogram and subtracting the current kept histogram:

| j | first bad words | first bad mass numerator |
|---:|---:|---:|
|4|1|1|
|5|1|1|
|6|2|3|
|7|3|7|
|8|3|7|
|9|4|15|
|10|4|15|
|11|5|31|
|12|23|86|
|13|39|104|
|14|108|291|
|15|194|391|
|16|611|1268|
|17|931|1657|

The summed disjoint first-bad mass through17 is exactly 2447817/2^26≈.03647531569. For every m≥17, append any pure-ascending suffix of length m−j to each first-bad prefix of length j. The total word remains pure ascending but remains lex dominated, by prefix compatibility. The concatenation events are disjoint across this prefix-free bank and their dyadic masses multiply, by the exact geometric word probabilities. If b_j is first-bad mass, this proves

    q_m ≤ p_m − Σ_(j≤17) b_j p_(m−j)
        ≤ (1−2447817/2^26) p_m.

The last inequality uses monotonicity p_m≤p_(m−j), because pure ascent at length m implies pure ascent of every prefix. This is an unconditional all-length **constant-factor** improvement for the symbolic guard. It does not iterate into exponential improvement: the next section explains why the same bad blocks need not be bad when encountered later.

## 4. Exact obstruction to replacing arbitrary later blocks

Suppose a prefix P of length l precedes a block w of length m. Write a_P for the prefix terminal residue mod3^l, and (K,C),(K',C') for w and a competing block w' of the SAME length, with the same standalone terminal residue mod3^m. Denote their forward affine maps f(x)=(3^m x+C)/2^K, f'(x)=(3^m x+C')/2^K'. They map the preceding cylinder a_P+3^l Z_3 onto cylinders modulo3^(l+m). Those longer cylinders coincide if and only if

    (2^(-K)−2^(-K')) a_P
      +(2^(-K)C−2^(-K')C')/3^m ≡0 mod3^l,

where inverses and division by the known factor3^m are in Z_3. This follows by subtracting f(a_P),f'(a_P) and dividing the difference by3^m. Appending any common later suffix multiplies their residue difference by the corresponding power of3 divided by a unit, so it cannot turn a failed earlier lift into cylinder equality.

If K>K', put Δ=K−K'. For Δ odd, the linear coefficient is a 3-adic unit, so exactly one preceding residue mod3^l permits this replacement. For even Δ its valuation is v=1+v_3(Δ/2), by LTE. A solution exists precisely when the constant term is divisible by3^min(l,v), in which case exactly3^min(l,v) preceding residues work. For K=K', it instead requires v_3(C−C')≥m+l (with identical carries trivial). Thus a fixed strict tie competitor can only be used in bounded positions. These are named lift conditions, not independent probabilities of physical root phases.

**Example.** The first dominated block w=(1,1,1,3), K=6,C=65, and w'=(1,1,2,1), K'=5,C'=73, share standalone target residue20 mod81. Their linear coefficient is −1/64 and the constant term after division by3^4 is also −1/64. Hence their delayed replacement is legal exactly when a_P≡−1 mod3^l. That residue has unique minimum-K receipt consisting of l ones: with all k=1 the carry is 3^l−2^l and the residue is −1, while K=l is the smallest possible total and has just one composition. On prefixes which are already optimal, this particular replacement can therefore fire only after an entirely all-ones prefix. It is **not** a rule forbidding the named block at arbitrary positions.

This is the arithmetic reason a standalone minimum-owner forbidden prefix is not immediately a subshift forbidden block. A new proof would have to show that sufficiently many *actual preceding ternary residues* permit some competing replacement; iterating a fixed local count or assuming residue independence does not supply that.

## 5. A finite competitor bank has an unconditional delayed-occurrence tail bound

For a fixed strict-saving pair with Δ=K−K'>0, let v=v_3(2^Δ−1), where v=0 for odd Δ. The delayed lift condition admits at most 3^v preceding residues mod3^l, regardless of l. Each of those residues has at most one lex-optimal length-l receipt (the reconstruction in §1), and any length-l receipt has K_prefix≥l. Its normalized odd-Haar cylinder mass is therefore ≤2^(-l).

For any L≥0, the union of events that an already-optimal prefix of some length l≥L permits this particular delayed replacement has absolute normalized odd-Haar mass at most

    Σ_(l≥L) 3^v 2^(-l) = 2·3^v·2^(-L).

Requiring the specified subsequent block can only reduce the event; no independence is required. For a finite bank of such competitor pairs, sum this bound over pairs. Every strict equal-K pair has a finite delayed-position cutoff l≤v_3(C−C')−m from §4; thus the entire finite equal-K bank contributes nothing above its maximum cutoff. The exponential tail is an absolute bound on already-optimal prefix events in the underlying 2-adic word distribution, **not** a conditional bound after conditioning on long ascending or actual nonconvergent words. It shows why a fixed finite bank of delayed competitors cannot automatically yield repeated independent exclusions at large positions; an unbounded bank may behave differently.

## 6. Independent exact DP replay

All carry arithmetic below is exact Number integer arithmetic through depth17 (the source's formula bounds all carries by <2^37 at the chosen horizon). Modular division by two uses parity addition then division, avoiding the potentially large residue product at depth17. The output is reproducible in plain Node.

```js
let m=17,L=26,lex=new Map([[0,[0,0,true]]]),
    ascHist=new Map([[0,1]]),prevHist=new Map([[0,1]]),sum=0;
for(let j=1;j<=m;j++){
 const mod=3**j,cap=L-(m-j);
 let loc=0;while(2**(loc+1)<mod)loc++;
 const next=new Map();
 for(let [a,[K,C,asc]] of lex){
   let b=(3*a+1)%mod,d=3*C+2**K;
   for(let k=1;k<=cap-K;k++){
     b=(b+(b%2)*mod)/2;
     let J=K+k,t=next.get(b),flag=asc&&2**J<mod;
     if(!t||J<t[0]||(J===t[0]&&d>t[1]))next.set(b,[J,d,flag]);
     else if(J===t[0]&&d===t[1]&&t[2]!==flag)throw Error("flag");
   }
 }
 lex=next;
 let ah=new Map();
 for(let [k,c] of ascHist)for(let J=k+1;J<=loc;J++)
   ah.set(J,(ah.get(J)||0)+c);
 ascHist=ah;
 let nc=0,na=0,W=0,V=0,WK=0,VK=0,en=0,e=0,hist=new Map();
 for(let [J,c] of ascHist){let w=c*2**(loc-J);nc+=c;W+=w;WK+=w*J;}
 for(let [k,c] of prevHist)for(let J=k+1;J<=loc;J++){
   en+=c;e+=c*2**(loc-J);
 }
 for(let [a,[K,C,f]] of lex)if(f){
   na++;let v=2**(loc-K);V+=v;VK+=v*K;
   hist.set(K,(hist.get(K)||0)+1);
 }
 prevHist=hist;
 sum+=(e-V)*2**(L-loc);
 console.log({j,states:lex.size,nc,na,W,V,den:2**loc,
 firstBad:en-na,badMass:e-V,cumulativeUnits:sum,
 Hraw:WK/W+Math.log2(W/2**loc),Hopt:VK/V+Math.log2(V/2**loc)});
 if(j===16&&(nc!==312455||na!==252485||V!==849219))throw Error("m16");
 if(j===17&&(nc!==663535||na!==537361||W!==1762293||V!==1444296||
   lex.size!==1742432||sum!==2447817))throw Error("m17");
}
```

## 7. Independent physical counting check (not a new exponent claim)

As in the earlier peer owner-count work, actual component minima obey a stronger total-clock guard than general 7/4 no-return seeds. Here is an independent replay of its exponent without requiring a pure-slope guarantee. In dyadic shell X=2^ℓ, all forward states of any owner n≥X are ≥n. Hence K_m≤a_X m, a_X=log₂(3+1/X). Choose m=floor((ℓ−1)/a_X). Every passing word's dyadic period divides X, so the shell count is exactly bounded by X/2 times odd-Haar passing mass. Compare geometric P(k)=2^(−k) with geometric of mean a_X: the likelihood ratio on K≤a_X m is ≤g(a_X)^m, g(a)=(a−1)[a/(2(a−1))]^a, for 1<a<2. Thus #owners in shell=O(X^H₂(1/a_X)); because a_X=log₂3+O(1/X), this gives O(X^σ), σ=H₂(1/log₂3)≈.9499555272. Summing dyadic shells gives finite owner τ-zeta for any τ>σ. This is a physical component-minimum count, not a theorem for the entire canonical S seed bank, and is an independent check of a previously obtained exponent rather than a new exponential improvement from lex pruning.

The missing bridge remains global: minimal owners are sparse, but we have neither shown their number is one nor paid every physical basin feeding them. No unrestricted Collatz claim.
