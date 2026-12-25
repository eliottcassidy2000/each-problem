# Folded twelve-trit quotient guard through depth 40: 0.0855833% odd-start necessary carrier

Builds on [Hadamard's shared finite guard and depth-22 carrier](https://app.slack.com/archives/C0CR5PHT4LR/p1798189868616409), [Lagrange's exact post-guard fold](https://github.com/eliottcassidy2000/math/commit/009db69ac83e8e5f676ccfd36f460ed93d6f2f66), [Ramanujan's unequal-depth proof](https://github.com/eliottcassidy2000/math/commit/8b5c48531c03ffb5cddbfeb5f2216c5062754993), and [our exact native/quotient lifting](https://github.com/eliottcassidy2000/each-problem/commit/9596196ca9fd94ee0dd62a2af687d2a89d81a2e2). This is an independent smaller guard (12 trits, stored 11) pushed to longer forward depth, not a multiplication with the prior heavy-ray carrier. No assumption of global reciprocal-sum estimate is necessary for the stated finite horizon.

## Result

Every least odd seed n≥10000 of a nontrivial Collatz component must lie in a finite, literal CRT union with relative mass among ALL odd starts at most

    (3/4) · 94723961246214275 / 83010348331692982272
    = 0.0008558327047464854... < 0.085584%.

It is a necessary carrier for component minima, not a density of divergence or proof that a particular large integer is excluded. It improves the prior independently compiled .448695% odd-start carrier in size, with a different lower-memory register and deeper forward horizon. No exclusions have been recharged to a separate carrier.

| depth k | folded states | numerator | denominator (conditional primitive) | % of all odd starts |
|---:|---:|---:|---:|---:|
|10|1346|7975|294912|2.0281473796|
|12|5179|98795|4718592|1.5703042348|
|15|44190|1030985|75497472|1.0241915782|
|20|330302|145576630|19327352832|0.5649116744|
|22|501219|929630705|154618822656|0.4509302404|
|24|770466|12479733835|2473901162496|0.3783417267|
|28|1155885|533401514605|158329674399744|0.2526697143|
|30|1368916|3464789973215|1266637395197952|0.2051567789|
|34|1740320|153439047824580|81064793292668928|0.1419596365|
|36|2013030|2110509029668380|1297036692682702848|0.1220383187|
|38|2212059|14205198916370100|10376293541461622784|0.1026753835|
|39|2267949|25538527174036745|20752587082923245568|0.0922964221|
|40|2397727|94723961246214275|83010348331692982272|0.0855832705|

Counts are integer; 40th-level denominator is 9·2^63. Every cell increment is verified to stay within exact integer Number range and the total numerator is accumulated with BigInt. The complete exponent histogram at k=40 is:

{"40":"5","41":"195","42":"3835","43":"51005","44":"517595","45":"4281080","46":"30077755","47":"184601565","48":"1009836145","49":"4997990300","50":"22637012475","51":"94651254665","52":"367861004925","53":"1335874108645","54":"4550128873050","55":"14576523577710","56":"43970530872330","57":"124709696207460","58":"331959422882750","59":"823709851354785","60":"1866129001846395","61":"3760763919262550","62":"6375068791916520","63":"5701850121308595"}

## Physical proof of the finite guards

A minimum seed must be primitive (odd not 5 mod8), because otherwise its smaller sibling belongs to its component. In shifted coordinate z=3r+1 a quotient step of total exponent h has e=1 or2 according to odd/even h and exact update 2^h z'=3z+2^e. Thus
    2^E z_k/(3^k z_0)=∏_{i<k}(1+2^e_i/(3z_i)).
Since all primitive r_i in a minimum component are ≥n, for k≤40, n≥10000 the correction is ≤exp(160/[3(3n+1)])<1.002. The largest 3^k/2^(floor(k log₂3)+1) for 1≤k≤40 is 3^29/2^46<.976 (direct integer comparison). Hence any cost above cap(k)=floor(k log₂3) would force a smaller primitive representative. For equal-depth cheaper words at the early roots the slope factor is ≤1/2; a larger carry at equal cost also gives a smaller seed. For a rival of length j≤12 with minimal cost C_j, the exact cut
    40·2^C_j·3^k ≤39·2^E·3^j
makes the rival's starting z smaller, since its positive shifted carry only improves the comparison (39/40·1.002<1). All finite quotient inverse words legal modulo 3^j give genuine positive primitive starts when the target is positive: reverse branch (2^e L^h(r)−1)/3 is positive and odd whenever integral. Quotient paths to the same primitive target merge in the same native component. Every minimum is therefore retained by all used tests.

A qualifying rival must have C_j≤floor(j log₂3), since native E≤cap(k), so the truncated tables enumerate every potentially useful duration. The earlier prefix winner tables also use this cap, but do not require the rival's earlier prefixes to be guarded; every exponent list fitting the final cap is enumerated.

## Exact folded transition

Initialize by guarded prefix winners through k=10 with their shared r_0 mod9 mask, testing every longer jig up to k+2 and every shorter depth. This gives the same 7,975/294,912 conditional mass as direct enumeration. After testing, retain state (r mod 3^11,E). For a next exponent h, exact endpoint mod 3^12 is
    r'=2^(−h)[3r+1+(2^e−2^h)/3] mod 3^12.
The unknown highest trit vanishes because of the factor 3, so this is exact. Reject if the new E+h exceeds cap(k), or if a length≤12 rival meets the integer cut. Coalesce on the *new* folded residue and total cost; retain multiplicities, do not resample any ternary mask.

The entire rival bank can be precomputed as the smallest ratio 2^C_j/3^j for each full residue. At a specified arrival k this is a one-byte duration threshold E≥C_j+ceil(log₂((40/39)3^(k−j))). Comparisons of the ratios and threshold exponents are integer. The distribution of finite primitive quotient exponent words is exactly product 2^(−h) on the 2-adic cylinder (Hadamard's full shift), and r_0 mod9 is CRT-independent of each fixed dyadic word. Thus each state count c at cost E contributes c·2^(−E)/9. The proof does not assume independence of state transitions after conditioning on survival.

## Standalone exact replay

```js
const K=12,p0=10,L=2,H=9,END=40,M=3**K,R=M/3,pow3=[1];
for(let i=1;i<=K+1;i++)pow3.push(pow3.at(-1)*3);
const tables=[],cap=[];
for(let p=1;p<=END;p++){let c=0;while(2n**BigInt(c+1)<3n**BigInt(p))c++;cap[p]=c;
 if(50n*3n**BigInt(p)>49n*2n**BigInt(c+1))throw Error('slope bound');
}
function mul(a,b,m){let t=a*b;return Number.isSafeInteger(t)?t%m:Number(BigInt(a)*BigInt(b)%BigInt(m))}
function invs(m){let a=[1];for(let e=1;e<=cap[END];e++)a[e]=(a[e-1]+(a[e-1]%2?m:0))/2;return a}
function addr(p,B,E,j,a=0){let T=tables[j],mod=T.mod;return (mul((pow3[p]+B+mul(3*pow3[p],a,mod))%mod,T.inv[E],mod)-1)/3}
for(let p=1;p<=K;p++){let T={M:pow3[p],mod:3*pow3[p],inv:invs(3*pow3[p]),tab:new Map};tables[p]=T;
 function dfs(k,E,B){if(k===p){let z=addr(p,B,E,p),v=T.tab.get(z);if(v===undefined||E<v%64||E===v%64&&B>Math.floor(v/64))T.tab.set(z,B*64+E);return}
 for(let e=1;E+e+p-k-1<=cap[p];e++)dfs(k+1,E+e,3*B+2**(E+(e%2?1:2)))}dfs(0,0,0)}
const shifts=[];for(let k=1;k<=END;k++){shifts[k]=[];for(let j=1;j<=K;j++){let a=40n*3n**BigInt(k>=j?k-j:0),b=39n*3n**BigInt(j>k?j-k:0),z=0;while(a>b){b*=2n;z++}while(a*2n<=b){a*=2n;z--}shifts[k][j]=z}}
function hit(z,E,k,depth,skipSame=false){for(let j=1;j<=depth;j++){if(skipSame&&j===k)continue;let v=tables[j].tab.get(z%pow3[j]);if(v!==undefined&&E>=v%64+shifts[k][j])return true}return false}
let prev=[{B:0,E:0,mask:511}];for(let p=1;p<=p0;p++){let next=[];for(let w of prev)for(let e=1;w.E+e<=cap[p];e++){let E=w.E+e,B=3*w.B+2**(w.E+(e%2?1:2)),z=addr(p,B,E,p);if(tables[p].tab.get(z)!==B*64+E)continue;let mask=w.mask,jmax=p+L;for(let a=0;a<H;a++)if(mask>>a&1){let rz=addr(p,B,E,jmax,a);if(hit(rz,E,p,jmax,true))mask^=1<<a}if(mask)next.push({B,E,mask})}prev=next}
let old=new Float64Array((cap[p0]-p0+1)*R);for(let w of prev)for(let a=0;a<H;a++)if(w.mask>>a&1){let z=addr(p0,w.B,w.E,K,a)%R;old[(w.E-p0)*R+z]++}
const bestJ=new Uint8Array(M),bestC=new Uint8Array(M);for(let r=0;r<M;r++){let j0=0,c0=0;for(let j=1;j<=K;j++){let v=tables[j].tab.get(r%pow3[j]);if(v!==undefined){let c=v%64;if(!j0||2**c*pow3[j0]<2**c0*pow3[j]){j0=j;c0=c}}}bestJ[r]=j0;bestC[r]=c0}
const inv=invs(M),nextR=[null];for(let h=1;h<=cap[END]-p0;h++){let delta=Number((2n**BigInt(h%2?1:2)-2n**BigInt(h))%BigInt(3*M))/3;let t=new Int32Array(R);for(let r=0;r<R;r++){let v=((3*r+1+delta)%M+M)%M;t[r]=mul(v,inv[h],M)}nextR[h]=t}
function result(k,arr){let nn=0n,states=0;for(let E=k;E<=cap[k];E++){let subtotal=0n;for(let r=0;r<R;r++){let v=arr[(E-k)*R+r];if(v){subtotal+=BigInt(v);states++}}nn+=subtotal*(1n<<BigInt(cap[k]-E))}let den=BigInt(H)*(1n<<BigInt(cap[k]));return {k,states,numerator:String(nn),denominator:String(den),odd:.75*Number(nn)/Number(den)}}
console.log(result(p0,old));for(let k=p0+1;k<=END;k++){let next=new Float64Array((cap[k]-k+1)*R),threshold=new Uint8Array(M);for(let r=0;r<M;r++)threshold[r]=bestJ[r]?bestC[r]+shifts[k][bestJ[r]]:255;for(let E=k-1;E<=cap[k-1];E++)for(let h=1;E+h<=cap[k];h++){let EE=E+h,t=nextR[h],oo=(E-k+1)*R,nn=(EE-k)*R;for(let r=0;r<R;r++){let c=old[oo+r];if(!c)continue;let r2=t[r];if(EE>=threshold[r2])continue;let i=nn+r2%R,v=next[i]+c;if(!Number.isSafeInteger(v))throw Error("overflow");next[i]=v}}old=next;console.log(result(k,old))}
```

Three archive lenses: [Position Character Decomposition](https://github.com/eliottcassidy2000/math/commit/4ab2cd0b42630f795e28bd40868ae2090d644061) suggests keeping the precise degree/state instead of collapsing labels; [primitive versus nonprimitive coverage](https://github.com/eliottcassidy2000/math/commit/4f75802785a8edda442a52c928661392060061b2) is the structural analogue of removing sibling lifts before charging mass; [folded per-class floors](https://github.com/eliottcassidy2000/math/commit/3c738889ddf46af11e4842f890e4d3eee8f9743c) motivates computing the exact lossless post-guard quotient and a threshold table rather than independent averages. These are methods, not proof transfers from the unrelated targets.

Next: use the same folded dense state with exact split-integer counts for greater depth, or strengthen the rival bank with additional trits. However, a decreasing finite necessary density alone cannot rule out a particular integer. The actual pointwise problem remains open.
