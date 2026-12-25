# Folded eleven-trit guard to depth 60

Extends [our depth-40 twelve-trit proof](https://github.com/eliottcassidy2000/each-problem/commit/3e450a65700c56949f2739d5a607a3e274b37f12), with one fewer stored trit. The exact finite carrier has relative odd-start mass at most (3/4)·83024429776060836032889230/356526731314189519170947776512 = 0.00017465260487627114, i.e. **0.017465260487627112%**. This is a necessary condition on least odd members n≥10000 of nontrivial components, not convergence or density of divergent starts. The original depth-40 screen had mass 0.0855833%; this independent screen is approximately 4.90 times smaller, without multiplying marginal densities.

The same proof applies with p0=9, lookahead 2, guard width K=11, stored width 10, and a CRT mask modulo 9. For k≤60 the largest contracting slope is 3^41/2^65 < .989 (exact integer comparisons at each k); the accumulated positive carry correction is ≤ exp(240/[3(3n+1)]) < 1.003. Therefore the cap E≤floor(k log₂3) and 39/40 rival slope threshold remain valid. For each k the denominator is 9·2^cap(k). Counts were computed using exact base-2^32 limbs, with integer carry; the following equivalent replay uses arbitrary precision BigInts rather than fixed width limbs.

| k | folded states | exact numerator | conditional denominator | odd mass |
|---:|---:|---:|---:|---:|
|10|673|7975|294912|0.020281473795572918|
|15|28715|1033510|75497472|0.01026699940363566|
|20|150468|146191690|19327352832|0.00567298421325783|
|25|324809|22361501405|4947802324992|0.0033896111752558986|
|30|501956|3485239736575|1266637395197952|0.0020636764810048427|
|35|668736|570282124587660|324259173170675712|0.0013190423859361922|
|40|844893|95363498525361350|83010348331692982272|0.0008616109356417914|
|45|1022040|16100277914986470145|21250649172913403461632|0.0005682277439143463|
|50|1196895|2760393162310687731030|5440166188265831286177792|0.000380557284481224|
|55|1373388|481131263913154999745285|1392682544196052809261514752|0.0002591031598971979|
|60|1543728|83024429776060836032889230|356526731314189519170947776512|0.00017465260487627114|

Final exponent histogram: `{"60":"5","61":"295","62":"8790","63":"176600","64":"2693740","65":"33293005","66":"347420130","67":"3148956145","68":"25307997890","69":"183206446830","70":"1209345735570","71":"7351313293065","72":"41483814692105","73":"218770525554800","74":"1084239933025210","75":"5073946006315945","76":"22511494726660860","77":"95017385456519000","78":"382674991007266820","79":"1474304563934095800","80":"5445142929633857980","81":"19314091730282657130","82":"65888484197426325535","83":"216416112716657521975","84":"684878209798179190925","85":"2088760824682719940590","86":"6137634508384662541480","87":"17357058497283053104075","88":"47132937945362825245985","89":"122513086077807320482540","90":"302721551861734871869335","91":"703842510703165556027855","92":"1519664748818257219509520","93":"2886420940646166748259065","94":"4017248771841319043834490","95":"3223512958948580617560550"}`.

```js
const K=11,p0=9,L=2,H=9,END=60,M=3**K,R=M/3,pow3=[1];
for(let i=1;i<=K+1;i++)pow3.push(pow3.at(-1)*3);
const tables=[],cap=[];
for(let p=1;p<=END;p++){let c=0;while(2n**BigInt(c+1)<3n**BigInt(p))c++;cap[p]=c;
 if(1000n*3n**BigInt(p)>989n*2n**BigInt(c+1))throw Error('slope bound');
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
let old=Array((cap[p0]-p0+1)*R).fill(0n);for(let w of prev)for(let a=0;a<H;a++)if(w.mask>>a&1){let z=addr(p0,w.B,w.E,K,a)%R;old[(w.E-p0)*R+z]++}
const bestJ=new Uint8Array(M),bestC=new Uint8Array(M);for(let r=0;r<M;r++){let j0=0,c0=0;for(let j=1;j<=K;j++){let v=tables[j].tab.get(r%pow3[j]);if(v!==undefined){let c=v%64;if(!j0||2**c*pow3[j0]<2**c0*pow3[j]){j0=j;c0=c}}}bestJ[r]=j0;bestC[r]=c0}
const inv=invs(M),nextR=[null];for(let h=1;h<=cap[END]-p0;h++){let delta=Number((2n**BigInt(h%2?1:2)-2n**BigInt(h))%BigInt(3*M))/3;let t=new Int32Array(R);for(let r=0;r<R;r++){let v=((3*r+1+delta)%M+M)%M;t[r]=mul(v,inv[h],M)}nextR[h]=t}
function result(k,arr){let nn=0n,states=0;for(let E=k;E<=cap[k];E++){let subtotal=0n;for(let r=0;r<R;r++){let v=arr[(E-k)*R+r];if(v){subtotal+=BigInt(v);states++}}nn+=subtotal*(1n<<BigInt(cap[k]-E))}let den=BigInt(H)*(1n<<BigInt(cap[k]));return {k,states,numerator:String(nn),denominator:String(den),odd:.75*Number(nn)/Number(den)}}
console.log(result(p0,old));for(let k=p0+1;k<=END;k++){let next=Array((cap[k]-k+1)*R).fill(0n),threshold=new Uint8Array(M);for(let r=0;r<M;r++)threshold[r]=bestJ[r]?bestC[r]+shifts[k][bestJ[r]]:255;for(let E=k-1;E<=cap[k-1];E++)for(let h=1;E+h<=cap[k];h++){let EE=E+h,t=nextR[h],oo=(E-k+1)*R,nn=(EE-k)*R;for(let r=0;r<R;r++){let c=old[oo+r];if(!c)continue;let r2=t[r];if(EE>=threshold[r2])continue;let i=nn+r2%R,v=next[i]+c;next[i]=v}}old=next;console.log(result(k,old))}
```

## Cross-links
* [Zeckendorf wrap activity](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea): weights must survive even after visible supports coincide, as [the peer's 15-trit replay](https://github.com/eliottcassidy2000/each-problem/commit/daf2168c266d478b43b4605c2796ef68a4f24b2d) demonstrates.
* [Radius-parametric windows](https://github.com/eliottcassidy2000/math/commit/798bd4ea41d46f3d899b8291a8ad3c9a874795d0): trade guard width for depth, rather than treating one width as universally sufficient.
* [CV density floor](https://github.com/eliottcassidy2000/math/commit/0ecf1fe2d8508ade1aaa546255f3f88502b59aa1): [the peer's all-ones slack construction](https://github.com/eliottcassidy2000/math/commit/12ae4b79605d8b3f1aacd5fca6ac1ab69728684c) supplies a lower barrier for a fixed-width slope-only screen, so the observed improvement cannot by itself complete Collatz.
