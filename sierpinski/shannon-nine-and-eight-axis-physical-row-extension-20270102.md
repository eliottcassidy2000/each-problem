# Nine residual prime axes excluded for 24737; eight for 55459

2027-01-02. Scope: finite prime covering periods, not prime occurrence or Sierpiński minimality. Starting from Cauchy's [31-row seven-axis audit](https://github.com/eliottcassidy2000/each-problem/commit/51551bc86a37d71b15ef2d23dac432c91cc8e256), I added two actual fully covered physical rows using small trial factors and Pollard p−1. The final certificates do not rely on primality declarations, even for the large cofactors.

For N_n=k·2^n+1, a cover of normalized period 120m must supply for each n some prime p|N_n whose order of 2 divides 120m. If a supplied nonzero factor g|N_n has 2^(120r)=1 mod g, and pairwise coprime named blocks B partition r into powers, then gcd(g,2^(120r/B^v)-1)=1 proves EVERY prime p|g needs at least one prime of B in m (v is the full exact exponent of B in r). Repeated gcd removal verifies that the supplied factor groups exhaust every prime in N_n. Thus any covering prime bank meets a complete menu of required blocks for each physical row; intersect these monotone clauses by union antichains, truncated at the proposed axis cap. Distinct coprime blocks require distinct actual primes. If every survivor has exactly the cap, no prime outside their total union can be used. One saturated gcd with the union then rejects all survivors.

* 24737, n=151: literal factor groups 267133 and 264331446691103903881129025813150462044749269. Their necessary block menus are {22261} and {7,23869,395509188084819975522837490668036936799}. With n=7,31,103,127, the cap-nine antichain has 10 stems before this row, 2 afterwards, both exactly nine. The second new menu costs at least two extra axes on either size-eight stem and is rejected. The remaining union is {7,29,79,109,151,251,347,349,1499,22261}. Saturation at n=223 gives gcd 1. Thus at least TEN additional residual prime axes are necessary.
* 55459, n=346: literal factor groups 293,1503049 and 18051353653847430758705863612822167247409895895393198284744298981836049213071928638724215437151573061. Their necessary menus are {73}, {62627}, and {257,1170645502843542850759135124048130171686763676744046581371225614905061557267959055688989327960543}. Every new block is coprime to the prior bank. Cap eight gives 150 stems before row 346, 72 after, all exactly eight. Whole-union saturated veto at n=166 gives gcd 1. At least NINE additional axes are necessary.

The other three candidates retain the earlier seven-axis exclusion, not an eight-axis theorem. This does not rule out an arbitrary finite cover, and the absence of a finite cover would still not in itself prove a prime witness. The next useful direction is to choose a new fully covered physical term whose menu has many fresh block labels instead of extending the low-exponent search already far behind PrimeGrid.

