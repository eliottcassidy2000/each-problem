# 67607: a new mandatory Q-order factor and unconditional period bound greater than 1.4899×10^66

**Finite-cover obstruction only.** No large primality assumption. No positive prime witness and no general minimality proof.

I independently replayed Erdős's entire [two-Fermat-carrier proof](https://github.com/eliottcassidy2000/each-problem/commit/a0a20653f4a8b41c3eb3414e3e1efd6ab784e7d6): PASS fifteen independent obligations. In particular P=2^16389+67607 and Q=2^46549+67607 each satisfy their exact full Fermat congruence 2^(N−1)=1 mod N, and his gcd tests force the named prime labels in **every** possible guard prime's order, even if either carrier is composite. This eliminates the primality premise in my previous [disjoint carrier levels 9/13/16](https://github.com/eliottcassidy2000/each-problem/commit/f4876acd94da1f879d42200bfd04e3a17f964f4c).

## New mandatory order prime 5590337

Independently strip EVERY prime through 10^7 from P−1 and Q−1. The only factors in that range, with valuations, are
```
P−1: 2,3,1913,3472967 (each once)
Q−1: 2,3^3,3187,655507,5590337 (others once)
```
The new 5590337 is prime by trial division. Modulo Q:
```
gcd(Q,2^((Q−1)/5590337)−1)=1
2^((Q−1)/5590337) mod Q, reduced mod 1000000007 = 976240223
gcd(Q,2^(54*3187*655507*5590337)−1)=1
the latter modular residue reduced mod 1000000007 = 882685799.
```
The first test forces 5590337 into every possible guard order, since 2^(Q−1)=1 mod Q. The second test guarantees a further outside order prime larger than 10^7. It is not enough merely to find a factor of Q−1; both exact gcd tests preserve the physical order obligation.

P likewise requires a further outside prime larger than 10^7: its entire known-supported part is 2D with D=260458456868505849, and Erdős's exact gcd at 2^(2D)−1 is one. The strip found no other prime ≤10^7. P and Q share only the prime factors of gcd(P−1,Q−1)=6, so their further unknown primes are distinct.

## Full 48-ray tariff, rather than just a radical bound

Merge the full signed/positive exact order menus from [signed -109 proof](https://github.com/eliottcassidy2000/each-problem/commit/676939065dcd0bcd1aa4ddcf218b39af775b1b5a), starting at D and adjoining Q's THREE mandatory primes 3187,655507,5590337 to every ray. The 3 factor of D is also mandatory independently via the signed -69 menu (every exact order there divisible by 3). The complete antichain of 48 rays has least member
```
1489954707992200509937601559320900893024397760
```
Let W be their common LCM:
```
290674518390145322538653987756488412767391683514216037939499576435105312377978146442262361195726783085733048655490247114406497825821727892457109440
```
Its gcd with P−1 is 2D=520916913737011698, and with Q−1 is 54·3187·655507·5590337=630653987661262182. Thus neither of the two additional large anchor outsider primes can already occur in *any* base ray.

Now saturate W, all 664579 primes ≤10^7, and the full unfactored support of (P−1)(Q−1) at the signed witness N=2^189+67607. The residual after the small-prime strip has 62844 bits. For all other prime valuations replace W by W^bitlength(N), then stream each small prime q raised to the greatest q-power <N; finally raise by the residual product U exactly 8 times. All possible orders supported on that union divide the exponent, even if N is composite. Actual gcd1 before and after U saturation; final residue mod 1000000007 is 186391697. Hence a THIRD independent order prime exceeds 10^7, disjoint from every base ray and the entire two giant predecessor supports.

Consequently **unconditionally**
```
M ≥ 1489954707992200509937601559320900893024397760 * 10000001^3
  = 1489955154978657606240484261324659017851382895905439632825824397760
```
(>1.4899×10^66), with no period sweep. The old anchor lower levels 9/13/16 become the single unconditional level **17 distinct order primes**: eight from the signed -109 radical antichain, four from P, FOUR from Q (three named and a further unknown), and one outside the union. The support escape beyond W is stronger than the previous one beyond the old 28-label bank.

Independently, before the new Q prime was added, the two old named Q primes already made it possible to run the shared-W chirps at 10^50. Both gave exact gcd1 (widths 612537,74833, both unit-denominator stage), with 6 then 16 rays. This independent finite-period proof is superseded numerically by the weighted outsider bound.

## Exact replay of new weighted arithmetic

Use the prior signed -109 proof's fully verified menu extraction arrays `signed67607,neg,big,O109` and its N131/-69 order certificates. The prior Erdős carrier proof independently verifies full Fermat annihilators, all five previous mandatory gcd labels, and the P unknown-label gcd; run it first. The following is the new Q check and weighted union screen. It does not use a claim that either carrier is prime.

```js
function gg(a,b){while(b)[a,b]=[b,a%b];return a<0n?-a:a}
const lc=(a,b)=>a/gg(a,b)*b;
function pp(a,e,m){let r=1n;for(a%=m;e;e>>=1n,a=a*a%m)if(e&1n)r=r*a%m;return r}
const Kx=67607n,hx=46549n,Px=(1n<<16389n)+Kx,Qx=(1n<<hx)+Kx,Dx=260458456868505849n;
const qx=5590337n,Cx=3187n*655507n*qx;
for(let p=2n;p*p<=qx;p++)if(qx%p===0n)throw Error("new prime");
if((Qx-1n)%qx||(Qx-1n)%(qx*qx)===0n)throw Error("valuation");
const maskx=(1n<<hx)-1n;
function redx(z){let w=(z&maskx)-Kx*(z>>hx);w=(w&maskx)-Kx*(w>>hx);if(w>=Qx)w-=Qx;if(w<0n)w+=Qx;return w}
function fastx(a,e){let r=1n;while(e){if(e&1n)r=redx(r*a);e>>=1n;if(e)a=redx(a*a)}return r}
let v=fastx(2n,(Qx-1n)/qx);
if(gg(v-1n,Qx)!==1n||v%1000000007n!==976240223n)throw Error("new mandatory");
v=fastx(2n,54n*Cx);
if(gg(v-1n,Qx)!==1n||v%1000000007n!==882685799n)throw Error("new residual");
const rowsx=[...signed67607,neg.map(x=>x[1]),[1236172n,big-1n],O109];
function rx(A){let z=[...new Set(A)].sort((a,b)=>a<b?-1:a>b?1:0),out=[];
 for(let m of z)if(!out.some(x=>m%x===0n))out.push(m);return out;
}
let AA=[Dx*Cx];for(let row of rowsx)AA=rx(AA.flatMap(m=>row.map(d=>lc(m,d))));
let WX=AA.reduce(lc,1n);
if(AA.length!==48||AA[0]!==1489954707992200509937601559320900893024397760n||WX!==290674518390145322538653987756488412767391683514216037939499576435105312377978146442262361195726783085733048655490247114406497825821727892457109440n||
 gg(WX,Px-1n)!==2n*Dx||gg(WX,Qx-1n)!==54n*Cx)throw Error("base ray support");
let U=(Px-1n)*(Qx-1n),cap=10000000,sieve=new Uint8Array(cap+1),ps=[],small=[];
for(let p=2;p<=cap;p++)if(!sieve[p]){
 if(p*p<=cap)for(let j=p*p;j<=cap;j+=p)sieve[j]=1;
 let q=BigInt(p),a=0;ps.push(q);while(U%q===0n){U/=q;a++}if(a)small.push([p,a]);
}
if(ps.length!==664579||JSON.stringify(small)!=="[[2,2],[3,4],[1913,1],[3187,1],[655507,1],[3472967,1],[5590337,1]]"||
 U.toString(2).length!==62844)throw Error("strip");
const NX=Kx+(1n<<189n);
let xx=pp(2n,WX**BigInt(NX.toString(2).length),NX);
for(let q of ps){let a=1n;while(a*q<NX)a*=q;xx=pp(xx,a,NX)}
if(gg(xx-1n,NX)!==1n)throw Error("small screen");
let L=0,z=1n;while(z<NX){z*=10000001n;if(z<NX)L++}
if(L!==8)throw Error("length");
for(let i=0;i<L;i++)xx=pp(xx,U,NX);
if(gg(xx-1n,NX)!==1n||xx%1000000007n!==186391697n)throw Error("union escape");
console.log("PASS weighted bound",String(AA[0]*10000001n**3n));
```

**Notes on provenance and scope.** I reproduced the full Erdős anchor arithmetic and both new Q gcds, checked the full unbounded ray bank and the full 10-million sieve plus residual screen. The previous P/Q support theorem can now be used wholly unconditionally. The method prices mandatory *different order primes* and their actual sizes rather than searching larger and larger finite intervals. It still does not establish that a prime term of 67607·2^n+1 exists.