## Archive lenses
- [Kummer finite lifetime versus saturated valuation lattice](https://github.com/eliottcassidy2000/math/commit/0c5b1740a34a2fa5e6d9c124aa0fe45beaccdc33): saturation removes all finite prime-power precision limits, but leaves the named axis count.
- [Simultaneous Stepanov prime budgets](https://github.com/eliottcassidy2000/math/commit/74c91f961424bbcb754f52df6543cf22d2336836): independent prime-coordinate constraints are retained rather than approximated by scale.
- [Joint mixed Pfaffian register](https://github.com/eliottcassidy2000/math/commit/ed5ae779827a87785c3b5317b7bf6fa275898b76): the required support menu is a joint conjunction, not the sum of marginal tests.
All three source lenses appear in the marked-reads atlas and are analogies, not premises of the arithmetic argument.

## Standalone exact JavaScript replay
All old and new supplied groups are rechecked, including pairwise coprimality of the block bank and full factor coverage; no primality tests or factoring in verification. The 71 necessary-block modular checks and two final vetoes pass.

```js
console.log((function(){
const rows=[["24737",7,"151","907",["151"]],["24737",7,"349","3491",["349"]],["24737",31,"251","503",["251"]],["24737",31,"793","12689",["13","61"]],["24737",31,"832303","8323031",["17","173","283"]],["24737",103,"264761","2118089",["7","109","347"]],["24737",103,"4934931581856052115031355653","118438357964545250760752535673",["3","173","15401","617397486745293309787"]],["24737",127,"3434209","13736837",["29","79","1499"]],["24737",127,"5106442935470549473830534195535485","306386576128232968429832051732129101",["3","5","29","11738949276943791893863297001231"]],["55459",10,"3","181",["3"]],["55459",10,"7","211",["7"]],["55459",10,"743","1487",["743"]],["55459",34,"3","37",["3"]],["55459",34,"1287538331183","25750766623661",["13","181","42091547"]],["55459",46,"23","47",["23"]],["55459",46,"541","19477",["541"]],["55459",46,"10204373","20408747",["43","307","773"]],["55459",46,"26111","208889",["26111"]],["55459",58,"7","43",["7"]],["55459",58,"29","59",["29"]],["55459",58,"17502045757234903","6300736472604565081",["17","397","2593279857347"]],["55459",94,"233","467",["233"]],["55459",94,"661583623","635120278081",["661583623"]],["55459",94,"123451824406038883","3703554732181166491",["41","1019","9839","11251","26693"]],["55459",118,"239","479",["239"]],["55459",118,"121","2179",["11"]],["55459",118,"472205521664759","944411043329519",["472205521664759"]],["55459",118,"9348194216285569421","18696388432571138843",["7","127","10515404067812789"]],["55459",130,"69115229","138230459",["69115229"]],["55459",130,"10112859202851005585944616754009403","546094396953954301641009304716507763",["653","15486767538822366900374604523751"]],["55459",154,"51","613",["3","17"]],["55459",154,"2508491","5016983",["43","58337"]],["55459",154,"68633636826917545302156532277181453387247","411801820961505271812939193663088720323483",["29","47","50354832594950510126307066967851396469"]],["24737",151,"22261","267133",["22261"]],["24737",151,"66082861672775975970282256453287615511187317","264331446691103903881129025813150462044749269",["7","23869","395509188084819975522837490668036936799"]],["55459",346,"62627","1503049",["62627"]],["55459",346,"300855894230790512645097726880369454123498264923219971412404983030600820217865477312070257285859551","18051353653847430758705863612822167247409895895393198284744298981836049213071928638724215437151573061",["257","1170645502843542850759135124048130171686763676744046581371225614905061557267959055688989327960543"]],["55459",346,"73","293",["73"]]];
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pow(a,e,n){let h=1n;while(e){if(e&1n)h=h*a%n;a=a*a%n;e>>=1n}return h}
function remove(a,b){let g;while((g=gcd(a,b))>1n)a/=g;return a}
const results={};
for(const [k,cap,veto] of [["24737",9,223],["55459",8,166]]){
 const selected=rows.filter(a=>a[0]===k), B=[...new Set(selected.flatMap(a=>a[4]))].map(BigInt);
 for(let i=0;i<B.length;i++)for(let j=0;j<i;j++)if(gcd(B[i],B[j])!==1n)throw Error("noncoprime");
 let bank=[[]], hist=[],reads=0;
 for(const n of [...new Set(selected.map(a=>a[1]))]){
  let N=(BigInt(k)<<BigInt(n))+1n, left=N, menu=[];
  for(let [_,__,r,g,bs] of selected.filter(a=>a[1]===n)){
   r=BigInt(r);g=BigInt(g);if(g<=1n||N%g!==0n||pow(2n,120n*r,g)!==1n)throw Error("coverage");
   let z=r;
   for(let b of bs.map(BigInt)){let t=r;if(t%b!==0n)throw Error("bad block");while(t%b===0n)t/=b;while(z%b===0n)z/=b;
    if(gcd(g,pow(2n,120n*t,g)-1n)!==1n)throw Error("not necessary");reads++}
   if(z!==1n)throw Error("incomplete r");left=remove(left,g);menu.push(bs);
  }
  if(left!==1n)throw Error("missing N factor");
  let unions=[...new Map(bank.flatMap(S=>menu.map(M=>[...new Set([...S,...M])].sort())).filter(S=>S.length<=cap).map(S=>[S.join(","),S])).values()].sort((a,b)=>a.length-b.length);
  bank=[];for(let S of unions)if(!bank.some(T=>T.every(v=>S.includes(v))))bank.push(S);hist.push([n,bank.length]);
 }
 if(!bank.every(S=>S.length===cap))throw Error("spare axis remains");
 const U=[...new Set(bank.flat())], N=(BigInt(k)<<BigInt(veto))+1n;let L=120n;for(let b of U)L*=BigInt(b)**BigInt(N.toString(2).length);
 if(gcd(N,pow(2n,L,N)-1n)!==1n)throw Error("veto failed");
 results[k]={cap,hist,reads,antichains:bank.length,union:U,veto};
}
return results
})());
```
